import { httpClient } from "../httpClient";

export interface AboutResponse {
  content: {
    id: string;
    historico: string;
    politicaQualidade: string;
    politicaAmbiental: string;
  }[]
}

export interface SgiResponse {
  content: {
    id: string;
    frase1: string;
    frase2: string;

  }[]
}

export async function getAbout() {
  const { data } = await httpClient.get<AboutResponse>('/sobrenos-soft');

  return data;
}

export async function getSgi() {
  const { data } = await httpClient.get<SgiResponse>('/sgi-soft');

  return data;
}


