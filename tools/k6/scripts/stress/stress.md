# 🔥 **Script de Stress Test com K6**

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },     // Sobe a carga inicial
    { duration: '1m', target: 200 },    // Aumenta mais intensamente
    { duration: '1m', target: 400 },    // Começa a chegar perto do limite
    { duration: '1m', target: 800 },    // Estressa bem acima do previsto
    { duration: '2m', target: 800 },    // Mantém o sistema estressado
    { duration: '30s', target: 0 },     // Ramp-down
  ],

  thresholds: {
    http_req_duration: [
      'p(95)<1000',   // 95% das requisições devem responder < 1s (provavelmente vai falhar — é esperado em stress)
    ],
    http_req_failed: [
      'rate<0.05',    // Máx 5% de falhas (tende a explodir durante o pico)
    ],
  },
};

export default function () {
  const res = http.get('https://test-api.k6.io');

  check(res, {
    'status é 200': (r) => r.status === 200,
  });

  // Um tempo mínimo opcional entre requisições
  sleep(0.5);
}
```

---

# 🧠 **O que este script faz**

* **Sobe a carga em ondas** até chegar a 800 usuários virtuais.
* Mantém o sistema em **overload** por 2 minutos.
* Observa **como o sistema degrada** e como se comporta após o pico.
* Muitas métricas **devem falhar**, e isso é normal — o objetivo é entender o limite.

---

# 📊 O que observar nos resultados

Durante a execução, preste atenção:

* Latência aumentando exponencialmente (curva em “J”).
* Throughput estagnando mesmo com mais usuários.
* Aumento de erros 500, 503, 429, timeout.
* Crescimento de filas internas.
* Memória ou CPU atingindo 100%.

**Se o sistema não se recuperar durante o ramp-down**, é um sinal crítico.

---
