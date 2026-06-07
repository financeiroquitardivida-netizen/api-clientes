import type { Client, ClientResponse } from "../models/client";
import { ClientRepository } from "../repositories/client-repository";

export class ClientService {
  private repository: ClientRepository;

  constructor() {
    this.repository = new ClientRepository();
  }

  async create(client: Client): Promise<Client | null> {
    if (!client.senha) {
      throw new Error("Senha é obrigatória.");
    }

    return this.repository.create(client);
  }

  async findAll(page: number, limit: number): Promise<ClientResponse | null> {
    const clients = await this.repository.findAll();
    return { page, limit, results: clients.length, data: clients };
  }

  async findById(id: number): Promise<Client | null> {
    const client = await this.repository.findById(id);

    if (!client) {
      throw new Error("Cliente não encontrado.");
    }

    return client;
  }

  async findByDocument(document: string): Promise<Client | null> {
    const client = await this.repository.findByDocument(document);

    if (!client) {
      throw new Error("Cliente não encontrado.");
    }

    return client;
  }

  async findByClient(client: string): Promise<Client | null> {
    const result = await this.repository.findByUser(client);

    if (!result) {
      throw new Error("Cliente não encontrado.");
    }

    return result;
  }

  async findByTag(
    tag: string,
    page: number,
    limit: number,
  ): Promise<ClientResponse | null> {
    const clients = await this.repository.findByTag(tag);

    return { page, limit, results: clients.length, data: clients };
  }

  async deleteClient(id: number) {
    const client = await this.repository.findById(id);

    if (!client) {
      throw new Error("Cliente não encontrado.");
    }

    return this.repository.deleteClient(id);
  }
}
