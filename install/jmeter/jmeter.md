# Instalar o Apache JMeter no windows

Para instalar o **Apache JMeter no Windows**, siga este passo a passo simples 👇

---

## ✅ Pré-requisito: Java (obrigatório)

O JMeter precisa do (Java)[https://www.java.com/pt-BR/download] instalado.

### 1️⃣ Verificar se o Java já está instalado

Abra o **Prompt de Comando** ou **PowerShell**:

```powershell
java -version
```

Se aparecer a versão, pode pular para a instalação do JMeter.

### ❌ Se não estiver instalado

Instale o **Java 8 ou superior (Java 11 é o mais comum)**:

* Use o **OpenJDK (recomendado)** ou Oracle JDK
* Após instalar, **feche e reabra o terminal**
* Teste novamente:

```powershell
java -version
```

---

## ✅ Instalar o JMeter (manual – método oficial)

### 2️⃣ Baixar o JMeter

1. Acesse o site oficial do (Apache JMeter)[https://jmeter.apache.org/download_jmeter.cgi]
2. Na opção `Binaries`, baixe o arquivo **ZIP** (ex: `apache-jmeter-5.x.zip`)
3. Extraia o JMeter (pode ser com o winrar)

Você verá algo assim: apache-jmeter-5.x

---

### 3️⃣ Executar o JMeter (modo gráfico)

1. Entre na pasta:

```
bin
```

2. Clique duas vezes em:

```
jmeter.bat
```

🎉 O JMeter abrirá com interface gráfica.

---

## ▶️ Executar o JMeter via linha de comando (opcional)

Muito usado em **CI/CD** ou testes automatizados.

```powershell
cd C:\jmeter\apache-jmeter-5.x\bin
jmeter -n -t teste.jmx -l resultado.jtl
```

---

## 🧪 Teste rápido

Ao abrir o JMeter:

* Test Plan
* Add > Thread Users > Thread Group
* Thread > Add > Sampler > HTTP Request
* HTTP Request > Add > Listener > View Results Tree
