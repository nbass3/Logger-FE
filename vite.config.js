import os from "node:os";
import { defineConfig } from "vite";

const port = Number(process.env.PORT) || 8801;
const lanIp = getLanIp();

function getLanIp() {
  try {
    const interfaces = os.networkInterfaces();
    for (const infoList of Object.values(interfaces)) {
      for (const info of infoList ?? []) {
        if (info?.family === "IPv4" && !info.internal) {
          return info.address;
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}

export default defineConfig({
  define: {
    __LAN_IP__: JSON.stringify(lanIp),
  },
  server: {
    host: "0.0.0.0",
    port,
    strictPort: false,
    cors: true,
  },
  plugins: [
    {
      name: "logger-push-endpoint",
      configureServer(server) {
        server.middlewares.use("/api/push", (req, res) => {
          if (req.method !== "POST") {
            res.statusCode = 405;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: false, message: "Use POST method." }));
            return;
          }

          const chunks = [];

          req.on("data", (chunk) => {
            chunks.push(chunk);
          });

          req.on("end", () => {
            try {
              const raw = Buffer.concat(chunks).toString("utf-8");
              const payload = raw ? JSON.parse(raw) : {};

              const pushedLog = {
                receivedAt: new Date().toISOString(),
                ...payload,
              };

              server.ws.send("logger:entry", pushedLog);

              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true }));
            } catch {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  ok: false,
                  message: "Invalid JSON payload.",
                }),
              );
            }
          });
        });
      },
    },
  ],
});
