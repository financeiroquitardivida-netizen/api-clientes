import type { Tags } from "../enums/tags";

export interface Client {
  id?: number;
  documento?: string | null;
  ag?: string | null;
  cc?: string | null;
  usuario?: string | null;
  senha: string;
  token?: string | null;
  tag?: Tags | null;
}

export interface ClientResponse {
  page?: number;
  limit?: number;
  results: number;
  data: Client[];
}
