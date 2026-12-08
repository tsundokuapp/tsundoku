import axios from 'axios';

import { selectAPI, selectAuthAPI } from './request';

const timeout = 10000;
const csrfConfig = {
  xsrfCookieName: 'tsun_csrf_token',
  xsrfHeaderName: 'X-CSRF-Token',
  withXSRFToken: true,
};

export const api = axios.create({
  baseURL: selectAPI(),
  timeout: timeout,
  ...csrfConfig,
});

export const apiPrivate = axios.create({
  baseURL: selectAPI(),
  timeout: timeout,
  withCredentials: true,
  ...csrfConfig,
});

export const auth = axios.create({
  baseURL: selectAuthAPI(),
  timeout: timeout,
  withCredentials: true,
  ...csrfConfig,
});

export const authPrivate = axios.create({
  baseURL: selectAuthAPI(),
  timeout: timeout,
  withCredentials: true,
  ...csrfConfig,
});

/**
 * Cliente exclusivo da renovação de sessão (`POST refresh-token`).
 * Não recebe os interceptors de retry de `setupInterceptors()`
 */
export const authRefresh = axios.create({
  baseURL: selectAuthAPI(),
  timeout: timeout,
  withCredentials: true,
  ...csrfConfig,
});
