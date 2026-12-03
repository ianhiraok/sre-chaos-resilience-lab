import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '45s',
  thresholds: {
    // SLO de Disponibilidade: >= 99.0% das requisições devem responder HTTP 200 mesmo sob caos
    http_req_failed: ['rate<0.01'],
    // SLO de Latência: 95% das requisições abaixo de 250ms
    http_req_duration: ['p(95)<250'],
  },
};

export default function () {
  const res = http.get('http://localhost:8080/');
  check(res, {
    'status is 200 (SLO OK)': (r) => r.status === 200,
  });
  sleep(0.1);
}