import { db } from "../database/connection";
import type { Tags } from "../enums/tags";
import type { Client } from "../models/client";

export class ClientRepository {
  async create(client: Client) {
    const result = await db.execute({
      sql: `
        INSERT INTO clientes (
          documento,
          ag,
          cc,
          usuario,
          senha,
          token,
          tag
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      args: [
        client.documento ?? null,
        client.ag ?? null,
        client.cc ?? null,
        client.usuario ?? null,
        client.senha,
        client.token ?? null,
        client.tag ?? null,
      ],
    });

    return {
      id: Number(result.lastInsertRowid),
      ...client,
    };
  }

  async findAll(): Promise<Client[]> {
    const result = await db.execute(`
      SELECT
        id,
        documento,
        ag,
        cc,
        usuario,
        senha,
        token,
        tag
      FROM clientes
    `);

    return result.rows.map((row) => ({
      id: Number(row.id),
      documento: row.documento as string | null,
      ag: row.ag as string | null,
      cc: row.cc as string | null,
      usuario: row.usuario as string | null,
      senha: row.senha as string,
      token: row.token as string | null,
      tag: row.tag as Tags | null,
    }));
  }

  async findById(id: number): Promise<Client | null> {
    const result = await db.execute({
      sql: `
        SELECT
          id,
          documento,
          ag,
          cc,
          usuario,
          senha,
          token,
          tag
        FROM clientes
        WHERE id = ?
      `,
      args: [id],
    });

    const row = result.rows[0];

    if (!row) {
      return null;
    }

    return {
      id: Number(row.id),
      documento: row.documento as string | null,
      ag: row.ag as string | null,
      cc: row.cc as string | null,
      usuario: row.usuario as string | null,
      senha: row.senha as string,
      token: row.token as string | null,
      tag: row.tag as Tags | null,
    };
  }

  async findByDocument(document: string): Promise<Client | null> {
    const result = await db.execute({
      sql: `
        SELECT
          id,
          documento,
          ag,
          cc,
          usuario,
          senha,
          token,
          tag
        FROM clientes
        WHERE documento = ?
      `,
      args: [document],
    });

    const row = result.rows[0];

    if (!row) {
      return null;
    }

    return {
      id: Number(row.id),
      documento: row.documento as string | null,
      ag: row.ag as string | null,
      cc: row.cc as string | null,
      usuario: row.usuario as string | null,
      senha: row.senha as string,
      token: row.token as string | null,
      tag: row.tag as Tags | null,
    };
  }

  async findByUser(user: string): Promise<Client | null> {
    const result = await db.execute({
      sql: `
        SELECT
          id,
          documento,
          ag,
          cc,
          usuario,
          senha,
          token,
          tag
        FROM clientes
        WHERE usuario = ?
      `,
      args: [user],
    });

    const row = result.rows[0];

    if (!row) {
      return null;
    }

    return {
      id: Number(row.id),
      documento: row.documento as string | null,
      ag: row.ag as string | null,
      cc: row.cc as string | null,
      usuario: row.usuario as string | null,
      senha: row.senha as string,
      token: row.token as string | null,
      tag: row.tag as Tags | null,
    };
  }

  async findByTag(tag: string): Promise<Client[]> {
    const result = await db.execute({
      sql: `
        SELECT
          id,
          documento,
          ag,
          cc,
          usuario,
          senha,
          token,
          tag
        FROM clientes
        WHERE tag = ?
      `,
      args: [tag],
    });

    return result.rows.map((row) => ({
      id: Number(row.id),
      documento: row.documento as string | null,
      ag: row.ag as string | null,
      cc: row.cc as string | null,
      usuario: row.usuario as string | null,
      senha: row.senha as string,
      token: row.token as string | null,
      tag: row.tag as Tags | null,
    }));
  }

  async deleteClient(id: number): Promise<boolean> {
    const result = await db.execute({
      sql: `
        DELETE FROM clientes
        WHERE id = ?
      `,
      args: [id],
    });

    return result.rowsAffected > 0;
  }
}
