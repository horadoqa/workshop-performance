# ⚡ **Script de Spike Test com K6**

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },   // Carga inicial leve
    { duration: '10s', target: 500 },  // Aumento REPENTINO (spike)
    { duration: '30s', target: 500 },  // Mantém o pico brevemente
    { duration: '10s', target: 20 },   // Queda abrupta
    { duration: '30s', target: 20 },   // Estabilização
    { duration: '10s', target: 0 },    // Finalização
  ],

  thresholds: {
    http_req_duration: ['p(95)<800'], // aceitável durante picos (costuma estourar)
    http_req_failed: ['rate<0.05'],   // erros abaixo de 5%
  },
};

export default function () {
  const res = http.get('https://test-api.k6.io');

  check(res, {
    'status é 200': (r) => r.status === 200,
  });

  sleep(0.5);
}
```

---

# 🧠 **O que este script faz**

* Começa com uma carga leve (20 usuários).
* Em **10 segundos**, sobe brutalmente para **500 usuários** → *o spike*.
* Mantém essa carga por 30 segundos.
* Cai rapidamente de volta para 20 usuários.
* Observa a **recuperação** após a queda.

Esse tipo de teste é ideal para identificar:

* travamentos em autenticação
* saturação de pools de conexão
* instâncias que não suportam variação rápida
* falhas durante o autoscaling
* gargalos no cold start de serviços ou caches

---

# 📊 O que observar no Spike Test

Durante o pico:

* aumento súbito de latência
* explosão de erros 429/503/500
* filas crescendo muito rápido
* reset de conexões
* reações lentas do autoscaling

Após o pico:

* o sistema se recupera?
* a latência volta ao normal?
* há recursos presos? (threads, memória, conexões)
* o throughput se estabiliza?

---