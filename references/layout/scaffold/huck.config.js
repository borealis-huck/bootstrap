import { defineConfig } from "@nmp-js/huck/config"
import { isLocal, manifest } from "@nmp-js/huck/config";
import { eik } from "@finn-no/huck-eik";
import { getBrand, isFinn } from "@borealis/aurora";

export default defineConfig({
  layout: true,
  logLevel: "info",
  local: {
    viteConfig: "./vite.config.js",
  },
  paths: ["/"],
  async setup({ layout }) {
    if (isLocal) {
      layout.js({ value: "/client/main.js", prefix: false, type: "module"})
    } else {
        await eik({ podium: layout, js: ["/main.js"] });
    }
  },
  async render({ incoming, layout, reply, request }) {
    incoming.view = {
      title: "my-huck-layout"
    }
    reply.podiumSend(`<h1>ellooooo! from layout</h1>`);
  }
});
