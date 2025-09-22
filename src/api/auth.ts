import { api } from './client';

export type SignupCommonPayload = {
  email: string;
  password: string;
};

export type SignupDetailsPayload = {
  name: string;
  phone_number: string;
  aadhaar_number: string;
  date_of_birth: string; // YYYY-MM-DD
  gender: string;
  age: number;
};

export async function signupCommon(payload: SignupCommonPayload) {
  const { data } = await api.post('/auth/signup', payload);
  return data; // expect token or status
}

export async function login(payload: SignupCommonPayload) {
  const { data } = await api.post('/auth/login', payload);
  return data; // expects { access_token, user, message }
}

export async function profile() {
  const { data } = await api.get('/profile');
  return data; // { message, user }
}

export type UpdateProfilePayload = {
  name: string;
  phone_number: string;
  aadhaar_number: string;
  date_of_birth: string;
  gender: string;
  age: number;
};

export async function updateProfile(payload: UpdateProfilePayload) {
  const { data } = await api.put('/profile', payload);
  return data; // { message, updated_fields, user }
}
