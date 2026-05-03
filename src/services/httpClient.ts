import axios from 'axios';

export const httpClient = axios.create({
  baseURL:'http://localhost:8080',
 // baseURL:'https://apisoft.softeletronica.com.br',
});
