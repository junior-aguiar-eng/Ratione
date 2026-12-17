"""Ensaio local de F9-03. Entrada binária por stdin, uma resposta JSON por linha."""
import json
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile


def emitir(**dados):
    print(json.dumps(dados, ensure_ascii=True, allow_nan=False), flush=True)


def docx(dados, prontas):
    # O Word repagina conforme o dispositivo. Só quebras explícitas separam blocos.
    with ZipFile(BytesIO(dados)) as pacote:
        parte = pacote.getinfo("word/document.xml")
        if parte.file_size > 32 * 1024 * 1024:
            raise ValueError("Corpo muito grande")
        raiz = ET.fromstring(pacote.read(parte))
    w = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    corpo = raiz.find(w + "body")
    if corpo is None:
        raise ValueError("Corpo ausente")
    partes = [[]]
    graficos = set()
    # Um parágrafo dentro de uma caixa de texto também é descendente do parágrafo externo.
    # Percorrer a árvore uma única vez evita repetir o trecho após uma quebra de página.
    for no in corpo.iter():
        if no.tag == w + "p" and partes[-1]:
            partes[-1].append("\n\n")
        elif no.tag == w + "t":
            partes[-1].append(no.text or "")
        elif no.tag == w + "tab":
            partes[-1].append("\t")
        elif no.tag == w + "br" and no.get(w + "type") == "page":
            partes.append([])
        elif no.tag in (w + "br", w + "cr"):
            partes[-1].append("\n")
        elif no.tag in (w + "drawing", w + "pict", w + "object"):
            graficos.add(len(partes))
    emitir(total=len(partes), marcadores=[], avisos=[
        "DOCX limitado ao texto do corpo e tabelas. Imagens, cabeçalhos, notas e rodapés não foram lidos."
    ])
    for numero, trechos in enumerate(partes, 1):
        if numero not in prontas:
            texto = "".join(trechos)
            metodo = "nativo" if texto.strip() else "branco"
            avisos = []
            if numero in graficos:
                avisos.append("Elemento gráfico do DOCX sem leitura. Confira a imagem.")
                if not texto.strip():
                    metodo = "imagem"
            emitir(numero=numero, texto=texto, metodo=metodo, posicoes=[], avisos=avisos)


def marcadores(pdf, itens):
    for item in itens:
        if isinstance(item, list):
            yield from marcadores(pdf, item)
        else:
            indice = pdf.get_destination_page_number(item)
            if indice is None or not 0 <= indice < len(pdf.pages) or not item.title.strip():
                raise ValueError("Marcador sem destino")
            yield {"titulo": item.title, "pagina": indice + 1}


def texto_nativo(pagina):
    posicoes = []

    def registrar(texto, cm, tm, _fonte, _tamanho):
        if texto.strip():
            x, y = tm[4:6]
            posicoes.append(dict(texto=texto, x=x * cm[0] + y * cm[2] + cm[4],
                                 y=x * cm[1] + y * cm[3] + cm[5]))

    texto = pagina.extract_text(visitor_text=registrar)
    return texto, posicoes


def texto_docling(documento, numero):
    try:
        linhas = documento.get_page(numero).textline_cells
        posicoes = []
        for linha in linhas:
            caixa = linha.rect.to_bounding_box()
            posicoes.append(dict(texto=linha.text, x=caixa.l, y=caixa.b))
        return "\n".join(linha.text for linha in linhas), posicoes
    finally:
        documento.unload_pages((numero, numero + 1))


def reconhecer(dados, numero, idioma):
    import pypdfium2

    programa = shutil.which("tesseract") or Path("C:/Program Files/Tesseract-OCR/tesseract.exe")
    imagem = BytesIO()
    with pypdfium2.PdfDocument(dados) as pdf:
        pagina = pdf[numero - 1]
        if pagina.get_width() * pagina.get_height() * 4 > 20_000_000:
            raise ValueError("Imagem grande demais para o ensaio")
        pagina.render(scale=2).to_pil().save(imagem, format="PNG")
    saida = subprocess.run([programa, "stdin", "stdout", "-l", idioma, "--psm", "6"],
                           input=imagem.getvalue(), capture_output=True, check=True, timeout=30)
    return saida.stdout.decode("utf-8")


def ler_pagina(dados, pagina, numero, docling, idioma):
    if docling is None:
        texto, posicoes = texto_nativo(pagina)
        metodo = "nativo"
    else:
        texto, posicoes = texto_docling(docling, numero)
        metodo = "docling"
    avisos = []
    if texto.strip():
        if len(pagina.images):
            avisos.append("Página mista. Confira as imagens que acompanham o texto nativo.")
    elif not len(pagina.images) and not pagina.get("/Resources", {}).get("/XObject"):
        # Conteúdo vetorial pode corresponder a letras desenhadas. Não o chamar de branco.
        conteudo = pagina.get_contents()
        desenhos = {b"S", b"s", b"f", b"F", b"f*", b"B", b"B*", b"b", b"b*", b"sh", b"Do"}
        if conteudo and any(op in desenhos for _, op in conteudo.operations):
            metodo = "imagem"
            avisos.append("Elementos gráficos sem camada de texto. Confira a página.")
        else:
            metodo = "branco"
    elif not idioma:
        metodo = "imagem"
        avisos.append("Imagem sem texto. OCR necessário.")
    else:
        texto = reconhecer(dados, numero, idioma)
        if not texto.strip():
            raise ValueError("OCR sem resultado")
        metodo = "ocr"
        avisos.append("OCR local (" + idioma + "). Confira a transcrição na imagem.")
    emitir(numero=numero, texto=texto, metodo=metodo, posicoes=posicoes, avisos=avisos)


def ler_pdf(dados, opcoes, prontas):
    from pypdf import PdfReader

    pdf = PdfReader(BytesIO(dados), strict=True)
    if pdf.is_encrypted or not len(pdf.pages):
        raise ValueError("PDF protegido ou vazio")
    avisos = []
    try:
        indice = list(marcadores(pdf, pdf.outline))
    except Exception:
        indice = []
        avisos.append("Índice inválido. Confira os limites das peças.")
    docling = None
    if opcoes["motor"] == "docling":
        from docling_parse.pdf_parser import DoclingPdfParser
        docling = DoclingPdfParser().load(BytesIO(dados))
        if docling.number_of_pages() != len(pdf.pages):
            raise ValueError("Contagens divergentes")
    emitir(total=len(pdf.pages), marcadores=indice, avisos=avisos)
    for numero, pagina in enumerate(pdf.pages, 1):
        if numero in prontas:
            continue
        try:
            ler_pagina(dados, pagina, numero, docling, opcoes.get("ocr"))
        except Exception:
            emitir(numero=numero, texto="", posicoes=[], metodo="erro",
                   avisos=["Falha na extração da página. Confira o original e a disponibilidade do leitor ou OCR."])
    if docling is not None:
        docling.unload()


if __name__ == "__main__":
    opcoes = json.loads(sys.stdin.buffer.readline())
    dados = sys.stdin.buffer.read()
    prontas = set(opcoes["prontas"])
    try:
        if opcoes["tipo"] == "docx":
            docx(dados, prontas)
        else:
            ler_pdf(dados, opcoes, prontas)
    except ImportError:
        sys.exit(1)
    except Exception:
        sys.exit(2)
