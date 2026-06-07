import type { Client } from "../models/client";
import { ClientService } from "../services/client-service";

export class ClientController {
  private service = new ClientService();

  async create(req: Request) {
    try {
      const body = (await req.json()) as Client;
      const client = await this.service.create(body);

      return Response.json(client, {
        status: 201,
      });
    } catch (error) {
      return Response.json(
        {
          message: error instanceof Error ? error.message : "Erro interno",
        },
        {
          status: 400,
        },
      );
    }
  }

  async list(page?: number, limit?: number) {
    const filterPage = page ? page : 1;
    const filterLimit = limit ? limit : 10;

    const result = await this.service.findAll(filterPage, filterLimit);

    return Response.json(result);
  }

  async findById(id: number) {
    try {
      const client = await this.service.findById(id);

      return Response.json(client);
    } catch (error) {
      return Response.json(
        {
          message: error instanceof Error ? error.message : "Erro interno",
        },
        {
          status: 404,
        },
      );
    }
  }

  async findByDocument(documento: string) {
    try {
      const client = await this.service.findByDocument(documento);

      return Response.json(client);
    } catch (error) {
      return Response.json(
        {
          message: error instanceof Error ? error.message : "Erro interno",
        },
        {
          status: 404,
        },
      );
    }
  }

  async findByUser(client: string) {
    try {
      const result = await this.service.findByClient(client);

      return Response.json(result);
    } catch (error) {
      return Response.json(
        {
          message: error instanceof Error ? error.message : "Erro interno",
        },
        {
          status: 404,
        },
      );
    }
  }

  async findByTag(tag: string, page?: number, limit?: number) {
    const filterPage = page ? page : 1;
    const filterLimit = limit ? limit : 10;

    const result = await this.service.findByTag(tag, filterPage, filterLimit);

    return Response.json(result);
  }

  async deleteClient(id: number) {
    try {
      const client = await this.service.deleteClient(id);

      return Response.json(client, {
        status: 201,
      });
    } catch (error) {
      return Response.json(
        {
          message: error instanceof Error ? error.message : "Erro interno",
        },
        {
          status: 400,
        },
      );
    }
  }
}
