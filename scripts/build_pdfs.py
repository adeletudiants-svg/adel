#!/usr/bin/env python3
"""
Générateur automatique des PDF de la bibliothèque ADeL (Couleur + N&B).
Lit les fichiers JSON dans data/codes/ et produit les PDF dans public/pdf/.
"""
import json
from pathlib import Path
from jinja2 import Environment, FileSystemLoader, select_autoescape
from weasyprint import HTML

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data" / "codes"
TEMPLATE_DIR = ROOT / "templates"
OUTPUT_DIR = ROOT / "public" / "pdf"


def build_toc(divisions):
    """Construit la liste plate du sommaire à partir de l'arborescence."""
    toc = []
    for div in divisions:
        toc.append({
            "id": div["id"],
            "niveau": div["niveau"],
            "label": div["titre"],
        })
    return toc


def generate_pdf_for_code(json_path: Path, env: Environment) -> None:
    data = json.loads(json_path.read_text(encoding="utf-8"))
    slug = data.get("slug", json_path.stem)
    template = env.get_template("adel-gabarit-code.html")

    toc = build_toc(data.get("divisions", []))
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for mode_nb, suffix in ((False, "couleur"), (True, "nb")):
        html_str = template.render(
            code=data,
            toc=toc,
            mode_nb=mode_nb,
        )
        out_pdf = OUTPUT_DIR / f"{slug}-adel-{suffix}.pdf"
        HTML(string=html_str, base_url=str(TEMPLATE_DIR)).write_pdf(str(out_pdf))
        print(f"[OK] {out_pdf.relative_to(ROOT)}")


def main() -> None:
    if not DATA_DIR.exists():
        raise SystemExit(f"Dossier introuvable : {DATA_DIR}")

    json_files = sorted(DATA_DIR.glob("*.json"))
    if not json_files:
        print(f"Aucun fichier JSON trouvé dans {DATA_DIR}.")
        return

    env = Environment(
        loader=FileSystemLoader(str(TEMPLATE_DIR)),
        autoescape=select_autoescape(["html", "xml"]),
    )

    for json_path in json_files:
        generate_pdf_for_code(json_path, env)


if __name__ == "__main__":
    main()
