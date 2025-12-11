# **Planejamento do Projeto de Testes de Carga**

## **📅 Cronograma Geral**

---

### **▶️ Dia 1 — Apresentação dos Conceitos**

* Introdução aos conceitos de testes de performance
* Apresentação ferramentas: **JMeter** e **K6**
* Apresentação em slides

---

### **▶️ Dia 2 — Instalação e Execução das Ferramentas**

#### **K6**

* O **k6** é uma ferramenta *standalone*, escrita em Go
* Não depende de Node.js
* Basta instalar e executar os testes diretamente

#### **JMeter**

* O **JMeter** é uma aplicação escrita em Java
* Requer **Java Runtime (JRE/JDK)** para funcionar

#### **Opções de Instalação**

* **Docker**

  * Facilita instalação e execução
  * Evita dependências locais (Java, Go etc.)
* **Instalação manual**

  * Processo mais demorado
  * Requer configuração de ambiente (Java, variáveis, etc.)

---

### **▶️ Dia 3 — Relatório e Análise**

* Coleta e análise dos resultados obtidos
* Interpretação de métricas (requisições/segundo, tempo de resposta, erros)
* Montagem do relatório final

---

# **📌 Projeto: Teste de Carga da Página de Login**

## **Descrição**

O objetivo principal é identificar **quantos logins por segundo** a aplicação é capaz de processar com desempenho aceitável.

---

## **🎯 Objetivo Específico**

* Determinar a capacidade máxima de autenticações simultâneas

---

# **🧪 Execução dos Testes**

* Criar um script (K6 ou JMeter)
* Variar os usuários no fluxo de login
* Simular carga crescente
* Capturar métricas como tempo de resposta, erros e throughput

---

# **📊 Relatório Final**

O relatório deverá apresentar:

* **X requests/segundo atendidos**
* **X ms de tempo de resposta médio**
* Percentis (p90, p95, p99)
* Taxa de erros
* Comportamento sob carga

### **Conclusão-exemplo**

> A aplicação atendeu a **X requests/segundo** com **X ms de tempo de resposta**, mantendo estabilidade até o volume máximo testado.

