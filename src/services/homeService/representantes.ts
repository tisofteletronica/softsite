import { httpClient } from "../httpClient";

export interface RepsResponse {
  content: {
    id: string;
    estadosRepresentantes: string;
    whatsapp: string;
    phone1: string;
    phone2: string;
    phone3: string;
    contato: string;
    email:string;
    active:boolean;
  }[]
}

export async function getRepresentantes() {
  const { data } = await httpClient.get<RepsResponse>('/representantes-soft-site');

  return data;
}
