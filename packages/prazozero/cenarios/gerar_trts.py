#!/usr/bin/env python3
"""
Gera `src/calendario/trts-dados.ts` a partir dos `trts-AAAA.json` (um por ano), a fonte única dos calendários dos Tribunais Regionais do Trabalho.

Uso:  python gerar_trts.py   (o oraculo.py também a chama ao regravar o gabarito)

O JSON é lido por este gerador (para o motor) e pelo oráculo (para o gabarito): os dois partem do mesmo dado e discordam só se a REGRA
for diferente. Quem confere se o DADO está certo é o revisor, pelos cenários. Cada item de `dias` é
[intervalo "AAAA-MM-DD" ou "AAAA-MM-DD/AAAA-MM-DD", nome, opções], com as opções `pf` (ponto facultativo que só alerta), `alerta`
(outro dia que só alerta: feriado municipal das sedes, feriado estadual de parte da região ou dia que o ato não menciona), `parcial`
(expediente parcial), `suspensao` (há expediente e publicações, só o prazo não corre), `fonte` e `fund` (para um dia que vem de outro ato).
As quatro primeiras não se combinam, e `pf` só vale para um dia de um tribunal.

A entrada de id "TODOS" traz o que vale para os 24 TRTs de uma vez (ato conjunto do TST e do CSJT): o dia entra em todos, inclusive nos
que ainda não têm o calendário do ano lido, e a fonte aparece no selo dos que têm.
"""
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
ANOS = (2026, 2027)
SAIDA = RAIZ / "src" / "calendario" / "trts-dados.ts"
TODOS = "TODOS"
TRTS = [f"TRT{n}" for n in range(1, 25)]


def carregar(ano: int):
    return json.loads(Path(__file__).with_name(f"trts-{ano}.json").read_text(encoding="utf-8"))


def intervalo(spec: str):
    ini, _, fim = spec.partition("/")
    return ini, fim or ini


def gerar() -> str:
    fontes, eventos, pf, cobertura = {}, [], {}, {}
    for ano in ANOS:
        dados = carregar(ano)
        comuns = [f["chave"] for t in dados if t["id"] == TODOS for f in t["fontes"]]
        for t in dados:
            trib, base = t["id"], t["fontes"][0]["chave"]
            for f in t["fontes"]:
                fontes[f["chave"]] = {k: f[k] for k in ("ato", "url", "lido", "lidoEm")}
            for item in t["dias"]:
                spec, nome, *resto = item
                opcoes = resto[0] if resto else {}
                ini, fim = intervalo(spec)
                assert ini[:4] == fim[:4] == str(ano), f"{trib}: {spec} fora de {ano}"
                assert sum(bool(opcoes.get(o)) for o in ("pf", "alerta", "parcial", "suspensao")) <= 1, f"{trib}: {spec} combina opções de efeito"
                assert not opcoes.get("pf") or (ini == fim and trib != TODOS), f"{trib}: {spec} com `pf` em intervalo ou em {TODOS}"
                eventos.append(
                    {
                        "tribunais": TRTS if trib == TODOS else [trib],
                        "inicio": ini,
                        "fim": fim,
                        "nome": nome,
                        "efeito": "expediente_parcial" if opcoes.get("parcial") else "prazo_suspenso" if opcoes.get("suspensao") else "nao_util",
                        "verificacao": "pendente" if opcoes.get("alerta") else "ato_do_tribunal",
                        "fundamento": opcoes.get("fund", t["fund"]),
                        "fonte": opcoes.get("fonte", base),
                    }
                )
                if opcoes.get("pf"):
                    pf.setdefault(trib, []).append(ini)
            # `semSelo`: só parte do calendário foi lida; os dias lidos valem, mas o tribunal não ganha o selo de calendário conferido
            if trib != TODOS and not t.get("semSelo"):
                c = cobertura.setdefault(trib, {"anos": [], "fontes": []})
                c["anos"].append(ano)
                c["fontes"] += [f["chave"] for f in t["fontes"]] + comuns

    def j(x):
        return json.dumps(x, ensure_ascii=False, indent=2)

    return (
        "// GERADO por `cenarios/gerar_trts.py` a partir de `cenarios/trts-AAAA.json`. Não edite à mão: altere o JSON do ano e rode o gerador.\n"
        "import type { EfeitoEvento, FonteCalendario, VerificacaoEvento } from './eventos';\n\n"
        "/** Fontes dos calendários dos Tribunais Regionais do Trabalho (um ato por entrada). */\n"
        f"export const FONTES_TRTS = {j(fontes)} satisfies Record<string, FonteCalendario>;\n\n"
        "export interface EventoDeTRT {\n"
        "  tribunais: string[];\n  inicio: string;\n  fim: string;\n  nome: string;\n  efeito: EfeitoEvento;\n  verificacao: VerificacaoEvento;\n"
        "  fundamento: string;\n  fonte: keyof typeof FONTES_TRTS;\n}\n\n"
        f"export const EVENTOS_TRTS: EventoDeTRT[] = {j(eventos)};\n\n"
        "/** Pontos facultativos que só alertam (o ato não diz que não haverá expediente). */\n"
        f"export const PONTOS_FACULTATIVOS_TRTS: Record<string, string[]> = {j(pf)};\n\n"
        "export const COBERTURA_TRTS: Record<string, { anos: number[]; fontes: Array<keyof typeof FONTES_TRTS> }> = "
        f"{j(cobertura)};\n"
    )


if __name__ == "__main__":
    SAIDA.write_text(gerar(), encoding="utf-8", newline="\n")
    print(f"{SAIDA.name} gravado")
