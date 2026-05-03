import { httpClient } from "../httpClient";

export interface IsosResponse {
  content: {
    id: string;
    name: string;
    imgUrl: string;
    active: boolean;
  }[]
}

export async function getIsos() {
  const { data } = await httpClient.get<IsosResponse>('/iso-soft');

  return data;
}
