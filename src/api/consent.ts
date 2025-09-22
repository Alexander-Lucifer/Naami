import { localApi } from './client';

export type ConsentPayload = {
  gps: boolean;
  notifications: boolean;
  motion_activity: boolean;
};

export async function setConsent(payload: ConsentPayload) {
  const { data } = await localApi.post('/user/consent', payload);
  return data; // { consent, message }
}

export async function getConsent() {
  const { data } = await localApi.get('/user/consent');
  return data; // { consent }
}
