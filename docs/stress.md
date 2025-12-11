# 🔥 **Teste de Estresse – Levar o sistema além do limite**

O **teste de estresse** é um tipo de teste de performance cujo objetivo é **empurrar o sistema para além de sua capacidade normal**, até o ponto em que ele começa a degradar — e até mesmo falhar.

Ele explora o *limite máximo* do sistema, diferente do **teste de carga**, que verifica o uso previsto.
Aqui, queremos descobrir **como, quando e por que o sistema quebra**, e como ele se recupera.

---

## 🎯 **Objetivos principais**

* Identificar o **ponto de saturação** do sistema.
* Descobrir **onde e como ocorrem falhas** quando a demanda ultrapassa a capacidade.
* Avaliar a **capacidade máxima teórica ou prática**.
* Verificar como o sistema **se comporta em situações extremas** (fila, timeout, travamentos, erros).
* Testar a **recuperação** após a sobrecarga (graceful degradation).
* Preparar o ambiente para eventos de tráfego inesperado.

---

## 🧠 O conceito central

> **O teste de estresse responde à pergunta: “O que acontece quando meus usuários excedem totalmente a capacidade do sistema?”**

O objetivo não é manter estabilidade:
👉 É **revelar o comportamento em colapso**.

---

## 💡 Exemplos de situações que motivam testes de estresse

* Black Friday com tráfego muito acima do previsto.
* Viralização de conteúdo nas redes sociais.
* Ataques simulados (não segurança), como picos não planejados de requisições.
* Lançamento de produto com grande mídia.
* Eventos que concentram muitos acessos de forma repentina.

---

## 📏 Como conduzir um Teste de Estresse

1. **Comece com carga normal** (baseline).
2. **Aumente a carga progressivamente** até chegar ao limite previsto.
3. Continue aumentando até a aplicação **degradar** (latência explode, erros aumentam).
4. Vá além até o sistema **falhar explicitamente** (falhas 500, serviços indisponíveis).
5. **Reduza a carga** e monitore a **recuperação**.
6. Documente:

   * Ponto de saturação
   * Ponto de falha
   * Tempo de recuperação

---

## 🧪 O que observar durante o teste

* **Latência crescente exponencialmente**
* **Throughput estagnado ou reduzindo**
* **Erros 429/503/500**
* **Fila de requisições crescendo**
* Saturação de:

  * CPU
  * Memória
  * Threads
  * Banco de dados
  * Conexões
  * Cache
  * Fila ou broker

---

## ❗ Por que o Teste de Estresse é importante?

Porque todo sistema **vai falhar em algum momento** — a pergunta é *como*.

* Sistemas robustos devem falhar de forma **controlada**, não caótica.
* A equipe precisa saber como o sistema reage sob pressão extrema.
* É essencial para planejar **escalabilidade**, **mitigações** e **fallbacks**.
* Estratégias como circuit breaker, filas, autoscaling e caching aparecem em evidência.

---

## 🛑 O que caracteriza o ponto de estresse?

* Tempo de resposta começa a subir muito rápido (curva em “J”).
* Throughput não acompanha aumento de carga.
* Taxa de erros passa de um limiar crítico.
* Métricas de infraestrutura batem 100%.

Esse é o **sinal de que o sistema atingiu o limite**.

---

## 🧯 Recuperação (um dos pontos mais importantes)

Após remover o excesso de carga, o sistema deve:

* Voltar a responder requisições
* Restaurar throughput
* Reduzir latência
* Esvaziar filas
* Recuperar recursos
* Evitar quedas secundárias

Sistemas mal desenhados **não se recuperam sozinhos**, exigindo reinício manual — descoberta valiosa para engenharia.

---

## 📌 Resumo Simplificado

**Teste de Estresse = empurrar o sistema até romper para conhecer seus limites, comportamento em falha e capacidade real.
Objetivo: preparar o sistema para situações extremas e garantir recuperação adequada.**

---

