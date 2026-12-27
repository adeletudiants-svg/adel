#!/usr/bin/env python3
"""
Générateur universel de PDF ADeL (GitHub Actions / local)
---------------------------------------------------------
Génère automatiquement au format officiel ADeL (logo SVG, couverture,
sommaire automatique paginé, en-têtes/pieds de page, typographie française) :
  1. Codes & lois depuis `texte-*.js` et `ajouts.json` (`textesIndependants`)
     -> `pdf/<slug>.pdf`
  2. Fiches de révision depuis `matiere-*.js` (et `D[matKey].fiches`)
     -> `pdf/fiches-<slug>.pdf`

Sécurité éditoriale :
  - Seules les normalisations purement typographiques sont automatiques.
  - Aucun texte juridique n'est modifié silencieusement sur le fond.
  - Les anomalies suspectes sont consignées dans `pdf/_rapport-anomalies.md`.

Dépendances : python3, weasyprint, node (préinstallés sur GitHub Actions).
Usage : python3 scripts/generer_pdfs_adel.py
"""

from __future__ import annotations

import datetime as dt
import html
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path
from typing import Any

from weasyprint import HTML

ROOT = Path(__file__).resolve().parents[1]
PDF_DIR = ROOT / "pdf"
REPORT_PATH = PDF_DIR / "_rapport-anomalies.md"

PDFS_MAP: dict[str, str] = {
    "audcg": "acte-uniforme-droit-commercial-general",
    "auscgie": "acte-uniforme-societes-commerciales",
    "famille": "code-de-la-famille",
    "cpc": "code-de-procedure-civile",
    "cpp": "code-de-procedure-penale",
    "cocc": "code-des-obligations-civiles-et-commerciales",
    "penal": "code-penal",
    "constitution": "constitution-du-senegal",
    "donnees": "loi-sur-les-donnees-personnelles",
    "traite": "traite-ohada",
}

MONTHS_FR = [
    "", "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre",
]

TYPO_FIXES = [
    (r"\u2010", "-"),
    (r"\bEtat\b", "État"),
    (r"\bl['’]Etat\b", "l’État"),
    (r"\bd['’]Etat\b", "d’État"),
    (r"\bA (la|l’|l'|compter|défaut)\b", r"À \1"),
    (r"\bn°(\d)", "n°\u00a0\\1"),
    (r"\b1er\b", "1<sup>er</sup>"),
    (r"\bKm²\b", "km²"),
    (r"\baux-opérations\b", "aux opérations"),
    (r"\bet-financières\b", "et financières"),
    (r"\btitres-miniers\b", "titres miniers"),
    (r"\s+;", "\u00a0;"),
    (r"\s+:", "\u00a0:"),
    (r"\s+%", "\u00a0%"),
    (r"«\s+", "«\u00a0"),
    (r"\s+»", "\u00a0»"),
    (r"'", "’"),
]

ANOMALY_PATTERNS = [
    (r"\bVITTE\b", "Coquille OCR probable (« VITTE » → « l’ITIE » ?)"),
    (r"\[[^\]]{1,12}\]", "Crochets typographiques résiduels dans le texte source"),
    (r"\b(tout ou parties|meilleurs pratiques|en terme de)\b", "Accord ou locution potentiellement fautif"),
    (r"\b(code procédure pénal)\b", "Expression incomplète (« code de procédure pénale » ?)"),
    (r"\b(\d+)\s+jours?\s*\(\1\)\s*jours?\b", "Répétition probable de durée"),
    (r"\b(cette présente loi|ce présent Code)\b", "Pléonasme (« la présente loi » / « du présent Code »)"),
]


def load_adel_logo_svg() -> str:
    index_html = ROOT / "index.html"
    if index_html.exists():
        content = index_html.read_text(encoding="utf-8", errors="ignore")
        m = re.search(
            r'<svg role="img" aria-label="ADeL, Académie de droit en ligne"[^>]*>.*?</svg>',
            content,
            re.S,
        )
        if m:
            return m.group(0)
    return (
        '<div style="font-family:sans-serif;font-weight:800;font-size:24pt;color:#14121f">'
        'ADeL<div style="font-size:9pt;font-weight:600;color:#5b5869">Académie de droit en ligne</div></div>'
    )


def strip_html_tags(raw: str) -> str:
    return re.sub(r"<[^>]+>", "", str(raw or ""))


def clean_typo(text: str) -> str:
    text = strip_html_tags(text)
    text = re.sub(r"[\uf0b7\u2022]", "•", text)
    text = re.sub(r"[\uf000-\uf8ff]", " ", text)
    text = re.sub(r"[ \t]+", " ", text).strip()
    text = html.escape(text, quote=False)
    for pat, repl in TYPO_FIXES:
        text = re.sub(pat, repl, text)
    text = text.replace("&lt;sup&gt;", "<sup>").replace("&lt;/sup&gt;", "</sup>")
    return text


def detect_anomalies(label: str, item_id: str, text: str) -> list[str]:
    found = []
    for pat, msg in ANOMALY_PATTERNS:
        if re.search(pat, text, re.I):
            found.append(f"- **{label}** · `{item_id}` : {msg}")
    return found


def base_css(header_left: str, update_label: str, footer_flag: str = "", badge_bg: str = "#14121f") -> str:
    disclaimer = "Document de travail établi par ADeL (Académie de droit en ligne). Vérifiez la version en vigueur dans les sources officielles."
    return f"""
    @page {{
      size: A4;
      margin: 20mm 18mm 20mm 18mm;
      @top-left {{
        content: "ADeL · {html.escape(header_left)}";
        font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
        font-size: 7.5pt; font-weight: 600; color: #5b5869;
        border-bottom: 0.5pt solid #dcdae3; padding-bottom: 3pt; margin-bottom: 8pt;
        vertical-align: bottom;
      }}
      @top-right {{
        content: "{update_label}";
        font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
        font-size: 7.5pt; color: #5b5869;
        border-bottom: 0.5pt solid #dcdae3; padding-bottom: 3pt; margin-bottom: 8pt;
        vertical-align: bottom; white-space: nowrap;
      }}
      @bottom-left {{
        content: "{disclaimer}";
        font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
        font-size: 6.5pt; color: #7b7788;
        border-top: 0.5pt solid #dcdae3; padding-top: 4pt; vertical-align: top;
      }}
      @bottom-right {{
        content: "Page " counter(page) " / " counter(pages) "{footer_flag}";
        font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
        font-size: 7.5pt; font-weight: 600; color: #14121f;
        border-top: 0.5pt solid #dcdae3; padding-top: 4pt; vertical-align: top;
        white-space: nowrap;
      }}
    }}
    @page :first {{
      margin: 20mm 20mm 18mm 20mm;
      @top-left {{ content: none; border: none; }}
      @top-right {{ content: none; border: none; }}
      @bottom-left {{ content: none; border: none; }}
      @bottom-right {{ content: none; border: none; }}
    }}
    * {{ box-sizing: border-box; }}
    body {{
      font-family: "Liberation Serif", "DejaVu Serif", Georgia, serif;
      font-size: 9.2pt; line-height: 1.40; color: #14121f; margin: 0;
    }}
    .cover {{
      page-break-after: always; height: 256mm;
      display: flex; flex-direction: column; justify-content: space-between;
      text-align: center; padding: 12mm 6mm 4mm 6mm;
    }}
    .cover-logo svg {{ width: 58mm; height: auto; display: inline-block; }}
    .cover-rule {{ width: 24mm; height: 2.5pt; background: #db1420; margin: 0 auto 10mm auto; }}
    .cover-kicker {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 8.5pt; letter-spacing: 0.16em; text-transform: uppercase;
      color: #5b5869; margin-bottom: 5mm;
    }}
    .cover-title {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 26pt; font-weight: 800; letter-spacing: 0.03em;
      color: #14121f; margin: 0 0 5mm 0; line-height: 1.15;
    }}
    .cover-subtitle {{ font-size: 12pt; color: #363345; margin: 0 0 12mm 0; }}
    .cover-meta {{
      display: inline-block; border: 0.75pt solid #dcdae3; background: #f7f6fa;
      padding: 4.5mm 8mm; border-radius: 3pt; max-width: 142mm;
    }}
    .cover-update {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 9pt; font-weight: 700; margin: 0 0 2mm 0;
    }}
    .cover-status {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 8pt; color: #5b5869; margin: 0; line-height: 1.4;
    }}
    .status-pill {{
      display: inline-block; background: {badge_bg}; color: #fff;
      font-size: 7pt; font-weight: 700; letter-spacing: 0.08em;
      padding: 1.2pt 5pt; border-radius: 2pt; margin-right: 4pt;
    }}
    .cover-footer {{
      border-top: 0.6pt solid #dcdae3; padding-top: 5mm;
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 7.5pt; color: #5b5869; line-height: 1.45;
    }}
    .toc-page {{ page-break-after: always; }}
    .toc-heading {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 16pt; font-weight: 800; color: #14121f;
      border-bottom: 1.5pt solid #14121f; padding-bottom: 3mm; margin: 0 0 6mm 0;
    }}
    .toc-list {{ list-style: none; margin: 0; padding: 0; }}
    .toc-item {{ margin: 1.6mm 0; }}
    .toc-item a {{
      display: block; text-decoration: none; color: #14121f;
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 9pt; font-weight: 600;
    }}
    .toc-item a::after {{
      content: leader('. ') target-counter(attr(href), page);
      font-weight: 600;
    }}
    .art {{ margin: 0 0 3.8mm 0; }}
    .art-title {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 9.6pt; font-weight: 700; color: #14121f;
      margin: 3.8mm 0 1.4mm 0; break-after: avoid;
    }}
    .art-note {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 8pt; font-style: italic; color: #5b5869;
      border-left: 2pt solid #dcdae3; padding-left: 3mm; margin-top: 1.2mm;
    }}
    /* Fiches de révision */
    .fiche-page {{ page-break-before: always; }}
    .fiche-page.first {{ page-break-before: auto; }}
    .fiche-kicker {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 7.5pt; font-weight: 700; letter-spacing: 0.14em;
      text-transform: uppercase; color: #db1420; margin: 0 0 1.5mm 0;
    }}
    .fiche-title {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 16pt; font-weight: 800; color: #14121f;
      margin: 0 0 2mm 0; line-height: 1.2;
    }}
    .fiche-accent {{
      width: 20mm; height: 2.2pt; background: #ffe600; margin: 0 0 5mm 0;
    }}
    .callout {{
      background: #f5f4f8; border-left: 2.8pt solid #14121f;
      padding: 3mm 4mm; margin: 3mm 0 4mm 0; break-inside: avoid;
    }}
    .callout.warn {{ border-left-color: #db1420; background: #fdf5f6; }}
    .callout-label {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 7.5pt; font-weight: 800; letter-spacing: 0.08em;
      text-transform: uppercase; color: #14121f; margin-bottom: 1mm;
    }}
    .callout.warn .callout-label {{ color: #b80f1a; }}
    .bloc-title {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 10.5pt; font-weight: 700; color: #14121f;
      border-bottom: 0.6pt solid #dcdae3; padding-bottom: 1mm;
      margin: 4.5mm 0 2mm 0; break-after: avoid;
    }}
    .data-table {{
      width: 100%; border-collapse: collapse; margin: 3mm 0 4mm 0;
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 8.6pt; break-inside: avoid;
    }}
    .data-table th {{
      background: #14121f; color: #fff; font-weight: 700;
      text-align: left; padding: 2mm 3mm; border: 0.5pt solid #14121f;
    }}
    .data-table td {{
      padding: 1.8mm 3mm; border: 0.5pt solid #dcdae3; vertical-align: top;
    }}
    .data-table tr:nth-child(even) td {{ background: #f7f6fa; }}
    .fiche-refs {{
      font-family: "Liberation Sans", "DejaVu Sans", sans-serif;
      font-size: 8pt; color: #5b5869; margin-top: 4mm;
      padding-top: 2mm; border-top: 0.5pt solid #dcdae3;
    }}
    p {{ margin: 0 0 1.5mm 0; text-align: justify; hyphens: auto; orphans: 2; widows: 2; }}
    ul {{ margin: 1mm 0 2mm 0; padding-left: 5.5mm; }}
    li {{ margin: 0 0 0.95mm 0; text-align: justify; hyphens: auto; }}
    """


def format_paragraphs(body: str) -> str:
    lines = [l.strip() for l in body.replace("\r\n", "\n").split("\n")]
    out = []
    in_ul = False

    def close_ul():
        nonlocal in_ul
        if in_ul:
            out.append("</ul>")
            in_ul = False

    for line in lines:
        if not line:
            close_ul()
            continue
        m = re.match(r"^[•\-\u2022]\s+(.+)$", line)
        if m:
            if not in_ul:
                out.append("<ul>")
                in_ul = True
            out.append(f"<li>{clean_typo(m.group(1))}</li>")
        else:
            close_ul()
            out.append(f"<p>{clean_typo(line)}</p>")

    close_ul()
    return "\n".join(out)


def load_js_text_file(path: Path) -> tuple[str, list[Any]] | None:
    code_id = path.stem.removeprefix("texte-")
    script = (
        "const fs=require('fs'),vm=require('vm');"
        f"const code=fs.readFileSync({json.dumps(str(path))},'utf8');"
        "const ctx={window:{ADEL_TEXTES:{}}};"
        "vm.runInNewContext(code,ctx);"
        "console.log(JSON.stringify(ctx.window.ADEL_TEXTES||{}));"
    )
    try:
        res = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=True, timeout=20)
        data = json.loads(res.stdout.strip() or "{}")
        if code_id in data and isinstance(data[code_id], list):
            return code_id, data[code_id]
        for k, v in data.items():
            if isinstance(v, list):
                return k, v
    except Exception as exc:
        print(f"[AVERTISSEMENT] Texte ignoré ({path.name}) : {exc}", file=sys.stderr)
    return None


def load_js_matiere_file(path: Path) -> list[tuple[str, dict[str, Any]]]:
    """Charge un fichier matiere-*.js (avec Proxy auto-initialisant pour D) et retourne les matières contenant des fiches."""
    script = (
        "const fs=require('fs'),vm=require('vm');"
        f"const code=fs.readFileSync({json.dumps(str(path))},'utf8');"
        "const makeStore=()=>new Proxy({},{get:(t,k)=>{"
        "  if(k in t) return t[k];"
        "  if(typeof k==='string'&&k!=='then'&&k!=='toJSON'){t[k]={};return t[k];}"
        "  return undefined;"
        "}});"
        "const D=makeStore();"
        "const ctx={D,MATIERE:{},window:{D,MATIERE:{},ADEL_MATIERES:{},ADEL_TEXTES:{}},ADEL_MATIERES:{},console:{log:()=>{},warn:()=>{},error:()=>{}}};"
        "ctx.globalThis=ctx;"
        "vm.runInNewContext(code,ctx);"
        "const out={};"
        "const scan=(obj)=>{if(!obj||typeof obj!=='object')return;"
        "  for(const k of Object.keys(obj)){"
        "    const v=obj[k];"
        "    if(v&&Array.isArray(v.fiches)&&v.fiches.length) out[k]=v;"
        "  }"
        "};"
        "scan(ctx.window.MATIERE); scan(ctx.MATIERE); scan(D); scan(ctx.window.ADEL_MATIERES); scan(ctx.ADEL_MATIERES);"
        "for(const k of Object.keys(ctx.window)){"
        "  const v=ctx.window[k];"
        "  if(v&&typeof v==='object'&&!Array.isArray(v)&&Array.isArray(v.fiches)&&v.fiches.length) out[k]=v;"
        "}"
        "console.log(JSON.stringify(out));"
    )
    try:
        res = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=True, timeout=20)
        data = json.loads(res.stdout.strip() or "{}")
        if not data:
            print(f"[INFO] Aucune fiche détectée dans {path.name}", flush=True)
        return [(k, v) for k, v in data.items() if isinstance(v, dict) and v.get("fiches")]
    except subprocess.CalledProcessError as exc:
        err = (exc.stderr or "").strip().splitlines()
        msg = err[-1] if err else str(exc)
        print(f"[AVERTISSEMENT] Matière ignorée ({path.name}) : {msg}", flush=True)
        return []
    except Exception as exc:
        print(f"[AVERTISSEMENT] Matière ignorée ({path.name}) : {exc}", flush=True)
        return []


def load_ajouts_json() -> dict[str, Any]:
    path = ROOT / "ajouts.json"
    if not path.exists():
        return {}
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        print(f"[AVERTISSEMENT] Impossible de lire ajouts.json : {exc}", file=sys.stderr)
        return {}


def render_code_pdf(
    code_id: str,
    title: str,
    subtitle: str,
    articles: list[Any],
    logo_svg: str,
    update_date: str,
    abroge: bool = False,
    status_note: str = "",
) -> Path:
    slug = PDFS_MAP.get(code_id, code_id)
    out_path = PDF_DIR / f"{slug}.pdf"

    toc_items = []
    body_parts = []
    for idx, entry in enumerate(articles, 1):
        if not isinstance(entry, (list, tuple)) or len(entry) < 2:
            continue
        num_raw = str(entry[0]).strip()
        body = str(entry[1] or "")
        note = str(entry[2]).strip() if len(entry) > 2 and entry[2] else ""
        art_title = str(entry[3]).strip() if len(entry) > 3 and entry[3] else ""

        anchor = f"art-{idx}"
        if num_raw.lower() == "texte":
            heading = clean_typo(art_title) if art_title else "Texte intégral"
        else:
            disp_num = "1<sup>er</sup>" if num_raw.lower() in ("1", "1er") else html.escape(num_raw)
            heading = f"Art. {disp_num}." + (f" — {clean_typo(art_title)}" if art_title else "")

        if len(articles) <= 80:
            toc_items.append(f'<li class="toc-item"><a href="#{anchor}">{heading}</a></li>')

        note_html = f'<p class="art-note">{clean_typo(note)}</p>' if note else ""
        body_parts.append(
            f'<article class="art" id="{anchor}">'
            f'<h2 class="art-title">{heading}</h2>'
            f'{format_paragraphs(body)}{note_html}</article>'
        )

    toc_section = (
        f'<section class="toc-page"><h1 class="toc-heading">Sommaire</h1>'
        f'<ul class="toc-list">{"".join(toc_items)}</ul></section>'
        if toc_items else ""
    )

    badge_text = "ABROGÉE" if abroge else "EN VIGUEUR"
    badge_bg = "#db1420" if abroge else "#14121f"
    footer_flag = " · ABROGÉE" if abroge else ""
    update_label = f"Version reprise par ADeL, mise à jour du {update_date}"
    css = base_css(title, update_label, footer_flag, badge_bg)

    html_doc = f"""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>{html.escape(title)} — ADeL</title><style>{css}</style></head>
<body>
  <section class="cover">
    <div class="cover-logo">{logo_svg}</div>
    <div>
      <div class="cover-rule"></div>
      <div class="cover-kicker">République du Sénégal · Législation</div>
      <h1 class="cover-title">{clean_typo(title.upper())}</h1>
      <p class="cover-subtitle">{clean_typo(subtitle)}</p>
      <div class="cover-meta">
        <p class="cover-update">{update_label}</p>
        <p class="cover-status"><span class="status-pill">{badge_text}</span>{clean_typo(status_note)}</p>
      </div>
    </div>
    <div class="cover-footer"><strong>Document de travail établi par ADeL (Académie de droit en ligne).</strong><br>contact : adel.etudiants@gmail.com</div>
  </section>
  {toc_section}
  <main>{''.join(body_parts)}</main>
</body></html>"""

    HTML(string=html_doc).write_pdf(str(out_path))
    return out_path


def render_fiches_pdf(
    mat_slug: str,
    mat_title: str,
    fiches_raw: list[Any],
    logo_svg: str,
    update_date: str,
) -> Path | None:
    valid = [(i + 1, x) for i, x in enumerate(fiches_raw) if isinstance(x, dict) and isinstance(x.get("f"), dict)]
    if not valid:
        return None

    out_path = PDF_DIR / f"fiches-{mat_slug}.pdf"
    toc_items = []
    pages = []

    for pos, (num, fiche_obj) in enumerate(valid):
        f = fiche_obj["f"]
        ftitle = str(fiche_obj.get("t") or f"Fiche {num}")
        anchor = f"fiche-{num}"
        toc_items.append(f'<li class="toc-item"><a href="#{anchor}">Fiche {num} — {clean_typo(ftitle)}</a></li>')

        blocks = [
            f'<div class="fiche-kicker">Fiche {num}</div>',
            f'<h1 class="fiche-title">{clean_typo(ftitle)}</h1>',
            '<div class="fiche-accent"></div>',
        ]
        if f.get("idee"):
            blocks.append(
                '<div class="callout"><div class="callout-label">L’idée</div>'
                f'<p>{clean_typo(str(f["idee"]))}</p></div>'
            )
        compare = f.get("compare")
        if isinstance(compare, list) and compare and isinstance(compare[0], list):
            blocks.append('<h2 class="bloc-title">Comparaison</h2><table class="data-table"><thead><tr>')
            blocks.append("".join(f"<th>{clean_typo(str(c))}</th>" for c in compare[0]))
            blocks.append("</tr></thead><tbody>")
            for row in compare[1:]:
                blocks.append("<tr>" + "".join(f"<td>{clean_typo(str(c))}</td>" for c in row) + "</tr>")
            blocks.append("</tbody></table>")

        for bloc in f.get("blocs") or []:
            if isinstance(bloc, (list, tuple)) and len(bloc) >= 2:
                blocks.append(f'<h2 class="bloc-title">{clean_typo(str(bloc[0]))}</h2>')
                items = bloc[1] if isinstance(bloc[1], list) else []
                if items:
                    blocks.append("<ul>" + "".join(f"<li>{clean_typo(str(it))}</li>" for it in items) + "</ul>")

        if f.get("piege"):
            blocks.append(
                '<div class="callout warn"><div class="callout-label">L’erreur à éviter</div>'
                f'<p>{clean_typo(str(f["piege"]))}</p></div>'
            )
        if f.get("refs"):
            blocks.append(f'<div class="fiche-refs"><strong>Textes et références :</strong> {clean_typo(str(f["refs"]))}</div>')

        cls = "fiche-page first" if pos == 0 else "fiche-page"
        pages.append(f'<section class="{cls}" id="{anchor}">{"".join(blocks)}</section>')

    update_label = f"Fiches de révision ADeL, mise à jour du {update_date}"
    css = base_css(f"Fiches · {mat_title}", update_label)

    html_doc = f"""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Fiches — {html.escape(mat_title)} — ADeL</title><style>{css}</style></head>
<body>
  <section class="cover">
    <div class="cover-logo">{logo_svg}</div>
    <div>
      <div class="cover-rule"></div>
      <div class="cover-kicker">ADeL · Fiches de révision</div>
      <h1 class="cover-title">{clean_typo(mat_title.upper())}</h1>
      <p class="cover-subtitle">{len(valid)} fiche{"s" if len(valid) > 1 else ""} de révision · Droit sénégalais</p>
      <div class="cover-meta">
        <p class="cover-update">{update_label}</p>
        <p class="cover-status"><span class="status-pill">RÉVISION</span>Synthèse pédagogique conforme aux cours de l’Académie de droit en ligne.</p>
      </div>
    </div>
    <div class="cover-footer"><strong>Document pédagogique établi par ADeL (Académie de droit en ligne).</strong><br>contact : adel.etudiants@gmail.com</div>
  </section>
  <section class="toc-page">
    <h1 class="toc-heading">Sommaire des fiches</h1>
    <ul class="toc-list">{"".join(toc_items)}</ul>
  </section>
  <main>{"".join(pages)}</main>
</body></html>"""

    HTML(string=html_doc).write_pdf(str(out_path))
    return out_path



def slugify_fr(name: str) -> str:
    txt = unicodedata.normalize("NFD", name)
    txt = "".join(ch for ch in txt if unicodedata.category(ch) != "Mn")
    txt = re.sub(r"[^a-zA-Z0-9]+", "-", txt).strip("-").lower()
    return txt or "document"


def extract_external_pdf_blocks(pdf_path: Path) -> tuple[str, list[dict[str, str]]]:
    """Extrait le texte d'un PDF externe avec pdfplumber en nettoyant les en-têtes/pieds tiers."""
    import pdfplumber

    stem_clean = re.sub(r"\s+", " ", pdf_path.stem).strip()
    stem_norm = stem_clean.lower()
    raw_lines: list[str] = []

    with pdfplumber.open(str(pdf_path)) as pdf:
        for idx, page in enumerate(pdf.pages, 1):
            txt = page.extract_text() or ""
            for line in txt.splitlines():
                l = line.replace("\u2010", "-")
                l = re.sub(r"[\uf0b7\u2022]", "•", l)
                l = re.sub(r"[\uf000-\uf8ff]", " ", l)
                st = l.strip()
                if not st:
                    raw_lines.append("")
                    continue
                low = st.lower()
                # Retirer en-têtes/pieds de page externes fréquents
                if "droit-afrique.com" in low or "droit‐afrique.com" in low:
                    continue
                if idx > 1 and low in ("sénégal", "senegal"):
                    continue
                if re.match(r"^\d{1,4}$", st):
                    continue
                if stem_norm and low.startswith(stem_norm[:18]) and re.search(r"\s\d{1,4}$", st):
                    continue
                raw_lines.append(st)
            raw_lines.append("")

    full_text = "\n".join(raw_lines).strip()
    if len(re.sub(r"\s+", "", full_text)) < 40:
        return "", []

    # Regrouper en blocs sémantiques simples (titre, chapitre, article, puce, paragraphe)
    blocks: list[dict[str, str]] = []
    buf: list[str] = []
    buf_kind = "p"

    def flush():
        nonlocal buf, buf_kind
        if buf:
            joined = " ".join(x.strip() for x in buf if x.strip())
            if joined:
                blocks.append({"kind": buf_kind, "text": joined})
            buf = []
        buf_kind = "p"

    for st in raw_lines:
        if not st:
            flush()
            continue
        if re.match(r"^(EXPOS[ÉE]\s+DES\s+MOTIFS)$", st, re.I):
            flush()
            blocks.append({"kind": "h1", "text": st})
            continue
        if re.match(r"^(LIVRE|TITRE|CHAPITRE|SECTION)\s+([IVXLC0-9]+|PREMIER|PREMIÈRE)\b", st, re.I) and len(st) <= 130:
            flush()
            blocks.append({"kind": "h1", "text": st})
            continue
        if re.match(r"^(Art\.|Article)\s*\d+", st, re.I) and len(st) <= 150:
            flush()
            blocks.append({"kind": "h2", "text": st})
            continue
        bm = re.match(r"^[•\-]\s*(.+)$", st)
        if bm:
            flush()
            buf_kind = "li"
            buf.append(bm.group(1))
            continue
        if buf and buf_kind == "p" and buf[-1].endswith((".", ";", ":")) and re.match(r"^[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜŸ]", st):
            flush()
        buf.append(st)

    flush()
    return full_text, blocks


def render_external_pdf(pdf_path: Path, logo_svg: str, update_date: str, custom_title: str = "", custom_out_name: str = "") -> tuple[Path | None, list[str]]:
    """Convertit un PDF externe en PDF ADeL (couverture, sommaire auto si chapitres, en-têtes/pieds)."""
    title = custom_title.strip() if custom_title.strip() else re.sub(r"\s+", " ", pdf_path.stem).strip()
    slug = slugify_fr(title)
    out_path = PDF_DIR / (custom_out_name if custom_out_name else f"{slug}-ADeL.pdf")

    try:
        full_text, blocks = extract_external_pdf_blocks(pdf_path)
    except Exception as exc:
        print(f"[AVERTISSEMENT] PDF externe ignoré ({pdf_path.name}) : {exc}", flush=True)
        return None, [f"- **{pdf_path.name}** : erreur de lecture PDF ({exc})"]

    if not blocks:
        print(f"[INFO] PDF scanné / sans texte extractible : {pdf_path.name}", flush=True)
        return None, [f"- **{pdf_path.name}** : PDF scanné (aucun texte extractible automatiquement — à traiter par OCR ou manuellement)."]

    anomalies = detect_anomalies(pdf_path.name, "PDF externe", full_text)

    toc_items: list[str] = []
    body_parts: list[str] = []
    in_ul = False
    sec_idx = 0

    def close_ul():
        nonlocal in_ul
        if in_ul:
            body_parts.append("</ul>")
            in_ul = False

    for b in blocks:
        kind = b["kind"]
        txt = clean_typo(b["text"])
        if kind == "h1":
            close_ul()
            sec_idx += 1
            anchor = f"sec-{sec_idx}"
            toc_items.append(f'<li class="toc-item"><a href="#{anchor}">{txt}</a></li>')
            body_parts.append(f'<h1 class="bloc-title" id="{anchor}" style="font-size:12pt;border-bottom:1pt solid #14121f;margin-top:6mm">{txt}</h1>')
        elif kind == "h2":
            close_ul()
            body_parts.append(f'<h2 class="art-title">{txt}</h2>')
        elif kind == "li":
            if not in_ul:
                body_parts.append("<ul>")
                in_ul = True
            body_parts.append(f"<li>{txt}</li>")
        else:
            close_ul()
            body_parts.append(f"<p>{txt}</p>")
    close_ul()

    toc_section = (
        f'<section class="toc-page"><h1 class="toc-heading">Sommaire</h1>'
        f'<ul class="toc-list">{"".join(toc_items[:60])}</ul></section>'
        if len(toc_items) >= 2 else ""
    )

    update_label = f"Version reprise par ADeL, mise à jour du {update_date}"
    css = base_css(title, update_label)

    html_doc = f"""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>{html.escape(title)} — ADeL</title><style>{css}</style></head>
<body>
  <section class="cover">
    <div class="cover-logo">{logo_svg}</div>
    <div>
      <div class="cover-rule"></div>
      <div class="cover-kicker">République du Sénégal · Bibliothèque ADeL</div>
      <h1 class="cover-title">{clean_typo(title.upper())}</h1>
      <p class="cover-subtitle">Édition mise en forme par l’Académie de droit en ligne</p>
      <div class="cover-meta">
        <p class="cover-update">{update_label}</p>
        <p class="cover-status"><span class="status-pill">BIBLIOTHÈQUE</span>Document repris automatiquement à partir du PDF source. Vérifiez la version en vigueur dans les sources officielles.</p>
      </div>
    </div>
    <div class="cover-footer"><strong>Document de travail établi par ADeL (Académie de droit en ligne).</strong><br>contact : adel.etudiants@gmail.com</div>
  </section>
  {toc_section}
  <main>{''.join(body_parts)}</main>
</body></html>"""

    HTML(string=html_doc).write_pdf(str(out_path))
    return out_path, anomalies



def render_external_text_file(txt_path: Path, logo_svg: str, update_date: str, custom_title: str = "", out_name: str = "") -> tuple[Path | None, list[str]]:
    """Convertit un texte brut (.txt) ajouté via Gestion (ajouts/<id>.txt) en PDF ADeL."""
    try:
        raw = txt_path.read_text(encoding="utf-8", errors="replace")
    except Exception as exc:
        print(f"[AVERTISSEMENT] Texte ignoré ({txt_path.name}) : {exc}", flush=True)
        return None, [f"- **{txt_path.name}** : erreur de lecture ({exc})"]

    lines = [l.strip() for l in raw.replace("\r\n", "\n").splitlines()]
    full_text = "\n".join(lines).strip()
    if len(re.sub(r"\s+", "", full_text)) < 40:
        return None, []

    title = custom_title.strip() if custom_title.strip() else txt_path.stem
    slug = slugify_fr(title)
    out_path = PDF_DIR / (out_name if out_name else f"{slug}-ADeL.pdf")
    anomalies = detect_anomalies(title, txt_path.name, full_text)

    toc_items: list[str] = []
    body_parts: list[str] = []
    in_ul = False
    sec_idx = 0

    def close_ul():
        nonlocal in_ul
        if in_ul:
            body_parts.append("</ul>")
            in_ul = False

    for st in lines:
        if not st:
            close_ul()
            continue
        if re.match(r"^(EXPOS[ÉE]\s+DES\s+MOTIFS)$", st, re.I):
            close_ul()
            sec_idx += 1
            anchor = f"sec-{sec_idx}"
            toc_items.append(f'<li class="toc-item"><a href="#{anchor}">{clean_typo(st)}</a></li>')
            body_parts.append(f'<h1 class="bloc-title" id="{anchor}" style="font-size:12pt;border-bottom:1pt solid #14121f;margin-top:6mm">{clean_typo(st)}</h1>')
        elif re.match(r"^(LIVRE|TITRE|CHAPITRE|SECTION)\s+([IVXLC0-9]+|PREMIER|PREMIÈRE)\b", st, re.I) and len(st) <= 130:
            close_ul()
            sec_idx += 1
            anchor = f"sec-{sec_idx}"
            toc_items.append(f'<li class="toc-item"><a href="#{anchor}">{clean_typo(st)}</a></li>')
            body_parts.append(f'<h1 class="bloc-title" id="{anchor}" style="font-size:12pt;border-bottom:1pt solid #14121f;margin-top:6mm">{clean_typo(st)}</h1>')
        elif re.match(r"^(Art\.|Article)\s*\d+", st, re.I) and len(st) <= 150:
            close_ul()
            body_parts.append(f'<h2 class="art-title">{clean_typo(st)}</h2>')
        else:
            bm = re.match(r"^[•\-\u2022]\s*(.+)$", st)
            if bm:
                if not in_ul:
                    body_parts.append("<ul>")
                    in_ul = True
                body_parts.append(f"<li>{clean_typo(bm.group(1))}</li>")
            else:
                close_ul()
                body_parts.append(f"<p>{clean_typo(st)}</p>")
    close_ul()

    toc_section = (
        f'<section class="toc-page"><h1 class="toc-heading">Sommaire</h1>'
        f'<ul class="toc-list">{"".join(toc_items[:60])}</ul></section>'
        if len(toc_items) >= 2 else ""
    )

    update_label = f"Version reprise par ADeL, mise à jour du {update_date}"
    css = base_css(title, update_label)

    html_doc = f"""<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>{html.escape(title)} — ADeL</title><style>{css}</style></head>
<body>
  <section class="cover">
    <div class="cover-logo">{logo_svg}</div>
    <div>
      <div class="cover-rule"></div>
      <div class="cover-kicker">République du Sénégal · Bibliothèque ADeL</div>
      <h1 class="cover-title">{clean_typo(title.upper())}</h1>
      <p class="cover-subtitle">Édition mise en forme par l’Académie de droit en ligne</p>
      <div class="cover-meta">
        <p class="cover-update">{update_label}</p>
        <p class="cover-status"><span class="status-pill">BIBLIOTHÈQUE</span>Document établi par ADeL. Vérifiez la version en vigueur dans les sources officielles.</p>
      </div>
    </div>
    <div class="cover-footer"><strong>Document de travail établi par ADeL (Académie de droit en ligne).</strong><br>contact : adel.etudiants@gmail.com</div>
  </section>
  {toc_section}
  <main>{''.join(body_parts)}</main>
</body></html>"""

    HTML(string=html_doc).write_pdf(str(out_path))
    return out_path, anomalies


def main() -> None:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    logo_svg = load_adel_logo_svg()
    today = dt.date.today()
    update_date = f"{today.day} {MONTHS_FR[today.month]} {today.year}"

    ajouts = load_ajouts_json()
    textes_meta: dict[str, Any] = ajouts.get("textes", {}) or {}
    indep_textes: dict[str, Any] = ajouts.get("textesIndependants", {}) or {}

    anomalies: list[str] = []
    nb_codes = 0
    nb_fiches = 0

    # 1. Codes & lois depuis texte-*.js
    for js_file in sorted(ROOT.glob("texte-*.js")):
        parsed = load_js_text_file(js_file)
        if not parsed:
            continue
        code_id, articles = parsed
        meta = textes_meta.get(code_id, {})
        title = meta.get("t") or code_id.replace("-", " ").upper()
        subtitle = meta.get("s") or "République du Sénégal"
        for entry in articles:
            if isinstance(entry, (list, tuple)) and len(entry) >= 2:
                anomalies.extend(detect_anomalies(code_id, str(entry[0]), str(entry[1])))
        out = render_code_pdf(
            code_id, title, subtitle, articles, logo_svg, update_date,
            bool(meta.get("abroge", False)), str(meta.get("note", "")),
        )
        print(f"[OK CODE] {out.relative_to(ROOT)} ({len(articles)} articles)")
        nb_codes += 1

    # 2. Textes indépendants ajoutés via Gestion (ajouts.json)
    for code_id, articles in indep_textes.items():
        if not isinstance(articles, list) or not articles:
            continue
        meta = textes_meta.get(code_id, {})
        title = meta.get("t") or code_id.replace("-", " ").title()
        subtitle = meta.get("s") or "Texte ajouté via ADeL"
        for entry in articles:
            if isinstance(entry, (list, tuple)) and len(entry) >= 2:
                anomalies.extend(detect_anomalies(code_id, str(entry[0]), str(entry[1])))
        out = render_code_pdf(
            code_id, title, subtitle, articles, logo_svg, update_date,
            bool(meta.get("abroge", False)), str(meta.get("note", "")),
        )
        print(f"[OK GESTION] {out.relative_to(ROOT)} ({len(articles)} entrées)")
        nb_codes += 1

    # 3. Fiches de révision depuis matiere-*.js
    for mat_file in sorted(ROOT.glob("matiere-*.js")):
        slug = mat_file.stem.removeprefix("matiere-")
        entries = load_js_matiere_file(mat_file)
        for mat_key, mat_obj in entries:
            mat_title = str(mat_obj.get("titre") or slug.replace("-", " ").title())
            out = render_fiches_pdf(slug, mat_title, mat_obj["fiches"], logo_svg, update_date)
            if out:
                print(f"[OK FICHES] {out.relative_to(ROOT)} ({len(mat_obj['fiches'])} fiches)")
                nb_fiches += 1

    # 4. PDF externes déposés à la racine, dans sources-pdf/ ou ajoutés via Gestion (ajouts/*.pdf)
    nb_ext = 0
    manifest: dict[str, str] = {}

    # 4a. Racine & sources-pdf/
    ext_sources = sorted(ROOT.glob("*.pdf"))
    sources_dir = ROOT / "sources-pdf"
    if sources_dir.is_dir():
        ext_sources.extend(sorted(sources_dir.glob("*.pdf")))
    for pdf_file in ext_sources:
        out, ext_anoms = render_external_pdf(pdf_file, logo_svg, update_date)
        anomalies.extend(ext_anoms)
        if out:
            rel_out = str(out.relative_to(ROOT)).replace("\\", "/")
            manifest[str(pdf_file.relative_to(ROOT)).replace("\\", "/")] = rel_out
            print(f"[OK EXTERNE] {rel_out}", flush=True)
            nb_ext += 1

    # 4b. PDF ajoutés via la page Gestion (ajouts/<id>.pdf)
    ajouts_meta_by_id: dict[str, dict[str, Any]] = {}
    for item in (ajouts.get("ajouts") or []):
        if isinstance(item, dict) and item.get("id"):
            ajouts_meta_by_id[str(item["id"])] = item
    ajouts_dir = ROOT / "ajouts"
    if ajouts_dir.is_dir():
        for pdf_file in sorted(ajouts_dir.glob("*.pdf")):
            aid = pdf_file.stem
            item = ajouts_meta_by_id.get(aid, {})
            custom_title = str(item.get("titre") or "").strip()
            if not custom_title and item.get("originalNom"):
                custom_title = Path(str(item["originalNom"])).stem
            clean_slug = slugify_fr(custom_title) if custom_title else f"ajouts-{aid.lower()}"
            out_name = f"{clean_slug}-ADeL.pdf"
            # Éviter d'écraser un PDF déjà généré avec le même titre
            if (PDF_DIR / out_name).exists() and f"pdf/{out_name}" in manifest.values():
                out_name = f"{clean_slug}-{aid.lower()}-ADeL.pdf"
            out, ext_anoms = render_external_pdf(
                pdf_file, logo_svg, update_date,
                custom_title=custom_title,
                custom_out_name=out_name,
            )
            anomalies.extend(ext_anoms)
            if out:
                rel_out = str(out.relative_to(ROOT)).replace("\\", "/")
                manifest[f"ajouts/{pdf_file.name}"] = rel_out
                print(f"[OK GESTION PDF] {rel_out} ({custom_title or aid})", flush=True)
                nb_ext += 1

    # 4c. Textes bruts ajoutés via la page Gestion (ajouts/<id>.txt)
    if ajouts_dir.is_dir():
        for txt_file in sorted(ajouts_dir.glob("*.txt")):
            if txt_file.name.lower() == "lisez-moi.txt":
                continue
            aid = txt_file.stem
            item = ajouts_meta_by_id.get(aid, {})
            custom_title = str(item.get("titre") or "").strip()
            if not custom_title:
                continue
            clean_slug = slugify_fr(custom_title)
            out_name = f"{clean_slug}-ADeL.pdf"
            if (PDF_DIR / out_name).exists() and f"pdf/{out_name}" in manifest.values():
                out_name = f"{clean_slug}-{aid.lower()}-ADeL.pdf"
            out, txt_anoms = render_external_text_file(
                txt_file, logo_svg, update_date,
                custom_title=custom_title,
                out_name=out_name,
            )
            anomalies.extend(txt_anoms)
            if out:
                rel_out = str(out.relative_to(ROOT)).replace("\\", "/")
                manifest[f"ajouts/{txt_file.name}"] = rel_out
                if item.get("pdf"):
                    manifest[str(item["pdf"])] = rel_out
                print(f"[OK GESTION TXT] {rel_out} ({custom_title})", flush=True)
                nb_ext += 1

    # Sauvegarder le manifeste lu par index.html pour rediriger automatiquement vers les PDF ADeL
    manifest_path = PDF_DIR / "_manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # 5. Rapport automatique d'anomalies
    report_lines = [
        f"# Rapport automatique de vérification PDF ADeL ({update_date})",
        "",
        f"Codes/lois (`texte-*.js` / Gestion) : **{nb_codes}** · Packs de fiches (`matiere-*.js`) : **{nb_fiches}** · PDF externes convertis : **{nb_ext}** · Anomalies détectées : **{len(anomalies)}**",
        "",
    ]
    report_lines.extend(anomalies if anomalies else ["Aucune anomalie suspecte détectée."])
    REPORT_PATH.write_text("\n".join(report_lines) + "\n", encoding="utf-8")
    print(f"Terminé : {nb_codes} code(s) + {nb_fiches} pack(s) de fiches + {nb_ext} PDF externe(s). Rapport : {REPORT_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()