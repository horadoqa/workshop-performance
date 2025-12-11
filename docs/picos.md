# ⚡ **Teste de Picos (Spike Test)**

O **teste de picos**, ou **teste de spike**, é um tipo de teste de performance que avalia como um sistema se comporta quando ocorre um **aumento abrupto e repentino de carga**, seguido por uma queda igualmente rápida.

Ele é usado para simular eventos onde o número de usuários ou requisições sobe **subitamente**, sem o ramp-up gradual típico do teste de carga.

---

## 🎯 **Objetivos do Teste de Picos**

* Verificar a **resistência** do sistema a variações bruscas de tráfego.
* Observar como a aplicação reage **imediatamente** ao pico.
* Medir o tempo de **recuperação** após o retorno à carga normal.
* Identificar falhas que só aparecem em mudanças rápidas de demanda.
* Validar se mecanismos como autoscaling conseguem reagir corretamente.

---

## 🧠 O conceito central

> **O teste de picos responde à pergunta: “O que acontece quando meu tráfego dispara de repente?”**

O foco é o **impacto da variação súbita**, não o volume absoluto.

---

## 💡 Exemplos reais de picos de tráfego

* Uma promoção viral em redes sociais.
* Liberação de ingressos para um show ou evento.
* Abertura de matrícula ou concurso público.
* Push notification enviada para milhões de usuários ao mesmo tempo.
* Publicação de uma matéria polêmica ou breaking news.
* Sistema acionado simultaneamente por muitos dispositivos IoT.

---

## 📏 Como funciona um Teste de Picos

A estrutura típica é:

1. **Carga baixa/normal**
2. **Aumento instantâneo para carga extremamente alta** (em segundos)
3. **Manutenção curta dessa carga**
4. **Retorno abrupto à carga baixa**
5. **Observação do comportamento pós-pico**

Você pode repetir o ciclo algumas vezes para testar consistência.

---

## 🧪 O que observar durante o teste

### **No momento do pico:**

* explosão de latência
* aumento de erros (timeouts, 500, 503, 429 etc.)
* esgotamento de threads ou conexões
* comportamento de filas (crescimento rápido)

### **Após o pico:**

* O sistema **se recupera sozinho**?
* Há memória presa (leaks)?
* A latência volta ao normal?
* Autoscaling reagiu? Tarde demais?
* Há efeito “cauda longa” (recuperação lenta)?

---

## ❗ Por que o Teste de Picos é importante?

Porque muitos incidentes reais não são causados por alta carga constante, mas por **explosões súbitas** que pegam a arquitetura despreparada.

Um spike pode revelar:

* falta de elasticidade
* config incorreta de pools de conexão
* gargalos em autenticação
* falhas em filas
* problemas em cache frio
* limitação rígida de threads

E tudo isso geralmente **não aparece** em testes de carga tradicionais.

---

## 🛠️ Comportamentos desejáveis em um spike

Um sistema saudável deve:

* absorver parte do pico sem colapsar
* degradar de forma controlada (graceful degradation)
* proteger recursos (rate limiting, circuit breaker)
* recuperar-se rapidamente após a queda da carga
* não exigir reinício manual

---

## 📌 Resumo Simplificado

**Teste de Picos = colocar o sistema em condições de tráfego explosivo para validar resistência e capacidade de recuperação.
O foco não está no volume, mas na rapidez da variação.**

---
