import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 200 },   // Ramp-up: de 0 → 200 usuários em 1 minuto
    { duration: '3m', target: 200 },   // Carga constante por 3 minutos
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
