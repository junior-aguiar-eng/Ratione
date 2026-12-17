"""Gera apenas os dois PDFs fictícios de F9-04 e os descarta ao sair."""
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

from reportlab.pdfgen.canvas import Canvas


def gerar(destino, nome):
    paginas = (Path(__file__).parent / (nome + ".txt")).read_text(encoding="utf-8").split("\f")
    pdf = Canvas(str(destino / (nome + ".pdf")), invariant=True)
    pdf.setAuthor("Simulação local")
    for numero, pagina in enumerate(paginas, 1):
        if numero == 1 or pagina.startswith("ACÓRDÃO"):
            pdf.bookmarkPage(str(numero))
            pdf.addOutlineEntry(f"Peça {numero}", str(numero))
        for linha, texto in enumerate(pagina.strip().split("\n\n")):
            pdf.drawString(50, 780 - linha * 28, texto)
        pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    with TemporaryDirectory(prefix="ratione-leitura-") as tmp:
        for nome in ("volume", "recurso"):
            gerar(Path(tmp), nome)
        subprocess.run(["node", "--import", "tsx", "scripts/documentos/simulacao/ensaio.ts", sys.executable, tmp],
                       cwd=Path(__file__).resolve().parents[3], check=True)
