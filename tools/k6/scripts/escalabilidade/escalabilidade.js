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