import { fileURLToPath } from "node:url";
import { defineConfig } from "@borealis/vite";

export default defineConfig({
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./client", import.meta.url)),
            "@components": fileURLToPath(new URL("./client/components", import.meta.url)),
        },
    },
});