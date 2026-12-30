# RATIONE — REVISÃO DOS CENÁRIOS DO PRAZOZERO

> **Gerado por `packages/prazozero/cenarios/oraculo.py`. Não edite este arquivo à mão:** a validação é registrada em `cenarios.json` (campo `validacao`) e este documento é regenerado.
> Cenários: **524** · validados: **408** · pendentes: **116**

## Como revisar

Para cada cenário: refaça a contagem com a lei na mão e confira (1) o **fundamento**, (2) a **data de publicação e o início da contagem** e (3) o **vencimento**. O item *Como foi contado* lista os dias que o cálculo excluiu e por quê; fins de semana e a suspensão de 20/12 a 20/01 vêm agregados.

**Para registrar a validação**, no `cenarios.json` troque, no cenário conferido, `"validacao": {"status": "pendente", "por": null, "em": null}` por `{"status": "validado", "por": "seu nome", "em": "AAAA-MM-DD"}`. Se discordar, anote o motivo no próprio cenário e me avise; o resultado esperado é do oráculo, não é verdade jurídica até você conferir.

**Convenções.** *Modo conservador*: só dias com base verificada (data mais cedo). *Modo completo*: inclui os dias ainda pendentes. *Alternativa*: data que valeria se os dias pendentes fossem confirmados. *Dia do começo*: o dia excluído da contagem (CPC, art. 224, caput).

## O que esta suíte não cobre

- **Indisponibilidade do sistema** (CPC, art. 224, § 1º, parte final): o motor não modela; é preciso o ato do tribunal.
- **Feriados estaduais e municipais**: TJSP, TJMG e TJRJ (2026) têm ato lido e PE, RS e GO têm feriado estadual lido em lei; a tabela estadual dos demais segue pendente e feriado municipal nunca é calculado (CPC, art. 1.003, § 6º).
- **2027 em lotes**: têm o ato de 2027 lido TJSP, TJPR, TJBA, TJDF, TJPE, TJRS, TJMA, TJMS, TJTO, TJAP, TRF4, TST e 19 TRTs (todos menos TRT11, TRT14, TRT20, TRT21 e TRT24); STF só até 30/09/2027 e TJCE só até 31/01/2027, que é até onde vai o ato. Nos demais, 2027 segue sem o ato (só a Lei 5.010, os feriados nacionais e as regras permanentes).
- **2026**: **TJRJ** só até 12/10/2026 e sem selo (informativo oficial; os atos não foram lidos); **TJAL** com selo, mas o recesso de 23/06 a 01/07 dos outros anos (art. 37 da Lei 6.564/2005) e o 28/08 (só em alguns municípios) ficam pendentes. Atos publicados depois da leitura não entram.
- **Prazos criminais nas férias de STF e STJ**: coberto apenas pelo que os comunicados oficiais dizem (seguem o CPP, art. 798); a Portaria GDG 218/2024 do STF não foi lida, só o comunicado.

## Resumo

| Grupo | Cenários |
|---|---|
| Disponibilização no DJe | 5 |
| Feriados nacionais | 11 |
| Contagem básica | 2 |
| Recesso e suspensão de prazos | 8 |
| Prazo em dobro | 7 |
| Ano bissexto | 2 |
| CLT | 4 |
| CPP (prazos criminais) | 15 |
| Tribunais superiores | 1 |
| Dias ainda pendentes de conferência | 65 |
| Calendário verificado (tribunais com ato lido) | 393 |
| Intimação eletrônica | 5 |
| Juizados Especiais | 6 |

## Disponibilização no DJe

### 1. `dje-sexta`

**Disponibilização na sexta: publicação na segunda, contagem na terça**

- **Entrada:** disponibilização no DJe em **13/03/2026 (sexta-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 16/03/2026 (segunda-feira) · **início da contagem:** 17/03/2026 (terça-feira)
- **Vencimento esperado:** **09/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 6 sábados/domingos; 01/04/2026 Semana Santa (quarta); 02/04/2026 Semana Santa (quinta); 03/04/2026 Sexta-feira Santa
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 2. `dje-quinta`

**Disponibilização na quinta: publicação na sexta**

- **Entrada:** disponibilização no DJe em **12/03/2026 (quinta-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 13/03/2026 (sexta-feira) · **início da contagem:** 16/03/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 8 sábados/domingos; 01/04/2026 Semana Santa (quarta); 02/04/2026 Semana Santa (quinta); 03/04/2026 Sexta-feira Santa
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 3. `dje-sabado`

**Disponibilização no sábado: publicação na segunda**

- **Entrada:** disponibilização no DJe em **14/03/2026 (sábado)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 16/03/2026 (segunda-feira) · **início da contagem:** 17/03/2026 (terça-feira)
- **Vencimento esperado:** **23/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 4. `dje-tjsp-exemplo`

**Apelação no TJSP: disponibilização 10/03/2026, 15 dias úteis**

- **Entrada:** disponibilização no DJe em **10/03/2026 (terça-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 11/03/2026 (quarta-feira) · **início da contagem:** 12/03/2026 (quinta-feira)
- **Vencimento esperado:** **01/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 6 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 5. `publicacao-sabado`

**Publicação em sábado: contagem inicia na segunda**

- **Entrada:** publicação em **14/03/2026 (sábado)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 14/03/2026 (sábado) · **início da contagem:** 16/03/2026 (segunda-feira)
- **Vencimento esperado:** **20/03/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 1 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Feriados nacionais

### 6. `dje-vespera-feriado`

**Disponibilização na segunda; terça é Tiradentes: publicação na quarta**

- **Entrada:** disponibilização no DJe em **20/04/2026 (segunda-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 22/04/2026 (quarta-feira) · **início da contagem:** 23/04/2026 (quinta-feira)
- **Vencimento esperado:** **29/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 10.607/2002
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 7. `dje-sexta-antes-feriado`

**Disponibilização na sexta; segunda útil; termo inicial na terça é Tiradentes**

- **Entrada:** disponibilização no DJe em **17/04/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 22/04/2026 (quarta-feira) · **início da contagem:** 23/04/2026 (quinta-feira)
- **Vencimento esperado:** **29/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 10.607/2002
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 8. `vence-antes-feriado`

**Prazo que termina antes do feriado não é afetado**

- **Entrada:** publicação em **09/04/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 09/04/2026 (quinta-feira) · **início da contagem:** 10/04/2026 (sexta-feira)
- **Vencimento esperado:** **16/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 9. `atravessa-tiradentes`

**Prazo atravessa Tiradentes (terça 21/04/2026)**

- **Entrada:** publicação em **14/04/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 14/04/2026 (terça-feira) · **início da contagem:** 15/04/2026 (quarta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJSP: 04-20; 21/04/2026 Tiradentes
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 10.607/2002
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 10. `atravessa-trabalho`

**Prazo atravessa 1º de maio (sexta)**

- **Entrada:** publicação em **29/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 29/04/2026 (quarta-feira) · **início da contagem:** 30/04/2026 (quinta-feira)
- **Vencimento esperado:** **05/05/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/05/2026 Dia do Trabalho
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 10.607/2002
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 11. `atravessa-independencia`

**Prazo atravessa 7 de setembro (segunda)**

- **Entrada:** publicação em **03/09/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 03/09/2026 (quinta-feira) · **início da contagem:** 04/09/2026 (sexta-feira)
- **Vencimento esperado:** **11/09/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/09/2026 Independência
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 10.607/2002
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 12. `atravessa-aparecida`

**Disponibilização 30/09/2026, 15 dias; 12/10 (segunda) não conta**

- **Entrada:** disponibilização no DJe em **30/09/2026 (quarta-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 01/10/2026 (quinta-feira) · **início da contagem:** 02/10/2026 (sexta-feira)
- **Vencimento esperado:** **23/10/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 6 sábados/domingos; 12/10/2026 Nossa Senhora Aparecida
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 6.802/1980
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 13. `finados`

**Prazo atravessa Finados (segunda 02/11/2026)**

- **Entrada:** publicação em **30/10/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 30/10/2026 (sexta-feira) · **início da contagem:** 03/11/2026 (terça-feira)
- **Vencimento esperado:** **04/11/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/11/2026 Finados
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 10.607/2002
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 14. `consciencia-negra-2026`

**Consciência Negra (sexta 20/11/2026) é feriado nacional desde 2024**

- **Entrada:** publicação em **18/11/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 18/11/2026 (quarta-feira) · **início da contagem:** 19/11/2026 (quinta-feira)
- **Vencimento esperado:** **24/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/11/2026 Consciência Negra
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º; Lei 14.759/2023
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 15. `consciencia-negra-2023`

**Em 2023 o 20/11 ainda não era nacional: depende de lei local (pendente)**

- **Entrada:** publicação em **17/11/2023 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 17/11/2023 (sexta-feira) · **início da contagem:** 20/11/2023 (segunda-feira)
- **Vencimento esperado:** **21/11/2023 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 22/11/2023 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Lei 14.759/2023 (vigência a partir de 2024)
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 16. `tjsp-8-dezembro`

**TJSP 2026: 7/12 (suspensão do expediente) e 8/12 (Dia da Justiça) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJSP: 12-07; 08/12/2026 TJSP: 12-08
- **Fundamento:** Provimento CSM 2.813/2025, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Contagem básica

### 17. `um-dia-sexta`

**Prazo de 1 dia com publicação na sexta vence na segunda**

- **Entrada:** publicação em **13/03/2026 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 13/03/2026 (sexta-feira) · **início da contagem:** 16/03/2026 (segunda-feira)
- **Vencimento esperado:** **16/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 18. `um-dia-vespera-feriado`

**Prazo de 1 dia útil com publicação na quinta 30/04: sexta 1º/05 é feriado e vence na segunda 04/05**

- **Entrada:** publicação em **30/04/2026 (quinta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 30/04/2026 (quinta-feira) · **início da contagem:** 04/05/2026 (segunda-feira)
- **Vencimento esperado:** **04/05/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/05/2026 Dia do Trabalho
- **Fundamento:** CPC, art. 219; Lei 662/1949, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Recesso e suspensão de prazos

### 19. `recesso-15d`

**15 dias úteis atravessam o recesso de 20/12 a 20/01**

- **Entrada:** publicação em **15/12/2025 (segunda-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 15/12/2025 (segunda-feira) · **início da contagem:** 16/12/2025 (terça-feira)
- **Vencimento esperado:** **04/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; suspensão de 22 dias (22/12/2025 a 20/01/2026)
- **Fundamento:** CPC, art. 220
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 20. `recesso-5d-sexta`

**Publicação na sexta 19/12/2025: contagem só retoma em 21/01/2026**

- **Entrada:** publicação em **19/12/2025 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 19/12/2025 (sexta-feira) · **início da contagem:** 21/01/2026 (quarta-feira)
- **Vencimento esperado:** **27/01/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 12 sábados/domingos; suspensão de 22 dias (22/12/2025 a 20/01/2026)
- **Fundamento:** CPC, art. 220
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 21. `recesso-virada-ano`

**Publicação em 18/12/2026: virada de ano, retomada em 21/01/2027**

- **Entrada:** publicação em **18/12/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 18/12/2026 (sexta-feira) · **início da contagem:** 21/01/2027 (quinta-feira)
- **Vencimento esperado:** **27/01/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 12 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027)
- **Fundamento:** CPC, art. 220
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 22. `recesso-dje-dentro`

**Disponibilização dentro do recesso: publicação em 21/01/2026**

- **Entrada:** disponibilização no DJe em **22/12/2025 (segunda-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 21/01/2026 (quarta-feira) · **início da contagem:** 22/01/2026 (quinta-feira)
- **Vencimento esperado:** **28/01/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 220 e 224, § 2º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 23. `recesso-borda-20-jan`

**Publicação em 16/01/2026: 19 e 20/01 ainda são recesso**

- **Entrada:** publicação em **16/01/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 16/01/2026 (sexta-feira) · **início da contagem:** 21/01/2026 (quarta-feira)
- **Vencimento esperado:** **23/01/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; suspensão de 2 dias (19/01/2026 a 20/01/2026)
- **Fundamento:** CPC, art. 220
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 24. `recesso-1-dia`

**1 dia útil com publicação em 19/12/2025 vence em 21/01/2026**

- **Entrada:** publicação em **19/12/2025 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 19/12/2025 (sexta-feira) · **início da contagem:** 21/01/2026 (quarta-feira)
- **Vencimento esperado:** **21/01/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 10 sábados/domingos; suspensão de 22 dias (22/12/2025 a 20/01/2026)
- **Fundamento:** CPC, art. 220
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 25. `recesso-desligado`

**Recesso desligado explicitamente (suspensaoRecesso=false)**

- **Entrada:** publicação em **15/12/2025 (segunda-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador · suspensão desligada pelo usuário
- **Publicação / dia do começo:** 15/12/2025 (segunda-feira) · **início da contagem:** 16/12/2025 (terça-feira)
- **Vencimento esperado:** **22/12/2025 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, art. 220 (não aplicado)
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 26. `recesso-pre-dezembro`

**15 dias úteis a partir de 01/12/2025: o 15º dia cai após o recesso**

- **Entrada:** publicação em **01/12/2025 (segunda-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 01/12/2025 (segunda-feira) · **início da contagem:** 02/12/2025 (terça-feira)
- **Vencimento esperado:** **21/01/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; suspensão de 22 dias (22/12/2025 a 20/01/2026)
- **Fundamento:** CPC, art. 220
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Prazo em dobro

### 27. `dobro-30d`

**Fazenda Pública: 15 dias em dobro (30 úteis)**

- **Entrada:** publicação em **02/03/2026 (segunda-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **** · modo conservador · prazo em dobro
- **Publicação / dia do começo:** 02/03/2026 (segunda-feira) · **início da contagem:** 03/03/2026 (terça-feira)
- **Vencimento esperado:** **13/04/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 14/04/2026 (terça-feira)
- **Como foi contado (dias excluídos):** 12 sábados/domingos
- **Fundamento:** CPC, arts. 183 e 219
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 28. `dobro-recesso`

**Prazo em dobro atravessando o recesso**

- **Entrada:** publicação em **10/12/2025 (quarta-feira)** · prazo de **10 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador · prazo em dobro
- **Publicação / dia do começo:** 10/12/2025 (quarta-feira) · **início da contagem:** 11/12/2025 (quinta-feira)
- **Vencimento esperado:** **06/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 16 sábados/domingos; suspensão de 22 dias (22/12/2025 a 20/01/2026)
- **Fundamento:** CPC, arts. 183 e 220
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 29. `dobro-mp-intimacao-pessoal`

**Ministério Público: 15 dias em dobro (30 úteis) a partir da intimação pessoal por carga**

- **Entrada:** ciência pessoal (carga ou audiência) em **10/03/2026 (terça-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador · prazo em dobro
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **27/04/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; 02/04/2026 TJSP: 04-02; 03/04/2026 TJSP: 04-03; 20/04/2026 TJSP: 04-20; 21/04/2026 Tiradentes
- **Fundamento:** CPC, arts. 180 e 183, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 30. `dobro-defensoria-embargos`

**Defensoria Pública: embargos de declaração em dobro (10 úteis)**

- **Entrada:** ciência pessoal (carga ou audiência) em **10/03/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador · prazo em dobro
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **24/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos
- **Fundamento:** CPC, art. 186
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 31. `litisconsorcio-sem-dobro`

**Litisconsortes com advogados distintos: o art. 229 gera aviso e não duplica o prazo**

- **Entrada:** publicação em **10/03/2026 (terça-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador · litisconsortes com advogados distintos (aviso)
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **31/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 6 sábados/domingos
- **Fundamento:** CPC, art. 229 e § 2º (autos eletrônicos)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 32. `stj-dobro-ferias-julho`

**STJ: prazo em dobro (30 úteis) interrompido pelas férias de julho; 10/08 (ponto facultativo no meio do prazo) conta no conservador e 11/08 não conta**

- **Entrada:** publicação em **26/06/2026 (sexta-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador · prazo em dobro
- **Publicação / dia do começo:** 26/06/2026 (sexta-feira) · **início da contagem:** 29/06/2026 (segunda-feira)
- **Vencimento esperado:** **10/09/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/09/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 22 sábados/domingos; suspensão de 22 dias (02/07/2026 a 31/07/2026); 11/08/2026 11 de agosto (Lei 5.010, art. 62, IV); 07/09/2026 Independência
- **Fundamento:** CPC, arts. 183 e 219; LC 35/1979, art. 66, § 1º; Portaria STJ/GDG 1.010/2025
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 33. `dobro-embargos-feriado`

**Fazenda: embargos de declaração em dobro (10 úteis) atravessando Tiradentes**

- **Entrada:** ciência pessoal (carga ou audiência) em **14/04/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador · prazo em dobro
- **Publicação / dia do começo:** 14/04/2026 (terça-feira) · **início da contagem:** 15/04/2026 (quarta-feira)
- **Vencimento esperado:** **30/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 20/04/2026 TJSP: 04-20; 21/04/2026 Tiradentes
- **Fundamento:** CPC, arts. 183 e 1.023
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Ano bissexto

### 34. `bissexto-2024`

**Fevereiro de 2024 (bissexto): 29/02 é dia útil**

- **Entrada:** publicação em **27/02/2024 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 27/02/2024 (terça-feira) · **início da contagem:** 28/02/2024 (quarta-feira)
- **Vencimento esperado:** **05/03/2024 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 35. `bissexto-2028`

**Fevereiro de 2028 (bissexto), Carnaval em 28 e 29/02**

- **Entrada:** publicação em **25/02/2028 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 25/02/2028 (sexta-feira) · **início da contagem:** 28/02/2028 (segunda-feira)
- **Vencimento esperado:** **03/03/2028 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 08/03/2028 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## CLT

### 36. `clt-8d`

**Recurso ordinário na CLT: 8 dias úteis (CLT, art. 895)**

- **Entrada:** publicação em **04/03/2026 (quarta-feira)** · prazo de **8 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 04/03/2026 (quarta-feira) · **início da contagem:** 05/03/2026 (quinta-feira)
- **Vencimento esperado:** **16/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos
- **Fundamento:** CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 37. `clt-recesso-775a`

**CLT: o recesso de 20/12 a 20/01 também suspende os prazos**

- **Entrada:** publicação em **15/12/2025 (segunda-feira)** · prazo de **8 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 15/12/2025 (segunda-feira) · **início da contagem:** 16/12/2025 (terça-feira)
- **Vencimento esperado:** **26/01/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 12 sábados/domingos; suspensão de 22 dias (22/12/2025 a 20/01/2026)
- **Fundamento:** CLT, art. 775-A (Lei 13.545/2017)
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 38. `clt-ed-5d-feriado`

**CLT: embargos de declaração em 5 dias úteis atravessando 7 de setembro**

- **Entrada:** publicação em **03/09/2026 (quinta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 03/09/2026 (quinta-feira) · **início da contagem:** 04/09/2026 (sexta-feira)
- **Vencimento esperado:** **11/09/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/09/2026 Independência
- **Fundamento:** CLT, arts. 775 e 897-A; Lei 662/1949, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 39. `clt-recesso-borda-20-jan`

**CLT: publicação em 16/01/2026; 19 e 20/01 ainda são recesso e a contagem retoma em 21/01**

- **Entrada:** publicação em **16/01/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 16/01/2026 (sexta-feira) · **início da contagem:** 21/01/2026 (quarta-feira)
- **Vencimento esperado:** **23/01/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; suspensão de 2 dias (19/01/2026 a 20/01/2026)
- **Fundamento:** CLT, art. 775-A
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

## CPP (prazos criminais)

### 40. `cpp-5d-domingo`

**CPP: 5 dias corridos terminam no domingo, prorrogado para segunda**

- **Entrada:** publicação em **10/03/2026 (terça-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **16/03/2026 (segunda-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 15/03/2026 vencimento em dia não útil (fim de semana), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, art. 798, caput e § 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 41. `cpp-5d-sabado`

**CPP: 5 dias corridos terminam no sábado, prorrogado para segunda**

- **Entrada:** publicação em **09/03/2026 (segunda-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 09/03/2026 (segunda-feira) · **início da contagem:** 10/03/2026 (terça-feira)
- **Vencimento esperado:** **16/03/2026 (segunda-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 14/03/2026 vencimento em dia não útil (fim de semana), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, art. 798, caput e § 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 42. `cpp-5d-util`

**CPP: 5 dias corridos terminam em dia útil, sem prorrogação**

- **Entrada:** publicação em **04/03/2026 (quarta-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 04/03/2026 (quarta-feira) · **início da contagem:** 05/03/2026 (quinta-feira)
- **Vencimento esperado:** **09/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** CPP, art. 798, caput
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 43. `cpp-feriado`

**CPP: vencimento em Tiradentes, prorrogado para o dia útil seguinte**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 21/04/2026 vencimento em dia não útil (Tiradentes), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, art. 798, § 3º; Lei 10.607/2002
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 44. `cpp-10d`

**CPP: 10 dias corridos atravessando fins de semana**

- **Entrada:** publicação em **02/03/2026 (segunda-feira)** · prazo de **10 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 02/03/2026 (segunda-feira) · **início da contagem:** 03/03/2026 (terça-feira)
- **Vencimento esperado:** **12/03/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** CPP, art. 798, caput
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 45. `cpp-trf3-reu-preso`

**CPP, réu preso no TRF3: sem suspensão (art. 798-A, I); vencimento em 20/12 cai em feriado forense (Lei 5.010, art. 62, I) e vai a 07/01**

- **Entrada:** publicação em **15/12/2026 (terça-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TRF3** · modo conservador · exceção do CPP, art. 798-A (réu preso/Maria da Penha/urgência)
- **Publicação / dia do começo:** 15/12/2026 (terça-feira) · **início da contagem:** 16/12/2026 (quarta-feira)
- **Vencimento esperado:** **07/01/2027 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 20/12/2026 vencimento em dia não útil (fim de semana), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, arts. 798, § 3º, e 798-A, I; Lei 5.010/1966, art. 62, I
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 46. `cpp-tjsp-reu-preso`

**CPP, réu preso no TJSP: sem suspensão; vence no domingo 20/12 e, com 21/12/2026 a 06/01/2027 em recesso sem expediente, vai a 07/01/2027**

- **Entrada:** publicação em **15/12/2026 (terça-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador · exceção do CPP, art. 798-A (réu preso/Maria da Penha/urgência)
- **Publicação / dia do começo:** 15/12/2026 (terça-feira) · **início da contagem:** 16/12/2026 (quarta-feira)
- **Vencimento esperado:** **07/01/2027 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 20/12/2026 vencimento em dia não útil (fim de semana), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, arts. 798, § 3º, e 798-A, I
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 47. `cpp-recesso-suspende`

**CPP: prazo de 5 dias que atravessa 20/12 fica suspenso até 20/01 e retoma em 21/01**

- **Entrada:** publicação em **15/12/2026 (terça-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 15/12/2026 (terça-feira) · **início da contagem:** 16/12/2026 (quarta-feira)
- **Vencimento esperado:** **21/01/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** suspensão de 32 dias (20/12/2026 a 20/01/2027)
- **Fundamento:** CPP, art. 798-A (Lei 14.365/2022)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 48. `cpp-recesso-10d`

**CPP: publicação em 19/12/2025, 10 dias corridos contados só depois de 20/01**

- **Entrada:** publicação em **19/12/2025 (sexta-feira)** · prazo de **10 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 19/12/2025 (sexta-feira) · **início da contagem:** 21/01/2026 (quarta-feira)
- **Vencimento esperado:** **30/01/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** suspensão de 32 dias (20/12/2025 a 20/01/2026)
- **Fundamento:** CPP, art. 798-A (Lei 14.365/2022)
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 49. `cpp-recesso-trf3`

**CPP no TRF3: suspensão até 20/01; a retomada em 21/01 é dia útil, sem prorrogação**

- **Entrada:** publicação em **15/12/2026 (terça-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 15/12/2026 (terça-feira) · **início da contagem:** 16/12/2026 (quarta-feira)
- **Vencimento esperado:** **21/01/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** suspensão de 32 dias (20/12/2026 a 20/01/2027)
- **Fundamento:** CPP, art. 798-A; Lei 5.010/1966, art. 62, I
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 50. `cpp-stj-ferias-julho`

**CPP no STJ: as férias de julho não suspendem prazo criminal; vencimento em domingo vai à segunda 06/07**

- **Entrada:** publicação em **30/06/2026 (terça-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 30/06/2026 (terça-feira) · **início da contagem:** 01/07/2026 (quarta-feira)
- **Vencimento esperado:** **06/07/2026 (segunda-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 05/07/2026 vencimento em dia não útil (fim de semana), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, art. 798, caput e § 3º; Portaria STJ/GP 280/2023
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 51. `cpp-stf-ferias-janeiro`

**CPP no STF: depois de 20/01 o prazo criminal corre mesmo nas férias de janeiro**

- **Entrada:** publicação em **22/01/2026 (quinta-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 22/01/2026 (quinta-feira) · **início da contagem:** 23/01/2026 (sexta-feira)
- **Vencimento esperado:** **27/01/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** CPP, arts. 798, caput, e 798-A; RISTF, art. 105; comunicado do STF (Portaria GDG 218/2024)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 52. `cpp-stj-recesso-798a`

**CPP no STJ: suspenso até 20/01 (não até 31/01); retoma em 21/01 e o vencimento de domingo vai à segunda**

- **Entrada:** publicação em **19/12/2025 (sexta-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 19/12/2025 (sexta-feira) · **início da contagem:** 21/01/2026 (quarta-feira)
- **Vencimento esperado:** **26/01/2026 (segunda-feira)** · prorrogado
- **Como foi contado (dias excluídos):** suspensão de 32 dias (20/12/2025 a 20/01/2026); 25/01/2026 vencimento em dia não útil (fim de semana), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, art. 798-A; Portaria STJ/GP 584/2022
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 53. `cpp-8d-sabado`

**CPP: 8 dias corridos vencem no sábado 14/03 e vão para a segunda 16/03**

- **Entrada:** publicação em **06/03/2026 (sexta-feira)** · prazo de **8 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 06/03/2026 (sexta-feira) · **início da contagem:** 07/03/2026 (sábado)
- **Vencimento esperado:** **16/03/2026 (segunda-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 14/03/2026 vencimento em dia não útil (fim de semana), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, art. 798, caput e § 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 54. `cpp-vence-aparecida`

**CPP: 3 dias corridos vencem em 12/10 (segunda, feriado) e vão para 13/10**

- **Entrada:** publicação em **09/10/2026 (sexta-feira)** · prazo de **3 dias** (CPP, dias corridos) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 09/10/2026 (sexta-feira) · **início da contagem:** 10/10/2026 (sábado)
- **Vencimento esperado:** **13/10/2026 (terça-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 12/10/2026 vencimento em dia não útil (Nossa Senhora Aparecida), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** CPP, art. 798, § 3º; Lei 6.802/1980, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Tribunais superiores

### 55. `stf-sem-uf`

**STF (sem UF): calendário 2026 verificado**

- **Entrada:** disponibilização no DJe em **03/09/2026 (quinta-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 04/09/2026 (sexta-feira) · **início da contagem:** 08/09/2026 (terça-feira)
- **Vencimento esperado:** **28/09/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 8 sábados/domingos; 07/09/2026 Independência
- **Fundamento:** Calendário oficial do STF 2026 (Portaria GDG/STF 189/2025); CPC, arts. 219 e 224, §§ 2º e 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Dias ainda pendentes de conferência

### 56. `carnaval-2026-conservador`

**Carnaval 2026 ignorado no modo conservador (data mais cedo)**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 16/02/2026 (segunda-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 25/02/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 57. `carnaval-2026-completo`

**Carnaval 2026 considerado; Quarta de Cinzas protrai o dia do começo**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **** · modo completo
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 Quarta-feira de Cinzas (expediente parcial): protrai o dia do começo
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 58. `cinzas-meio-conservador`

**Quarta de Cinzas no meio do prazo (conservador)**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **19/02/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/02/2026 (segunda-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 59. `cinzas-meio-completo`

**Quarta de Cinzas no meio do prazo conta normalmente**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **** · modo completo
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça)
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 60. `cinzas-vencimento-conservador`

**Prazo de 4 dias; sem Carnaval vence na segunda 16/02**

- **Entrada:** publicação em **10/02/2026 (terça-feira)** · prazo de **4 dias** (CPC, dias úteis) · tribunal **** · modo conservador
- **Publicação / dia do começo:** 10/02/2026 (terça-feira) · **início da contagem:** 11/02/2026 (quarta-feira)
- **Vencimento esperado:** **16/02/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 19/02/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 61. `cinzas-vencimento-completo`

**Prazo de 4 dias; vencimento cairia na Quarta de Cinzas e é protraído**

- **Entrada:** publicação em **10/02/2026 (terça-feira)** · prazo de **4 dias** (CPC, dias úteis) · tribunal **** · modo completo
- **Publicação / dia do começo:** 10/02/2026 (terça-feira) · **início da contagem:** 11/02/2026 (quarta-feira)
- **Vencimento esperado:** **19/02/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 Quarta-feira de Cinzas (expediente parcial): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 62. `carnaval-2028-completo`

**Carnaval 2028 em 28 e 29/02 (bissexto), Cinzas em 01/03**

- **Entrada:** publicação em **25/02/2028 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo completo
- **Publicação / dia do começo:** 25/02/2028 (sexta-feira) · **início da contagem:** 02/03/2028 (quinta-feira)
- **Vencimento esperado:** **08/03/2028 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 28/02/2028 Carnaval (segunda); 29/02/2028 Carnaval (terça); 01/03/2028 Quarta-feira de Cinzas (expediente parcial): protrai o dia do começo
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 63. `corpus-christi-conservador`

**Corpus Christi 2026 (04/06) ignorado no modo conservador**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 10/06/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 64. `corpus-christi-completo`

**Corpus Christi 2026 considerado**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **** · modo completo
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 65. `sexta-santa-conservador`

**Sexta-feira Santa 2026 (03/04) ignorada no modo conservador**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 02/04/2026 (quinta-feira)
- **Vencimento esperado:** **06/04/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 07/04/2026 (terça-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; Lei 9.093/1995, art. 2º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 66. `sexta-santa-completo`

**Sexta-feira Santa 2026 considerada (TJSP)**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **** · modo completo
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 02/04/2026 (quinta-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 03/04/2026 Sexta-feira Santa
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; Lei 9.093/1995, art. 2º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 67. `onze-agosto-tjsp-completo`

**11 de agosto não é feriado forense no TJSP**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo completo
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **12/08/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 68. `sp-9-julho-conservador`

**TJSP 2029 (sem provimento publicado): 9 de julho ignorado no modo conservador**

- **Entrada:** publicação em **06/07/2029 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 06/07/2029 (sexta-feira) · **início da contagem:** 09/07/2029 (segunda-feira)
- **Vencimento esperado:** **13/07/2029 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 16/07/2029 (segunda-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; lei estadual a conferir
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 69. `sp-9-julho-completo`

**TJSP 2029 (sem provimento publicado): 9 de julho considerado no modo completo**

- **Entrada:** publicação em **06/07/2029 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo completo
- **Publicação / dia do começo:** 06/07/2029 (sexta-feira) · **início da contagem:** 10/07/2029 (terça-feira)
- **Vencimento esperado:** **16/07/2029 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 09/07/2029 Revolução Constitucionalista de 1932 (estadual, pendente)
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; lei estadual a conferir
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 70. `consciencia-negra-2023-completo`

**20/11/2023 considerado (lei local, pendente)**

- **Entrada:** publicação em **17/11/2023 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJSP** · modo completo
- **Publicação / dia do começo:** 17/11/2023 (sexta-feira) · **início da contagem:** 21/11/2023 (terça-feira)
- **Vencimento esperado:** **22/11/2023 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/11/2023 Consciência Negra
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 71. `dobro-sexta-santa-completo`

**Prazo em dobro com Sexta-feira Santa considerada**

- **Entrada:** publicação em **02/03/2026 (segunda-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **** · modo completo · prazo em dobro
- **Publicação / dia do começo:** 02/03/2026 (segunda-feira) · **início da contagem:** 03/03/2026 (terça-feira)
- **Vencimento esperado:** **14/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 12 sábados/domingos; 03/04/2026 Sexta-feira Santa
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 72. `cpp-sexta-santa-completo`

**CPP: vencimento na Sexta-feira Santa (completo) é prorrogado**

- **Entrada:** publicação em **30/03/2026 (segunda-feira)** · prazo de **4 dias** (CPP, dias corridos) · tribunal **** · modo completo
- **Publicação / dia do começo:** 30/03/2026 (segunda-feira) · **início da contagem:** 31/03/2026 (terça-feira)
- **Vencimento esperado:** **06/04/2026 (segunda-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 03/04/2026 vencimento em dia não útil (Sexta-feira Santa), prorrogado (CPP, art. 798, § 3º)
- **Fundamento:** Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar; CPP, art. 798, § 3º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 73. `tjmg-corpus-christi-comarca`

**TJMG: 4 e 5/06 dependem da comarca (feriado municipal em Belo Horizonte e em outras): pendente**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMG** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **05/06/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria Conjunta 1.764/PR/2026 (TJMG), art. 1º, IV; Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 74. `tjes-penha-pendente`

**TJES: Nossa Senhora da Penha (segunda após a oitava da Páscoa, Lei ES 11.010/2019, texto não lido): só data alternativa**

- **Entrada:** publicação em **02/04/2027 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJES** · modo conservador
- **Publicação / dia do começo:** 02/04/2027 (sexta-feira) · **início da contagem:** 05/04/2027 (segunda-feira)
- **Vencimento esperado:** **07/04/2027 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 08/04/2027 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Lei 9.093/1995, art. 1º, II; CPC, art. 216; Dia pendente de conferência (METODO_CALENDARIO_FORENSE.md); ato do tribunal a confirmar
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 75. `tjrs-2026-corpus-christi-conservador`

**TJRS: Corpus Christi (04/06/2026) é feriado municipal de Porto Alegre; ignorado no modo conservador**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJRS** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 10/06/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Ato 05/2025 do Órgão Especial do TJRS (lido em 10/10/2026); CPC, arts. 219 e 224 (asterisco: feriado municipal)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 76. `tjrs-2026-corpus-christi-completo`

**TJRS: Corpus Christi (04/06/2026) considerado no modo completo**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJRS** · modo completo
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJRS: Corpus Christi (feriado municipal de Porto Alegre; depende da comarca)
- **Fundamento:** Ato 05/2025 do Órgão Especial do TJRS (lido em 10/10/2026); CPC, arts. 219 e 224 (asterisco: feriado municipal)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 77. `tjce-2026-fortaleza-13-abril-conservador`

**TJCE: 13/04/2026 (ponto facultativo só na Comarca de Fortaleza) ignorado no modo conservador**

- **Entrada:** publicação em **09/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 09/04/2026 (quinta-feira) · **início da contagem:** 10/04/2026 (sexta-feira)
- **Vencimento esperado:** **14/04/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 15/04/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Portaria TJCE 727/2026, art. 1º; depende da comarca; CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 78. `tjce-2026-fortaleza-13-abril-completo`

**TJCE: 13/04/2026 considerado no modo completo**

- **Entrada:** publicação em **09/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJCE** · modo completo
- **Publicação / dia do começo:** 09/04/2026 (quinta-feira) · **início da contagem:** 10/04/2026 (sexta-feira)
- **Vencimento esperado:** **15/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 13/04/2026 TJCE: ponto facultativo só na Comarca de Fortaleza (Portaria 727/2026)
- **Fundamento:** Portaria TJCE 727/2026, art. 1º; depende da comarca; CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 79. `tjes-2026-ponto-facultativo-20-abril`

**TJES 2026: 20/04 é ponto facultativo (alerta); 21/04 (Tiradentes) não conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJES** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/04/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Ato Normativo TJES 176/2026, Anexo Único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 80. `tjes-2026-dia-servidor`

**TJES 2026: o Dia do Servidor foi transferido para 30/10 como ponto facultativo (alerta); 28/10 conta; Finados (02/11) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJES** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 03/11/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Ato Normativo TJES 176/2026, Anexo Único (lido em 10/10/2026); CPC, arts. 219 e 224; considerandos do Ato 176/2026
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 81. `tjes-2026-dia-da-justica`

**TJES 2026: 07/12 é ponto facultativo (alerta); 08/12 (Dia da Justiça) não conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJES** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/12/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 TJES: Ato Normativo 176/2026
- **Fundamento:** Ato Normativo TJES 176/2026, Anexo Único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 82. `trf1-2026-ponto-facultativo-20-abril`

**TRF1 2026: 20/04 é ponto facultativo (alerta, o ato só o divulga); 21/04 (Tiradentes) não conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF1** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/04/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Portaria Presi 5/2026 do TRF1 (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 83. `trf1-2026-corpus-christi`

**TRF1 2026: 04/06 (Corpus Christi) e 05/06 são pontos facultativos (alerta)**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF1** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **05/06/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria Presi 5/2026 do TRF1 (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 84. `trf5-2026-sao-joao`

**TRF5 2026: 23/06 (ponto facultativo sem expediente) não conta; 24/06 (São João, feriado municipal do Recife) só alerta**

- **Entrada:** publicação em **22/06/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF5** · modo conservador
- **Publicação / dia do começo:** 22/06/2026 (segunda-feira) · **início da contagem:** 24/06/2026 (quarta-feira)
- **Vencimento esperado:** **26/06/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 29/06/2026 (segunda-feira)
- **Como foi contado (dias excluídos):** 23/06/2026 TRF5: Ato 219/2026
- **Fundamento:** Ato 219/2026 da Presidência do TRF5 (lido em 12/10/2026); CPC, arts. 219 e 224; CPC, art. 1.003, § 6º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 85. `trf5-2026-dia-servidor`

**TRF5 2026: Dia do Servidor (28/10, transferido para 30/10 pelo Ato 498/2026, não lido) só alerta**

- **Entrada:** publicação em **26/10/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF5** · modo conservador
- **Publicação / dia do começo:** 26/10/2026 (segunda-feira) · **início da contagem:** 27/10/2026 (terça-feira)
- **Vencimento esperado:** **29/10/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 03/11/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Ato 219/2026 da Presidência do TRF5 (lido em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 86. `trf6-2026-corpus-christi`

**TRF6 2026: 04/06 (Corpus Christi, listado como feriado) não conta e 05/06 é ponto facultativo (alerta)**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF6** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 05/06/2026 (sexta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 10/06/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TRF6: ponto facultativo / feriado do ato
- **Fundamento:** Portaria Presi 1/2026 do TRF6 (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 87. `tjma-2026-carnaval`

**TJMA 2026: 16 e 17/02 (Carnaval) não contam e 18/02 (Cinzas, ponto facultativo) só alerta**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 24/02/2026 (terça-feira)
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJMA: Resolução-GP 131/2025; 17/02/2026 TJMA: Resolução-GP 131/2025
- **Fundamento:** Resolução-GP TJMA 131/2025, arts. 1º e 3º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 88. `tjma-2026-semana-santa`

**TJMA 2026: 01/04 (ponto facultativo) só alerta; 02/04 e 03/04 não contam**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 01/04/2026 (quarta-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 08/04/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJMA: Resolução-GP 131/2025; 03/04/2026 TJMA: Resolução-GP 131/2025
- **Fundamento:** Resolução-GP TJMA 131/2025, arts. 1º e 3º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 89. `tjma-2026-corpus-christi`

**TJMA 2026: 04/06 (Corpus Christi) não conta e 05/06 (ponto facultativo) só alerta**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **08/06/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJMA: Resolução-GP 131/2025
- **Fundamento:** Resolução-GP TJMA 131/2025, arts. 1º e 3º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 90. `tjms-2026-carnaval`

**TJMS 2026: 16 e 17/02 (Carnaval) não contam e 18/02 (Cinzas, sem efeito dito) só alerta**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **4 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/02/2026 (segunda-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJMS: página de feriados forenses 2026; 17/02/2026 TJMS: página de feriados forenses 2026
- **Fundamento:** Página de feriados forenses do TJMS 2026 (Portaria 983/2025, não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 91. `tjms-2026-ponto-facultativo-20-abril`

**TJMS 2026: 20/04 é ponto facultativo (alerta); 21/04 (Tiradentes) não conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/04/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Página de feriados forenses do TJMS 2026 (Portaria 983/2025, não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 92. `tjms-2026-corpus-christi`

**TJMS 2026: 04/06 (Corpus Christi) não conta e 05/06 (ponto facultativo) só alerta**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **08/06/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJMS: página de feriados forenses 2026
- **Fundamento:** Página de feriados forenses do TJMS 2026 (Portaria 983/2025, não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 93. `tjms-2026-dia-do-advogado`

**TJMS 2026: 10/08 (ponto facultativo) só alerta e 11/08 (Cursos Jurídicos) não conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 14/08/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/08/2026 TJMS: página de feriados forenses 2026
- **Fundamento:** Página de feriados forenses do TJMS 2026 (Portaria 983/2025, não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 94. `tjms-2026-dia-da-justica`

**TJMS 2026: 07/12 (ponto facultativo) só alerta e 08/12 (Dia da Justiça) não conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/12/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 TJMS: página de feriados forenses 2026
- **Fundamento:** Página de feriados forenses do TJMS 2026 (Portaria 983/2025, não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 95. `tjpb-2026-carnaval`

**TJPB 2026: 16 e 17/02 (Carnaval, ponto facultativo) só alertam e 18/02 (Cinzas, sem rótulo de ponto facultativo) não conta**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **17/02/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 20/02/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 96. `tjpb-2026-semana-santa`

**TJPB 2026: 01/04 (expediente até 13h) protrai, 02/04 (ponto facultativo) só alerta e 03/04 não conta**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 02/04/2026 (quinta-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 08/04/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJPB: expediente das 7h às 13h: protrai o dia do começo; 03/04/2026 TJPB: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 97. `tjpb-2026-ponto-facultativo-20-abril`

**TJPB 2026: 20/04 é ponto facultativo compensado (alerta); 21/04 (Tiradentes) não conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/04/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 98. `tjpb-2026-corpus-christi`

**TJPB 2026: 04/06 (Corpus Christi) e 05/06 são pontos facultativos (alerta)**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **05/06/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 99. `tjpb-2026-sao-joao`

**TJPB 2026: 22, 23 e 24/06 (São João) são pontos facultativos (alerta)**

- **Entrada:** publicação em **19/06/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 19/06/2026 (sexta-feira) · **início da contagem:** 22/06/2026 (segunda-feira)
- **Vencimento esperado:** **24/06/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 29/06/2026 (segunda-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 100. `tjpb-2026-dia-do-advogado`

**TJPB 2026: 10/08 (ponto facultativo compensado) só alerta e 11/08 (Cursos Jurídicos) não conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 14/08/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/08/2026 TJPB: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 101. `tjpb-2026-dia-da-justica`

**TJPB 2026: 07/12 (ponto facultativo compensado) só alerta e 08/12 (Dia da Justiça) não conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/12/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 TJPB: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 102. `tjrn-2026-ponto-facultativo-20-abril`

**TJRN 2026: 20/04 (só cita o Decreto estadual 35.209/2025) é alerta; 21/04 (Tiradentes) não conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/04/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 103. `tjrn-2026-corpus-christi`

**TJRN 2026: 04/06 (Corpus Christi, ponto facultativo) e 05/06 só alertam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **05/06/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 104. `tjrn-2026-sao-pedro`

**TJRN 2026: 29/06 (Dia de São Pedro, sem fundamento citado) só alerta**

- **Entrada:** publicação em **25/06/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 25/06/2026 (quinta-feira) · **início da contagem:** 26/06/2026 (sexta-feira)
- **Vencimento esperado:** **30/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 01/07/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 105. `tjac-2026-corpus-christi`

**TJAC 2026: 04/06 (Corpus Christi, ponto facultativo estadual) só alerta**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **05/06/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 08/06/2026 (segunda-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 106. `tjac-2026-revolucao-acreana`

**TJAC 2026: 06/08 (Início da Revolução Acreana, ponto facultativo estadual) só alerta**

- **Entrada:** publicação em **04/08/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 04/08/2026 (terça-feira) · **início da contagem:** 05/08/2026 (quarta-feira)
- **Vencimento esperado:** **07/08/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 10/08/2026 (segunda-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 107. `tjap-2026-corpus-christi`

**TJAP 2026: 04/06 (Corpus Christi, ponto facultativo) só alerta e 05/06 (expediente suspenso) não conta**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **08/06/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 05/06/2026 TJAP: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 108. `tjap-2026-dia-servidor`

**TJAP 2026: 30/10 (Dia do Servidor, ponto facultativo na legenda) só alerta; 28/10 conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 03/11/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 109. `tjap-2026-dia-do-evangelico`

**TJAP 2026: 30/11 (Dia do Evangélico, ponto facultativo) só alerta**

- **Entrada:** publicação em **26/11/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 26/11/2026 (quinta-feira) · **início da contagem:** 27/11/2026 (sexta-feira)
- **Vencimento esperado:** **01/12/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 02/12/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 110. `tjto-2026-ponto-facultativo-20-abril`

**TJTO 2026: 20/04 (ponto facultativo) só alerta; 21/04 (Tiradentes) não conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 23/04/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 111. `tjto-2026-corpus-christi`

**TJTO 2026: 04/06 (Corpus Christi, ponto facultativo) e 05/06 só alertam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **05/06/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 09/06/2026 (terça-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 112. `tjto-2026-dia-do-advogado`

**TJTO 2026: 10/08 (ponto facultativo) só alerta e 11/08 (Cursos Jurídicos) não conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 14/08/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/08/2026 TJTO: Portaria 3741/2025 (notícia oficial)
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 113. `tjse-2026-dia-da-justica`

**TJSE 2026: 07/12 (ponto facultativo) só alerta e 08/12 (Dia da Justiça) não conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/12/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 TJSE: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 114. `tjse-2026-dia-do-ministerio-publico`

**TJSE 2026: 14/12 (Dia do Ministério Público) só alerta**

- **Entrada:** publicação em **11/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 11/12/2026 (sexta-feira) · **início da contagem:** 14/12/2026 (segunda-feira)
- **Vencimento esperado:** **16/12/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 17/12/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 115. `tjpr-2027-recesso-alerta`

**TJPR, réu preso: vence em 04/01/2027; o recesso até 06/01 (Resolução 575/2026, só pelo comunicado oficial) apenas alerta**

- **Entrada:** publicação em **30/12/2026 (quarta-feira)** · prazo de **5 dias** (CPP, dias corridos) · tribunal **TJPR** · modo conservador · exceção do CPP, art. 798-A (réu preso/Maria da Penha/urgência)
- **Publicação / dia do começo:** 30/12/2026 (quarta-feira) · **início da contagem:** 31/12/2026 (quinta-feira)
- **Vencimento esperado:** **04/01/2027 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 07/01/2027 (quinta-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Resolução TJPR 575/2026 (comunicado oficial); CPP, arts. 798, § 3º, e 798-A, I
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 116. `tjdf-2027-corpus-christi`

**TJDFT 2027: 27/05 (Corpus Christi, feriado) não conta e 28/05 (ponto facultativo) só alerta. Confirmar: em 2026 os pontos facultativos contavam; a portaria de 2027 suspende o expediente só no feriado**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 28/05/2027 (sexta-feira)
- **Vencimento esperado:** **28/05/2027 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 31/05/2027 (segunda-feira)
- **Como foi contado (dias excluídos):** 27/05/2027 TJDF: sem expediente (Portaria Conjunta 85/2026)
- **Fundamento:** Portaria Conjunta TJDFT 85/2026, arts. 2º, 4º e 5º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 117. `tjdf-2027-dia-do-servidor`

**TJDFT 2027: 29/10 (ponto facultativo) só alerta; 01/11 (feriado forense) e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 04/11/2027 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/11/2027 TJDF: sem expediente (Portaria Conjunta 85/2026); 02/11/2027 Finados
- **Fundamento:** Portaria Conjunta TJDFT 85/2026, arts. 2º, 4º e 5º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 118. `tjce-2027-fevereiro`

**TJCE: prazo que passa de 31/01/2027, fim da portaria: sem selo; Carnaval e Cinzas de 2027 só alertam**

- **Entrada:** publicação em **18/12/2026 (sexta-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 18/12/2026 (sexta-feira) · **início da contagem:** 21/01/2027 (quinta-feira)
- **Vencimento esperado:** **10/02/2027 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 12/02/2027 (sexta-feira)
- **Como foi contado (dias excluídos):** 16 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027)
- **Fundamento:** Portaria TJCE 2924/2025, art. 1º e Anexo Único (janeiro de 2026 a janeiro de 2027); CPC, arts. 219 e 220
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 119. `trf2-2027-cinzas-alerta`

**TRF2 2027 (ato do Tribunal não localizado): 08 e 09/02 não contam pela Lei 5.010; 10/02 (Cinzas), sem expediente nas Seções do RJ e do ES, só alerta; sem selo**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TRF2** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 10/02/2027 (quarta-feira)
- **Vencimento esperado:** **10/02/2027 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/02/2027 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval (segunda); 09/02/2027 Carnaval (terça)
- **Fundamento:** Portarias PRES/TRF2 603 e 604/2026, art. 1º (lidas em 29/12/2026); Lei 5.010/1966, art. 62, III
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 120. `tjto-2027-corpus-christi`

**TJTO 2027: 27/05 (Corpus Christi) não conta e 28/05 (ponto facultativo) só alerta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 28/05/2027 (sexta-feira)
- **Vencimento esperado:** **28/05/2027 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 31/05/2027 (segunda-feira)
- **Como foi contado (dias excluídos):** 27/05/2027 TJTO: sem expediente (Portaria 3474/2026)
- **Fundamento:** Portaria TJTO 3474/2026, arts. 1º a 3º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

## Calendário verificado (tribunais com ato lido)

### 121. `stj-semana-santa-2026`

**STJ: Quarta, Quinta e Sexta Santas de 2026 não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 Semana Santa (quinta); 03/04/2026 Sexta-feira Santa
- **Fundamento:** Portaria STJ/GDG 1.010/2025, art. 1º, IV; Lei 5.010/1966, art. 62, II
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 122. `trf3-semana-santa-2026`

**TRF3: Semana Santa é feriado forense pela Lei 5.010 (Justiça Federal)**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 Semana Santa (quinta); 03/04/2026 Sexta-feira Santa
- **Fundamento:** Lei 5.010/1966, art. 62, II
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 123. `tst-semana-santa-conservador`

**TST: Quarta, Quinta e Sexta Santas de 2026 (1 a 3/04) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 Semana Santa (quinta); 03/04/2026 Sexta-feira Santa
- **Fundamento:** Ato Conjunto TST.CSJT.GP 61/2025, com o anexo republicado pelo Ato Conjunto TST.CSJT.GP 5/2026 (lido em 28/10/2026); Lei 5.010/1966, art. 62, II
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 124. `tst-corpus-christi-2026`

**TST: 04/06 (Corpus Christi) e 05/06 são pontos facultativos no meio do prazo: contam no modo conservador; a alternativa não os conta**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/06/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Ato Conjunto TST.CSJT.GP 61/2025, com o anexo republicado pelo Ato Conjunto TST.CSJT.GP 5/2026 (lido em 28/10/2026)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 125. `tst-onze-agosto-2026`

**TST: 10/08 (ponto facultativo) e 11/08 (Lei 5.010, art. 62, IV) não contam no começo e no fim do prazo**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo; 11/08/2026 11 de agosto (Lei 5.010, art. 62, IV)
- **Fundamento:** Ato Conjunto TST.CSJT.GP 61/2025, com o anexo republicado pelo Ato Conjunto TST.CSJT.GP 5/2026 (lido em 28/10/2026)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 126. `tst-ponto-facultativo-30-out`

**TST: 30/10/2026 (transferência do ponto facultativo do Dia do Servidor) e Finados (02/11) não contam**

- **Entrada:** publicação em **28/10/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 28/10/2026 (quarta-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo; 02/11/2026 Finados
- **Fundamento:** Ato Conjunto TST.CSJT.GP 61/2025, com o anexo republicado pelo Ato Conjunto TST.CSJT.GP 5/2026 (lido em 28/10/2026)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 127. `tst-clt-cinzas-2026`

**TST (CLT): Carnaval e Quarta-feira de Cinzas (até as 14h) protraem o começo do prazo de 8 dias**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **8 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **02/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 6 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 Quarta-feira de Cinzas (ponto facultativo até as 14h): protrai o dia do começo
- **Fundamento:** Ato Conjunto TST.CSJT.GP 61/2025, com o anexo republicado pelo Ato Conjunto TST.CSJT.GP 5/2026 (lido em 28/10/2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 128. `stj-onze-agosto-2026`

**STJ: 10/08 (ponto facultativo) e 11/08 (Lei 5.010, art. 62, IV) não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo; 11/08/2026 11 de agosto (Lei 5.010, art. 62, IV)
- **Fundamento:** Portaria STJ/GDG 1.010/2025, art. 1º, X e XI
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 129. `stj-corpus-christi-2026`

**STJ: 04/06 (Corpus Christi) e 05/06 são pontos facultativos no meio do prazo: contam no modo conservador; a alternativa não os conta**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/06/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Portaria STJ/GDG 1.010/2025, art. 1º, VIII e IX
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 130. `stf-corpus-christi-2026`

**STF: 04/06 (Corpus Christi) e 05/06 são pontos facultativos no meio do prazo: contam no modo conservador; a alternativa não os conta**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/06/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Calendário oficial do STF 2026 (Portaria GDG/STF 189/2025)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 131. `stj-cinzas-comeco-2026`

**STJ: Carnaval e Quarta de Cinzas (até 14h) protraem o dia do começo**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 Quarta-feira de Cinzas (ponto facultativo até as 14h): protrai o dia do começo
- **Fundamento:** Portaria STJ/GDG 1.010/2025, art. 1º, II e III; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 132. `stf-ponto-facultativo-30-out`

**STF: 30/10/2026 (transferência do Dia do Servidor) e Finados não contam**

- **Entrada:** publicação em **28/10/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 28/10/2026 (quarta-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo; 02/11/2026 Finados
- **Fundamento:** Calendário oficial do STF 2026 (Portaria GDG/STF 189/2025)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 133. `stj-ferias-julho-5d`

**STJ: prazos suspensos de 2 a 31 de julho; retoma em 03/08**

- **Entrada:** publicação em **30/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 30/06/2026 (terça-feira) · **início da contagem:** 01/07/2026 (quarta-feira)
- **Vencimento esperado:** **06/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 10 sábados/domingos; suspensão de 22 dias (02/07/2026 a 31/07/2026)
- **Fundamento:** LC 35/1979, art. 66, § 1º; RISTJ, arts. 81 e 106; Portaria STJ/GP 455/2026
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 134. `stj-ferias-julho-8d`

**STJ: após as férias de julho, 10/08 (ponto facultativo no meio do prazo) conta no modo conservador e 11/08 não conta; a alternativa não conta o 10/08**

- **Entrada:** publicação em **30/06/2026 (terça-feira)** · prazo de **8 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 30/06/2026 (terça-feira) · **início da contagem:** 01/07/2026 (quarta-feira)
- **Vencimento esperado:** **12/08/2026 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 13/08/2026 (quinta-feira)
- **Como foi contado (dias excluídos):** 12 sábados/domingos; suspensão de 22 dias (02/07/2026 a 31/07/2026); 11/08/2026 11 de agosto (Lei 5.010, art. 62, IV)
- **Fundamento:** LC 35/1979, art. 66, § 1º; Portaria STJ/GDG 1.010/2025
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 135. `stf-ferias-julho-5d`

**STF: prazos não correm nas férias de julho**

- **Entrada:** publicação em **30/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 30/06/2026 (terça-feira) · **início da contagem:** 01/07/2026 (quarta-feira)
- **Vencimento esperado:** **06/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 10 sábados/domingos; suspensão de 22 dias (02/07/2026 a 31/07/2026)
- **Fundamento:** LC 35/1979, art. 66, § 1º; RISTF, arts. 78 e 105
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 136. `tjsp-sem-ferias-julho`

**TJSP não tem férias coletivas em julho (contraste com STJ/STF)**

- **Entrada:** publicação em **30/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 30/06/2026 (terça-feira) · **início da contagem:** 01/07/2026 (quarta-feira)
- **Vencimento esperado:** **07/07/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CF, art. 93, XII (vedadas férias coletivas em 2º grau)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 137. `stj-recesso-ate-31-jan`

**STJ: prazos suspensos de 20/12 a 31/01 (não a 20/01) e Cinzas protrai o vencimento**

- **Entrada:** publicação em **15/12/2025 (segunda-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 15/12/2025 (segunda-feira) · **início da contagem:** 16/12/2025 (terça-feira)
- **Vencimento esperado:** **19/02/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 18 sábados/domingos; suspensão de 30 dias (22/12/2025 a 30/01/2026); 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 Quarta-feira de Cinzas (ponto facultativo até as 14h): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** LC 35/1979, art. 66, § 1º; RISTJ, arts. 81 e 106; Portaria STJ/GP 941/2025
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 138. `stf-recesso-ate-31-jan`

**STF: prazos não correm de 20/12 a 31/01**

- **Entrada:** publicação em **19/12/2025 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 19/12/2025 (sexta-feira) · **início da contagem:** 02/02/2026 (segunda-feira)
- **Vencimento esperado:** **03/02/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; suspensão de 30 dias (22/12/2025 a 30/01/2026)
- **Fundamento:** RISTF, arts. 78 e 105; LC 35/1979, art. 66, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 139. `stf-dje-ferias-janeiro`

**STF: disponibilização em 30/01/2026 (férias); publicação só em 02/02 e contagem a partir de 03/02**

- **Entrada:** disponibilização no DJe em **30/01/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 02/02/2026 (segunda-feira) · **início da contagem:** 03/02/2026 (terça-feira)
- **Vencimento esperado:** **09/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** RISTF, arts. 78 e 105; CPC, art. 224, § 2º; Calendário oficial do STF 2026 (Portaria GDG/STF 189/2025)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 140. `stj-dje-semana-santa`

**STJ: disponibilização em 31/03/2026; 1 a 3/04 são feriados, publicação na segunda 06/04**

- **Entrada:** disponibilização no DJe em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 06/04/2026 (segunda-feira) · **início da contagem:** 07/04/2026 (terça-feira)
- **Vencimento esperado:** **09/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** CPC, art. 224, § 2º; Portaria STJ/GDG 1.010/2025, art. 1º, IV
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 141. `trf3-carnaval-conservador`

**TRF3: Carnaval é feriado (Lei 5.010) e na Quarta de Cinzas o expediente começa às 14h: o começo do prazo passa para 19/02**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 TRF3: Quarta-feira de Cinzas (expediente a partir das 14h): protrai o dia do começo
- **Fundamento:** Lei 5.010/1966, art. 62, III; Portaria CATRF3R 48/2025, art. 3º (lida em 12/10/2026); CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 142. `trf3-finados`

**TRF3: 2 de novembro (segunda) não conta**

- **Entrada:** publicação em **30/10/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 30/10/2026 (sexta-feira) · **início da contagem:** 03/11/2026 (terça-feira)
- **Vencimento esperado:** **05/11/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/11/2026 Finados
- **Fundamento:** Lei 662/1949, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 143. `stj-7-e-8-dezembro`

**STJ: 7/12 (ponto facultativo) e 8/12 (Dia da Justiça) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **STJ** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo; 08/12/2026 Dia da Justiça (Lei 5.010, art. 62, IV)
- **Fundamento:** Portaria STJ/GDG 1.010/2025, art. 1º, XVII e XVIII
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 144. `tjsp-cinzas-2026`

**TJSP 2026: Carnaval (16 e 17/02) e Quarta de Cinzas com expediente parcial protraem o dia do começo**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJSP: 02-16; 17/02/2026 TJSP: 02-17; 18/02/2026 Quarta-feira de Cinzas (TJSP: jornada começa 3 horas depois): protrai o dia do começo
- **Fundamento:** Provimento CSM 2.813/2025 (TJSP), arts. 1º e 2º; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 145. `tjsp-9-julho-2026`

**TJSP 2026: 9 de julho (Data Magna, Lei Estadual 9.497/1997) e 10/07 (suspensão) não contam**

- **Entrada:** publicação em **08/07/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 08/07/2026 (quarta-feira) · **início da contagem:** 13/07/2026 (segunda-feira)
- **Vencimento esperado:** **15/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/07/2026 TJSP: 07-09; 10/07/2026 TJSP: 07-10
- **Fundamento:** Provimento CSM 2.813/2025 (TJSP), art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 146. `tjsp-semana-santa-2026`

**TJSP 2026: Endoenças (02/04) e Sexta-feira da Paixão (03/04) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJSP: 04-02; 03/04/2026 TJSP: 04-03
- **Fundamento:** Provimento CSM 2.813/2025 (TJSP), art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 147. `tjsp-dje-recesso-2026`

**TJSP: disponibilização em 18/12/2026; recesso até 20/01/2027**

- **Entrada:** disponibilização no DJe em **18/12/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 21/01/2027 (quinta-feira) · **início da contagem:** 22/01/2027 (sexta-feira)
- **Vencimento esperado:** **28/01/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Provimento CSM 2.813/2025 (TJSP), art. 1º, § 1º; CPC, art. 220
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 148. `tjmg-carnaval-2026`

**TJMG 2026: segunda, terça e quarta-feira de cinzas (16 a 18/02) suspensas por inteiro**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMG** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJMG: Carnaval/Semana Santa (Res. 458/2004); 17/02/2026 TJMG: Carnaval/Semana Santa (Res. 458/2004); 18/02/2026 TJMG: Carnaval/Semana Santa (Res. 458/2004)
- **Fundamento:** Portaria Conjunta 1.764/PR/2026 (TJMG), art. 1º, I; Res. OE 458/2004, art. 1º, III
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 149. `tjmg-semana-santa-2026`

**TJMG 2026: quarta a sexta-feira da Semana Santa (01 a 03/04) suspensas**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMG** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJMG: Carnaval/Semana Santa (Res. 458/2004); 02/04/2026 TJMG: Carnaval/Semana Santa (Res. 458/2004); 03/04/2026 TJMG: Carnaval/Semana Santa (Res. 458/2004)
- **Fundamento:** Portaria Conjunta 1.764/PR/2026 (TJMG), art. 1º, II; Res. OE 458/2004, art. 1º, IV
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 150. `tjmg-permanente-2028`

**TJMG 2028 (sem portaria anual): Carnaval de segunda a quarta (28/02 a 01/03) pela resolução permanente; sem selo**

- **Entrada:** publicação em **25/02/2028 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMG** · modo conservador
- **Publicação / dia do começo:** 25/02/2028 (sexta-feira) · **início da contagem:** 02/03/2028 (quinta-feira)
- **Vencimento esperado:** **06/03/2028 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 28/02/2028 TJMG: Carnaval/Semana Santa (Res. 458/2004); 29/02/2028 TJMG: Carnaval/Semana Santa (Res. 458/2004); 01/03/2028 TJMG: Carnaval/Semana Santa (Res. 458/2004)
- **Fundamento:** Res. OE TJMG 458/2004, art. 1º, III
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 151. `tjal-atos-2026`

**TJAL 2026: 20/04 (Tiradentes, suspensão) e 21/04 não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAL** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJAL: Ato Normativo 03/2026; 21/04/2026 Tiradentes
- **Fundamento:** Ato Normativo TJAL 03/2026 (notícia oficial do tribunal)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 152. `tjal-recesso-junho-2026`

**TJAL 2026: o recesso forense de 22 a 30/06 suspende o prazo e a contagem retoma em 1º de julho**

- **Entrada:** publicação em **19/06/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJAL** · modo conservador
- **Publicação / dia do começo:** 19/06/2026 (sexta-feira) · **início da contagem:** 01/07/2026 (quarta-feira)
- **Vencimento esperado:** **07/07/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 6 sábados/domingos; 22/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 23/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 24/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 25/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 26/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 29/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 30/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026)
- **Fundamento:** Lei estadual AL 6.564/2005, art. 37; notícia oficial do TJAL de 19/06/2026 (período de 2026)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 153. `tjal-recesso-junho-2026-vence-dentro`

**TJAL 2026: prazo que passaria a vencer em 22/06 (primeiro dia do recesso) é prorrogado para 1º de julho**

- **Entrada:** publicação em **17/06/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAL** · modo conservador
- **Publicação / dia do começo:** 17/06/2026 (quarta-feira) · **início da contagem:** 18/06/2026 (quinta-feira)
- **Vencimento esperado:** **01/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 22/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 23/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 24/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 25/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 26/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 29/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026); 30/06/2026 TJAL: recesso forense de junho (notícia oficial de 19/06/2026)
- **Fundamento:** Lei estadual AL 6.564/2005, art. 37; notícia oficial do TJAL de 19/06/2026 (período de 2026); CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 154. `tjrj-carnaval-2026`

**TJRJ 2026: 13/02 (ponto facultativo, expediente e prazos suspensos) e o Carnaval (16 a 18/02) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRJ** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 13/02/2026 TJRJ: 02-13; 16/02/2026 TJRJ: 02-16; 17/02/2026 TJRJ: 02-17; 18/02/2026 TJRJ: 02-18
- **Fundamento:** TJRJ, informativo de suspensão de prazos 2026 (cita o ato); Ato Executivo 20/2026; Lei 10.633/2024, art. 83, II e III
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 155. `tjrj-sao-jorge-2026`

**TJRJ 2026: 23/04 (São Jorge, feriado estadual) e 24/04 (ponto facultativo, expediente e prazos suspensos) não contam**

- **Entrada:** publicação em **22/04/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRJ** · modo conservador
- **Publicação / dia do começo:** 22/04/2026 (quarta-feira) · **início da contagem:** 27/04/2026 (segunda-feira)
- **Vencimento esperado:** **29/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 23/04/2026 TJRJ: 04-23; 24/04/2026 TJRJ: 04-24
- **Fundamento:** TJRJ, informativo de suspensão de prazos 2026 (cita o ato); Lei estadual 5.198/2008; Ato Executivo 79/2026; Lei 10.633/2024, art. 83, II
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 156. `tjrj-ponto-facultativo-5-junho-2026`

**TJRJ 2026: 04/06 (Corpus Christi, Lei estadual 11.002/2025) e 05/06 (ponto facultativo, expediente e prazos suspensos) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRJ** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJRJ: 06-04; 05/06/2026 TJRJ: 06-05
- **Fundamento:** TJRJ, informativo de suspensão de prazos 2026 (cita o ato); Ato Executivo 91/2026; Lei 10.633/2024, art. 83, II
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 157. `tjrj-permanente-2028`

**TJRJ 2028 (sem informativo do ano): Carnaval de segunda a quarta (28/02 a 01/03) pela lei permanente; sem selo**

- **Entrada:** publicação em **25/02/2028 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRJ** · modo conservador
- **Publicação / dia do começo:** 25/02/2028 (sexta-feira) · **início da contagem:** 02/03/2028 (quinta-feira)
- **Vencimento esperado:** **06/03/2028 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 28/02/2028 TJRJ: Carnaval/Semana Santa (Lei 10.633/2024, art. 83); 29/02/2028 TJRJ: Carnaval/Semana Santa (Lei 10.633/2024, art. 83); 01/03/2028 TJRJ: Carnaval/Semana Santa (Lei 10.633/2024, art. 83)
- **Fundamento:** Lei estadual RJ 10.633/2024, art. 83, III
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 158. `tjrj-dia-da-justica-2027`

**TJRJ 2027 (sem informativo do ano): 8 de dezembro (Dia da Justiça) não conta; sem selo**

- **Entrada:** publicação em **03/12/2027 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRJ** · modo conservador
- **Publicação / dia do começo:** 03/12/2027 (sexta-feira) · **início da contagem:** 06/12/2027 (segunda-feira)
- **Vencimento esperado:** **09/12/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2027 TJRJ: Dia da Justiça (Lei 10.633/2024, art. 83, I)
- **Fundamento:** Lei estadual RJ 10.633/2024, art. 83, I
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 159. `tjrj-copa-2026`

**TJRJ 2026: jogos da Copa em 24/06 (prazos suspensos) e 29/06 (expediente e prazos) não contam**

- **Entrada:** publicação em **23/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRJ** · modo conservador
- **Publicação / dia do começo:** 23/06/2026 (terça-feira) · **início da contagem:** 25/06/2026 (quinta-feira)
- **Vencimento esperado:** **30/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/06/2026 TJRJ: 06-24; 29/06/2026 TJRJ: 06-29
- **Fundamento:** TJRJ, informativo de suspensão de prazos 2026 (cita o ato); Atos Executivos 96 e 103/2026
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 160. `tjpe-data-magna`

**TJPE: 6 de março (Data Magna, Lei estadual PE 16.241/2017, art. 49) não conta em nenhum ano**

- **Entrada:** publicação em **05/03/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 05/03/2026 (quinta-feira) · **início da contagem:** 09/03/2026 (segunda-feira)
- **Vencimento esperado:** **11/03/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 06/03/2026 TJPE: Data Magna (Lei estadual PE 16.241/2017, art. 49)
- **Fundamento:** Lei 9.093/1995, art. 1º, II; CPC, art. 216; Lei PE 16.241/2017, art. 49
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 161. `tjrs-20-setembro`

**TJRS: 20 de setembro (data magna, Constituição estadual, art. 6º; Decreto 36.180/1995) não conta**

- **Entrada:** publicação em **17/09/2027 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRS** · modo conservador
- **Publicação / dia do começo:** 17/09/2027 (sexta-feira) · **início da contagem:** 21/09/2027 (terça-feira)
- **Vencimento esperado:** **23/09/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/09/2027 TJRS: data magna (Constituição estadual, art. 6º; Decreto 36.180/1995)
- **Fundamento:** Lei 9.093/1995, art. 1º, II; CPC, art. 216; Decreto RS 36.180/1995
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 162. `tjgo-24-outubro`

**TJGO: 24 de outubro (pedra fundamental de Goiânia, feriado estadual) não conta**

- **Entrada:** publicação em **23/10/2028 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 23/10/2028 (segunda-feira) · **início da contagem:** 25/10/2028 (quarta-feira)
- **Vencimento esperado:** **27/10/2028 (sexta-feira)**
- **Como foi contado (dias excluídos):** 24/10/2028 TJGO: pedra fundamental de Goiânia (Lei estadual GO 19.850/2017)
- **Fundamento:** Lei 9.093/1995, art. 1º, II; CPC, art. 216; Lei GO 19.850/2017, art. 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 163. `tjpr-2026-carnaval`

**TJPR 2026: 16/02 (suspensão) e 17/02 (Carnaval) não contam; vence 23/02**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJPR: Decreto Judiciário 621/2025; 17/02/2026 TJPR: Decreto Judiciário 621/2025
- **Fundamento:** Decreto Judiciário TJPR 621/2025 (lido em 10/10/2026); CPC, arts. 219 e 224, arts. 1º e 2º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 164. `tjpr-2026-corpus-christi`

**TJPR 2026: 04/06 (Corpus Christi) e 05/06 (suspensão) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **11/06/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJPR: Decreto Judiciário 621/2025; 05/06/2026 TJPR: Decreto Judiciário 621/2025
- **Fundamento:** Decreto Judiciário TJPR 621/2025 (lido em 10/10/2026); CPC, arts. 219 e 224, arts. 1º e 2º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 165. `tjpr-2026-dia-servidor`

**TJPR 2026: 30/10 (Dia do Funcionário Público, transferido de 28/10) e Finados (02/11) não contam**

- **Entrada:** publicação em **28/10/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 28/10/2026 (quarta-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJPR: Decreto Judiciário 621/2025; 02/11/2026 Finados
- **Fundamento:** Decreto Judiciário TJPR 621/2025 (lido em 10/10/2026); CPC, arts. 219 e 224, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 166. `tjrs-2026-carnaval`

**TJRS 2026: 16/02 e 17/02 (Carnaval) não contam; vence 23/02**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJRS** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJRS: ato do Órgão Especial / Ato Conjunto 004/2026; 17/02/2026 TJRS: ato do Órgão Especial / Ato Conjunto 004/2026
- **Fundamento:** Ato 05/2025 do Órgão Especial do TJRS (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 167. `tjrs-2026-dia-da-justica`

**TJRS 2026: 08/12 (Dia da Justiça) não conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRS** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 TJRS: ato do Órgão Especial / Ato Conjunto 004/2026
- **Fundamento:** Ato 05/2025 do Órgão Especial do TJRS (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 168. `tjrs-2026-ato-conjunto-energia`

**TJRS: 02/07/2026 teve os prazos suspensos (falta de energia); não conta**

- **Entrada:** publicação em **01/07/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJRS** · modo conservador
- **Publicação / dia do começo:** 01/07/2026 (quarta-feira) · **início da contagem:** 03/07/2026 (sexta-feira)
- **Vencimento esperado:** **06/07/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/07/2026 TJRS: ato do Órgão Especial / Ato Conjunto 004/2026
- **Fundamento:** Ato Conjunto 004/2026 (P e CGJ), art. 1º (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 169. `tjba-2026-carnaval`

**TJBA 2026: 12, 13, 16, 17 e 18/02 (pontos facultativos e Carnaval, todos sem expediente pelo art. 5º do Decreto 1050/2025) não contam**

- **Entrada:** publicação em **10/02/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 10/02/2026 (terça-feira) · **início da contagem:** 11/02/2026 (quarta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 12/02/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 13/02/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 16/02/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 17/02/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 18/02/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026
- **Fundamento:** Decreto Judiciário TJBA 1050/2025, arts. 5º e 8º (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 170. `tjba-2026-sao-joao`

**TJBA 2026: 22, 23 e 24/06 (São João) e 29/06 (Copa, Decreto 944/2026) não contam**

- **Entrada:** publicação em **19/06/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 19/06/2026 (sexta-feira) · **início da contagem:** 25/06/2026 (quinta-feira)
- **Vencimento esperado:** **30/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 22/06/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 23/06/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 24/06/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 29/06/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026
- **Fundamento:** Decreto Judiciário TJBA 1050/2025, arts. 5º e 8º (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 171. `tjba-2026-independencia-da-bahia`

**TJBA 2026: 02 e 03/07 (Independência da Bahia) não contam**

- **Entrada:** publicação em **01/07/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 01/07/2026 (quarta-feira) · **início da contagem:** 06/07/2026 (segunda-feira)
- **Vencimento esperado:** **08/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/07/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026; 03/07/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026
- **Fundamento:** Decreto Judiciário TJBA 1050/2025, arts. 5º e 8º (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 172. `tjba-2026-copa-29-junho`

**TJBA: 29/06/2026 teve os prazos suspensos (jogo da Seleção na Copa); não conta**

- **Entrada:** publicação em **26/06/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 26/06/2026 (sexta-feira) · **início da contagem:** 30/06/2026 (terça-feira)
- **Vencimento esperado:** **01/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/06/2026 TJBA: Decreto Judiciário 1050/2025 e 944/2026
- **Fundamento:** Decreto Judiciário TJBA 944/2026, art. 3º (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 173. `tjdf-2026-carnaval`

**TJDFT 2026: 16, 17 e 18/02 (Carnaval e Quarta-feira de Cinzas) não contam; vence 24/02**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026; 17/02/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026; 18/02/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026
- **Fundamento:** Portaria Conjunta TJDFT 105/2025, arts. 2º, 4º e 5º (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 174. `tjdf-2026-semana-santa`

**TJDFT 2026: 01 a 03/04 (Semana Santa) não contam**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026; 02/04/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026; 03/04/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026
- **Fundamento:** Portaria Conjunta TJDFT 105/2025, arts. 2º, 4º e 5º (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 175. `tjdf-2026-ponto-facultativo-20-abril`

**TJDFT 2026: 20/04 (ponto facultativo, expediente suspenso pelos arts. 4º e 5º da Portaria 105/2025) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026; 21/04/2026 Tiradentes
- **Fundamento:** Portaria Conjunta TJDFT 105/2025, arts. 2º, 4º e 5º (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 176. `tjdf-2026-copa-24-junho`

**TJDFT: prazo que termina em 24/06/2026 (jogo da Seleção, expediente das 9h às 16h) é prorrogado para o primeiro dia útil**

- **Entrada:** publicação em **17/06/2026 (quarta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 17/06/2026 (quarta-feira) · **início da contagem:** 18/06/2026 (quinta-feira)
- **Vencimento esperado:** **25/06/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/06/2026 TJDFT: jogo da Seleção, expediente das 9h às 16h (Portaria Conjunta 48/2026): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Portaria Conjunta TJDFT 48/2026, arts. 1º, IV, e 2º (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 177. `tjdf-2026-copa-29-junho`

**TJDFT: 29/06/2026 (ponto facultativo no jogo das 14h) não conta**

- **Entrada:** publicação em **26/06/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 26/06/2026 (sexta-feira) · **início da contagem:** 30/06/2026 (terça-feira)
- **Vencimento esperado:** **01/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/06/2026 TJDFT: Portaria Conjunta 105/2025 e 48/2026
- **Fundamento:** Portaria Conjunta TJDFT 48/2026, art. 1º, I (redação da Portaria Conjunta 53/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 178. `tjsc-2026-carnaval`

**TJSC 2026: 16 e 17/02 (Carnaval) não contam; a Quarta-feira de Cinzas conta no meio do prazo**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSC** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJSC: Resolução GP 1/2026; 17/02/2026 TJSC: Resolução GP 1/2026
- **Fundamento:** Resolução GP TJSC 1/2026, Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 179. `tjsc-2026-cinzas-vencimento`

**TJSC 2026: prazo que termina na Quarta-feira de Cinzas (expediente a partir das 12h) é protraído para o dia seguinte**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJSC** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **19/02/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJSC: Resolução GP 1/2026; 17/02/2026 TJSC: Resolução GP 1/2026; 18/02/2026 TJSC: expediente parcial (Cinzas às 12h; jogo da Seleção, Res. GP 31/2026): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Resolução GP TJSC 1/2026, Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224; Resolução GP 13/2022 (citada na notícia oficial de 13/02/2026)
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 180. `tjsc-2026-corpus-christi`

**TJSC 2026: 04/06 (Corpus Christi) não conta; 05/06 conta (não há emenda)**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSC** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJSC: Resolução GP 1/2026
- **Fundamento:** Resolução GP TJSC 1/2026, Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 181. `tjsc-2026-copa-24-junho`

**TJSC: prazo que termina em 24/06/2026 (jogo às 19h, expediente das 10h às 17h) é postergado para o primeiro dia útil**

- **Entrada:** publicação em **17/06/2026 (quarta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSC** · modo conservador
- **Publicação / dia do começo:** 17/06/2026 (quarta-feira) · **início da contagem:** 18/06/2026 (quinta-feira)
- **Vencimento esperado:** **25/06/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/06/2026 TJSC: expediente parcial (Cinzas às 12h; jogo da Seleção, Res. GP 31/2026): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Resolução GP TJSC 31/2026, arts. 1º, VI, e 2º (lida em 10/10/2026); CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 182. `tjsc-2026-dia-funcionario-publico`

**TJSC 2026: 28/10 (Dia do Funcionário Público, sem transferência para 30/10) não conta**

- **Entrada:** publicação em **26/10/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSC** · modo conservador
- **Publicação / dia do começo:** 26/10/2026 (segunda-feira) · **início da contagem:** 27/10/2026 (terça-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2026 TJSC: Resolução GP 1/2026
- **Fundamento:** Resolução GP TJSC 1/2026, Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 183. `tjsc-2026-dia-da-justica`

**TJSC 2026: 08/12 (Dia da Justiça, efeitos forenses) não conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSC** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 TJSC: Resolução GP 1/2026
- **Fundamento:** Resolução GP TJSC 1/2026, Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 184. `tjpe-2026-carnaval`

**TJPE 2026: 16, 17 e 18/02 (Carnaval e Cinzas) não contam; vence 24/02**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 17/02/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 18/02/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026
- **Fundamento:** Ato Conjunto TJPE 43/2025, art. 1º e parágrafo único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 185. `tjpe-2026-corpus-christi-transferido`

**TJPE 2026: Corpus Christi foi transferido para 22/06; 04/06 conta como dia útil**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **05/06/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Ato Conjunto TJPE 43/2025, art. 1º e parágrafo único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 186. `tjpe-2026-sao-joao`

**TJPE 2026: 22 a 26/06 e 29 e 30/06 (Corpus Christi, São João e feriados forenses de junho) não contam**

- **Entrada:** publicação em **19/06/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 19/06/2026 (sexta-feira) · **início da contagem:** 01/07/2026 (quarta-feira)
- **Vencimento esperado:** **03/07/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 22/06/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 23/06/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 24/06/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 25/06/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 26/06/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 29/06/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 30/06/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026
- **Fundamento:** Ato Conjunto TJPE 43/2025, art. 1º e parágrafo único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 187. `tjpe-2026-dez-de-agosto`

**TJPE 2026: 10/08 (Dia dos Cursos Jurídicos, antecipado de 11/08) não conta; 11/08 conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 11/08/2026 (terça-feira)
- **Vencimento esperado:** **12/08/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026
- **Fundamento:** Ato Conjunto TJPE 43/2025, art. 1º e parágrafo único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 188. `tjpe-2026-dia-servidor`

**TJPE 2026: 30/10 (Dia do Servidor, transferido de 28/10) e Finados (02/11) não contam**

- **Entrada:** publicação em **28/10/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 28/10/2026 (quarta-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 02/11/2026 Finados
- **Fundamento:** Ato Conjunto TJPE 43/2025, art. 1º e parágrafo único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 189. `tjpe-2026-pje-maio`

**TJPE: prazos suspensos de 11 a 15/05/2026 por instabilidade do PJe**

- **Entrada:** publicação em **08/05/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 08/05/2026 (sexta-feira) · **início da contagem:** 18/05/2026 (segunda-feira)
- **Vencimento esperado:** **20/05/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 11/05/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 12/05/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 13/05/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 14/05/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026; 15/05/2026 TJPE: Ato Conjunto 43/2025 e Atos 966 e 977/2026
- **Fundamento:** Atos TJPE 966/2026 e 977/2026, art. 1º (lidos em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 190. `tjce-2026-carnaval`

**TJCE 2026: 16 e 17/02 (Carnaval, ponto facultativo sem expediente forense) não contam; a Quarta-feira de Cinzas (expediente normal só a partir das 14h) conta no meio do prazo**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJCE: Portaria 2924/2025 e 1169/2026; 17/02/2026 TJCE: Portaria 2924/2025 e 1169/2026
- **Fundamento:** Portaria TJCE 2924/2025, art. 1º e Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 191. `tjce-2026-cinzas-vencimento`

**TJCE 2026: prazo que termina na Quarta-feira de Cinzas (expediente normal só a partir das 14h) é protraído para o dia seguinte**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **19/02/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJCE: Portaria 2924/2025 e 1169/2026; 17/02/2026 TJCE: Portaria 2924/2025 e 1169/2026; 18/02/2026 TJCE: expediente reduzido (Portarias 1401 e 1440/2026): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Portaria TJCE 2924/2025, art. 1º e Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 192. `tjce-2026-sao-jose-data-magna`

**TJCE 2026: 19/03 (São José, ponto facultativo sem expediente forense) e 25/03 (Data Magna do Ceará) não contam**

- **Entrada:** publicação em **17/03/2026 (terça-feira)** · prazo de **6 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 17/03/2026 (terça-feira) · **início da contagem:** 18/03/2026 (quarta-feira)
- **Vencimento esperado:** **27/03/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 19/03/2026 TJCE: Portaria 2924/2025 e 1169/2026; 25/03/2026 TJCE: Portaria 2924/2025 e 1169/2026
- **Fundamento:** Portaria TJCE 2924/2025, art. 1º e Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 193. `tjce-2026-corpus-christi`

**TJCE 2026: 04/06 (Corpus Christi) e 05/06 (Portaria 1169/2026) são dias sem expediente forense e não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJCE: Portaria 2924/2025 e 1169/2026; 05/06/2026 TJCE: Portaria 2924/2025 e 1169/2026
- **Fundamento:** Portaria TJCE 2924/2025, art. 1º e Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224; Portaria TJCE 1169/2026, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 194. `tjce-2026-copa-24-junho`

**TJCE: prazo que termina em 24/06/2026 (expediente único das 8h às 15h) é prorrogado para o primeiro dia útil**

- **Entrada:** publicação em **17/06/2026 (quarta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 17/06/2026 (quarta-feira) · **início da contagem:** 18/06/2026 (quinta-feira)
- **Vencimento esperado:** **25/06/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/06/2026 TJCE: expediente reduzido (Portarias 1401 e 1440/2026): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Portaria TJCE 1401/2026, art. 1º (lida em 10/10/2026); CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 195. `tjce-2026-copa-29-junho`

**TJCE: o começo do prazo em 29/06/2026 (expediente único das 8h às 12h) é postergado**

- **Entrada:** publicação em **26/06/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 26/06/2026 (sexta-feira) · **início da contagem:** 30/06/2026 (terça-feira)
- **Vencimento esperado:** **01/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/06/2026 TJCE: expediente reduzido (Portarias 1401 e 1440/2026): protrai o dia do começo
- **Fundamento:** Portaria TJCE 1440/2026, art. 1º (lida em 10/10/2026); CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 196. `tjce-2026-dia-servidor`

**TJCE 2026: 28/10 (Dia do Servidor Público Estadual, sem transferência) não conta**

- **Entrada:** publicação em **26/10/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 26/10/2026 (segunda-feira) · **início da contagem:** 27/10/2026 (terça-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2026 TJCE: Portaria 2924/2025 e 1169/2026
- **Fundamento:** Portaria TJCE 2924/2025, art. 1º e Anexo Único (lida em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 197. `tjes-2026-carnaval`

**TJES 2026: 16, 17 e 18/02 (Carnaval e Quarta-feira de Cinzas) não contam; vence 24/02**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJES** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJES: Ato Normativo 176/2026; 17/02/2026 TJES: Ato Normativo 176/2026; 18/02/2026 TJES: Ato Normativo 176/2026
- **Fundamento:** Ato Normativo TJES 176/2026, Anexo Único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 198. `tjes-2026-nossa-senhora-da-penha`

**TJES 2026: 13/04 (Nossa Senhora da Penha, Lei estadual 11.010/2019) não conta**

- **Entrada:** publicação em **09/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJES** · modo conservador
- **Publicação / dia do começo:** 09/04/2026 (quinta-feira) · **início da contagem:** 10/04/2026 (sexta-feira)
- **Vencimento esperado:** **15/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 13/04/2026 TJES: Ato Normativo 176/2026
- **Fundamento:** Ato Normativo TJES 176/2026, Anexo Único (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 199. `tjes-2026-pje-8-julho`

**TJES: prazo que vence em 08/07/2026 (indisponibilidade do PJe) é prorrogado para o primeiro dia útil**

- **Entrada:** publicação em **01/07/2026 (quarta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJES** · modo conservador
- **Publicação / dia do começo:** 01/07/2026 (quarta-feira) · **início da contagem:** 02/07/2026 (quinta-feira)
- **Vencimento esperado:** **09/07/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/07/2026 TJES: prazos prorrogados por falha do PJe (Atos 124 e 130/2026): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Ato Normativo TJES 124/2026, art. 1º (lido em 10/10/2026); CNJ, Res. 185/2014, art. 11
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 200. `tjgo-2026-carnaval`

**TJGO 2026: 16 e 17/02 (Carnaval) não contam; a Quarta-feira de Cinzas (feriado até as 12h) conta no meio do prazo**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJGO: calendário oficial de 2026; 17/02/2026 TJGO: calendário oficial de 2026
- **Fundamento:** Calendário oficial TJGO 2026, Regimento Interno art. 123 (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 201. `tjgo-2026-cinzas-vencimento`

**TJGO 2026: prazo que termina na Quarta-feira de Cinzas (feriado até as 12h) é protraído para o dia seguinte**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **19/02/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJGO: calendário oficial de 2026; 17/02/2026 TJGO: calendário oficial de 2026; 18/02/2026 TJGO: expediente parcial (Cinzas até as 12h; jogo da Seleção, Decreto 3079/2026): protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Calendário oficial TJGO 2026, Regimento Interno art. 123 (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 202. `tjgo-2026-semana-santa`

**TJGO 2026: 01 a 03/04 (Semana Santa, de quarta a sexta-feira) não contam**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJGO: calendário oficial de 2026; 02/04/2026 TJGO: calendário oficial de 2026; 03/04/2026 TJGO: calendário oficial de 2026
- **Fundamento:** Calendário oficial TJGO 2026, Regimento Interno art. 123 (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 203. `tjgo-2026-ponto-facultativo-20-abril`

**TJGO 2026: 20/04 é ponto facultativo e 21/04 (Tiradentes) é feriado: nenhum dos dois conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJGO: calendário oficial de 2026; 21/04/2026 Tiradentes
- **Fundamento:** Calendário oficial TJGO 2026, Regimento Interno art. 123 (lido em 10/10/2026); CPC, arts. 219 e 224; Decreto Judiciário 1738/2026; Lei estadual GO 21.268/2022, art. 91, II
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 204. `tjgo-2026-corpus-christi`

**TJGO 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJGO: calendário oficial de 2026; 05/06/2026 TJGO: calendário oficial de 2026
- **Fundamento:** Calendário oficial TJGO 2026, Regimento Interno art. 123 (lido em 10/10/2026); CPC, arts. 219 e 224; Lei estadual GO 21.268/2022, art. 91, II
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 205. `tjgo-2026-ponto-facultativo-20-marco`

**TJGO 2026: 20/03 (ponto facultativo, MotoGP em Goiânia) não conta**

- **Entrada:** publicação em **18/03/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 18/03/2026 (quarta-feira) · **início da contagem:** 19/03/2026 (quinta-feira)
- **Vencimento esperado:** **24/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/03/2026 TJGO: calendário oficial de 2026
- **Fundamento:** Calendário oficial TJGO 2026, Regimento Interno art. 123 (lido em 10/10/2026); CPC, arts. 219 e 224; Decreto Judiciário 1130/2026 (notícia oficial); Lei estadual GO 21.268/2022, art. 91, II
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 206. `tjgo-2026-copa-29-junho`

**TJGO: o começo do prazo em 29/06/2026 (expediente das 7h às 12h) é postergado**

- **Entrada:** publicação em **26/06/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 26/06/2026 (sexta-feira) · **início da contagem:** 30/06/2026 (terça-feira)
- **Vencimento esperado:** **01/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/06/2026 TJGO: expediente parcial (Cinzas até as 12h; jogo da Seleção, Decreto 3079/2026): protrai o dia do começo
- **Fundamento:** Decreto Judiciário TJGO 3079/2026, arts. 1º e 2º (lido em 10/10/2026); CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 207. `tjgo-2026-dia-servidor`

**TJGO 2026: 28/10 (Dia do Servidor Público, feriado estadual, sem transferência) não conta**

- **Entrada:** publicação em **26/10/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJGO** · modo conservador
- **Publicação / dia do começo:** 26/10/2026 (segunda-feira) · **início da contagem:** 27/10/2026 (terça-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2026 TJGO: calendário oficial de 2026
- **Fundamento:** Calendário oficial TJGO 2026, Regimento Interno art. 123 (lido em 10/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-10

### 208. `tjpr-19-dezembro-nao-feriado`

**TJPR: 19 de dezembro não é feriado civil (Lei estadual PR 18.384/2014, art. 1º); sem decreto lido, conta como dia útil**

- **Entrada:** publicação em **18/12/2025 (quinta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 18/12/2025 (quinta-feira) · **início da contagem:** 19/12/2025 (sexta-feira)
- **Vencimento esperado:** **19/12/2025 (sexta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Lei PR 18.384/2014, art. 1º; Decreto Judiciário TJPR 759/2018
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 209. `tjdf-dia-evangelico-util`

**TJDF: 30 de novembro (Dia do Evangélico, lei distrital) conta como dia útil: o TJDFT é órgão federal**

- **Entrada:** publicação em **27/11/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 27/11/2026 (sexta-feira) · **início da contagem:** 30/11/2026 (segunda-feira)
- **Vencimento esperado:** **01/12/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Lei 9.093/1995, art. 1º; aviso do TJDFT de 26/11/2020
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 210. `trf1-2026-cinzas`

**TRF1 2026: Carnaval não conta e a Quarta-feira de Cinzas (ponto facultativo até as 14h) protrai o começo do prazo**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF1** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 TRF1: Quarta-feira de Cinzas (ponto facultativo até as 14h): protrai o dia do começo
- **Fundamento:** Portaria Presi 5/2026 do TRF1 (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 211. `trf2-2026-ponto-facultativo-20-abril`

**TRF2 2026: 20/04 é ponto facultativo sem expediente (art. 1º) e 21/04 (Tiradentes) é feriado: nenhum conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF2** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TRF2: Portaria PRES/TRF2 843/2025, 30/2026 e 338/2026; 21/04/2026 Tiradentes; 23/04/2026 TRF2: Portaria PRES/TRF2 843/2025, 30/2026 e 338/2026
- **Fundamento:** Portaria PRES/TRF2 843/2025, alterada pelas nº 30/2026 e nº 338/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 212. `trf2-2026-sao-jorge`

**TRF2 2026: 23/04 (Dia de São Jorge, Lei estadual RJ 5.198/2008) não conta**

- **Entrada:** publicação em **22/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TRF2** · modo conservador
- **Publicação / dia do começo:** 22/04/2026 (quarta-feira) · **início da contagem:** 24/04/2026 (sexta-feira)
- **Vencimento esperado:** **27/04/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 23/04/2026 TRF2: Portaria PRES/TRF2 843/2025, 30/2026 e 338/2026
- **Fundamento:** Portaria PRES/TRF2 843/2025, alterada pelas nº 30/2026 e nº 338/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 213. `trf2-2026-copa-29-junho`

**TRF2 2026: 29/06 (jogo da Seleção, Portaria 338/2026) não conta**

- **Entrada:** publicação em **26/06/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TRF2** · modo conservador
- **Publicação / dia do começo:** 26/06/2026 (sexta-feira) · **início da contagem:** 30/06/2026 (terça-feira)
- **Vencimento esperado:** **01/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/06/2026 TRF2: Portaria PRES/TRF2 843/2025, 30/2026 e 338/2026
- **Fundamento:** Portaria PRES/TRF2 843/2025, alterada pelas nº 30/2026 e nº 338/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 214. `trf2-2026-dia-servidor`

**TRF2 2026: o Dia do Servidor foi transferido para 30/10 (Portaria 30/2026) e não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF2** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TRF2: Portaria PRES/TRF2 843/2025, 30/2026 e 338/2026; 02/11/2026 Finados
- **Fundamento:** Portaria PRES/TRF2 843/2025, alterada pelas nº 30/2026 e nº 338/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 215. `trf3-2026-corpus-christi-ponto-facultativo`

**TRF3 2026: 04/06 (Corpus Christi) e 05/06 (sem expediente, art. 2º) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TRF3: Portaria CATRF3R 48/2025, 53/2026 e 58/2026; 05/06/2026 TRF3: Portaria CATRF3R 48/2025, 53/2026 e 58/2026
- **Fundamento:** Portaria CATRF3R 48/2025, alterada pela nº 58/2026, e nº 53/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 216. `trf3-2026-revolucao-constitucionalista`

**TRF3 2026: 09/07 (Revolução Constitucionalista, só na sede em São Paulo) não conta**

- **Entrada:** publicação em **07/07/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 07/07/2026 (terça-feira) · **início da contagem:** 08/07/2026 (quarta-feira)
- **Vencimento esperado:** **13/07/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/07/2026 TRF3: Portaria CATRF3R 48/2025, 53/2026 e 58/2026
- **Fundamento:** Portaria CATRF3R 48/2025, alterada pela nº 58/2026, e nº 53/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 217. `trf3-2026-posse-2-marco`

**TRF3 2026: 02/03 (posse dos dirigentes: prazos suspensos no Tribunal, Portaria 53/2026) não conta**

- **Entrada:** publicação em **27/02/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 27/02/2026 (sexta-feira) · **início da contagem:** 03/03/2026 (terça-feira)
- **Vencimento esperado:** **04/03/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/03/2026 TRF3: Portaria CATRF3R 48/2025, 53/2026 e 58/2026
- **Fundamento:** Portaria CATRF3R 48/2025, alterada pela nº 58/2026, e nº 53/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 218. `trf3-2026-dia-servidor`

**TRF3 2026: o Dia do Servidor é 30/10 (originalmente 28/10) e não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF3** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TRF3: Portaria CATRF3R 48/2025, 53/2026 e 58/2026; 02/11/2026 Finados
- **Fundamento:** Portaria CATRF3R 48/2025, alterada pela nº 58/2026, e nº 53/2026 (lidas em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 219. `trf4-2026-dia-servidor`

**TRF4 2026: o feriado do Dia do Servidor foi adiado para 30/10 (Portaria 233/2026) e não conta; 28/10 tem expediente normal**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF4** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TRF4: Dia do Servidor (Portaria 233/2026); 02/11/2026 Finados
- **Fundamento:** Calendário de Feriados 2026 do TRF4 e Portaria TRF4 233/2026 (lidos em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 220. `trf4-2026-ponto-facultativo-sem-ato`

**TRF4 2026: 20/04 e 05/06 não são pontos facultativos do TRF4 (não constam do calendário): contam como dias úteis**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF4** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **22/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Calendário de Feriados 2026 do TRF4 e Portaria TRF4 233/2026 (lidos em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 221. `trf5-2026-carnaval-cinzas`

**TRF5 2026: Carnaval e Quarta-feira de Cinzas (ponto facultativo sem expediente) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF5** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 TRF5: Ato 219/2026
- **Fundamento:** Ato 219/2026 da Presidência do TRF5 (lido em 12/10/2026); CPC, arts. 219 e 224; art. 5º, § 3º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 222. `trf5-2026-data-magna-pernambuco`

**TRF5 2026: 06/03 (Data Magna de Pernambuco) não conta**

- **Entrada:** publicação em **05/03/2026 (quinta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TRF5** · modo conservador
- **Publicação / dia do começo:** 05/03/2026 (quinta-feira) · **início da contagem:** 09/03/2026 (segunda-feira)
- **Vencimento esperado:** **10/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 06/03/2026 TRF5: Ato 219/2026
- **Fundamento:** Ato 219/2026 da Presidência do TRF5 (lido em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 223. `trf6-2026-cinzas`

**TRF6 2026: Carnaval não conta e a Quarta-feira de Cinzas (ponto facultativo até as 14h) protrai o começo do prazo**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF6** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (segunda); 17/02/2026 Carnaval (terça); 18/02/2026 TRF6: Quarta-feira de Cinzas (ponto facultativo até as 14h): protrai o dia do começo
- **Fundamento:** Portaria Presi 1/2026 do TRF6 (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 224. `trf6-2026-dois-de-novembro`

**TRF6 2026: 02/11 (Finados, feriado forense, art. 62, IV, da Lei 5.010) não conta**

- **Entrada:** publicação em **30/10/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TRF6** · modo conservador
- **Publicação / dia do começo:** 30/10/2026 (sexta-feira) · **início da contagem:** 03/11/2026 (terça-feira)
- **Vencimento esperado:** **05/11/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/11/2026 Finados
- **Fundamento:** Portaria Presi 1/2026 do TRF6 (lida em 12/10/2026); CPC, arts. 219 e 224; Lei 5.010/1966, art. 62, IV
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-12

### 225. `tjpa-2026-carnaval`

**TJPA 2026: 16/02 (ponto facultativo), 17/02 (Carnaval) e 18/02 (Cinzas, ponto facultativo) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJPA** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJPA: Portaria 4765/2025-GP; 17/02/2026 TJPA: Portaria 4765/2025-GP; 18/02/2026 TJPA: Portaria 4765/2025-GP
- **Fundamento:** Portaria TJPA 4765/2025-GP, art. 1º e Anexo (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 226. `tjpa-2026-semana-santa`

**TJPA 2026: 02/04 (Quinta-feira Santa, ponto facultativo) e 03/04 (Sexta-feira Santa) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPA** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJPA: Portaria 4765/2025-GP; 03/04/2026 TJPA: Portaria 4765/2025-GP
- **Fundamento:** Portaria TJPA 4765/2025-GP, art. 1º e Anexo (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 227. `tjpa-2026-ponto-facultativo-20-abril`

**TJPA 2026: 20/04 é ponto facultativo sem expediente e 21/04 (Tiradentes) é feriado: nenhum conta**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPA** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJPA: Portaria 4765/2025-GP; 21/04/2026 Tiradentes
- **Fundamento:** Portaria TJPA 4765/2025-GP, art. 1º e Anexo (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 228. `tjpa-2026-corpus-christi`

**TJPA 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPA** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJPA: Portaria 4765/2025-GP; 05/06/2026 TJPA: Portaria 4765/2025-GP
- **Fundamento:** Portaria TJPA 4765/2025-GP, art. 1º e Anexo (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 229. `tjpa-2026-recirio`

**TJPA 2026: 26/10 (Recírio, ponto facultativo) não conta**

- **Entrada:** publicação em **22/10/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPA** · modo conservador
- **Publicação / dia do começo:** 22/10/2026 (quinta-feira) · **início da contagem:** 23/10/2026 (sexta-feira)
- **Vencimento esperado:** **28/10/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 26/10/2026 TJPA: Portaria 4765/2025-GP
- **Fundamento:** Portaria TJPA 4765/2025-GP, art. 1º e Anexo (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 230. `tjpa-2026-dia-servidor`

**TJPA 2026: o Dia do Servidor foi transferido para 30/10 (art. 2º): 28/10 conta e 30/10 não**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPA** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJPA: Portaria 4765/2025-GP; 02/11/2026 Finados
- **Fundamento:** Portaria TJPA 4765/2025-GP, art. 1º e Anexo (lida em 12/10/2026); CPC, arts. 219 e 224; art. 2º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 231. `tjpa-2026-dia-da-justica`

**TJPA 2026: 07/12 (ponto facultativo) e 08/12 (Dia da Justiça) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPA** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJPA: Portaria 4765/2025-GP; 08/12/2026 TJPA: Portaria 4765/2025-GP
- **Fundamento:** Portaria TJPA 4765/2025-GP, art. 1º e Anexo (lida em 12/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 232. `tjma-2026-adesao-do-maranhao`

**TJMA 2026: 28/07 (Adesão do Maranhão à Independência) não conta**

- **Entrada:** publicação em **27/07/2026 (segunda-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 27/07/2026 (segunda-feira) · **início da contagem:** 29/07/2026 (quarta-feira)
- **Vencimento esperado:** **30/07/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 28/07/2026 TJMA: Resolução-GP 131/2025
- **Fundamento:** Resolução-GP TJMA 131/2025, arts. 1º e 3º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 233. `tjma-2026-dia-do-advogado`

**TJMA 2026: 11/08 (Dia do Advogado, feriado forense) não conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **12/08/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/08/2026 TJMA: Resolução-GP 131/2025
- **Fundamento:** Resolução-GP TJMA 131/2025, arts. 1º e 3º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 234. `tjma-2026-dia-servidor`

**TJMA 2026: 28/10 (Dia do Servidor, sem transferência para 30/10 no ato) não conta; 30/10 conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2026 TJMA: Resolução-GP 131/2025; 02/11/2026 Finados
- **Fundamento:** Resolução-GP TJMA 131/2025, arts. 1º e 3º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 235. `tjma-2026-dia-da-justica`

**TJMA 2026: 08/12 (Dia da Justiça) não conta**

- **Entrada:** publicação em **07/12/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 07/12/2026 (segunda-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 08/12/2026 TJMA: Resolução-GP 131/2025
- **Fundamento:** Resolução-GP TJMA 131/2025, arts. 1º e 3º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 236. `tjmt-2026-carnaval-cinzas`

**TJMT 2026: 16 e 17/02 (Carnaval, pontos facultativos sem expediente) não contam e a Quarta-feira de Cinzas (expediente a partir das 13h) protrai o começo do prazo**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMT** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **23/02/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 TJMT: Portaria 1915/2025-PRES; 17/02/2026 TJMT: Portaria 1915/2025-PRES; 18/02/2026 TJMT: Cinzas, expediente a partir das 13h: protrai o dia do começo
- **Fundamento:** Portaria TJMT/PRES 1915/2025, Anexo I e art. 2º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 237. `tjmt-2026-semana-santa`

**TJMT 2026: 02/04 (ponto facultativo sem expediente) e 03/04 (feriado) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJMT** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJMT: Portaria 1915/2025-PRES; 03/04/2026 TJMT: Portaria 1915/2025-PRES
- **Fundamento:** Portaria TJMT/PRES 1915/2025, Anexo I e art. 2º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 238. `tjmt-2026-ponto-facultativo-20-abril`

**TJMT 2026: 20/04 (ponto facultativo sem expediente) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMT** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJMT: Portaria 1915/2025-PRES; 21/04/2026 Tiradentes
- **Fundamento:** Portaria TJMT/PRES 1915/2025, Anexo I e art. 2º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 239. `tjmt-2026-corpus-christi`

**TJMT 2026: 04/06 e 05/06 (Corpus Christi, pontos facultativos sem expediente) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMT** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJMT: Portaria 1915/2025-PRES; 05/06/2026 TJMT: Portaria 1915/2025-PRES
- **Fundamento:** Portaria TJMT/PRES 1915/2025, Anexo I e art. 2º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 240. `tjmt-2026-dia-do-advogado`

**TJMT 2026: 10/08 e 11/08 (Dia do Advogado, pontos facultativos sem expediente) não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJMT** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJMT: Portaria 1915/2025-PRES; 11/08/2026 TJMT: Portaria 1915/2025-PRES
- **Fundamento:** Portaria TJMT/PRES 1915/2025, Anexo I e art. 2º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 241. `tjmt-2026-dia-servidor`

**TJMT 2026: 28/10 (Dia do Servidor, ponto facultativo sem expediente) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMT** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2026 TJMT: Portaria 1915/2025-PRES; 02/11/2026 Finados
- **Fundamento:** Portaria TJMT/PRES 1915/2025, Anexo I e art. 2º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 242. `tjmt-2026-dia-da-justica`

**TJMT 2026: 07/12 e 08/12 (Dia da Justiça) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMT** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJMT: Portaria 1915/2025-PRES; 08/12/2026 TJMT: Portaria 1915/2025-PRES
- **Fundamento:** Portaria TJMT/PRES 1915/2025, Anexo I e art. 2º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 243. `tjam-2026-carnaval-cinzas`

**TJAM 2026: 16/02 (ponto facultativo), 17/02 (Carnaval) e 18/02 (Cinzas, ponto facultativo) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJAM: Portaria 4704/2025; 17/02/2026 TJAM: Portaria 4704/2025; 18/02/2026 TJAM: Portaria 4704/2025
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 244. `tjam-2026-semana-santa`

**TJAM 2026: 02/04 (Quinta-feira Santa) e 03/04 (Sexta-feira Santa) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJAM: Portaria 4704/2025; 03/04/2026 TJAM: Portaria 4704/2025
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 245. `tjam-2026-ponto-facultativo-20-abril`

**TJAM 2026: 20/04 (ponto facultativo) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJAM: Portaria 4704/2025; 21/04/2026 Tiradentes
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 246. `tjam-2026-dia-do-defensor`

**TJAM 2026: 19/05 (Dia do Defensor Público, ponto facultativo) não conta**

- **Entrada:** publicação em **15/05/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 15/05/2026 (sexta-feira) · **início da contagem:** 18/05/2026 (segunda-feira)
- **Vencimento esperado:** **20/05/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 19/05/2026 TJAM: Portaria 4704/2025
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 247. `tjam-2026-corpus-christi`

**TJAM 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJAM: Portaria 4704/2025; 05/06/2026 TJAM: Portaria 4704/2025
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 248. `tjam-2026-dia-do-advogado`

**TJAM 2026: 11/08 (Dia do Advogado, ponto facultativo) não conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **12/08/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/08/2026 TJAM: Portaria 4704/2025
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 249. `tjam-2026-dia-servidor`

**TJAM 2026: 28/10 (Dia do Servidor, ponto facultativo) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2026 TJAM: Portaria 4704/2025; 02/11/2026 Finados
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 250. `tjam-2026-dezembro`

**TJAM 2026: 07/12 (ponto facultativo), 08/12 (feriado) e 14/12 (ponto facultativo) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJAM** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **16/12/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 07/12/2026 TJAM: Portaria 4704/2025; 08/12/2026 TJAM: Portaria 4704/2025; 14/12/2026 TJAM: Portaria 4704/2025
- **Fundamento:** Portaria TJAM 4704/2025, itens II e III (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 251. `tjms-2026-semana-santa`

**TJMS 2026: 02/04 e 03/04 (não há expediente, art. 164, § 2º, do CODJ) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJMS: página de feriados forenses 2026; 03/04/2026 TJMS: página de feriados forenses 2026
- **Fundamento:** Página de feriados forenses do TJMS 2026 (Portaria 983/2025, não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 252. `tjms-2026-dia-servidor`

**TJMS 2026: o Dia do Servidor é 30/10 (feriado): 28/10 conta e 30/10 não**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJMS: página de feriados forenses 2026; 02/11/2026 Finados
- **Fundamento:** Página de feriados forenses do TJMS 2026 (Portaria 983/2025, não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 253. `tjro-2026-carnaval-cinzas`

**TJRO 2026: 16 e 17/02 (Carnaval) e 18/02 (Cinzas), pontos facultativos sem expediente, não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJRO: Ato 2579/2025 compilado; 17/02/2026 TJRO: Ato 2579/2025 compilado; 18/02/2026 TJRO: Ato 2579/2025 compilado
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 254. `tjro-2026-semana-santa`

**TJRO 2026: 02/04 (Quinta-feira Santa, ponto facultativo) e 03/04 (Sexta-feira Santa) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJRO: Ato 2579/2025 compilado; 03/04/2026 TJRO: Ato 2579/2025 compilado
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 255. `tjro-2026-ponto-facultativo-20-abril`

**TJRO 2026: 20/04 (ponto facultativo) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJRO: Ato 2579/2025 compilado; 21/04/2026 Tiradentes
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 256. `tjro-2026-corpus-christi`

**TJRO 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJRO: Ato 2579/2025 compilado; 05/06/2026 TJRO: Ato 2579/2025 compilado
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 257. `tjro-2026-dia-trabalhador-da-justica`

**TJRO 2026: 20/07 (Dia do Trabalhador da Justiça Estadual, ponto facultativo) não conta**

- **Entrada:** publicação em **16/07/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 16/07/2026 (quinta-feira) · **início da contagem:** 17/07/2026 (sexta-feira)
- **Vencimento esperado:** **22/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/07/2026 TJRO: Ato 2579/2025 compilado
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 258. `tjro-2026-dia-do-advogado-transferido`

**TJRO 2026: o Dia do Advogado foi transferido para 10/08: 10/08 não conta e 11/08 conta**

- **Entrada:** publicação em **06/08/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 06/08/2026 (quinta-feira) · **início da contagem:** 07/08/2026 (sexta-feira)
- **Vencimento esperado:** **12/08/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJRO: Ato 2579/2025 compilado
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 259. `tjro-2026-dia-servidor-transferido`

**TJRO 2026: o Dia do Servidor foi transferido para 30/10: 28/10 conta e 30/10 não**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJRO: Ato 2579/2025 compilado; 02/11/2026 Finados
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 260. `tjro-2026-dia-da-justica-transferido`

**TJRO 2026: o Dia da Justiça foi transferido para 07/12: 07/12 não conta e 08/12 conta (municipal só em duas comarcas)**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRO** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 08/12/2026 (terça-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJRO: Ato 2579/2025 compilado
- **Fundamento:** Ato TJRO 2579/2025 compilado, arts. 1º, 3º, 3º-C e 5º e Anexo Único (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 261. `tjpb-2026-carnaval-meio-expediente`

**TJPB 2026: 11/02 tem expediente só das 7h às 13h (festejos de Carnaval) e protrai o vencimento**

- **Entrada:** publicação em **09/02/2026 (segunda-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 09/02/2026 (segunda-feira) · **início da contagem:** 10/02/2026 (terça-feira)
- **Vencimento esperado:** **12/02/2026 (quinta-feira)** · prorrogado
- **Como foi contado (dias excluídos):** 11/02/2026 TJPB: expediente das 7h às 13h: protrai o vencimento (CPC, art. 224, § 1º)
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 262. `tjpb-2026-data-magna`

**TJPB 2026: 05/08 (Data Magna da Paraíba, feriado estadual) não conta**

- **Entrada:** publicação em **04/08/2026 (terça-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 04/08/2026 (terça-feira) · **início da contagem:** 06/08/2026 (quinta-feira)
- **Vencimento esperado:** **07/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 05/08/2026 TJPB: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 263. `tjpb-2026-dia-servidor`

**TJPB 2026: 28/10 conta e 30/10 (Dia do Servidor transferido pelo Ato Conjunto 9/2026, texto não lido) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPB** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJPB: calendário 2026 do tribunal; 02/11/2026 Finados
- **Fundamento:** Calendário 2026 do TJPB, sem ato normativo lido (lido em 14/10/2026), e Ato Conjunto 9/2026 (transferência do Dia do Servidor para 30/10; texto não lido, decisão do revisor em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 264. `tjrn-2026-carnaval-cinzas`

**TJRN 2026: 16 e 17/02 (Carnaval) e 18/02 (Cinzas), feriados pela LC estadual 643/2018, não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJRN: Portaria Conjunta 02/2026; 17/02/2026 TJRN: Portaria Conjunta 02/2026; 18/02/2026 TJRN: Portaria Conjunta 02/2026
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 265. `tjrn-2026-semana-santa`

**TJRN 2026: 01, 02 e 03/04 (Semana Santa, feriados pela LC estadual 643/2018) não contam**

- **Entrada:** publicação em **30/03/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 30/03/2026 (segunda-feira) · **início da contagem:** 31/03/2026 (terça-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJRN: Portaria Conjunta 02/2026; 02/04/2026 TJRN: Portaria Conjunta 02/2026; 03/04/2026 TJRN: Portaria Conjunta 02/2026
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 266. `tjrn-2026-dia-do-advogado-antecipado`

**TJRN 2026: o Dia do Advogado foi antecipado para 10/08 (LC estadual 643/2018): 10/08 não conta e 11/08 conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 11/08/2026 (terça-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJRN: Portaria Conjunta 02/2026
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 267. `tjrn-2026-dia-servidor`

**TJRN 2026: o Dia do Servidor é 30/10 (LC estadual 122/1994, art. 230): 28/10 conta e 30/10 não**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJRN: Portaria Conjunta 02/2026; 02/11/2026 Finados
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 268. `tjrn-2026-dia-da-justica-antecipado`

**TJRN 2026: o Dia da Justiça foi antecipado para 07/12 (LC estadual 643/2018): 07/12 não conta e 08/12 conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRN** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 08/12/2026 (terça-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJRN: Portaria Conjunta 02/2026
- **Fundamento:** Portaria Conjunta TJRN 02/2026, art. 1º (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 269. `tjac-2026-dia-do-catolico-evangelico`

**TJAC 2026: 22/01 (Dia do Católico, adiado do dia 20) e 23/01 (Dia do Evangélico) não contam**

- **Entrada:** publicação em **21/01/2026 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 21/01/2026 (quarta-feira) · **início da contagem:** 26/01/2026 (segunda-feira)
- **Vencimento esperado:** **28/01/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 22/01/2026 TJAC: Portaria PRESI 6569/2025; 23/01/2026 TJAC: Portaria PRESI 6569/2025
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 270. `tjac-2026-carnaval-cinzas`

**TJAC 2026: 16 e 17/02 (Carnaval) e 18/02 (Cinzas), feriados forenses, não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJAC: Portaria PRESI 6569/2025; 17/02/2026 TJAC: Portaria PRESI 6569/2025; 18/02/2026 TJAC: Portaria PRESI 6569/2025
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 271. `tjac-2026-semana-santa`

**TJAC 2026: 02/04 (Quinta-feira Santa) e 03/04 (Sexta-feira da Paixão) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJAC: Portaria PRESI 6569/2025; 03/04/2026 TJAC: Portaria PRESI 6569/2025
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 272. `tjac-2026-aniversario-do-estado`

**TJAC 2026: 15/06 (Aniversário do Estado do Acre) não conta**

- **Entrada:** publicação em **12/06/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 12/06/2026 (sexta-feira) · **início da contagem:** 16/06/2026 (terça-feira)
- **Vencimento esperado:** **17/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 15/06/2026 TJAC: Portaria PRESI 6569/2025
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 273. `tjac-2026-dia-do-advogado`

**TJAC 2026: 11/08 (Dia do Advogado, feriado regimental) não conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **12/08/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/08/2026 TJAC: Portaria PRESI 6569/2025
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 274. `tjac-2026-dia-servidor-adiado`

**TJAC 2026: o Dia do Servidor foi adiado para 30/10: 28/10 conta e 30/10 não**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJAC: Portaria PRESI 6569/2025; 02/11/2026 Finados
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 275. `tjac-2026-tratado-de-petropolis`

**TJAC 2026: o Tratado de Petrópolis foi adiado para 19/11: 17/11 conta e 19/11 não**

- **Entrada:** publicação em **16/11/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 16/11/2026 (segunda-feira) · **início da contagem:** 17/11/2026 (terça-feira)
- **Vencimento esperado:** **23/11/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 19/11/2026 TJAC: Portaria PRESI 6569/2025; 20/11/2026 Consciência Negra
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 276. `tjac-2026-dia-da-justica`

**TJAC 2026: 08/12 (Dia da Justiça, feriado regimental) não conta**

- **Entrada:** publicação em **07/12/2026 (segunda-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAC** · modo conservador
- **Publicação / dia do começo:** 07/12/2026 (segunda-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 08/12/2026 TJAC: Portaria PRESI 6569/2025
- **Fundamento:** Portaria PRESI TJAC 6569/2025, art. 1º e tabelas mensais (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 277. `tjrr-2026-carnaval-cinzas`

**TJRR 2026: 16 e 17/02 (Carnaval) e 18/02 (Cinzas) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJRR: Portaria 1558/2025; 17/02/2026 TJRR: Portaria 1558/2025; 18/02/2026 TJRR: Portaria 1558/2025
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 278. `tjrr-2026-semana-santa`

**TJRR 2026: 01, 02 e 03/04 (Semana Santa) não contam**

- **Entrada:** publicação em **30/03/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 30/03/2026 (segunda-feira) · **início da contagem:** 31/03/2026 (terça-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJRR: Portaria 1558/2025; 02/04/2026 TJRR: Portaria 1558/2025; 03/04/2026 TJRR: Portaria 1558/2025
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 279. `tjrr-2026-ponto-facultativo-20-abril`

**TJRR 2026: 20/04 (ponto facultativo sem expediente) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJRR: Portaria 1558/2025; 21/04/2026 Tiradentes
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 280. `tjrr-2026-corpus-christi`

**TJRR 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo sem expediente) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJRR: Portaria 1558/2025; 05/06/2026 TJRR: Portaria 1558/2025
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 281. `tjrr-2026-dia-dos-magistrados`

**TJRR 2026: 10/08 (ponto facultativo sem expediente) e 11/08 (Dia dos Magistrados) não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJRR: Portaria 1558/2025; 11/08/2026 TJRR: Portaria 1558/2025
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 282. `tjrr-2026-aniversario-do-estado`

**TJRR 2026: 05/10 (Aniversário do Estado de Roraima) não conta**

- **Entrada:** publicação em **02/10/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 02/10/2026 (sexta-feira) · **início da contagem:** 06/10/2026 (terça-feira)
- **Vencimento esperado:** **07/10/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 05/10/2026 TJRR: Portaria 1558/2025
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 283. `tjrr-2026-dia-servidor`

**TJRR 2026: 28/10 (Dia do Servidor, feriado) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2026 TJRR: Portaria 1558/2025; 02/11/2026 Finados
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 284. `tjrr-2026-dia-da-justica`

**TJRR 2026: 07/12 (ponto facultativo sem expediente) e 08/12 (Dia da Justiça) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJRR** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJRR: Portaria 1558/2025; 08/12/2026 TJRR: Portaria 1558/2025
- **Fundamento:** Portaria TJRR/PR 1558/2025, art. 3º e Anexo Único (lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 285. `tjap-2026-carnaval-cinzas`

**TJAP 2026: 16 e 17/02 (Carnaval) e 18/02 (Cinzas) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJAP: calendário 2026 do tribunal; 17/02/2026 TJAP: calendário 2026 do tribunal; 18/02/2026 TJAP: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 286. `tjap-2026-padroeiro-e-expediente-suspenso`

**TJAP 2026: 19/03 (Padroeiro do Estado) e 20/03 (expediente suspenso) não contam**

- **Entrada:** publicação em **17/03/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 17/03/2026 (terça-feira) · **início da contagem:** 18/03/2026 (quarta-feira)
- **Vencimento esperado:** **24/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 19/03/2026 TJAP: calendário 2026 do tribunal; 20/03/2026 TJAP: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 287. `tjap-2026-semana-santa`

**TJAP 2026: 01, 02 e 03/04 (Semana Santa) não contam**

- **Entrada:** publicação em **30/03/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 30/03/2026 (segunda-feira) · **início da contagem:** 31/03/2026 (terça-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJAP: calendário 2026 do tribunal; 02/04/2026 TJAP: calendário 2026 do tribunal; 03/04/2026 TJAP: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 288. `tjap-2026-expediente-suspenso-20-abril`

**TJAP 2026: 20/04 (expediente suspenso) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJAP: calendário 2026 do tribunal; 21/04/2026 Tiradentes
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 289. `tjap-2026-dia-de-cabralzinho`

**TJAP 2026: 15/05 (Dia de Cabralzinho, feriado estadual) não conta**

- **Entrada:** publicação em **13/05/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 13/05/2026 (quarta-feira) · **início da contagem:** 14/05/2026 (quinta-feira)
- **Vencimento esperado:** **18/05/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 15/05/2026 TJAP: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 290. `tjap-2026-dia-do-advogado`

**TJAP 2026: 10/08 (expediente suspenso) e 11/08 (Dia do Advogado) não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJAP: calendário 2026 do tribunal; 11/08/2026 TJAP: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 291. `tjap-2026-dezembro`

**TJAP 2026: 07/12 (expediente suspenso) e 08/12 (Dia da Justiça) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJAP: calendário 2026 do tribunal; 08/12/2026 TJAP: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJAP, sem portaria lida (lido em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 292. `tjto-2026-carnaval`

**TJTO 2026: 16 e 17/02 (Carnaval) não contam; 18/02 (Cinzas) não consta e conta**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **19/02/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJTO: Portaria 3741/2025 (notícia oficial); 17/02/2026 TJTO: Portaria 3741/2025 (notícia oficial)
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 293. `tjto-2026-semana-santa`

**TJTO 2026: 01, 02 e 03/04 (Semana Santa) não contam**

- **Entrada:** publicação em **30/03/2026 (segunda-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 30/03/2026 (segunda-feira) · **início da contagem:** 31/03/2026 (terça-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 TJTO: Portaria 3741/2025 (notícia oficial); 02/04/2026 TJTO: Portaria 3741/2025 (notícia oficial); 03/04/2026 TJTO: Portaria 3741/2025 (notícia oficial)
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 294. `tjto-2026-nossa-senhora-da-natividade`

**TJTO 2026: 07/09 (Independência) e 08/09 (Padroeira do Tocantins) não contam**

- **Entrada:** publicação em **04/09/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 04/09/2026 (sexta-feira) · **início da contagem:** 09/09/2026 (quarta-feira)
- **Vencimento esperado:** **10/09/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/09/2026 Independência; 08/09/2026 TJTO: Portaria 3741/2025 (notícia oficial)
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 295. `tjto-2026-criacao-do-estado`

**TJTO 2026: 05/10 (Criação do Estado do Tocantins) não conta**

- **Entrada:** publicação em **02/10/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 02/10/2026 (sexta-feira) · **início da contagem:** 06/10/2026 (terça-feira)
- **Vencimento esperado:** **07/10/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 05/10/2026 TJTO: Portaria 3741/2025 (notícia oficial)
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 296. `tjto-2026-dia-servidor-transferido`

**TJTO 2026: o Dia do Servidor foi transferido para 30/10: 28/10 conta e 30/10 não**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJTO: Portaria 3741/2025 (notícia oficial); 02/11/2026 Finados
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 297. `tjto-2026-dia-da-justica-transferido`

**TJTO 2026: o Dia da Justiça foi transferido para 18/12: 08/12 conta e 18/12 não**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **09/12/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 298. `tjto-2026-dia-da-justica-18-dezembro`

**TJTO 2026: 18/12 (Dia da Justiça transferido) não conta**

- **Entrada:** publicação em **15/12/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 15/12/2026 (terça-feira) · **início da contagem:** 16/12/2026 (quarta-feira)
- **Vencimento esperado:** **21/01/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 10 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027); 18/12/2026 TJTO: Portaria 3741/2025 (notícia oficial)
- **Fundamento:** Portaria TJTO 3741/2025, pela notícia oficial de 10/11/2025 (portaria não lida; lida em 14/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 299. `tjpi-2026-carnaval-cinzas`

**TJPI 2026: 16 e 17/02 (Carnaval) e 18/02 (Cinzas) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 17/02/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 18/02/2026 TJPI: Provimento 59/2025 e Portaria 169/2026
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 300. `tjpi-2026-semana-santa`

**TJPI 2026: 02/04 (Quinta-feira Santa) e 03/04 (Sexta-feira Santa) não contam**

- **Entrada:** publicação em **01/04/2026 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 01/04/2026 (quarta-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 03/04/2026 TJPI: Provimento 59/2025 e Portaria 169/2026
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 301. `tjpi-2026-corpus-christi`

**TJPI 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo, Portaria 169/2026) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 05/06/2026 TJPI: Provimento 59/2025 e Portaria 169/2026
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 302. `tjpi-2026-dia-do-advogado`

**TJPI 2026: 10/08 (ponto facultativo, Portaria 169/2026) e 11/08 (Cursos Jurídicos, Dia do Advogado e do Magistrado) não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 11/08/2026 TJPI: Provimento 59/2025 e Portaria 169/2026
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 303. `tjpi-2026-dia-do-piaui`

**TJPI 2026: 19/10 (Dia do Piauí, feriado estadual) não conta**

- **Entrada:** publicação em **16/10/2026 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 16/10/2026 (sexta-feira) · **início da contagem:** 20/10/2026 (terça-feira)
- **Vencimento esperado:** **21/10/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 19/10/2026 TJPI: Provimento 59/2025 e Portaria 169/2026
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 304. `tjpi-2026-dia-servidor`

**TJPI 2026: 28/10 (Dia do Servidor Público Estadual) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 02/11/2026 Finados
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 305. `tjpi-2026-dia-da-justica`

**TJPI 2026: 07/12 (ponto facultativo, Portaria 169/2026) e 08/12 (Dia da Justiça) não contam**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 09/12/2026 (quarta-feira)
- **Vencimento esperado:** **11/12/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 08/12/2026 TJPI: Provimento 59/2025 e Portaria 169/2026
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 306. `tjpi-2026-ponto-facultativo-20-abril`

**TJPI 2026: 20/04 (ponto facultativo, Portaria 169/2026) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJPI** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJPI: Provimento 59/2025 e Portaria 169/2026; 21/04/2026 Tiradentes
- **Fundamento:** Provimento TJPI 59/2025, arts. 1º e 5º (lido em 14/10/2026), e Portaria TJPI 169/2026, arts. 1º, 2º e 7º (lida em 19/10/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-19

### 307. `tjse-2026-carnaval`

**TJSE 2026: 16/02 e 18/02 (pontos facultativos, Portaria Normativa 10/2026) e 17/02 (Carnaval, feriado) não contam**

- **Entrada:** publicação em **12/02/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 12/02/2026 (quinta-feira) · **início da contagem:** 13/02/2026 (sexta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 16/02/2026 TJSE: calendário 2026 do tribunal; 17/02/2026 TJSE: calendário 2026 do tribunal; 18/02/2026 TJSE: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 308. `tjse-2026-semana-santa`

**TJSE 2026: 02/04 (Quinta-feira Santa, ponto facultativo, Portaria Normativa 18/2026) e 03/04 (Paixão de Cristo) não contam**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 01/04/2026 (quarta-feira)
- **Vencimento esperado:** **07/04/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/04/2026 TJSE: calendário 2026 do tribunal; 03/04/2026 TJSE: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 309. `tjse-2026-ponto-facultativo-20-abril`

**TJSE 2026: 20/04 (ponto facultativo, Portaria Normativa 24/2026) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **16/04/2026 (quinta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 16/04/2026 (quinta-feira) · **início da contagem:** 17/04/2026 (sexta-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 TJSE: calendário 2026 do tribunal; 21/04/2026 Tiradentes
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 310. `tjse-2026-corpus-christi`

**TJSE 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo, Portaria Normativa 46/2026) não contam**

- **Entrada:** publicação em **02/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 02/06/2026 (terça-feira) · **início da contagem:** 03/06/2026 (quarta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 TJSE: calendário 2026 do tribunal; 05/06/2026 TJSE: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 311. `tjse-2026-festejos-juninos`

**TJSE 2026: 24/06 (São João, feriado) e 29/06 (São Pedro, ponto facultativo, Portaria Normativa 52/2026) não contam**

- **Entrada:** publicação em **23/06/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 23/06/2026 (terça-feira) · **início da contagem:** 25/06/2026 (quinta-feira)
- **Vencimento esperado:** **30/06/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/06/2026 TJSE: calendário 2026 do tribunal; 29/06/2026 TJSE: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 312. `tjse-2026-emancipacao-de-sergipe`

**TJSE 2026: 08/07 (Emancipação Política de Sergipe) não conta**

- **Entrada:** publicação em **07/07/2026 (terça-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 07/07/2026 (terça-feira) · **início da contagem:** 09/07/2026 (quinta-feira)
- **Vencimento esperado:** **10/07/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 08/07/2026 TJSE: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 313. `tjse-2026-dia-do-magistrado`

**TJSE 2026: 10/08 (ponto facultativo, Portaria Normativa 72/2026) e 11/08 (Dia do Magistrado) não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 TJSE: calendário 2026 do tribunal; 11/08/2026 TJSE: calendário 2026 do tribunal
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 314. `tjse-2026-dia-do-funcionario-publico`

**TJSE 2026: 28/10 conta e 30/10 (Dia do Funcionário Público, feriado) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJSE** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 TJSE: calendário 2026 do tribunal; 02/11/2026 Finados
- **Fundamento:** Calendário 2026 do TJSE (14/10/2026) e comunicados oficiais das Portarias Normativas 10, 18, 24, 46, 52 e 72/2026 (28/10/2026; as portarias em si não foram lidas); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-14

### 315. `stf-2027-corpus-christi`

**STF 2027: 27/05 (Corpus Christi) e 28/05 são pontos facultativos; o 27/05, no meio do prazo, conta no modo conservador e o 28/05, no vencimento, prorroga**

- **Entrada:** publicação em **25/05/2027 (terça-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 25/05/2027 (terça-feira) · **início da contagem:** 26/05/2027 (quarta-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 01/06/2027 (terça-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/05/2027 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo
- **Fundamento:** Portaria GDG/STF 189/2025, art. 1º (janeiro de 2026 a setembro de 2027; lida em 29/12/2026); CPC, arts. 219 e 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 316. `stf-2027-setembro`

**STF 2027: 06/09 (ponto facultativo, no vencimento) e 07/09 (Independência) prorrogam para 08/09**

- **Entrada:** publicação em **03/09/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 03/09/2027 (sexta-feira) · **início da contagem:** 08/09/2027 (quarta-feira)
- **Vencimento esperado:** **08/09/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 06/09/2027 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo; 07/09/2027 Independência
- **Fundamento:** Portaria GDG/STF 189/2025, art. 1º (janeiro de 2026 a setembro de 2027; lida em 29/12/2026); CPC, arts. 219 e 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 317. `stf-2027-depois-de-setembro`

**STF 2027: o ato lido vai só até setembro; prazo que vence em outubro sai sem o selo**

- **Entrada:** publicação em **20/09/2027 (segunda-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **STF** · modo conservador
- **Publicação / dia do começo:** 20/09/2027 (segunda-feira) · **início da contagem:** 21/09/2027 (terça-feira)
- **Vencimento esperado:** **11/10/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 6 sábados/domingos
- **Fundamento:** Portaria GDG/STF 189/2025, art. 1º (janeiro de 2026 a setembro de 2027; lida em 29/12/2026); CPC, arts. 219 e 224, § 1º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 318. `tst-2027-suspensao-janeiro`

**TST: recesso até 20/01/2027 e prazos suspensos também em 21 e 22/01; a contagem volta em 25/01**

- **Entrada:** publicação em **17/12/2026 (quinta-feira)** · prazo de **8 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 17/12/2026 (quinta-feira) · **início da contagem:** 18/12/2026 (sexta-feira)
- **Vencimento esperado:** **02/02/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027); 21/01/2027 Suspensão dos prazos em toda a Justiça do Trabalho (Ato Conjunto TST.CSJT.GP 82/2026); 22/01/2027 Suspensão dos prazos em toda a Justiça do Trabalho (Ato Conjunto TST.CSJT.GP 82/2026)
- **Fundamento:** Ato Conjunto TST.CSJT.GP 63/2026, Anexo, e Ato Conjunto TST.CSJT.GP 82/2026, arts. 1º e 3º (lidos em 29/12/2026); CLT, arts. 775 e 775-A
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 319. `tst-2027-suspensao-janeiro-dje`

**TST: disponibilização em 21/01/2027. Nos dias 21 e 22/01 só os prazos param e as publicações continuam (art. 3º): publicação em 22/01 e contagem desde 25/01. Confirmar: se nada se publicasse antes de 25/01, o vencimento seria um dia depois**

- **Entrada:** disponibilização no DJe em **21/01/2027 (quinta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 22/01/2027 (sexta-feira) · **início da contagem:** 25/01/2027 (segunda-feira)
- **Vencimento esperado:** **29/01/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Ato Conjunto TST.CSJT.GP 63/2026, Anexo, e Ato Conjunto TST.CSJT.GP 82/2026, arts. 1º e 3º (lidos em 29/12/2026); CLT, arts. 775 e 775-A
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 320. `tst-2027-dia-do-servidor`

**TST 2027: 29/10 (ponto facultativo, no vencimento), 01/11 (Todos os Santos) e 02/11 (Finados) prorrogam para 03/11**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TST** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 28/10/2027 (quinta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Ponto facultativo (ato do tribunal): prorroga o início ou o fim do prazo; 01/11/2027 Todos os Santos (Lei 5.010, art. 62, IV); 02/11/2027 Finados
- **Fundamento:** Ato Conjunto TST.CSJT.GP 63/2026, Anexo, e Ato Conjunto TST.CSJT.GP 82/2026, arts. 1º e 3º (lidos em 29/12/2026); CLT, arts. 775 e 775-A
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 321. `tjsp-2027-virada-15-dias`

**TJSP: 15 dias úteis publicados em 18/12/2026; recesso até 20/01, Carnaval em 08 e 09/02; Cinzas (10/02), no meio do prazo, conta**

- **Entrada:** publicação em **18/12/2026 (sexta-feira)** · prazo de **15 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 18/12/2026 (sexta-feira) · **início da contagem:** 21/01/2027 (quinta-feira)
- **Vencimento esperado:** **12/02/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 16 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027); 08/02/2027 TJSP: sem expediente (Provimento CSM 2.850/2026); 09/02/2027 TJSP: sem expediente (Provimento CSM 2.850/2026)
- **Fundamento:** Provimento CSM 2.850/2026 (lido em 29/12/2026), arts. 1º e 2º; CPC, arts. 219 e 220
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 322. `tjsp-2027-cinzas-vencimento`

**TJSP 2027: vencimento na Quarta-feira de Cinzas (10/02, expediente começa 3 horas depois) vai para 11/02**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 TJSP: sem expediente (Provimento CSM 2.850/2026); 09/02/2027 TJSP: sem expediente (Provimento CSM 2.850/2026); 10/02/2027 TJSP: expediente parcial (Provimento CSM 2.850/2026): protrai o dia do começo
- **Fundamento:** Provimento CSM 2.850/2026 (lido em 29/12/2026), art. 2º; CPC, art. 224, § 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 323. `tjsp-2027-semana-santa`

**TJSP 2027: 24/03 (quarta-feira) conta; 25/03 (Endoenças) e 26/03 (Paixão) não contam**

- **Entrada:** publicação em **23/03/2027 (terça-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 23/03/2027 (terça-feira) · **início da contagem:** 24/03/2027 (quarta-feira)
- **Vencimento esperado:** **29/03/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 25/03/2027 TJSP: sem expediente (Provimento CSM 2.850/2026); 26/03/2027 TJSP: sem expediente (Provimento CSM 2.850/2026)
- **Fundamento:** Provimento CSM 2.850/2026 (lido em 29/12/2026), art. 1º; CPC, art. 219
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 324. `tjsp-2027-corpus-christi`

**TJSP 2027: 27/05 (Corpus Christi) e 28/05 (suspensão do expediente) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 TJSP: sem expediente (Provimento CSM 2.850/2026); 28/05/2027 TJSP: sem expediente (Provimento CSM 2.850/2026)
- **Fundamento:** Provimento CSM 2.850/2026 (lido em 29/12/2026), art. 1º; CPC, art. 219
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 325. `tjsp-2027-data-magna`

**TJSP 2027: 09/07 (Data Magna do Estado) não conta**

- **Entrada:** publicação em **08/07/2027 (quinta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 08/07/2027 (quinta-feira) · **início da contagem:** 12/07/2027 (segunda-feira)
- **Vencimento esperado:** **12/07/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/07/2027 TJSP: sem expediente (Provimento CSM 2.850/2026)
- **Fundamento:** Provimento CSM 2.850/2026 (lido em 29/12/2026), art. 1º; CPC, art. 219
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 326. `tjsp-2027-dia-do-servidor`

**TJSP 2027: 28/10 (Dia do Servidor, sem transferência) não conta, 29/10 conta e 01/11 (suspensão do expediente) não conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2027 TJSP: sem expediente (Provimento CSM 2.850/2026); 01/11/2027 TJSP: sem expediente (Provimento CSM 2.850/2026); 02/11/2027 Finados
- **Fundamento:** Provimento CSM 2.850/2026 (lido em 29/12/2026), art. 1º; CPC, art. 219
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 327. `tjpr-2027-carnaval`

**TJPR 2027: 08/02 (suspensão do expediente) e 09/02 (Carnaval) não contam; 10/02 (Cinzas), que o decreto não traz, conta**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 10/02/2027 (quarta-feira)
- **Vencimento esperado:** **10/02/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 TJPR: sem expediente (Decreto Judiciário 693/2026); 09/02/2027 TJPR: sem expediente (Decreto Judiciário 693/2026)
- **Fundamento:** Decreto Judiciário TJPR 693/2026, arts. 1º a 3º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 328. `tjpr-2027-semana-santa`

**TJPR 2027: 24/03 conta; 25/03 (suspensão do expediente) e 26/03 (Paixão) não contam**

- **Entrada:** publicação em **23/03/2027 (terça-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 23/03/2027 (terça-feira) · **início da contagem:** 24/03/2027 (quarta-feira)
- **Vencimento esperado:** **29/03/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 25/03/2027 TJPR: sem expediente (Decreto Judiciário 693/2026); 26/03/2027 TJPR: sem expediente (Decreto Judiciário 693/2026)
- **Fundamento:** Decreto Judiciário TJPR 693/2026, arts. 1º a 3º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 329. `tjpr-2027-dia-do-servidor`

**TJPR 2027: 28/10 conta; 29/10 (feriado transferido) e 01/11 (suspensão do expediente) não contam**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 28/10/2027 (quinta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 TJPR: sem expediente (Decreto Judiciário 693/2026); 01/11/2027 TJPR: sem expediente (Decreto Judiciário 693/2026); 02/11/2027 Finados
- **Fundamento:** Decreto Judiciário TJPR 693/2026, arts. 1º a 3º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 330. `tjpr-2027-dia-da-justica`

**TJPR 2027: 08/12 conta (o Dia da Justiça foi transferido para 17/12)**

- **Entrada:** publicação em **07/12/2027 (terça-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJPR** · modo conservador
- **Publicação / dia do começo:** 07/12/2027 (terça-feira) · **início da contagem:** 08/12/2027 (quarta-feira)
- **Vencimento esperado:** **08/12/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Decreto Judiciário TJPR 693/2026, arts. 1º a 3º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 331. `tjba-2027-carnaval`

**TJBA 2027: 04, 05, 08, 09 e 10/02 (Carnaval e Cinzas) não contam**

- **Entrada:** publicação em **03/02/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 03/02/2027 (quarta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/02/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 05/02/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 08/02/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 09/02/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 10/02/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026)
- **Fundamento:** Decreto Judiciário TJBA 1.846/2026, arts. 5º e 8º, III (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 332. `tjba-2027-sao-joao-dois-de-julho`

**TJBA 2027: 24 e 25/06 (São João) e 02/07 (Independência da Bahia) não contam**

- **Entrada:** publicação em **23/06/2027 (quarta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 23/06/2027 (quarta-feira) · **início da contagem:** 28/06/2027 (segunda-feira)
- **Vencimento esperado:** **05/07/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 24/06/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 25/06/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 02/07/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026)
- **Fundamento:** Decreto Judiciário TJBA 1.846/2026, arts. 5º e 8º, III (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 333. `tjba-2027-outubro`

**TJBA 2027: 11/10 (sem expediente) e 12/10 (Nossa Senhora Aparecida) não contam**

- **Entrada:** publicação em **08/10/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 08/10/2027 (sexta-feira) · **início da contagem:** 13/10/2027 (quarta-feira)
- **Vencimento esperado:** **13/10/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/10/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 12/10/2027 Nossa Senhora Aparecida
- **Fundamento:** Decreto Judiciário TJBA 1.846/2026, arts. 5º e 8º, III (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 334. `tjba-2027-novembro`

**TJBA 2027: 29/10 (Dia do Servidor), 01/11 e 02/11 (Finados) não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJBA** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 01/11/2027 TJBA: sem expediente (Decreto Judiciário 1.846/2026); 02/11/2027 Finados
- **Fundamento:** Decreto Judiciário TJBA 1.846/2026, arts. 5º e 8º, III (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 335. `tjdf-2027-semana-santa`

**TJDFT 2027: Semana Santa de quarta a sexta-feira (24 a 26/03) não conta**

- **Entrada:** publicação em **23/03/2027 (terça-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJDF** · modo conservador
- **Publicação / dia do começo:** 23/03/2027 (terça-feira) · **início da contagem:** 29/03/2027 (segunda-feira)
- **Vencimento esperado:** **29/03/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/03/2027 TJDF: sem expediente (Portaria Conjunta 85/2026); 25/03/2027 TJDF: sem expediente (Portaria Conjunta 85/2026); 26/03/2027 TJDF: sem expediente (Portaria Conjunta 85/2026)
- **Fundamento:** Portaria Conjunta TJDFT 85/2026, arts. 2º, 4º e 5º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 336. `tjpe-2027-corpus-christi-transferido`

**TJPE 2027: 27/05 conta e 28/05 (Corpus Christi transferido) não conta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/05/2027 TJPE: sem expediente (Ato 1502/2026)
- **Fundamento:** Ato TJPE 1502/2026, arts. 1º e 4º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 337. `tjpe-2027-sao-joao`

**TJPE 2027: 23 a 30/06 (São João e feriados forenses) não contam**

- **Entrada:** publicação em **22/06/2027 (terça-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 22/06/2027 (terça-feira) · **início da contagem:** 01/07/2027 (quinta-feira)
- **Vencimento esperado:** **01/07/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 23/06/2027 TJPE: sem expediente (Ato 1502/2026); 24/06/2027 TJPE: sem expediente (Ato 1502/2026); 25/06/2027 TJPE: sem expediente (Ato 1502/2026); 28/06/2027 TJPE: sem expediente (Ato 1502/2026); 29/06/2027 TJPE: sem expediente (Ato 1502/2026); 30/06/2027 TJPE: sem expediente (Ato 1502/2026)
- **Fundamento:** Ato TJPE 1502/2026, arts. 1º e 4º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 338. `tjpe-2027-cursos-juridicos-antecipado`

**TJPE 2027: 09/08 (feriado antecipado) não conta e 11/08 conta**

- **Entrada:** publicação em **06/08/2027 (sexta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 06/08/2027 (sexta-feira) · **início da contagem:** 10/08/2027 (terça-feira)
- **Vencimento esperado:** **11/08/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/08/2027 TJPE: sem expediente (Ato 1502/2026)
- **Fundamento:** Ato TJPE 1502/2026, arts. 1º e 4º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 339. `tjpe-2027-novembro`

**TJPE 2027: 28/10 conta; 29/10 (Dia do Servidor), 01/11 (art. 4º) e 02/11 não contam**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **2 dias** (CPC, dias úteis) · tribunal **TJPE** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 28/10/2027 (quinta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 TJPE: sem expediente (Ato 1502/2026); 01/11/2027 TJPE: sem expediente (Ato 1502/2026); 02/11/2027 Finados
- **Fundamento:** Ato TJPE 1502/2026, arts. 1º e 4º (lido em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 340. `tjce-2027-janeiro`

**TJCE: prazo que vence em janeiro de 2027, último mês que a portaria alcança: com selo**

- **Entrada:** publicação em **10/12/2026 (quinta-feira)** · prazo de **10 dias** (CPC, dias úteis) · tribunal **TJCE** · modo conservador
- **Publicação / dia do começo:** 10/12/2026 (quinta-feira) · **início da contagem:** 11/12/2026 (sexta-feira)
- **Vencimento esperado:** **26/01/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027)
- **Fundamento:** Portaria TJCE 2924/2025, art. 1º e Anexo Único (janeiro de 2026 a janeiro de 2027); CPC, arts. 219 e 220
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 341. `trf4-2027-data-magna`

**TRF4 2027: 20/09 (Data Magna do Rio Grande do Sul, sede do Tribunal) não conta. Confirmar se vale também para processos de Santa Catarina e do Paraná**

- **Entrada:** publicação em **17/09/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TRF4** · modo conservador
- **Publicação / dia do começo:** 17/09/2027 (sexta-feira) · **início da contagem:** 21/09/2027 (terça-feira)
- **Vencimento esperado:** **21/09/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/09/2027 TRF4: sem expediente (calendário oficial de 2027)
- **Fundamento:** Calendário de Feriados 2027 do TRF4 (lido em 29/12/2026; Portaria TRF4 1064/2022, art. 1º); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 342. `trf4-2027-dia-do-servidor`

**TRF4 2027: 28/10 (Dia do Servidor, sem transferência) não conta e 29/10 conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TRF4** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **29/10/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2027 TRF4: sem expediente (calendário oficial de 2027)
- **Fundamento:** Calendário de Feriados 2027 do TRF4 (lido em 29/12/2026; Portaria TRF4 1064/2022, art. 1º); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 343. `tjma-2027-carnaval-cinzas`

**TJMA 2027: 08 e 09/02 (Carnaval) e 10/02 (Cinzas, ponto facultativo sem expediente) não contam**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 TJMA: sem expediente (Resolução-GP 113/2026); 09/02/2027 TJMA: sem expediente (Resolução-GP 113/2026); 10/02/2027 TJMA: sem expediente (Resolução-GP 113/2026)
- **Fundamento:** Resolução-GP TJMA 113/2026, art. 1º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 344. `tjma-2027-semana-santa`

**TJMA 2027: 24/03 (ponto facultativo sem expediente), 25 e 26/03 não contam**

- **Entrada:** publicação em **23/03/2027 (terça-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 23/03/2027 (terça-feira) · **início da contagem:** 29/03/2027 (segunda-feira)
- **Vencimento esperado:** **29/03/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/03/2027 TJMA: sem expediente (Resolução-GP 113/2026); 25/03/2027 TJMA: sem expediente (Resolução-GP 113/2026); 26/03/2027 TJMA: sem expediente (Resolução-GP 113/2026)
- **Fundamento:** Resolução-GP TJMA 113/2026, art. 1º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 345. `tjma-2027-corpus-christi`

**TJMA 2027: 27/05 (Corpus Christi) e 28/05 (ponto facultativo sem expediente) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 TJMA: sem expediente (Resolução-GP 113/2026); 28/05/2027 TJMA: sem expediente (Resolução-GP 113/2026)
- **Fundamento:** Resolução-GP TJMA 113/2026, art. 1º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 346. `tjma-2027-dia-do-servidor`

**TJMA 2027: 28/10 (feriado) e 29/10 (ponto facultativo sem expediente) não contam; 01/11 conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMA** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 01/11/2027 (segunda-feira)
- **Vencimento esperado:** **01/11/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2027 TJMA: sem expediente (Resolução-GP 113/2026); 29/10/2027 TJMA: sem expediente (Resolução-GP 113/2026)
- **Fundamento:** Resolução-GP TJMA 113/2026, art. 1º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 347. `tjms-2027-carnaval-cinzas`

**TJMS 2027: 08 e 09/02 (Carnaval) e 10/02 (Cinzas) não contam**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 TJMS: sem expediente (Portaria 3512/2026); 09/02/2027 TJMS: sem expediente (Portaria 3512/2026); 10/02/2027 TJMS: sem expediente (Portaria 3512/2026)
- **Fundamento:** Portaria TJMS 3512/2026, art. 1º e parágrafo único (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 348. `tjms-2027-corpus-christi`

**TJMS 2027: 27/05 (Corpus Christi) e 28/05 (ponto facultativo sem expediente) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 TJMS: sem expediente (Portaria 3512/2026); 28/05/2027 TJMS: sem expediente (Portaria 3512/2026)
- **Fundamento:** Portaria TJMS 3512/2026, art. 1º e parágrafo único (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 349. `tjms-2027-divisao-do-estado`

**TJMS 2027: 11/10 (Divisão do Estado) e 12/10 (Nossa Senhora Aparecida) não contam**

- **Entrada:** publicação em **08/10/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 08/10/2027 (sexta-feira) · **início da contagem:** 13/10/2027 (quarta-feira)
- **Vencimento esperado:** **13/10/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/10/2027 TJMS: sem expediente (Portaria 3512/2026); 12/10/2027 Nossa Senhora Aparecida
- **Fundamento:** Portaria TJMS 3512/2026, art. 1º e parágrafo único (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 350. `tjms-2027-dia-do-servidor`

**TJMS 2027: 29/10 (Dia do Servidor), 01/11 (ponto facultativo sem expediente) e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJMS** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 TJMS: sem expediente (Portaria 3512/2026); 01/11/2027 TJMS: sem expediente (Portaria 3512/2026); 02/11/2027 Finados
- **Fundamento:** Portaria TJMS 3512/2026, art. 1º e parágrafo único (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 351. `tjto-2027-setembro`

**TJTO 2027: 06/09 (feriado transferido de 11/08), 07/09 (Independência) e 08/09 (Padroeira do Tocantins) não contam**

- **Entrada:** publicação em **03/09/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 03/09/2027 (sexta-feira) · **início da contagem:** 09/09/2027 (quinta-feira)
- **Vencimento esperado:** **09/09/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 06/09/2027 TJTO: sem expediente (Portaria 3474/2026); 07/09/2027 Independência; 08/09/2027 TJTO: sem expediente (Portaria 3474/2026)
- **Fundamento:** Portaria TJTO 3474/2026, arts. 1º a 3º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 352. `tjto-2027-criacao-do-estado`

**TJTO 2027: 05/10 (Criação do Estado do Tocantins) não conta**

- **Entrada:** publicação em **04/10/2027 (segunda-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 04/10/2027 (segunda-feira) · **início da contagem:** 06/10/2027 (quarta-feira)
- **Vencimento esperado:** **06/10/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 05/10/2027 TJTO: sem expediente (Portaria 3474/2026)
- **Fundamento:** Portaria TJTO 3474/2026, arts. 1º a 3º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 353. `tjto-2027-dia-do-servidor`

**TJTO 2027: 28 e 29/10 contam; 01/11 (Dia do Servidor transferido) e 02/11 não contam**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **3 dias** (CPC, dias úteis) · tribunal **TJTO** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 28/10/2027 (quinta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/11/2027 TJTO: sem expediente (Portaria 3474/2026); 02/11/2027 Finados
- **Fundamento:** Portaria TJTO 3474/2026, arts. 1º a 3º (lida em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 354. `tjap-2027-padroeiro`

**TJAP 2027: 19/03 (Padroeiro do Estado) não conta**

- **Entrada:** publicação em **18/03/2027 (quinta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 18/03/2027 (quinta-feira) · **início da contagem:** 22/03/2027 (segunda-feira)
- **Vencimento esperado:** **22/03/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 19/03/2027 TJAP: sem expediente (Portarias 80821 e 80846/2026-GP)
- **Fundamento:** Portarias TJAP 80821/2026-GP, arts. 1º e 3º, e 80846/2026-GP, arts. 1º e 4º (lidas em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 355. `tjap-2027-corpus-christi`

**TJAP 2027: 27/05 (ponto facultativo com prazos suspensos) e 28/05 (expediente suspenso) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 TJAP: sem expediente (Portarias 80821 e 80846/2026-GP); 28/05/2027 TJAP: sem expediente (Portarias 80821 e 80846/2026-GP)
- **Fundamento:** Portarias TJAP 80821/2026-GP, arts. 1º e 3º, e 80846/2026-GP, arts. 1º e 4º (lidas em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 356. `tjap-2027-territorio-federal`

**TJAP 2027: 13/09 (aniversário do ex-Território Federal do Amapá) não conta**

- **Entrada:** publicação em **10/09/2027 (sexta-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 10/09/2027 (sexta-feira) · **início da contagem:** 14/09/2027 (terça-feira)
- **Vencimento esperado:** **14/09/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 13/09/2027 TJAP: sem expediente (Portarias 80821 e 80846/2026-GP)
- **Fundamento:** Portarias TJAP 80821/2026-GP, arts. 1º e 3º, e 80846/2026-GP, arts. 1º e 4º (lidas em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 357. `tjap-2027-dia-do-evangelico`

**TJAP 2027: 30/11 (Dia do Evangélico, ponto facultativo com prazos suspensos) não conta**

- **Entrada:** publicação em **29/11/2027 (segunda-feira)** · prazo de **1 dias** (CPC, dias úteis) · tribunal **TJAP** · modo conservador
- **Publicação / dia do começo:** 29/11/2027 (segunda-feira) · **início da contagem:** 01/12/2027 (quarta-feira)
- **Vencimento esperado:** **01/12/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 30/11/2027 TJAP: sem expediente (Portarias 80821 e 80846/2026-GP)
- **Fundamento:** Portarias TJAP 80821/2026-GP, arts. 1º e 3º, e 80846/2026-GP, arts. 1º e 4º (lidas em 29/12/2026); CPC, arts. 219 e 224
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 358. `trt2-2027-suspensao-janeiro`

**TRT2: recesso até 20/01/2027 e prazos suspensos também em 21 e 22/01; a contagem volta em 25/01 (feriado municipal de São Paulo, que não entra)**

- **Entrada:** publicação em **17/12/2026 (quinta-feira)** · prazo de **8 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 17/12/2026 (quinta-feira) · **início da contagem:** 18/12/2026 (sexta-feira)
- **Vencimento esperado:** **02/02/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027); 21/01/2027 Suspensão dos prazos em toda a Justiça do Trabalho; 22/01/2027 Suspensão dos prazos em toda a Justiça do Trabalho
- **Fundamento:** Ato Conjunto TST.CSJT.GP 82/2026, arts. 1º e 3º (lido em 29/12/2026); CLT, arts. 775 e 775-A
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 359. `trt2-2027-suspensao-janeiro-dje`

**TRT2: disponibilização em 08/01/2027, no recesso: publicação em 21/01, primeiro dia útil depois dele (há expediente), e contagem desde 25/01, quando os prazos voltam. Mesma dúvida do cenário do TST**

- **Entrada:** disponibilização no DJe em **08/01/2027 (sexta-feira)** · prazo de **8 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 21/01/2027 (quinta-feira) · **início da contagem:** 25/01/2027 (segunda-feira)
- **Vencimento esperado:** **03/02/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 22/01/2027 Suspensão dos prazos em toda a Justiça do Trabalho
- **Fundamento:** Ato Conjunto TST.CSJT.GP 82/2026, arts. 1º e 3º (lido em 29/12/2026); CLT, arts. 775 e 775-A
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 360. `trt11-2027-suspensao-janeiro`

**TRT11 (sem calendário de 2027 lido): a suspensão de 21 e 22/01/2027 vale em toda a Justiça do Trabalho; sem selo**

- **Entrada:** publicação em **17/12/2026 (quinta-feira)** · prazo de **8 dias** (CLT, dias úteis) · tribunal **TRT11** · modo conservador
- **Publicação / dia do começo:** 17/12/2026 (quinta-feira) · **início da contagem:** 18/12/2026 (sexta-feira)
- **Vencimento esperado:** **02/02/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 14 sábados/domingos; suspensão de 23 dias (21/12/2026 a 20/01/2027); 21/01/2027 Suspensão dos prazos em toda a Justiça do Trabalho; 22/01/2027 Suspensão dos prazos em toda a Justiça do Trabalho
- **Fundamento:** Ato Conjunto TST.CSJT.GP 82/2026, arts. 1º e 3º (lido em 29/12/2026); CLT, arts. 775 e 775-A
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 361. `trt7-carnaval-cinzas`

**TRT7 2026: Carnaval e Quarta-feira de Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT7** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (sem expediente)
- **Fundamento:** Portaria TRT7.GP 518/2025, art. 1º, com a Portaria 64/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 362. `trt7-data-magna-ceara`

**TRT7 2026: 25/03 (Data Magna do Ceará) não conta**

- **Entrada:** publicação em **24/03/2026 (terça-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT7** · modo conservador
- **Publicação / dia do começo:** 24/03/2026 (terça-feira) · **início da contagem:** 26/03/2026 (quinta-feira)
- **Vencimento esperado:** **27/03/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 25/03/2026 Data Magna do Ceará
- **Fundamento:** Portaria TRT7.GP 518/2025, art. 1º, com a Portaria 64/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 363. `trt7-pontos-facultativos-agosto`

**TRT7 2026: 10/08 (ponto facultativo, Portaria 64/2026) e 11/08 não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT7** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 Ponto facultativo (sem expediente, Portaria 64/2026); 11/08/2026 Criação dos Cursos Jurídicos
- **Fundamento:** Portaria TRT7.GP 518/2025, art. 1º, com a Portaria 64/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 364. `trt7-dia-do-servidor`

**TRT7 2026: 28/10 conta e 30/10 (transferência do Dia do Servidor) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT7** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10); 02/11/2026 Finados
- **Fundamento:** Portaria TRT7.GP 518/2025, art. 1º, com a Portaria 64/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 365. `trt4-carnaval-cinzas`

**TRT4 2026: Carnaval e Quarta-feira de Cinzas (ponto facultativo, RA 10/2026) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT4** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (ponto facultativo: não há contagem de prazos)
- **Fundamento:** Portaria TRT4 08/2025 (compilada), Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 366. `trt4-pontos-facultativos-abril`

**TRT4 2026: 20/04 (ponto facultativo, RA 10/2026) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT4** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Ponto facultativo (não há contagem de prazos); 21/04/2026 Tiradentes
- **Fundamento:** Portaria TRT4 08/2025 (compilada), Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 367. `trt4-pontos-facultativos-agosto`

**TRT4 2026: 10/08 (ponto facultativo, RA 10/2026) e 11/08 não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT4** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 Ponto facultativo (não há contagem de prazos); 11/08/2026 Dia do Magistrado e do Advogado (Lei 5.010, art. 62, IV)
- **Fundamento:** Portaria TRT4 08/2025 (compilada), Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 368. `trt4-dia-do-servidor`

**TRT4 2026: 28/10 conta e 30/10 (transferência do Dia do Servidor) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT4** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10); 02/11/2026 Finados
- **Fundamento:** Portaria TRT4 08/2025 (compilada), Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 369. `trt6-carnaval-cinzas`

**TRT6 2026: Carnaval e Quarta-feira de Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT6** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (feriado regimental)
- **Fundamento:** Portaria TRT6-GP 495/2025, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 370. `trt6-data-magna-pernambuco`

**TRT6 2026: 06/03 (Data Magna de Pernambuco) não conta**

- **Entrada:** publicação em **05/03/2026 (quinta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT6** · modo conservador
- **Publicação / dia do começo:** 05/03/2026 (quinta-feira) · **início da contagem:** 09/03/2026 (segunda-feira)
- **Vencimento esperado:** **10/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 06/03/2026 Data Magna do Estado de Pernambuco
- **Fundamento:** Portaria TRT6-GP 495/2025, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 371. `trt6-corpus-christi-sao-joao`

**TRT6 2026: Corpus Christi adiado para 23/06 e São João (24/06) não contam; 04/06 conta**

- **Entrada:** publicação em **22/06/2026 (segunda-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT6** · modo conservador
- **Publicação / dia do começo:** 22/06/2026 (segunda-feira) · **início da contagem:** 25/06/2026 (quinta-feira)
- **Vencimento esperado:** **29/06/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 23/06/2026 Corpus Christi (adiamento do feriado religioso); 24/06/2026 São João (feriado estadual e regimental)
- **Fundamento:** Portaria TRT6-GP 495/2025, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 372. `trt6-dia-do-servidor`

**TRT6 2026: 28/10 conta e 30/10 (adiamento do Dia do Servidor) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT6** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (adiamento do feriado); 02/11/2026 Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Portaria TRT6-GP 495/2025, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 373. `trt15-carnaval-cinzas`

**TRT15 2026: Carnaval e Quarta-feira de Cinzas (suspensão de expediente) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT15** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (suspensão de expediente)
- **Fundamento:** Portaria GP-CR TRT15 016/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 374. `trt15-suspensoes-abril`

**TRT15 2026: 20/04 (suspensão de expediente) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT15** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão de expediente; 21/04/2026 Tiradentes
- **Fundamento:** Portaria GP-CR TRT15 016/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 375. `trt15-data-magna-sao-paulo`

**TRT15 2026: 09/07 (Data Magna) e 10/07 (suspensão de expediente) não contam**

- **Entrada:** publicação em **08/07/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT15** · modo conservador
- **Publicação / dia do começo:** 08/07/2026 (quarta-feira) · **início da contagem:** 13/07/2026 (segunda-feira)
- **Vencimento esperado:** **15/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/07/2026 Data Magna do Estado de São Paulo; 10/07/2026 Suspensão de expediente
- **Fundamento:** Portaria GP-CR TRT15 016/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 376. `trt15-cursos-juridicos-agosto`

**TRT15 2026: 10/08 (suspensão) não conta e 11/08 (transferido) conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT15** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 11/08/2026 (terça-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 Suspensão de expediente (feriado dos Cursos Jurídicos transferido de 11/08)
- **Fundamento:** Portaria GP-CR TRT15 016/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 377. `trt12-carnaval-cinzas`

**TRT12 2026: Carnaval e Quarta-feira de Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT12** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval e Quarta-feira de Cinzas (Regimento Interno, art. 154); 17/02/2026 Carnaval e Quarta-feira de Cinzas (Regimento Interno, art. 154); 18/02/2026 Carnaval e Quarta-feira de Cinzas (Regimento Interno, art. 154)
- **Fundamento:** Portaria SEAP TRT12 191/2024 (republicada), Anexo I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 378. `trt12-semana-santa`

**TRT12 2026: Semana Santa de quarta a domingo (01 a 05/04) não conta**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT12** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 Semana Santa (Regimento Interno, art. 154); 02/04/2026 Semana Santa (Regimento Interno, art. 154); 03/04/2026 Semana Santa (Regimento Interno, art. 154)
- **Fundamento:** Portaria SEAP TRT12 191/2024 (republicada), Anexo I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 379. `trt12-agosto-transferido`

**TRT12 2026: 10/08 (feriado transferido) não conta e 11/08 conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT12** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 11/08/2026 (terça-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 Dia do Magistrado e do Advogado (transferido de 11/08, art. 2º)
- **Fundamento:** Portaria SEAP TRT12 191/2024 (republicada), Anexo I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 380. `trt12-dezembro-transferido`

**TRT12 2026: 07/12 (Dia da Justiça transferido) não conta e 08/12 conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT12** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 08/12/2026 (terça-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 Dia da Justiça (transferido de 08/12, art. 2º)
- **Fundamento:** Portaria SEAP TRT12 191/2024 (republicada), Anexo I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 381. `trt1-carnaval-cinzas`

**TRT1 2026: Carnaval e Quarta-feira de Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT1** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (inclui a Quarta-feira de Cinzas); 17/02/2026 Carnaval (inclui a Quarta-feira de Cinzas); 18/02/2026 Carnaval (inclui a Quarta-feira de Cinzas)
- **Fundamento:** Ato TRT1 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 382. `trt1-sao-jorge`

**TRT1 2026: 23/04 (São Jorge, feriado estadual) não conta**

- **Entrada:** publicação em **22/04/2026 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT1** · modo conservador
- **Publicação / dia do começo:** 22/04/2026 (quarta-feira) · **início da contagem:** 24/04/2026 (sexta-feira)
- **Vencimento esperado:** **27/04/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 23/04/2026 São Jorge (Lei estadual 5.198/2008)
- **Fundamento:** Ato TRT1 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 383. `trt1-corpus-christi-suspensao`

**TRT1 2026: 04/06 (Corpus Christi) e 05/06 (suspensão pelo Ato 56/2026) não contam**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT1** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 08/06/2026 (segunda-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi (Lei 9.093/1995; Lei estadual 11.002/2025); 05/06/2026 Suspensão do expediente e dos prazos (Ato 56/2026)
- **Fundamento:** Ato TRT1 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 384. `trt1-agosto-trabalho-a-distancia`

**TRT1 2026: 10/08 (trabalho a distância) só alerta e 11/08 não conta**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT1** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 10/08/2026 (segunda-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 14/08/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/08/2026 Instituição dos Cursos Jurídicos (Lei 5.010, art. 62, IV)
- **Fundamento:** Ato TRT1 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 385. `trt2-carnaval-cinzas`

**TRT2 2026: Carnaval e Quarta-feira de Cinzas (suspensão) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (suspensão do expediente)
- **Fundamento:** Portaria GP TRT2 50/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 386. `trt2-suspensoes-abril`

**TRT2 2026: 20/04 (suspensão de expediente) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão do expediente; 21/04/2026 Tiradentes
- **Fundamento:** Portaria GP TRT2 50/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 387. `trt2-data-magna-sao-paulo`

**TRT2 2026: 09/07 (Data Magna) e 10/07 (suspensão) não contam**

- **Entrada:** publicação em **08/07/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 08/07/2026 (quarta-feira) · **início da contagem:** 13/07/2026 (segunda-feira)
- **Vencimento esperado:** **15/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/07/2026 Data Magna do Estado de São Paulo (Lei estadual 9.497/1997); 10/07/2026 Suspensão do expediente
- **Fundamento:** Portaria GP TRT2 50/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 388. `trt2-dia-da-justica-antecipado`

**TRT2 2026: 07/12 (antecipação do Dia da Justiça) não conta e 08/12 conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 08/12/2026 (terça-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 07/12/2026 Antecipação do Dia da Justiça
- **Fundamento:** Portaria GP TRT2 50/2025, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 389. `trt3-carnaval-cinzas`

**TRT3 2026: Carnaval e Quarta-feira de Cinzas (suspensão) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT3** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (suspensão de expediente)
- **Fundamento:** Resolução Administrativa TRT3 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 390. `trt3-tiradentes-suspensao`

**TRT3 2026: 20/04 (suspensão de expediente) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT3** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão de expediente (feriado de Tiradentes no dia seguinte); 21/04/2026 Tiradentes e Data Magna de Minas Gerais
- **Fundamento:** Resolução Administrativa TRT3 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 391. `trt3-cursos-juridicos-14-agosto`

**TRT3 2026: 14/08 (feriado alterado) não conta e 11/08 conta**

- **Entrada:** publicação em **10/08/2026 (segunda-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT3** · modo conservador
- **Publicação / dia do começo:** 10/08/2026 (segunda-feira) · **início da contagem:** 11/08/2026 (terça-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Resolução Administrativa TRT3 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 392. `trt3-dia-do-servidor`

**TRT3 2026: 28/10 conta e 30/10 (alterado) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT3** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (alterado de 28/10); 02/11/2026 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Resolução Administrativa TRT3 109/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 393. `trt5-carnaval-cinzas`

**TRT5 2026: Carnaval e Quarta-feira de Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT5** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas
- **Fundamento:** Resolução Administrativa TRT5 037/2025, Anexo (feriados comuns a toda a região); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 394. `trt5-sao-joao`

**TRT5 2026: 23/06 (Véspera de São João) e 24/06 (São João) não contam**

- **Entrada:** publicação em **22/06/2026 (segunda-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT5** · modo conservador
- **Publicação / dia do começo:** 22/06/2026 (segunda-feira) · **início da contagem:** 25/06/2026 (quinta-feira)
- **Vencimento esperado:** **29/06/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 23/06/2026 Véspera de São João; 24/06/2026 São João
- **Fundamento:** Resolução Administrativa TRT5 037/2025, Anexo (feriados comuns a toda a região); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 395. `trt5-julho-2-e-3`

**TRT5 2026: 02/07 (Independência da Bahia) e 03/07 (ponto facultativo com suspensão) não contam**

- **Entrada:** publicação em **01/07/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT5** · modo conservador
- **Publicação / dia do começo:** 01/07/2026 (quarta-feira) · **início da contagem:** 06/07/2026 (segunda-feira)
- **Vencimento esperado:** **08/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/07/2026 Independência da Bahia; 03/07/2026 Ponto facultativo com suspensão do expediente e dos prazos
- **Fundamento:** Resolução Administrativa TRT5 037/2025, Anexo (feriados comuns a toda a região); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 396. `trt5-dia-do-servidor`

**TRT5 2026: 28/10 conta e 30/10 (transferido pelo Ato GP 16/2026) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT5** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10); 02/11/2026 Todos os Santos e Finados
- **Fundamento:** Resolução Administrativa TRT5 037/2025, Anexo (feriados comuns a toda a região); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 397. `trt8-carnaval-cinzas`

**TRT8 2026: Carnaval (16 e 17/02) não conta e Cinzas (ponto facultativo) só alerta**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT8** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 18/02/2026 (quarta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 25/02/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval
- **Fundamento:** Calendário 2026 do TRT8 (Portaria PRESI 1200/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 398. `trt8-suspensao-abril`

**TRT8 2026: 20/04 (suspensão de expediente) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT8** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão de expediente (Portaria 1200/2025); 21/04/2026 Tiradentes
- **Fundamento:** Calendário 2026 do TRT8 (Portaria PRESI 1200/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 399. `trt8-agosto-suspensao`

**TRT8 2026: 10/08 (suspensão) e 11/08 não contam**

- **Entrada:** publicação em **07/08/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT8** · modo conservador
- **Publicação / dia do começo:** 07/08/2026 (sexta-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **14/08/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 10/08/2026 Suspensão de expediente (Portaria 1200/2025); 11/08/2026 Instalação dos Cursos Jurídicos (Lei 5.010, art. 62, IV)
- **Fundamento:** Calendário 2026 do TRT8 (Portaria PRESI 1200/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 400. `trt8-dia-do-servidor`

**TRT8 2026: 28/10 conta e 30/10 (transferido) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT8** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10); 02/11/2026 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Calendário 2026 do TRT8 (Portaria PRESI 1200/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 401. `trt10-carnaval`

**TRT10 2026: Carnaval (16 e 17/02) não conta**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT10** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 18/02/2026 (quarta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval
- **Fundamento:** Calendário 2026 do TRT10; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 402. `trt10-corpus-christi`

**TRT10 2026: 04/06 (Corpus Christi) não conta**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT10** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 05/06/2026 (sexta-feira)
- **Vencimento esperado:** **08/06/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi
- **Fundamento:** Calendário 2026 do TRT10; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 403. `trt10-cursos-juridicos`

**TRT10 2026: 11/08 não conta**

- **Entrada:** publicação em **10/08/2026 (segunda-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT10** · modo conservador
- **Publicação / dia do começo:** 10/08/2026 (segunda-feira) · **início da contagem:** 12/08/2026 (quarta-feira)
- **Vencimento esperado:** **13/08/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 11/08/2026 Instalação dos Cursos Jurídicos e Dia do Advogado
- **Fundamento:** Calendário 2026 do TRT10; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 404. `trt10-dia-do-servidor`

**TRT10 2026: 28/10 e 30/10 só alertam; 02/11 (Finados) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT10** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 04/11/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Calendário 2026 do TRT10; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 405. `trt14-carnaval-cinzas`

**TRT14 2026: 16/02 (regimental), Carnaval e Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT14** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Feriado regimental (Carnaval); 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (regimental)
- **Fundamento:** Portaria GP TRT14 1640/2025, Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 406. `trt14-semana-santa`

**TRT14 2026: Quarta, Quinta e Sexta-feira Santa (01 a 03/04) não contam**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT14** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 Semana Santa (Quarta e Quinta Santa regimentais; Sexta-feira da Paixão); 02/04/2026 Semana Santa (Quarta e Quinta Santa regimentais; Sexta-feira da Paixão); 03/04/2026 Semana Santa (Quarta e Quinta Santa regimentais; Sexta-feira da Paixão)
- **Fundamento:** Portaria GP TRT14 1640/2025, Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 407. `trt14-corpus-christi-ponto-facultativo`

**TRT14 2026: 04/06 (Corpus Christi) e 05/06 (ponto facultativo, Portaria GP 550/2026) não contam**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT14** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 08/06/2026 (segunda-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi; 05/06/2026 Ponto facultativo (plantão; prazos prorrogados, Portaria GP 550/2026)
- **Fundamento:** Portaria GP TRT14 1640/2025, Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 408. `trt14-dia-do-servidor`

**TRT14 2026: 28/10 conta e 30/10 (transferido) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT14** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10); 02/11/2026 Finados
- **Fundamento:** Portaria GP TRT14 1640/2025, Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 409. `trt19-carnaval-cinzas`

**TRT19 2026: Carnaval e Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT19** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Cinzas
- **Fundamento:** Ato 170/GP/TRT 19ª de 2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 410. `trt19-sao-pedro`

**TRT19 2026: 29/06 (São Pedro, feriado estadual) não conta**

- **Entrada:** publicação em **26/06/2026 (sexta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT19** · modo conservador
- **Publicação / dia do começo:** 26/06/2026 (sexta-feira) · **início da contagem:** 30/06/2026 (terça-feira)
- **Vencimento esperado:** **01/07/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/06/2026 São Pedro (Lei estadual 5.509/1993)
- **Fundamento:** Ato 170/GP/TRT 19ª de 2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 411. `trt19-emancipacao-alagoas`

**TRT19 2026: 16/09 (Emancipação Política de Alagoas) não conta**

- **Entrada:** publicação em **15/09/2026 (terça-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT19** · modo conservador
- **Publicação / dia do começo:** 15/09/2026 (terça-feira) · **início da contagem:** 17/09/2026 (quinta-feira)
- **Vencimento esperado:** **18/09/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 16/09/2026 Emancipação Política do Estado de Alagoas
- **Fundamento:** Ato 170/GP/TRT 19ª de 2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 412. `trt19-pontos-facultativos-abril`

**TRT19 2026: 20/04 (ponto facultativo) só alerta e 21/04 (Tiradentes) não conta**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT19** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 20/04/2026 (segunda-feira)
- **Vencimento esperado:** **23/04/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 24/04/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2026 Tiradentes
- **Fundamento:** Ato 170/GP/TRT 19ª de 2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 413. `trt20-carnaval-cinzas`

**TRT20 2026: Carnaval e Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT20** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas (feriado regimental)
- **Fundamento:** Calendário 2026 do TRT20; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 414. `trt20-corpus-christi`

**TRT20 2026: 04/06 (Corpus Christi) não conta e 05/06 (ponto facultativo) só alerta**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT20** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 05/06/2026 (sexta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 10/06/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi
- **Fundamento:** Calendário 2026 do TRT20; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 415. `trt20-independencia-sergipe`

**TRT20 2026: 08/07 (Independência de Sergipe) não conta**

- **Entrada:** publicação em **07/07/2026 (terça-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT20** · modo conservador
- **Publicação / dia do começo:** 07/07/2026 (terça-feira) · **início da contagem:** 09/07/2026 (quinta-feira)
- **Vencimento esperado:** **10/07/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 08/07/2026 Independência de Sergipe (Constituição do Estado)
- **Fundamento:** Calendário 2026 do TRT20; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 416. `trt20-dia-do-servidor`

**TRT20 2026: 28/10 conta e 30/10 (remanejado) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT20** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (remanejado de 28/10); 02/11/2026 Finados
- **Fundamento:** Calendário 2026 do TRT20; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 417. `trt23-carnaval-cinzas`

**TRT23 2026: Carnaval e Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT23** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (regimental); 17/02/2026 Carnaval (regimental); 18/02/2026 Carnaval (regimental)
- **Fundamento:** Portaria Conjunta TRT CORREG GP 007/2026, Calendário 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 418. `trt23-corpus-christi`

**TRT23 2026: 04/06 (Corpus Christi regimental) não conta**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT23** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 05/06/2026 (sexta-feira)
- **Vencimento esperado:** **08/06/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi (regimental)
- **Fundamento:** Portaria Conjunta TRT CORREG GP 007/2026, Calendário 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 419. `trt23-suspensao-28-outubro`

**TRT23 2026: 28/10 (suspensão de prazo) e 30/10 (Dia do Servidor) não contam**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT23** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **04/11/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2026 Suspensão de prazo (Portaria Conjunta 007/2026); 30/10/2026 Dia do Servidor Público (regimental); 02/11/2026 Todos os Santos (regimental) e Finados
- **Fundamento:** Portaria Conjunta TRT CORREG GP 007/2026, Calendário 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 420. `trt23-dia-da-justica`

**TRT23 2026: 08/12 (Dia da Justiça) não conta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT23** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 Dia da Justiça (regimental)
- **Fundamento:** Portaria Conjunta TRT CORREG GP 007/2026, Calendário 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 421. `trt16-carnaval-cinzas`

**TRT16 2026: Carnaval e quarta-feira (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT16** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (segunda, terça e quarta-feira); 17/02/2026 Carnaval (segunda, terça e quarta-feira); 18/02/2026 Carnaval (segunda, terça e quarta-feira)
- **Fundamento:** Portaria GP/TRT16 681/2025 e Calendário Institucional de 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 422. `trt16-ponto-facultativo-abril`

**TRT16 2026: 20/04 (ponto facultativo com suspensão) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT16** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Ponto facultativo com suspensão do expediente e dos prazos; 21/04/2026 Tiradentes
- **Fundamento:** Portaria GP/TRT16 681/2025 e Calendário Institucional de 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 423. `trt16-adesao-maranhao`

**TRT16 2026: 27/07 (feriado de 28/07 transferido) não conta**

- **Entrada:** publicação em **24/07/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT16** · modo conservador
- **Publicação / dia do começo:** 24/07/2026 (sexta-feira) · **início da contagem:** 28/07/2026 (terça-feira)
- **Vencimento esperado:** **30/07/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/07/2026 Adesão do Maranhão à Independência (feriado transferido de 28/07)
- **Fundamento:** Portaria GP/TRT16 681/2025 e Calendário Institucional de 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 424. `trt16-dia-do-servidor`

**TRT16 2026: 28/10 conta e 30/10 (transferido) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT16** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (feriado transferido de 28/10); 02/11/2026 Finados
- **Fundamento:** Portaria GP/TRT16 681/2025 e Calendário Institucional de 2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 425. `trt24-carnaval-cinzas`

**TRT24 2026: Carnaval (16 e 17/02) não conta e a quarta-feira de Cinzas (até as 13h) protrai o começo**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT24** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (Lei 5.010, art. 62, III); 17/02/2026 Carnaval (Lei 5.010, art. 62, III); 18/02/2026 Quarta-feira de Cinzas (suspensão do expediente até as 13h): protrai o dia do começo
- **Fundamento:** Calendário 2026 do TRT24 (Portaria TRT/GP/SGJ 51/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 426. `trt24-suspensao-abril`

**TRT24 2026: 20/04 (suspensão) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT24** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão do expediente (Portaria 51/2025); 21/04/2026 Tiradentes
- **Fundamento:** Calendário 2026 do TRT24 (Portaria TRT/GP/SGJ 51/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 427. `trt24-corpus-christi-suspensao`

**TRT24 2026: 04/06 (Corpus Christi) e 05/06 (suspensão) não contam**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT24** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 08/06/2026 (segunda-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi (Lei 9.093/1995; Lei municipal 1.019/1967); 05/06/2026 Suspensão do expediente (Portaria 51/2025)
- **Fundamento:** Calendário 2026 do TRT24 (Portaria TRT/GP/SGJ 51/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 428. `trt24-dia-do-servidor`

**TRT24 2026: 28/10 conta e 30/10 (transferido) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT24** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10); 02/11/2026 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Calendário 2026 do TRT24 (Portaria TRT/GP/SGJ 51/2025); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 429. `trt22-carnaval-cinzas`

**TRT22 2026: Carnaval e Cinzas (suspensão), 16 a 18/02, não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT22** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (Lei 5.010, art. 62, III); 17/02/2026 Carnaval (Lei 5.010, art. 62, III); 18/02/2026 Quarta-feira de Cinzas (suspensão excepcional das atividades)
- **Fundamento:** Ato GP TRT22 184/2025 (calendário 2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 430. `trt22-semana-institucional-maio`

**TRT22 2026: 11 a 15/05 (prazos suspensos na Semana Institucional) não contam**

- **Entrada:** publicação em **08/05/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT22** · modo conservador
- **Publicação / dia do começo:** 08/05/2026 (sexta-feira) · **início da contagem:** 18/05/2026 (segunda-feira)
- **Vencimento esperado:** **20/05/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 11/05/2026 Semana Institucional (prazos suspensos, Ato GP 185/2025); 12/05/2026 Semana Institucional (prazos suspensos, Ato GP 185/2025); 13/05/2026 Semana Institucional (prazos suspensos, Ato GP 185/2025); 14/05/2026 Semana Institucional (prazos suspensos, Ato GP 185/2025); 15/05/2026 Semana Institucional (prazos suspensos, Ato GP 185/2025)
- **Fundamento:** Ato GP TRT22 184/2025 (calendário 2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 431. `trt22-dia-do-piaui`

**TRT22 2026: 19/10 (Dia do Piauí) não conta**

- **Entrada:** publicação em **16/10/2026 (sexta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT22** · modo conservador
- **Publicação / dia do começo:** 16/10/2026 (sexta-feira) · **início da contagem:** 20/10/2026 (terça-feira)
- **Vencimento esperado:** **21/10/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 19/10/2026 Dia do Piauí (Lei 9.093/1995; Lei estadual 176/1937)
- **Fundamento:** Ato GP TRT22 184/2025 (calendário 2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 432. `trt22-dia-do-servidor`

**TRT22 2026: 28/10 conta e 30/10 (transferido) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT22** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10); 02/11/2026 Todos os Santos e Finados
- **Fundamento:** Ato GP TRT22 184/2025 (calendário 2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 433. `trt11-carnaval-cinzas`

**TRT11 2026: Carnaval e Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT11** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval; 17/02/2026 Carnaval; 18/02/2026 Quarta-feira de Cinzas
- **Fundamento:** Calendário 2026 do TRT11 (RA 322/2025, alterada pela RA 214/2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 434. `trt11-suspensao-abril`

**TRT11 2026: 20/04 (suspensão do expediente) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT11** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão do expediente (RA 322/2025); 21/04/2026 Tiradentes
- **Fundamento:** Calendário 2026 do TRT11 (RA 322/2025, alterada pela RA 214/2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 435. `trt11-instalacao-trt11`

**TRT11 2026: 15/12 (Instalação do TRT11) não conta**

- **Entrada:** publicação em **14/12/2026 (segunda-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT11** · modo conservador
- **Publicação / dia do começo:** 14/12/2026 (segunda-feira) · **início da contagem:** 16/12/2026 (quarta-feira)
- **Vencimento esperado:** **17/12/2026 (quinta-feira)**
- **Como foi contado (dias excluídos):** 15/12/2026 Instalação do TRT11
- **Fundamento:** Calendário 2026 do TRT11 (RA 322/2025, alterada pela RA 214/2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 436. `trt11-dia-do-servidor`

**TRT11 2026: 28/10 (Dia do Servidor) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT11** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 29/10/2026 (quinta-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2026 Dia do Servidor Público
- **Fundamento:** Calendário 2026 do TRT11 (RA 322/2025, alterada pela RA 214/2026); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 437. `trt9-carnaval-cinzas`

**TRT9 2026: Carnaval e Cinzas (16 a 18/02) não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT9** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (Regimento Interno, art. 292, a); 17/02/2026 Carnaval (Regimento Interno, art. 292, a); 18/02/2026 Quarta-feira de Cinzas (Regimento Interno, art. 292, b)
- **Fundamento:** Calendário 2026 do TRT9 e portarias Presid-Correg; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 438. `trt9-suspensao-21-a-23-janeiro`

**TRT9 2026: 21 a 23/01 (suspensão de prazos) não contam**

- **Entrada:** publicação em **20/01/2026 (terça-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT9** · modo conservador
- **Publicação / dia do começo:** 20/01/2026 (terça-feira) · **início da contagem:** 26/01/2026 (segunda-feira)
- **Vencimento esperado:** **27/01/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/01/2026 Suspensão dos prazos processuais (Portaria Presid-Correg 6/2025); 22/01/2026 Suspensão dos prazos processuais (Portaria Presid-Correg 6/2025); 23/01/2026 Suspensão dos prazos processuais (Portaria Presid-Correg 6/2025)
- **Fundamento:** Calendário 2026 do TRT9 e portarias Presid-Correg; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 439. `trt9-suspensao-abril`

**TRT9 2026: 20/04 (suspensão da Portaria Conjunta 2/2026) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT9** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão de expediente e prazos (Portaria Conjunta 2/2026); 21/04/2026 Tiradentes
- **Fundamento:** Calendário 2026 do TRT9 e portarias Presid-Correg; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 440. `trt9-dia-da-justica-transferido`

**TRT9 2026: 08/12 conta (transferido para 18/12)**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT9** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **09/12/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Calendário 2026 do TRT9 e portarias Presid-Correg; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 441. `trt21-carnaval-cinzas`

**TRT21 2026: Carnaval (16 e 17/02) não conta e Cinzas (ponto facultativo) só alerta**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT21** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 18/02/2026 (quarta-feira)
- **Vencimento esperado:** **24/02/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 25/02/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (feriado regimental, art. 279, a); 17/02/2026 Carnaval (feriado regimental, art. 279, a)
- **Fundamento:** Ato Conjunto TRT21-GP/CR 4/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 442. `trt21-semana-santa`

**TRT21 2026: Semana Santa (01 a 03/04) não conta**

- **Entrada:** publicação em **31/03/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT21** · modo conservador
- **Publicação / dia do começo:** 31/03/2026 (terça-feira) · **início da contagem:** 06/04/2026 (segunda-feira)
- **Vencimento esperado:** **08/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/04/2026 Semana Santa (feriado regimental, art. 279, b); 02/04/2026 Semana Santa (feriado regimental, art. 279, b); 03/04/2026 Semana Santa (feriado regimental, art. 279, b)
- **Fundamento:** Ato Conjunto TRT21-GP/CR 4/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 443. `trt21-pontos-facultativos-junho`

**TRT21 2026: 04/06 e 05/06 (pontos facultativos) só alertam**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT21** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 04/06/2026 (quinta-feira)
- **Vencimento esperado:** **08/06/2026 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 10/06/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Ato Conjunto TRT21-GP/CR 4/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 444. `trt21-dia-da-justica`

**TRT21 2026: 08/12 (Dia da Justiça) não conta e 07/12 (ponto facultativo) só alerta**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT21** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **10/12/2026 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/12/2026 (sexta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/12/2026 Dia da Justiça (feriado regimental, art. 279, c)
- **Fundamento:** Ato Conjunto TRT21-GP/CR 4/2026; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 445. `trt17-carnaval-cinzas`

**TRT17 2026: Carnaval e Cinzas (suspensão), 16 a 18/02, não contam**

- **Entrada:** publicação em **13/02/2026 (sexta-feira)** · prazo de **5 dias** (CLT, dias úteis) · tribunal **TRT17** · modo conservador
- **Publicação / dia do começo:** 13/02/2026 (sexta-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **25/02/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/02/2026 Carnaval (Lei 5.010); 17/02/2026 Carnaval (Lei 5.010); 18/02/2026 Quarta-feira de Cinzas (suspensão de atividades e prazos, Ato Presi Secor 45/2025)
- **Fundamento:** Ato Presi Secor TRT17 44/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 446. `trt17-nossa-senhora-da-penha`

**TRT17 2026: 13/04 (Nossa Senhora da Penha, feriado estadual) não conta**

- **Entrada:** publicação em **10/04/2026 (sexta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT17** · modo conservador
- **Publicação / dia do começo:** 10/04/2026 (sexta-feira) · **início da contagem:** 14/04/2026 (terça-feira)
- **Vencimento esperado:** **15/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 13/04/2026 Nossa Senhora da Penha (leis estaduais 3.599/1983 e 11.010/2019)
- **Fundamento:** Ato Presi Secor TRT17 44/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 447. `trt17-corpus-christi-suspensao`

**TRT17 2026: 04/06 (Corpus Christi) e 05/06 (suspensão, Ato 45/2025) não contam**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT17** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 08/06/2026 (segunda-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi (feriado religioso); 05/06/2026 Suspensão de atividades e prazos (Ato Presi Secor 45/2025)
- **Fundamento:** Ato Presi Secor TRT17 44/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 448. `trt17-dia-do-servidor`

**TRT17 2026: 28/10 e 30/10 só alertam (ponto facultativo)**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT17** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **30/10/2026 (sexta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 04/11/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Ato Presi Secor TRT17 44/2025; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 449. `trt18-cinzas-suspensao`

**TRT18 2026: 18/02 (suspensão de atividades) não conta**

- **Entrada:** publicação em **17/02/2026 (terça-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT18** · modo conservador
- **Publicação / dia do começo:** 17/02/2026 (terça-feira) · **início da contagem:** 19/02/2026 (quinta-feira)
- **Vencimento esperado:** **20/02/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 18/02/2026 Quarta-feira de Cinzas (suspensão de atividades)
- **Fundamento:** Portaria TRT 18ª GP/DG 2329/2025 e Portaria 358/2026; CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 450. `trt18-suspensao-abril`

**TRT18 2026: 20/04 (suspensão) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT18** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão de atividades (véspera de Tiradentes); 21/04/2026 Tiradentes
- **Fundamento:** Portaria TRT 18ª GP/DG 2329/2025 e Portaria 358/2026; CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 451. `trt18-corpus-christi-suspensao`

**TRT18 2026: 04/06 (Corpus Christi) e 05/06 (suspensão) não contam**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT18** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 08/06/2026 (segunda-feira)
- **Vencimento esperado:** **10/06/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 04/06/2026 Corpus Christi (feriado regimental); 05/06/2026 Suspensão de atividades (após Corpus Christi)
- **Fundamento:** Portaria TRT 18ª GP/DG 2329/2025 e Portaria 358/2026; CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 452. `trt18-dia-do-servidor`

**TRT18 2026: 28/10 conta e 30/10 (transferido) não conta**

- **Entrada:** publicação em **27/10/2026 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT18** · modo conservador
- **Publicação / dia do começo:** 27/10/2026 (terça-feira) · **início da contagem:** 28/10/2026 (quarta-feira)
- **Vencimento esperado:** **03/11/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 30/10/2026 Dia do Servidor Público (transferido de 28/10, Portaria 358/2026); 02/11/2026 Finados
- **Fundamento:** Portaria TRT 18ª GP/DG 2329/2025 e Portaria 358/2026; CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 453. `trt13-suspensao-abril`

**TRT13 2026: 20/04 (suspensão, Ato 39/2026) e 21/04 (Tiradentes) não contam**

- **Entrada:** publicação em **17/04/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT13** · modo conservador
- **Publicação / dia do começo:** 17/04/2026 (sexta-feira) · **início da contagem:** 22/04/2026 (quarta-feira)
- **Vencimento esperado:** **24/04/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/04/2026 Suspensão do expediente e dos prazos (Ato 39/2026); 21/04/2026 Tiradentes
- **Fundamento:** Ato TRT13.SGP 39/2026 (alterado pelos Atos 75 e 76/2026); CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 454. `trt13-corpus-christi-suspensao`

**TRT13 2026: 04/06 (ponto facultativo) só alerta e 05/06 (suspensão) não conta**

- **Entrada:** publicação em **03/06/2026 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT13** · modo conservador
- **Publicação / dia do começo:** 03/06/2026 (quarta-feira) · **início da contagem:** 04/06/2026 (quinta-feira)
- **Vencimento esperado:** **09/06/2026 (terça-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 10/06/2026 (quarta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 05/06/2026 Suspensão do expediente e dos prazos (Ato 39/2026)
- **Fundamento:** Ato TRT13.SGP 39/2026 (alterado pelos Atos 75 e 76/2026); CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 455. `trt13-junho-22-e-23`

**TRT13 2026: 22/06 (suspensão) e 23/06 (feriado transferido) não contam**

- **Entrada:** publicação em **19/06/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT13** · modo conservador
- **Publicação / dia do começo:** 19/06/2026 (sexta-feira) · **início da contagem:** 24/06/2026 (quarta-feira)
- **Vencimento esperado:** **26/06/2026 (sexta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 22/06/2026 Suspensão do expediente e dos prazos (Ato 39/2026, alterado pelo Ato 75/2026); 23/06/2026 Feriado transferido (Atos 75 e 76/2026)
- **Fundamento:** Ato TRT13.SGP 39/2026 (alterado pelos Atos 75 e 76/2026); CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 456. `trt13-dezembro-7-conta`

**TRT13 2026: 07/12 conta: o Ato 75/2026 retirou a suspensão**

- **Entrada:** publicação em **04/12/2026 (sexta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT13** · modo conservador
- **Publicação / dia do começo:** 04/12/2026 (sexta-feira) · **início da contagem:** 07/12/2026 (segunda-feira)
- **Vencimento esperado:** **09/12/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Ato TRT13.SGP 39/2026 (alterado pelos Atos 75 e 76/2026); CLT, art. 775
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por José Bonifácio de Aguiar Santos Júnior (analista validador jurídico) em 2026-10-28

### 457. `trt1-2027-carnaval-cinzas`

**TRT1 2027: Carnaval (08 e 09/02) e Quarta-feira de Cinzas (10/02) não contam**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT1** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval (Lei 5.010, art. 62, III); 09/02/2027 Carnaval (Lei 5.010, art. 62, III); 10/02/2027 Quarta-feira de Cinzas (suspensão do expediente)
- **Fundamento:** Ato TRT1 147/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 458. `trt1-2027-sao-jorge`

**TRT1 2027: 21/04 (Tiradentes), 22/04 (suspensão) e 23/04 (São Jorge) não contam**

- **Entrada:** publicação em **20/04/2027 (terça-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT1** · modo conservador
- **Publicação / dia do começo:** 20/04/2027 (terça-feira) · **início da contagem:** 26/04/2027 (segunda-feira)
- **Vencimento esperado:** **26/04/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 21/04/2027 Tiradentes; 22/04/2027 Suspensão do expediente e dos prazos (entre Tiradentes e São Jorge); 23/04/2027 Dia de São Jorge (Lei estadual 5.198/2008)
- **Fundamento:** Ato TRT1 147/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 459. `trt1-2027-dia-do-servidor`

**TRT1 2027: 29/10 (Dia do Servidor transferido de 28/10), 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT1** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Dia do Servidor Público (transferido de 28/10); 01/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV); 02/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Ato TRT1 147/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 460. `trt2-2027-corpus-christi-municipal`

**TRT2 2027: 27/05 (Corpus Christi, só municipal) conta e 28/05 (suspensão do expediente) não conta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/05/2027 Suspensão do expediente
- **Fundamento:** Portaria GP TRT2 19/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 461. `trt2-2027-data-magna-sao-paulo`

**TRT2 2027: 09/07 (Data Magna do Estado) não conta**

- **Entrada:** publicação em **08/07/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 08/07/2027 (quinta-feira) · **início da contagem:** 12/07/2027 (segunda-feira)
- **Vencimento esperado:** **12/07/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/07/2027 Data Magna do Estado de São Paulo (Lei estadual 9.497/1997)
- **Fundamento:** Portaria GP TRT2 19/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 462. `trt2-2027-suspensao-outubro`

**TRT2 2027: 11/10 (suspensão do expediente) e 12/10 (Nossa Senhora Aparecida) não contam**

- **Entrada:** publicação em **08/10/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT2** · modo conservador
- **Publicação / dia do começo:** 08/10/2027 (sexta-feira) · **início da contagem:** 13/10/2027 (quarta-feira)
- **Vencimento esperado:** **13/10/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 11/10/2027 Suspensão do expediente; 12/10/2027 Nossa Senhora Aparecida
- **Fundamento:** Portaria GP TRT2 19/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 463. `trt3-2027-carnaval-cinzas`

**TRT3 2027: Carnaval (08 e 09/02) e Quarta-feira de Cinzas (10/02) não contam**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT3** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval (Lei 5.010, art. 62, III); 09/02/2027 Carnaval (Lei 5.010, art. 62, III); 10/02/2027 Quarta-feira de Cinzas (suspensão de expediente)
- **Fundamento:** Resolução Administrativa TRT3 193/2026, item I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 464. `trt3-2027-semana-santa`

**TRT3 2027: Semana Santa de quarta a sexta-feira (24 a 26/03) não conta**

- **Entrada:** publicação em **23/03/2027 (terça-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT3** · modo conservador
- **Publicação / dia do começo:** 23/03/2027 (terça-feira) · **início da contagem:** 29/03/2027 (segunda-feira)
- **Vencimento esperado:** **29/03/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/03/2027 Semana Santa (Lei 5.010, art. 62, II); 25/03/2027 Semana Santa (Lei 5.010, art. 62, II); 26/03/2027 Semana Santa (Lei 5.010, art. 62, II)
- **Fundamento:** Resolução Administrativa TRT3 193/2026, item I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 465. `trt3-2027-dia-do-servidor`

**TRT3 2027: 29/10 (Dia do Servidor transferido de 28/10), 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT3** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Dia do Servidor Público (alterado de 28/10); 01/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV); 02/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Resolução Administrativa TRT3 193/2026, item I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 466. `trt4-2027-cinzas-alerta`

**TRT4 2027: Carnaval (08 e 09/02) não conta e Cinzas (10/02), que o ato não menciona, só alerta**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT4** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 10/02/2027 (quarta-feira)
- **Vencimento esperado:** **10/02/2027 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/02/2027 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval (Lei 5.010, art. 62, III); 09/02/2027 Carnaval (Lei 5.010, art. 62, III)
- **Fundamento:** Portaria TRT4 13/2026, Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 467. `trt4-2027-revolucao-farroupilha`

**TRT4 2027: 20/09 (Revolução Farroupilha) não conta**

- **Entrada:** publicação em **17/09/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT4** · modo conservador
- **Publicação / dia do começo:** 17/09/2027 (sexta-feira) · **início da contagem:** 21/09/2027 (terça-feira)
- **Vencimento esperado:** **21/09/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 20/09/2027 Revolução Farroupilha (Decreto estadual 36.180/1995)
- **Fundamento:** Portaria TRT4 13/2026, Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 468. `trt4-2027-dia-do-servidor`

**TRT4 2027: 28/10 (Dia do Servidor, sem transferência) não conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT4** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **29/10/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2027 Dia do Servidor Público
- **Fundamento:** Portaria TRT4 13/2026, Anexo Único; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 469. `trt5-2027-sao-joao`

**TRT5 2027: 23/06 (véspera de São João) e 24/06 (São João) não contam**

- **Entrada:** publicação em **22/06/2027 (terça-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT5** · modo conservador
- **Publicação / dia do começo:** 22/06/2027 (terça-feira) · **início da contagem:** 25/06/2027 (sexta-feira)
- **Vencimento esperado:** **25/06/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 23/06/2027 Véspera de São João; 24/06/2027 São João
- **Fundamento:** Resolução Administrativa TRT5 23/2026, Anexo (feriados comuns a toda a região); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 470. `trt5-2027-independencia-da-bahia`

**TRT5 2027: 02/07 (Independência da Bahia) não conta**

- **Entrada:** publicação em **01/07/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT5** · modo conservador
- **Publicação / dia do começo:** 01/07/2027 (quinta-feira) · **início da contagem:** 05/07/2027 (segunda-feira)
- **Vencimento esperado:** **05/07/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 02/07/2027 Independência da Bahia
- **Fundamento:** Resolução Administrativa TRT5 23/2026, Anexo (feriados comuns a toda a região); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 471. `trt5-2027-dia-do-servidor`

**TRT5 2027: 28/10 (Dia do Servidor, sem transferência) não conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT5** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **29/10/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2027 Dia dos Servidores Públicos
- **Fundamento:** Resolução Administrativa TRT5 23/2026, Anexo (feriados comuns a toda a região); CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 472. `trt6-2027-corpus-christi-dia-normal`

**TRT6 2027: 27/05 conta: o tribunal adiou Corpus Christi para 23/06**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT6** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **27/05/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria TRT6-GP 391/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 473. `trt6-2027-corpus-christi-sao-joao`

**TRT6 2027: 23/06 (Corpus Christi adiado) e 24/06 (São João) não contam**

- **Entrada:** publicação em **22/06/2027 (terça-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT6** · modo conservador
- **Publicação / dia do começo:** 22/06/2027 (terça-feira) · **início da contagem:** 25/06/2027 (sexta-feira)
- **Vencimento esperado:** **25/06/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 23/06/2027 Corpus Christi (adiamento do feriado religioso); 24/06/2027 São João (feriado estadual e regimental)
- **Fundamento:** Portaria TRT6-GP 391/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 474. `trt6-2027-dia-do-servidor`

**TRT6 2027: 29/10 (Dia do Servidor transferido de 28/10), 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT6** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Dia do Servidor Público (adiamento do feriado); 01/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV); 02/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Portaria TRT6-GP 391/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 475. `trt7-2027-semana-santa-data-magna`

**TRT7 2027: 24 a 26/03 (Semana Santa e Data Magna do Ceará) não contam**

- **Entrada:** publicação em **23/03/2027 (terça-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT7** · modo conservador
- **Publicação / dia do começo:** 23/03/2027 (terça-feira) · **início da contagem:** 29/03/2027 (segunda-feira)
- **Vencimento esperado:** **29/03/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/03/2027 Semana Santa e, em 25/03, Data Magna do Ceará; 25/03/2027 Semana Santa e, em 25/03, Data Magna do Ceará; 26/03/2027 Semana Santa e, em 25/03, Data Magna do Ceará
- **Fundamento:** Portaria TRT7.GP 516/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 476. `trt7-2027-corpus-christi-ponto-facultativo`

**TRT7 2027: 27/05 (Corpus Christi) e 28/05 (ponto facultativo da Portaria 550/2026) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT7** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 Corpus Christi (sem expediente); 28/05/2027 Ponto facultativo (sem expediente)
- **Fundamento:** Portaria TRT7.GP 516/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 477. `trt7-2027-dia-do-servidor`

**TRT7 2027: 28/10 (Dia do Servidor, sem transferência) não conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT7** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **29/10/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2027 Dia do Servidor Público
- **Fundamento:** Portaria TRT7.GP 516/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 478. `trt8-2027-corpus-christi-alerta`

**TRT8 2027: 27/05 (ponto facultativo) só alerta e 28/05 (suspensão do expediente) não conta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT8** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 01/06/2027 (terça-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/05/2027 Suspensão do expediente e dos prazos
- **Fundamento:** Portaria PRESI TRT8 844/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 479. `trt8-2027-suspensoes-julho`

**TRT8 2027: 16/07 e 23/07 (suspensão do expediente e dos prazos) não contam**

- **Entrada:** publicação em **15/07/2027 (quinta-feira)** · prazo de **6 dias** (CLT, dias úteis) · tribunal **TRT8** · modo conservador
- **Publicação / dia do começo:** 15/07/2027 (quinta-feira) · **início da contagem:** 19/07/2027 (segunda-feira)
- **Vencimento esperado:** **27/07/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 16/07/2027 Suspensão do expediente e dos prazos; 23/07/2027 Suspensão do expediente e dos prazos
- **Fundamento:** Portaria PRESI TRT8 844/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 480. `trt8-2027-dia-do-servidor-alerta`

**TRT8 2027: 29/10 (ponto facultativo) só alerta; 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT8** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 04/11/2027 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 01/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV); 02/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Portaria PRESI TRT8 844/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 481. `trt9-2027-corpus-christi-alerta`

**TRT9 2027: 27/05 (Corpus Christi, sem ato de 2027) só alerta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT9** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **27/05/2027 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 28/05/2027 (sexta-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Regimento Interno do TRT9, art. 292; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 482. `trt9-2027-agosto-transferido`

**TRT9 2027: 11/08 conta e 13/08 (feriado transferido) não conta**

- **Entrada:** publicação em **10/08/2027 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT9** · modo conservador
- **Publicação / dia do começo:** 10/08/2027 (terça-feira) · **início da contagem:** 11/08/2027 (quarta-feira)
- **Vencimento esperado:** **16/08/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 13/08/2027 Dia do Advogado (transferido de 11/08)
- **Fundamento:** Regimento Interno do TRT9, art. 292; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 483. `trt9-2027-dia-da-justica-transferido`

**TRT9 2027: 08/12 conta (o Dia da Justiça foi transferido para 17/12)**

- **Entrada:** publicação em **07/12/2027 (terça-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT9** · modo conservador
- **Publicação / dia do começo:** 07/12/2027 (terça-feira) · **início da contagem:** 08/12/2027 (quarta-feira)
- **Vencimento esperado:** **08/12/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Regimento Interno do TRT9, art. 292; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 484. `trt10-2027-carnaval`

**TRT10 2027: Carnaval (08 e 09/02) não conta e Cinzas (10/02), que o calendário não traz, conta**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT10** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 10/02/2027 (quarta-feira)
- **Vencimento esperado:** **10/02/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval; 09/02/2027 Carnaval
- **Fundamento:** Resolução Administrativa TRT10 61/2026, item I e Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 485. `trt10-2027-corpus-christi`

**TRT10 2027: 27/05 (Corpus Christi) não conta e 28/05 conta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT10** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 28/05/2027 (sexta-feira)
- **Vencimento esperado:** **28/05/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 27/05/2027 Corpus Christi
- **Fundamento:** Resolução Administrativa TRT10 61/2026, item I e Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 486. `trt10-2027-dia-do-servidor`

**TRT10 2027: 28/10 (Dia do Servidor, sem transferência) não conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT10** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **29/10/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2027 Dia do Servidor Público
- **Fundamento:** Resolução Administrativa TRT10 61/2026, item I e Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 487. `trt12-2027-corpus-christi-alerta`

**TRT12 2027: 27/05 (Corpus Christi, municipal nos municípios-sede) só alerta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT12** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **27/05/2027 (quinta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 28/05/2027 (sexta-feira)
- **Como foi contado (dias excluídos):** nenhum além do dia do começo
- **Fundamento:** Portaria SEAP TRT12 165/2025, Anexo I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 488. `trt12-2027-agosto-transferido`

**TRT12 2027: 11/08 conta e 13/08 (feriado transferido) não conta**

- **Entrada:** publicação em **10/08/2027 (terça-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT12** · modo conservador
- **Publicação / dia do começo:** 10/08/2027 (terça-feira) · **início da contagem:** 11/08/2027 (quarta-feira)
- **Vencimento esperado:** **16/08/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 13/08/2027 Dia do Magistrado e do Advogado (transferido de 11/08)
- **Fundamento:** Portaria SEAP TRT12 165/2025, Anexo I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 489. `trt12-2027-dezembro-transferido`

**TRT12 2027: 06/12 (Dia da Justiça transferido) não conta e 08/12 conta**

- **Entrada:** publicação em **03/12/2027 (sexta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT12** · modo conservador
- **Publicação / dia do começo:** 03/12/2027 (sexta-feira) · **início da contagem:** 07/12/2027 (terça-feira)
- **Vencimento esperado:** **08/12/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 06/12/2027 Dia da Justiça (transferido de 08/12)
- **Fundamento:** Portaria SEAP TRT12 165/2025, Anexo I; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 490. `trt13-2027-corpus-christi-transferido`

**TRT13 2027: 27/05 conta e 28/05 (Corpus Christi transferido) não conta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT13** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/05/2027 Corpus Christi (transferido de 27/05)
- **Fundamento:** Ato TRT13.SGP 156/2026, art. 4º e Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 491. `trt13-2027-sao-joao`

**TRT13 2027: 23 e 25/06 (pontos facultativos com prazos suspensos) não contam e 24/06 só alerta**

- **Entrada:** publicação em **22/06/2027 (terça-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT13** · modo conservador
- **Publicação / dia do começo:** 22/06/2027 (terça-feira) · **início da contagem:** 24/06/2027 (quinta-feira)
- **Vencimento esperado:** **28/06/2027 (segunda-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 29/06/2027 (terça-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 23/06/2027 São João (ponto facultativo, prazos suspensos); 25/06/2027 São João (ponto facultativo, prazos suspensos)
- **Fundamento:** Ato TRT13.SGP 156/2026, art. 4º e Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 492. `trt13-2027-data-magna-paraiba`

**TRT13 2027: 05/08 (Data Magna do Estado) e 06/08 (ponto facultativo) não contam**

- **Entrada:** publicação em **04/08/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT13** · modo conservador
- **Publicação / dia do começo:** 04/08/2027 (quarta-feira) · **início da contagem:** 09/08/2027 (segunda-feira)
- **Vencimento esperado:** **09/08/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 05/08/2027 Data Magna do Estado da Paraíba (Lei estadual 10.601/2015); 06/08/2027 Ponto facultativo (prazos suspensos)
- **Fundamento:** Ato TRT13.SGP 156/2026, art. 4º e Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 493. `trt15-2027-corpus-christi-municipal`

**TRT15 2027: 27/05 (Corpus Christi, só municipal) conta e 28/05 (suspensão de expediente) não conta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **2 dias** (CLT, dias úteis) · tribunal **TRT15** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 27/05/2027 (quinta-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/05/2027 Suspensão de expediente
- **Fundamento:** Portaria GP-CR TRT15 10/2026, tabela; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 494. `trt15-2027-data-magna-sao-paulo`

**TRT15 2027: 09/07 (Data Magna do Estado) não conta**

- **Entrada:** publicação em **08/07/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT15** · modo conservador
- **Publicação / dia do começo:** 08/07/2027 (quinta-feira) · **início da contagem:** 12/07/2027 (segunda-feira)
- **Vencimento esperado:** **12/07/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 09/07/2027 Data Magna do Estado de São Paulo (Lei estadual 9.497/1997)
- **Fundamento:** Portaria GP-CR TRT15 10/2026, tabela; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 495. `trt15-2027-dia-do-servidor`

**TRT15 2027: 29/10 (Dia do Servidor transferido de 28/10), 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT15** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Dia do Servidor Público (transferido de 28/10); 01/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV); 02/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Portaria GP-CR TRT15 10/2026, tabela; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 496. `trt16-2027-corpus-christi-ponto-facultativo`

**TRT16 2027: 27/05 (Corpus Christi) e 28/05 (ponto facultativo com suspensão) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT16** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 Corpus Christi; 28/05/2027 Ponto facultativo com suspensão do expediente e dos prazos
- **Fundamento:** Portaria GP/TRT16 762/2026, art. 1º e calendário anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 497. `trt16-2027-adesao-maranhao`

**TRT16 2027: 28/07 (Adesão do Maranhão) não conta**

- **Entrada:** publicação em **27/07/2027 (terça-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT16** · modo conservador
- **Publicação / dia do começo:** 27/07/2027 (terça-feira) · **início da contagem:** 29/07/2027 (quinta-feira)
- **Vencimento esperado:** **29/07/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 28/07/2027 Adesão do Maranhão à Independência do Brasil
- **Fundamento:** Portaria GP/TRT16 762/2026, art. 1º e calendário anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 498. `trt16-2027-dia-do-servidor`

**TRT16 2027: 29/10 (Dia do Servidor transferido de 28/10), 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT16** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Dia do Servidor Público (feriado transferido de 28/10); 01/11/2027 Todos os Santos e Finados; 02/11/2027 Todos os Santos e Finados
- **Fundamento:** Portaria GP/TRT16 762/2026, art. 1º e calendário anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 499. `trt17-2027-cinzas-alerta`

**TRT17 2027: Carnaval (08 e 09/02) não conta e Cinzas (10/02), que o ato não menciona, só alerta**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT17** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 10/02/2027 (quarta-feira)
- **Vencimento esperado:** **10/02/2027 (quarta-feira)**
- **Alternativa (se os dias pendentes forem confirmados):** 11/02/2027 (quinta-feira)
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval (Lei 5.010, art. 62, III); 09/02/2027 Carnaval (Lei 5.010, art. 62, III)
- **Fundamento:** Ato Presi Secor TRT17 59/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 500. `trt17-2027-nossa-senhora-da-penha`

**TRT17 2027: 05/04 (Nossa Senhora da Penha, feriado estadual) não conta**

- **Entrada:** publicação em **02/04/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT17** · modo conservador
- **Publicação / dia do começo:** 02/04/2027 (sexta-feira) · **início da contagem:** 06/04/2027 (terça-feira)
- **Vencimento esperado:** **06/04/2027 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 05/04/2027 Nossa Senhora da Penha (leis estaduais 3.599/1983 e 11.010/2019)
- **Fundamento:** Ato Presi Secor TRT17 59/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 501. `trt17-2027-dia-do-servidor`

**TRT17 2027: 29/10 (Dia do Servidor transferido de 28/10), 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT17** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Dia do Servidor Público (ponto facultativo transferido de 28/10, com prazos prorrogados); 01/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV); 02/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Ato Presi Secor TRT17 59/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 502. `trt18-2027-carnaval-cinzas`

**TRT18 2027: Carnaval (08 e 09/02) e Quarta-feira de Cinzas (10/02) não contam**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT18** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval (Lei 5.010, art. 62, III); 09/02/2027 Carnaval (Lei 5.010, art. 62, III); 10/02/2027 Quarta-feira de Cinzas (suspensão das atividades)
- **Fundamento:** Regimento Interno do TRT18, art. 255; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 503. `trt18-2027-corpus-christi-suspensao`

**TRT18 2027: 27/05 (Corpus Christi) e 28/05 (suspensão das atividades) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT18** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 Corpus Christi; 28/05/2027 Suspensão das atividades
- **Fundamento:** Regimento Interno do TRT18, art. 255; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 504. `trt18-2027-dia-do-servidor`

**TRT18 2027: 28/10 (Dia do Servidor), 29/10 (suspensão), 01 e 02/11 não contam**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT18** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 28/10/2027 Dia do Servidor Público; 29/10/2027 Suspensão das atividades; 01/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV); 02/11/2027 Todos os Santos e Finados (Lei 5.010, art. 62, IV)
- **Fundamento:** Regimento Interno do TRT18, art. 255; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 505. `trt19-2027-sao-joao-sao-pedro`

**TRT19 2027: 24/06 (São João) e 29/06 (São Pedro) não contam**

- **Entrada:** publicação em **23/06/2027 (quarta-feira)** · prazo de **3 dias** (CLT, dias úteis) · tribunal **TRT19** · modo conservador
- **Publicação / dia do começo:** 23/06/2027 (quarta-feira) · **início da contagem:** 25/06/2027 (sexta-feira)
- **Vencimento esperado:** **30/06/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 24/06/2027 São João (Lei estadual 5.508/1993); 29/06/2027 São Pedro (Lei estadual 5.509/1993)
- **Fundamento:** Ato 124/GP/TRT 19ª/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 506. `trt19-2027-emancipacao-alagoas`

**TRT19 2027: 16/09 (Emancipação Política de Alagoas) não conta**

- **Entrada:** publicação em **15/09/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT19** · modo conservador
- **Publicação / dia do começo:** 15/09/2027 (quarta-feira) · **início da contagem:** 17/09/2027 (sexta-feira)
- **Vencimento esperado:** **17/09/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 16/09/2027 Emancipação Política de Alagoas
- **Fundamento:** Ato 124/GP/TRT 19ª/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 507. `trt19-2027-dia-do-servidor`

**TRT19 2027: 29/10 (Dia do Servidor transferido de 28/10), 01 e 02/11 não contam**

- **Entrada:** publicação em **28/10/2027 (quinta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT19** · modo conservador
- **Publicação / dia do começo:** 28/10/2027 (quinta-feira) · **início da contagem:** 03/11/2027 (quarta-feira)
- **Vencimento esperado:** **03/11/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 29/10/2027 Dia do Servidor Público; 01/11/2027 Todos os Santos e Finados; 02/11/2027 Todos os Santos e Finados
- **Fundamento:** Ato 124/GP/TRT 19ª/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 508. `trt22-2027-corpus-christi-ponto-facultativo`

**TRT22 2027: 27/05 (Corpus Christi) e 28/05 (ponto facultativo com prazos suspensos) não contam**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT22** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 31/05/2027 (segunda-feira)
- **Vencimento esperado:** **31/05/2027 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 27/05/2027 Corpus Christi; 28/05/2027 Ponto facultativo (dia não computado nos prazos)
- **Fundamento:** Ato GP TRT22 154/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 509. `trt22-2027-dia-do-piaui`

**TRT22 2027: 19/10 (Dia do Piauí) não conta**

- **Entrada:** publicação em **18/10/2027 (segunda-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT22** · modo conservador
- **Publicação / dia do começo:** 18/10/2027 (segunda-feira) · **início da contagem:** 20/10/2027 (quarta-feira)
- **Vencimento esperado:** **20/10/2027 (quarta-feira)**
- **Como foi contado (dias excluídos):** 19/10/2027 Dia do Piauí (Lei estadual 176/1937)
- **Fundamento:** Ato GP TRT22 154/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 510. `trt22-2027-dia-do-servidor`

**TRT22 2027: 28/10 (Dia do Servidor, sem transferência) não conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT22** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **29/10/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2027 Dia do Servidor Público
- **Fundamento:** Ato GP TRT22 154/2026, art. 1º; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 511. `trt23-2027-carnaval-cinzas`

**TRT23 2027: Carnaval (08 e 09/02) e Quarta-feira de Cinzas (10/02) não contam**

- **Entrada:** publicação em **05/02/2027 (sexta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT23** · modo conservador
- **Publicação / dia do começo:** 05/02/2027 (sexta-feira) · **início da contagem:** 11/02/2027 (quinta-feira)
- **Vencimento esperado:** **11/02/2027 (quinta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos; 08/02/2027 Carnaval (feriado regimental, segunda a quarta-feira); 09/02/2027 Carnaval (feriado regimental, segunda a quarta-feira); 10/02/2027 Carnaval (feriado regimental, segunda a quarta-feira)
- **Fundamento:** Portaria Conjunta TRT CORREG GP TRT23 13/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 512. `trt23-2027-corpus-christi`

**TRT23 2027: 27/05 (Corpus Christi) não conta e 28/05 conta**

- **Entrada:** publicação em **26/05/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT23** · modo conservador
- **Publicação / dia do começo:** 26/05/2027 (quarta-feira) · **início da contagem:** 28/05/2027 (sexta-feira)
- **Vencimento esperado:** **28/05/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 27/05/2027 Corpus Christi (feriado regimental)
- **Fundamento:** Portaria Conjunta TRT CORREG GP TRT23 13/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

### 513. `trt23-2027-dia-do-servidor`

**TRT23 2027: 28/10 (Dia do Servidor, sem transferência) não conta**

- **Entrada:** publicação em **27/10/2027 (quarta-feira)** · prazo de **1 dias** (CLT, dias úteis) · tribunal **TRT23** · modo conservador
- **Publicação / dia do começo:** 27/10/2027 (quarta-feira) · **início da contagem:** 29/10/2027 (sexta-feira)
- **Vencimento esperado:** **29/10/2027 (sexta-feira)**
- **Como foi contado (dias excluídos):** 28/10/2027 Dia do Servidor Público (feriado regimental)
- **Fundamento:** Portaria Conjunta TRT CORREG GP TRT23 13/2026, Anexo; CLT, art. 775
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☐ confere  ☐ diverge · Observações: ______________________ · Revisor: __________ · Data: ___/___/____

## Intimação eletrônica

### 514. `portal-segunda`

**Intimação eletrônica: consulta na segunda; dia do começo na terça; contagem a partir de quarta**

- **Entrada:** consulta à intimação eletrônica em **09/03/2026 (segunda-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **17/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 224, caput, e 231, V; Lei 11.419/2006, art. 5º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 515. `portal-sexta`

**Intimação eletrônica: consulta na sexta; dia do começo na segunda**

- **Entrada:** consulta à intimação eletrônica em **13/03/2026 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 16/03/2026 (segunda-feira) · **início da contagem:** 17/03/2026 (terça-feira)
- **Vencimento esperado:** **23/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 224, caput, e 231, V; Lei 11.419/2006, art. 5º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 516. `portal-sabado`

**Intimação eletrônica: consulta no sábado; a intimação se realiza na segunda (dia do começo) e a contagem começa na terça (leitura A, validada)**

- **Entrada:** consulta à intimação eletrônica em **14/03/2026 (sábado)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 16/03/2026 (segunda-feira) · **início da contagem:** 17/03/2026 (terça-feira)
- **Vencimento esperado:** **23/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, art. 231, V; Lei 11.419/2006, art. 5º, § 2º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 517. `portal-feriado`

**Intimação eletrônica: consulta na véspera de Tiradentes; dia do começo é o dia útil seguinte**

- **Entrada:** consulta à intimação eletrônica em **20/04/2026 (segunda-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 22/04/2026 (quarta-feira) · **início da contagem:** 23/04/2026 (quinta-feira)
- **Vencimento esperado:** **29/04/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, art. 231, V; Lei 662/1949, art. 1º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 518. `portal-recesso`

**Intimação eletrônica consultada em 19/12/2025: o dia do começo é 21/01/2026, depois do recesso**

- **Entrada:** consulta à intimação eletrônica em **19/12/2025 (sexta-feira)** · prazo de **5 dias** (CPC, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 21/01/2026 (quarta-feira) · **início da contagem:** 22/01/2026 (quinta-feira)
- **Vencimento esperado:** **28/01/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** CPC, arts. 220 e 231, V; Lei 11.419/2006, art. 5º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

## Juizados Especiais

### 519. `jef-5d-embargos`

**JEF: embargos de declaração em 5 dias úteis (Lei 9.099, art. 49)**

- **Entrada:** publicação em **10/03/2026 (terça-feira)** · prazo de **5 dias** (JEF, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **17/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 2 sábados/domingos
- **Fundamento:** Lei 9.099/1995, art. 12-A (dias úteis); art. 49
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 520. `jef-10d-recurso`

**JEF: recurso inominado em 10 dias úteis (Lei 9.099, arts. 42 e 12-A)**

- **Entrada:** publicação em **10/03/2026 (terça-feira)** · prazo de **10 dias** (JEF, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **24/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos
- **Fundamento:** Lei 9.099/1995, art. 12-A (dias úteis); art. 42
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 521. `jef-dobro-ignorado`

**JEF: o prazo em dobro não é aplicado a ente público (Lei 10.259, art. 9º; Lei 12.153, art. 7º)**

- **Entrada:** publicação em **10/03/2026 (terça-feira)** · prazo de **10 dias** (JEF, dias úteis) · tribunal **TJSP** · modo conservador · prazo em dobro
- **Publicação / dia do começo:** 10/03/2026 (terça-feira) · **início da contagem:** 11/03/2026 (quarta-feira)
- **Vencimento esperado:** **24/03/2026 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos
- **Fundamento:** Lei 9.099/1995, art. 12-A (dias úteis); Lei 10.259/2001, art. 9º; Lei 12.153/2009, art. 7º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 522. `jef-recesso`

**JEF: a suspensão de 20/12 a 20/01 vale nos Juizados (Res. CNJ 244/2016, art. 3º)**

- **Entrada:** publicação em **15/12/2025 (segunda-feira)** · prazo de **10 dias** (JEF, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 15/12/2025 (segunda-feira) · **início da contagem:** 16/12/2025 (terça-feira)
- **Vencimento esperado:** **28/01/2026 (quarta-feira)**
- **Como foi contado (dias excluídos):** 12 sábados/domingos; suspensão de 22 dias (22/12/2025 a 20/01/2026)
- **Fundamento:** Res. CNJ 244/2016, art. 3º; CPC, art. 220; Lei 9.099/1995, art. 12-A
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 523. `jef-recesso-desligado`

**JEF: suspensão desligada pelo usuário conta o recesso (resultado de quem opta por não suspender)**

- **Entrada:** publicação em **15/12/2025 (segunda-feira)** · prazo de **10 dias** (JEF, dias úteis) · tribunal **TJSP** · modo conservador · suspensão desligada pelo usuário
- **Publicação / dia do começo:** 15/12/2025 (segunda-feira) · **início da contagem:** 16/12/2025 (terça-feira)
- **Vencimento esperado:** **30/12/2025 (terça-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos; 25/12/2025 Natal
- **Fundamento:** Opção do usuário; ver Res. CNJ 244/2016, art. 3º
- **Calendário do tribunal verificado:** não
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

### 524. `jef-dje-sexta`

**JEF: disponibilização na sexta 13/03, publicação na segunda, recurso inominado de 10 dias úteis**

- **Entrada:** disponibilização no DJe em **13/03/2026 (sexta-feira)** · prazo de **10 dias** (JEF, dias úteis) · tribunal **TJSP** · modo conservador
- **Publicação / dia do começo:** 16/03/2026 (segunda-feira) · **início da contagem:** 17/03/2026 (terça-feira)
- **Vencimento esperado:** **30/03/2026 (segunda-feira)**
- **Como foi contado (dias excluídos):** 4 sábados/domingos
- **Fundamento:** Lei 9.099/1995, arts. 42 e 12-A; CPC, art. 224, § 2º
- **Calendário do tribunal verificado:** sim
- **Validação jurídica:** ☑ validado por Junior Aguiar (revisor jurídico) em 2026-10-07

