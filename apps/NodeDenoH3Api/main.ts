import { EventStream, H3, defineWebSocketHandler, serve } from "npm:h3@2.0.8";
import { plugin as ws } from "npm:crossws@0.4.17/server";
import postgres from "npm:postgres@3.4.4";

const DATABASE_URL =
  Deno.env.get("DATABASE_URL") ||
  "postgresql://apiuser:apipassword@localhost:5432/ordersdb";

const sql = postgres(DATABASE_URL, {
  max: 120,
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
  plugins: [ws({})],
});

process.on("SIGINT", async () => {
  await sql.end();
  process.exit(0);
});
