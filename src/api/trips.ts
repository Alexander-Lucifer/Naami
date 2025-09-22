import { api, localApi } from './client';

export type AddTripPayload = {
  origin: string;
  destination: string;
  start_time: string; // 'YYYY-MM-DD HH:mm'
  end_time: string;   // 'YYYY-MM-DD HH:mm'
  mode_of_travel: string;
  vehicle_type?: string;
  accompanying_travellers?: Array<{ name: string; phone_number: string }>;
};

// Remote (if backend exposes /add_trip on the hosted URL)
export async function addTripRemote(payload: AddTripPayload) {
  const { data } = await api.post('/add_trip', payload);
  return data; // { message, trip }
}

// Local Flask API running at http://127.0.0.1:5000
export async function addTripLocal(payload: AddTripPayload) {
  const { data } = await localApi.post('/add_trip', payload);
  return data; // { message, trip }
}

export async function myTrips() {
  const { data } = await localApi.get('/my-trips');
  return data;
}
