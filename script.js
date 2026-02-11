import http from 'k6/http';
import { check } from 'k6';

export let options = {
  vus: 1,
  iterations: 1,
};

export default function () {

  const loginPayload = JSON.stringify({
    username: 'admin',
    password: 'admin',
  });

  const loginHeaders = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const loginRes = http.post(
    'https://belajar-bareng.onrender.com/api/login',
    loginPayload,
    loginHeaders
  );

  check(loginRes, {
    'login status 200': (r) => r.status === 200,
    'login response time < 1s': (r) => r.timings.duration < 1000,
  });

  const token = loginRes.json('token');

  const usersRes = http.get(
    'https://belajar-bareng.onrender.com/api/users',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  check(usersRes, {
    'users status 200': (r) => r.status === 200,
    'users response time < 1s': (r) => r.timings.duration < 1000,
  });

}

