# **Workshop: Teste de Performance na Prática**

## 🎯 **Objetivo Geral**

Capacitar os participantes a compreender, planejar, executar e analisar testes de performance, utilizando ferramentas modernas e boas práticas de engenharia de performance.

# **🧩 Público-alvo**

* QAs (manuais ou automatizadores)
* Desenvolvedores
* Engenheiros de performance
* DevOps / SRE

---

# **📘 Estrutura do Workshop**

---

## **1. Introdução ao Teste de Performance**

### Conteúdo:

* O que é teste de performance ?
  * Teste de carga - Simular uso previsto
  * Teste de estresse - Levar além do limite
  * Teste de picos (spike) - Picos repentinos (Black Friday)
  * Teste de escalabilidade - Verificar comportamento do atendimento em relação a infra
  * Teste de resistência (soak) - Longas horas, avaliar comportamento de recursos (CPU e Memória)


### Dinâmica:

* Hands On: *Testar uma página de login*.

---

## **2. Métricas**

### Conteúdo:

* Throughput (TPS/RPS)
* Tempo de resposta (latência, percentis)
* Erros e saturação
* Consumo de CPU, memória, I/O, garbage collector
* Capacidade e gargalos

---

## **3. Ferramentas de Teste de Performance**

### Exemplos abordados:

* **Apache JMeter**
* **K6 (JavaScript)**
* Gatling
* Locust
* Artillery

## **4. Ferramentas de monitoramento**

* Grafana
* Prometheus
* Elastic
* Dynatrace
* NewRelic
* Datadog

### Demonstração ao vivo:

* Criação de um teste simples em JMeter ou K6.

---

## **5. Laboratório Prático – Mão na Massa**

### Atividade:

* Simular um sistema (API)
* Construir um teste completo usando K6 ou JMeter
* Executar a carga
* Coletar métricas

### Resultados:

* Geração de relatório

---

## **6. Análise e Interpretação de Resultados**

### Conteúdo:

* Como ler percentis (p95, p99)
* Análise de saturação
* Interpretação de curvas (latência × throughput)
* Identificação de gargalos: CPU, DB, rede, fila etc.
* Como propor melhorias para times de desenvolvimento

---

## **7. Boas Práticas e Erros Comuns**

Checklist de práticas essenciais:

* Testes reprodutíveis
* Dados bem distribuídos
* Warm-up
* Ambientes isolados
* Script legível e versionado
* Observabilidade integrada

---

## **8. Encerramento e Materiais**

* Checklist de planejamento
* Modelos de scripts
* Templates de relatório

---

