"""Executar em apps/web com o Python isolado descrito em docs/produto/ARGUMENTA.md."""
import json
import os
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from zipfile import ZipFile

import psutil
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas


def gerar_pdf(destino, com_indice):
    pdf = Canvas(str(destino), invariant=True, pagesize=(595, 842))
    pdf.setAuthor("Simulação local")
    pdf.setTitle("Ensaio sintético")
    for numero in range(1, 121):
        if com_indice and numero in (1, 31, 61, 91):
            chave = f"peca-{numero}"
            pdf.bookmarkPage(chave)
            pdf.addOutlineEntry(f"Peça simulada {numero}", chave)
        if numero in (23, 69):
            imagem = Image.new("RGB", (950, 125), "white")
            ImageDraw.Draw(imagem).text((25, 20), f"ANEXO AZUL {numero}", fill="black",
                                        font=ImageFont.load_default(size=62))
            pdf.drawImage(ImageReader(imagem), 45, 630, width=475, height=62)
        elif numero != 5:
            pdf.drawString(50, 770, f"Folha simulada {numero}.")
            for linha in range(1, 31):
                pdf.drawString(50, 770 - linha * 20, f"Item {linha} da folha {numero}. Registro de entrega do bem.")
        pdf.showPage()
    pdf.save()


def gerar_docx(destino, adicional=""):
    with ZipFile(destino, "w") as arq:
        arq.writestr("[Content_Types].xml", """<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
        <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
        <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
        </Types>""")
        arq.writestr("_rels/.rels", """<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
        <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument"
                      Target="word/document.xml"/></Relationships>""")
        arq.writestr("word/document.xml", """<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
        <w:body><w:p><w:r><w:t>DECISÃO</w:t><w:br w:type="page"/><w:t>Pedido simulado.</w:t></w:r></w:p>
        <w:tbl><w:tr><w:tc><w:p><w:r><w:t>Última célula.</w:t></w:r></w:p></w:tc></w:tr></w:tbl>
        """ + adicional + "</w:body></w:document>")


def medir(pasta, modo):
    inicio = time.perf_counter()
    pico = 0
    with subprocess.Popen(["node", "--import", "tsx", "scripts/documentos/ensaio.ts", sys.executable,
                           str(pasta), modo], stdout=subprocess.PIPE) as filho:
        raiz = psutil.Process(filho.pid)
        while filho.poll() is None:
            try:
                processos = [raiz, *raiz.children(recursive=True)]
                pico = max(pico, sum(p.memory_info().rss for p in processos))
            except psutil.NoSuchProcess:
                pass
            time.sleep(0.025)
        if filho.returncode:
            raise RuntimeError(f"Ensaio falhou em {modo}")
        resultado = json.loads(filho.stdout.read())
    print(json.dumps(dict(modo=modo, segundos=round(time.perf_counter() - inicio, 2),
                          pico_mib=round(pico / (1024 ** 2), 1), **resultado)), flush=True)


if __name__ == "__main__":
    os.chdir(Path(__file__).resolve().parents[2])
    with tempfile.TemporaryDirectory(prefix="ratione-sim-") as nome:
        pasta = Path(nome)
        gerar_pdf(pasta / "indice.pdf", True)
        gerar_pdf(pasta / "sem-indice.pdf", False)
        gerar_docx(pasta / "peca.docx")
        gerar_docx(pasta / "misto.docx", """<w:p><w:r><w:drawing><w:txbxContent>
          <w:p><w:r><w:t>Caixa de texto.</w:t></w:r></w:p></w:txbxContent></w:drawing>
          <w:br w:type="page"/><w:drawing/></w:r></w:p>""")
        (pasta / "peca.txt").write_text("DECISÃO\fTexto local.", encoding="utf-8")
        for modo in ("formatos", "sem-indice", "nativo", "ocr", "docling", "retomada"):
            medir(pasta, modo)
