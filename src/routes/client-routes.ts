import { ClientController } from "../controllers/client-controller";

const controller = new ClientController();

export async function clientRoutes(req: Request) {
  const url = new URL(req.url);
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/clients") {
    return controller.list();
  }

  if (req.method === "POST" && pathname === "/clients") {
    return controller.create(req);
  }

  if (req.method === "GET" && pathname.startsWith("/clients/id/")) {
    const id = Number(pathname.split("/")[3]);

    if (Number.isNaN(id)) {
      return Response.json({ message: "ID inválido" }, { status: 400 });
    }

    return controller.findById(id);
  }

  if (req.method === "GET" && pathname.startsWith("/clients/document/")) {
    const documento = pathname.split("/")[3];

    if (!documento) {
      return Response.json(
        { message: "Documento é obrigatório" },
        { status: 400 },
      );
    }

    return controller.findByDocument(decodeURIComponent(documento));
  }

  if (req.method === "GET" && pathname.startsWith("/clients/user/")) {
    const user = pathname.split("/")[3];

    if (!user) {
      return Response.json(
        { message: "Usuário é obrigatório" },
        { status: 400 },
      );
    }

    return controller.findByUser(decodeURIComponent(user));
  }

  if (req.method === "GET" && pathname.startsWith("/clients/tag/")) {
    const tag = pathname.split("/")[3];

    if (!tag) {
      return Response.json({ message: "Tag é obrigatória" }, { status: 400 });
    }

    return controller.findByTag(decodeURIComponent(tag));
  }

  if (req.method === "DELETE" && pathname.startsWith("/clients/id/")) {
    const id = Number(pathname.split("/")[3]);

    if (Number.isNaN(id)) {
      return Response.json({ message: "ID inválido" }, { status: 400 });
    }

    return controller.deleteClient(id);
  }

  return Response.json(
    { message: "Not Found" },
    {
      status: 404,
    },
  );
}
