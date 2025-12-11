# 🔍 **Teste de Carga – Simular uso previsto**

O **teste de carga** é um tipo de teste de performance cujo objetivo principal é **avaliar como um sistema se comporta sob o volume de uso que se espera dele em condições normais ou realisticamente elevadas**.

Em outras palavras, ele **simula o comportamento dos usuários reais** acessando o sistema, nas quantidades e padrões de tráfego típicos do dia a dia — ou até um pouco acima, quando queremos validar capacidade futura.

---

## 🎯 **Objetivo do Teste de Carga**

* Garantir que o sistema **atende o SLA** (tempo de resposta, taxa de erros etc.).
* Comprovar que a aplicação funciona corretamente sob o volume de usuários planejado.
* Validar se a infraestrutura e o software **suportam o uso previsto** sem degradação.
* Descobrir gargalos antes que aconteçam em produção.
* Medir o comportamento do sistema em diferentes níveis ("escadas" de carga).

---

## 🧠 O conceito central

> **O teste de carga responde à pergunta: “Se meus usuários reais acessarem o sistema no volume esperado, ele se mantém estável?”**

Ele não tenta quebrar o sistema (diferente do teste de estresse).
Ele busca **confirmar a operação normal com segurança**.

---

## 💡 Exemplos de cargas previstas

* 500 usuários simultâneos navegando em um e-commerce.
* 2.000 requisições por minuto em uma API.
* Fluxo habitual de 300 pedidos por hora.
* Aumento típico de tráfego às 9h ou no fim do mês.

---

## 📏 Como definir o uso previsto

Depende de informações reais, como:

* Histórico de acesso (analytics, logs, metricas).
* Previsões de crescimento.
* Perfis de usuários (padrões de navegação).
* Janela de pico (ex.: Black Friday, abertura de inscrições, horário comercial).

---

## 🧪 Como é estruturado um Teste de Carga

1. **Modelagem dos cenários reais**
   Identificação dos fluxos principais usados pelos usuários.

2. **Definição da carga base**
   Quantos usuários virtuais, quantas requisições por segundo, duração do teste etc.

3. **Definição do ramp-up**
   Aumento gradual para simular entrada real dos usuários (ex.: de 0 → 300 usuários em 5 minutos).

4. **Período de estabilização**
   A carga é mantida constante para observar comportamento sustentado.

5. **Coleta de métricas**

   * Tempo de resposta (p95/p99)
   * Throughput
   * Taxa de erros %
   * CPU/memória/I/O
   * Uso de banco de dados, cache, filas

6. **Análise de comportamento**

   * Alguma métrica degradou?
   * Algum recurso saturou?
   * Há gargalos?

---

## 📝 Quando um teste de carga é considerado bem-sucedido?

* Tempo de resposta dentro do SLA durante todo o teste.
* Baixa taxa de erros.
* Nenhum componente da arquitetura apresenta saturação crítica.
* A curva de latência permanece estável com o aumento gradual da carga.
* O throughput não cai à medida que a carga aumenta.

---

## ❗ Resultados típicos identificados

* **Consultas lentas ao banco** aparecem quando multiple usuários acessam ao mesmo tempo.
* **Instâncias de API** ficam CPU-bound.
* **Fila de requisições cresce** indicando gargalo.
* **GC (Garbage Collector)** começa a gerar pausas longas.
* **Cache mal dimensionado** gera acesso excessivo ao banco.

---

## 📌 Resumo Simplificado

**Teste de Carga = Garantir que o sistema aguenta o uso normal, com segurança, estabilidade e dentro do SLA.
Não é para achar o ponto de quebra, mas para validar que o “normal” funciona.**

---

