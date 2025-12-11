# 🕒 **Teste de Resistência (Soak Test)**

O **teste de resistência**, também chamado de **soak test** ou **teste de longa duração**, é um tipo de teste de performance cujo objetivo é verificar como o sistema se comporta sob **carga contínua por um longo período**, geralmente horas ou até dias.

Ao contrário de outros testes que focam em limites ou picos, o soak test analisa a **estabilidade sustentada** do sistema ao longo do tempo.

---

## 🎯 **Objetivos principais**

* Identificar **vazamentos de memória** (memory leaks).
* Detectar **problemas cumulativos** que só aparecem após muito tempo.
* Verificar a **estabilidade** sob carga constante e realista.
* Avaliar o comportamento de **recursos internos** (threads, conexões, filas).
* Garantir que o sistema mantém o SLA por longas janelas de uso.
* Observar efeitos de:

  * aquecimento do sistema
  * degradação lenta
  * fragmentação de memória
  * crescimento de filas
  * aumento de latência com o passar das horas

---

## 🧠 O conceito central

> **O teste de resistência responde à pergunta: “O sistema continua estável depois de muitas horas de uso contínuo?”**

É ideal para sistemas que ficam **online 24/7**, onde pequenos problemas acumulados podem causar quedas inesperadas.

---

## 📏 Quando usar um Teste de Resistência

* Ambientes de produção que operam continuamente.
* APIs que recebem tráfego moderado, mas constante.
* Sistemas de pagamento, SaaS, ERPs, CRMs, plataformas de streaming.
* Aplicações com histórico de degradação lenta.
* Antes de eventos longos (semana da Black Friday, campanhas publicitárias etc.).

---

## ⏱️ Duração típica

Depende do contexto, mas comumente:

* **4 a 8 horas** (mínimo)
* **12 a 24 horas** (ideal)
* **48 horas ou mais**, em casos críticos

O importante é permitir que defeitos cumulativos possam se manifestar.

---

## 🧪 Como conduzir um Teste de Resistência

1. **Defina a carga constante**
   Geralmente entre **50% e 70%** da capacidade máxima.

2. **Execute o teste por muitas horas**
   Sem ramp-ups agressivos — o foco é a constância.

3. **Monitore continuamente**:

   * CPU, memória, disco
   * conectores/pools
   * threads ativas
   * garbage collector
   * fila de mensagens
   * conexões persistentes
   * uso de banco de dados
   * latência (p95/p99)

4. **Registre métricas em intervalos regulares**
   Faz comparações mais fáceis.

5. **Observe degradações lentas**
   Mesmo variações pequenas são alarmantes no longo prazo.

---

## ⚠️ Problemas comuns descobertos em Soak Tests

* **Memory leaks**
  Crescimento contínuo de uso de memória ao longo das horas.

* **Conexões abertas que não são fechadas corretamente**
  Leva a esgotamento do pool.

* **Thread leaks**
  Threads criadas e não finalizadas.

* **Garbage Collector ineficiente**
  Atrasos crescentes e pausas longas.

* **Deadlocks intermitentes**
  Difíceis de detectar rapidamente.

* **Desempenho que piora ao longo do tempo**
  Mesmo com carga constante.

* **Acúmulo de dados em filas**
  Minha fila não esvazia nunca.

* **Latency creep**
  A latência sobe lentamente até níveis inaceitáveis.

---

## 📌 Sinais de um teste de resistência bem-sucedido

* Latência estável durante todo o teste.
* Recursos não mostram tendência de crescimento em longo prazo.
* Não há erros acumulados.
* O throughput permanece constante.
* O sistema recupera adequadamente qualquer pico eventual.
* O consumo de recursos retorna ao mesmo nível após pausas ou períodos ociosos.

---

## 🧯 Resumo Simplificado

**Teste de Resistência (Soak) = avaliar se o sistema suporta carga contínua por longos períodos sem degradação.
Foco: estabilidade, vazamentos, problemas cumulativos e comportamento no longo prazo.**

---

