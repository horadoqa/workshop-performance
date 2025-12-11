# 📈 **Teste de Escalabilidade**

O **teste de escalabilidade** é um tipo de teste de performance que avalia **a capacidade do sistema de crescer**, seja aumentando recursos (escalabilidade vertical) ou multiplicando instâncias (escalabilidade horizontal), enquanto mantém ou melhora seu desempenho.

Ele ajuda a entender **como o sistema responde ao aumento progressivo de carga**, e se os mecanismos de escalonamento — automáticos ou manuais — funcionam corretamente.

---

## 🎯 **Objetivos do Teste de Escalabilidade**

* Determinar **até onde o sistema pode crescer** mantendo performance aceitável.
* Validar se a aplicação **escala linearmente, elasticamente ou mal**.
* Descobrir gargalos que impedem crescimento, como:

  * limites de banco de dados
  * pools de conexão
  * gargalos de rede
  * dependências externas não escaláveis
* Verificar se o **autoscaling** (em cloud) responde corretamente à demanda.
* Analisar o **custo x benefício** do aumento de recursos.
* Definir capacidade futura (capacity planning).

---

## 🧠 O conceito central

> **O teste de escalabilidade responde à pergunta: “Se eu aumentar carga ou recursos, o sistema acompanha?”**

Ou seja, ele revela se o sistema **cresce bem**, **cresce mal** ou **não cresce**.

---

# ⚙️ Tipos de Escalabilidade Avaliados no Teste

## 1. **Escalabilidade Vertical (Scale-Up)**

Aumentar recursos de uma instância:

* mais CPU
* mais memória
* disco mais rápido
* melhores redes

**Pergunta avaliada:**
*“Se eu aumentar o tamanho da máquina, meu sistema melhora proporcionalmente?”*

---

## 2. **Escalabilidade Horizontal (Scale-Out)**

Adicionar mais instâncias:

* mais pods (Kubernetes)
* mais servidores EC2
* mais nodes de aplicação

**Pergunta avaliada:**
*“Quando adiciono mais réplicas, o sistema processa mais requisições?”*

---

## 3. **Escalabilidade Funcional**

Separar partes da arquitetura:

* dividir serviços
* separar leitura/escrita
* isolar camadas (cache, fila, bancos)

**Pergunta avaliada:**
*“Se eu particionar meu sistema, elimino gargalos?”*

---

# 🧪 Como conduzir um Teste de Escalabilidade

1. **Comece com carga baixa e recursos iniciais** (baseline).
2. **Aumente gradualmente a carga** (step load test).
3. Monitore throughput, latência, erros e uso de recursos.
4. **Aumente recursos** (manual ou autoscaling).
5. Compare desempenho *antes e depois* do aumento.
6. Repita com mais carga.
7. Avalie curva de escalabilidade:

### Curvas possíveis:

* **Linear:** dobra recursos → dobra performance
* **Sublinear:** cresce, mas não proporcional
* **Planalto:** cresce até um limite e depois para
* **Degradação:** adicionar recursos piora tudo (problema sérios de arquitetura)

---

# 📏 Métricas típicas analisadas no teste

* RPS/TPS (throughput)
* Latência (p95/p99)
* CPU/memória por instância
* Saturação de banco de dados
* Tempo de autoscaling
* Uso de cache
* Tamanho das filas
* Custo por recurso alocado

---

# ⚠️ Gargalos comuns revelados nesse teste

* Banco de dados monolítico que não escala.
* Cache subdimensionado sem sharding.
* Configuração de autoscaling lenta ou agressiva demais.
* Locking em recursos compartilhados.
* Falta de afinidade/anti-afinidade no Kubernetes.
* Limites rígidos em APIs externas.
* Serviços que não são estateless, impedindo scale-out.

---

# 🧯 Perguntas que o Teste de Escalabilidade responde

* Quantas instâncias meu sistema precisa para suportar o tráfego de pico?
* Vale a pena investir em máquinas maiores ou em mais máquinas?
* Qual é o limite real do meu banco de dados?
* O autoscaling funciona como projetado?
* Quando o throughput deixa de crescer?
* Qual o custo para dobrar a capacidade?

---

# 📌 Resumo Simplificado

**Teste de Escalabilidade = verificar se o sistema consegue crescer conforme a demanda aumenta, e descobrir o ponto em que ele deixa de escalar.
Foco: crescimento, elasticidade e eficiência de recursos.**

