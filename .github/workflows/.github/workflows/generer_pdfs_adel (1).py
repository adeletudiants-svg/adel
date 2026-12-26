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
        "const ctx={D,window:{D,ADEL_MATIERES:{},ADEL_TEXTES:{}},ADEL_MATIERES:{},console:{log:()=>{},warn:()=>{},error:()=>{}}};"
        "ctx.globalThis=ctx;"
        "vm.runInNewContext(code,ctx);"
        "const out={};"
        "const scan=(obj)=>{if(!obj||typeof obj!=='object')return;"
        "  for(const k of Object.keys(obj)){"
        "    const v=obj[k];"
        "    if(v&&Array.isArray(v.fiches)&&v.fiches.length) out[k]=v;"
        "  }"
        "};"
        "scan(D); scan(ctx.window.ADEL_MATIERES); scan(ctx.ADEL_MATIERES);"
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

    # 4. Rapport automatique d'anomalies
    report_lines = [
        f"# Rapport automatique de vérification PDF ADeL ({update_date})",
        "",
        f"Codes/lois générés : **{nb_codes}** · Packs de fiches générés : **{nb_fiches}** · Anomalies détectées : **{len(anomalies)}**",
        "",
    ]
    report_lines.extend(anomalies if anomalies else ["Aucune anomalie suspecte détectée."])
    REPORT_PATH.write_text("\n".join(report_lines) + "\n", encoding="utf-8")
    print(f"Terminé : {nb_codes} code(s) + {nb_fiches} pack(s) de fiches. Rapport : {REPORT_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()