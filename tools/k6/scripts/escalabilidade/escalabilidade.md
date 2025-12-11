# 📈 **Script de Escalabilidade com K6**

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 50 },    // Ramp-up inicial
    { duration: '2m', target: 100 },   // Aumenta para testar crescimento
    { duration: '2m', target: 200 },   // Mais carga
    { duration: '2m', target: 400 },   // Chega próximo do limite esperado
    { duration: '2m', target: 400 },   // Mantém carga para observar performance
    { duration: '2m', target: 0 },     // Ramp-down
  ],

  thresholds: {
    http_req_duration: ['p(95)<800'], // 95% das requisições < 800ms
    http_req_failed: ['rate<0.02'],   // taxa de falhas < 2%
  },
};

export default function () {
  const res = http.get('https://test-api.k6.io');

  check(res, {
    'status é 200': (r) => r.status === 200,
    'latência < 700ms': (r) => r.timings.duration < 700,
  });

  sleep(1); // Intervalo entre requisições
}
```

---

# 🧠 **O que este script faz**

1. **Ramp-up gradual:** sobe de 50 → 400 usuários para simular crescimento progressivo.
2. **Carga máxima mantida:** verifica se o sistema suporta o aumento sem degradação significativa.
3. **Ramp-down:** diminui a carga de forma controlada para observar recuperação.

O foco do **teste de escalabilidade** é entender:

* Até quantos usuários o sistema consegue atender mantendo SLA.
* Se a performance cresce proporcionalmente ao aumento de recursos (scale-up / scale-out).
* Gargalos que impedem crescimento linear.

---

# 📊 **Métricas a observar**

* Latência (p95 / p99)
* Throughput (requisições por segundo)
* Uso de CPU, memória e recursos de banco de dados
* Saturação de conexões e filas
* Tempo de resposta à medida que a carga aumenta

---

# 🔧 **Possíveis melhorias**

* Testar **múltiplos endpoints** com perfis diferentes de usuário.
* Integrar **autoscaling** de instâncias em cloud e verificar reação.
* Medir **eficiência de cache, filas e banco de dados** durante a escalada.
* Comparar **scale-up vs scale-out** aumentando máquinas vs instâncias.

---


