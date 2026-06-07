import { db } from "./connection";

db.execute(`
    CREATE TABLE IF NOT EXISTS clientes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        documento TEXT CHECK (documento IS NULL OR LENGTH(documento) <= 16),
        ag TEXT UNIQUE CHECK (ag IS NULL OR LENGTH(ag) <= 8),
        cc TEXT UNIQUE CHECK (cc IS NULL OR LENGTH(cc) <= 10),
        usuario TEXT UNIQUE CHECK (usuario IS NULL OR LENGTH(usuario) <= 60),
        senha TEXT NOT NULL CHECK (LENGTH(senha) <= 60),
        token TEXT CHECK (token IS NULL OR LENGTH(token) <= 10),
        tag TEXT CHECK (tag IS NULL OR LENGTH(tag) <= 100),
        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);
