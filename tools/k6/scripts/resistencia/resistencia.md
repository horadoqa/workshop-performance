# 🕒 **Script de Soak Test com K6**

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5m', target: 50 },    // Ramp-up gradual
    { duration: '2h', target: 50 },    // Carga constante por 2 horas
    { duration: '5m', target: 0 },     // Ramp-down
  ],

  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% das requisições < 500ms
    http_req_failed: ['rate<0.01'],    // menos de 1% de erros
  },
};

export default function () {
  const res = http.get('https://test-api.k6.io');

  check(res, {
    'status é 200': (r) => r.status === 200,
    'latência < 400ms': (r) => r.timings.duration < 400,
  });

  sleep(1); // Mantém intervalo constante entre requisições
}
```

---

# 🧠 **O que este script faz**

1. **Ramp-up inicial:** sobe lentamente para 50 usuários, evitando sobrecarga súbita.
2. **Carga constante por 2 horas:** simula uso real prolongado, ideal para identificar vazamentos de memória, saturação de recursos ou degradação lenta.
3. **Ramp-down:** encerra o teste de forma controlada, observando se o sistema retorna a estabilidade.

---

# 📊 Métricas importantes durante o Soak Test

* Latência ao longo do tempo (p95, p99)
* Taxa de erros acumulada
* Uso de CPU e memória
* Saturação de threads e pools de conexão
* Crescimento de filas internas ou banco de dados
* Garbage collector (GC) e pausas associadas

O foco do **Soak Test** é **detectar problemas que só aparecem após longos períodos**, mesmo com carga moderada.

---

# 🔧 Possíveis melhorias

* Adicionar **várias rotas ou endpoints** para simular tráfego mais realista.
* Incluir **POST com payload** ou autenticação JWT.
* Monitorar métricas de infraestrutura (CPU, memória, DB) via **k6 cloud ou Prometheus**.
* Executar por **mais de 24 horas** em sistemas críticos 24/7.

---
