import "./database/migrations";
import { clientRoutes } from "./routes/client-routes";

Bun.serve({
  hostname: process.env.HOST!,
  port: process.env.PORT!,
  fetch(req) {
    return clientRoutes(req);
  },
});

console.log("Server is running...");
