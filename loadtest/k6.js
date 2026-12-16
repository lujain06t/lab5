import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 10 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1000'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://host.docker.internal:8002';

export default function () {
  const health = http.get(`${BASE_URL}/health`);
  check(health, { 'health status is 200': (r) => r.status === 200 });

  const payload = JSON.parse(open('../sample_request.json'));
  const prediction = http.post(
    `${BASE_URL}/predict`,
    JSON.stringify(payload),
    { headers: { 'Content-Type': 'application/json' } }
  );
  check(prediction, {
    'prediction status is 200': (r) => r.status === 200,
  });
  sleep(1);
}
