import { resolve } from "./registry";

export async function run(ctx) {
  const handler = resolve(ctx.entry);

  if (!handler) {
    ctx.iframe.srcdoc = "<h2>Unsupported file</h2>";
    return;
  }

  await handler.run(ctx);
}
