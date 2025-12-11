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