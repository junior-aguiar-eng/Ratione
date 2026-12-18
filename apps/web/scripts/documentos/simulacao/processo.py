"""PDFs sintéticos da F9-10, em memória. Nenhum caminho de entrada."""
import base64
import json
import sys
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas


def gerar(paginas, defesa=False):
    dados = BytesIO()
    pdf = Canvas(dados, invariant=True, pagesize=(595, 842))
    pdf.setAuthor("Ratione - ensaio local")
    for n, linhas in enumerate(paginas, 1):
        if (defesa and n % 50 == 1) or (not defesa and (n == 1 or linhas[0] == "ACÓRDÃO")):
            pdf.bookmarkPage(str(n))
            pdf.addOutlineEntry(f"Peça {n}", str(n))
        if defesa and n in (23, 24):
            imagem = Image.new("RGB", (950, 125), "white")
            ImageDraw.Draw(imagem).text((25, 20), f"ANEXO AZUL {n}", fill="black",
                                        font=ImageFont.load_default(size=62))
            pdf.drawImage(ImageReader(imagem), 45, 75, width=475, height=62)
        if not defesa or n != 23:
            for i, texto in enumerate(linhas):
                pdf.drawString(48, 780 - i * 28, texto)
        pdf.showPage()
    pdf.save()
    return base64.b64encode(dados.getvalue()).decode("ascii")


def contestacao(total):
    for n in range(1, total + 1):
        if n % 50 == 1:
            yield ["Grupo Verde apresenta defesa.", "Alega que houve entrega.",
                   "Requer a rejeição do pedido.", "Indica o recibo como prova."]
        else:
            yield [f"Anexo {n}, item {i}. Registro de movimentação da carta no livro de entregas."
                   for i in range(1, 17)]


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in ("100", "500", "1000"):
        sys.exit("Cenário indisponível.")
    saida = {}
    for nome in ("volume", "recurso"):
        texto = Path(__file__).with_name(nome + ".txt").read_text(encoding="utf-8")
        saida[nome] = gerar([p.strip().split("\n\n") for p in texto.split("\f")])
    saida["defesa"] = gerar(contestacao(int(sys.argv[1]) - 4), defesa=True)
    print(json.dumps(saida))
