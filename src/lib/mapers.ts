import { CATEGORIES_AUTOMOTIVE, STATES, UF } from "@/config/constants";
import { AutomakersResponse } from "@/services/searchService/automakers";
import { YearsResponse } from "@/services/searchService/years";

export function automakersMapper(items: AutomakersResponse[]) {
  const mapper = items.map((item) => {
    return {
      value: String(item.id),
      label: item.name,
    };
  });

  return mapper;
}

export function yearsMapper(items: YearsResponse[]) {
  const mapper = items.map((item) => {
    return {
      value: String(item.ano),
      label: String(item.ano),
    };
  });

  return mapper;
}

export function titleRepresentativesMapper(value: string) {
  // Procura o estado que corresponde ao valor da API
  const stateFound = STATES.find((state) => state.valueApi === value);

  // Se achou, retorna o tratamento. Se não achou, retorna o valor original (ex: "SP")
  return stateFound ? stateFound.valueTratament : value;
}

export function ufMapper(value: string) {
  const mapper = UF.map((u) => value === u.label && u.value);

  return mapper;
}

export function colorsMapper(value: string) {
  const color = CATEGORIES_AUTOMOTIVE.filter((color) => color.id === value);

  return color[0]?.color;
}

export function mapperBg(id: string) {
  const img = CATEGORIES_AUTOMOTIVE.filter((img) => img.id === id);

  return img[0]?.img;
}
