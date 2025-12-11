# 📄 **Script de Teste de Carga com K6**

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },   // Ramp-up: de 0 → 50 usuários em 1 minuto
    { duration: '3m', target: 50 },   // Carga constante por 3 minutos
    { duration: '1m', target: 0 },    // Ramp-down: volta para 0 usuários
  ],

  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% das requisições devem responder em < 500ms
    http_req_failed: ['rate<0.01'],   // menos de 1% de falhas
  },
};

export default function () {
  const res = http.get('https://test-api.k6.io');

  check(res, {
    'status é 200': (r) => r.status === 200,
    'tempo de resposta < 400ms': (r) => r.timings.duration < 400,
  });

  sleep(1); // Tempo entre as requisições de cada VU
}
```

---

# 🧩 Explicação do script

### **`stages`**

Define a evolução da carga ao longo do tempo:

* **Ramp-up:** sistema sobe até o volume esperado.
* **Estágio constante:** simula uso normal.
* **Ramp-down:** encerra o teste de forma controlada.

### **`thresholds`**

Critérios de aceitação do teste:

* `p95` menor que 500 ms
* taxa de erros abaixo de 1%

Se algum deles for violado, o teste “falha”.

### **`default function()`**

É o comportamento de cada usuário virtual (VU):

* Chama a API
* Verifica resposta
* Aguarda 1 segundo

---

# 🎯 Cenário do exemplo

* **50 usuários simultâneos** (carga moderada)
* **5 minutos de teste total**
* **Foco:** estabilidade e latência sob carga prevista

---
