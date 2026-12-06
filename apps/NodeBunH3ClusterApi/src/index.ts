import { EventStream, H3, defineWebSocketHandler, serve } from "h3";
import { plugin as ws } from "crossws/server";
import postgres from "postgres";

const NUM_WORKERS = parseInt(process.env.WORKERS || "2", 10);
const IS_WORKER = process.env.IS_WORKER === "true";

if (!IS_WORKER) {
  console.log(
    `Primary ${process.pid} is running — spawning ${NUM_WORKERS} workers`,
  );

  const workers: ReturnType<typeof Bun.spawn>[] = [];

  for (let i = 0; i < NUM_WORKERS; i++) {
    const w = Bun.spawn(["bun", "run", "src/index.ts"], {
      env: { ...process.env, IS_WORKER: "true" },
      stdout: "inherit",
      stderr: "inherit",
    });
    workers.push(w);
  }

  const watchWorkers = async () => {
    while (true) {
      for (let i = 0; i < workers.length; i++) {
        const w = workers[i];
        const exited = await Promise.race([
          w.exited.then(() => true),
          new Promise<false>((res) => setTimeout(() => res(false), 100)),
        ]);
        if (exited) {
          console.log(`Worker ${i} exited — restarting`);
          workers[i] = Bun.spawn(["bun", "run", "src/index.ts"], {
            env: { ...process.env, IS_WORKER: "true" },
            stdout: "inherit",
            stderr: "inherit",
          });
        }
      }
      await Bun.sleep(500);
    }
  };

  watchWorkers();

  process.on("SIGINT", () => {
    for (const w of workers) w.kill();
    process.exit(0);
  });
} else {
  const DATABASE_URL =
    process.env.DATABASE_URL ||
    "postgresql://apiuser:apipassword@localhost:5432/ordersdb";

  const sql = postgres(DATABASE_URL, {
    max: Math.ceil(120 / NUM_WORKERS),
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: true,
  });

  const getOrders = () => sql`
    SELECT id, customer_id, total_cents, status, created_at
    FROM orders
    LIMIT 100
    OFFSET 1000
  `;

  const app = new H3();

  app.get("/", () => ({ message: "Hello, World!" }));

  app.get("/orders", () => getOrders());

  app.get("/sse/hello", (event) => {
    const stream = new EventStream(event);
    (async () => {
      await stream.push({
        data: JSON.stringify({ message: "Hello, World!" }),
      });
      await stream.close();
    })().catch(console.error);
    return stream;
  });

  app.get("/sse/orders", (event) => {
    const stream = new EventStream(event);
    (async () => {
      for (const order of await getOrders()) {
        await stream.push({ data: JSON.stringify(order) });
      }
      await stream.close();
    })().catch(console.error);
    return stream;
  });

  app.get(
    "/ws/echo",
    defineWebSocketHandler({
      message(peer, message) {
        peer.send(message.text());
      },
    }),
  );

  app.get(
    "/ws/orders",
    defineWebSocketHandler({
      async message(peer) {
        peer.send(JSON.stringify(await getOrders()));
      },
    }),
  );

  serve(app, {
    port: 8000,
    hostname: "0.0.0.0",
    reusePort: true,
    plugins: [ws({})],
  });

  process.on("SIGINT", async () => {
    await sql.end();
    process.exit(0);
  });
}
