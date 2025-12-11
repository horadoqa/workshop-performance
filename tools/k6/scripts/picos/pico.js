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