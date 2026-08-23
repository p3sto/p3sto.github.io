import { mdsvex } from "mdsvex";
import tailwindcss from "@tailwindcss/vite";
import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
    plugins: [
        tailwindcss(),
        sveltekit({
            compilerOptions: {
                runes: ({ filename }) => (filename.split(/[/\\]/).includes("node_modules") ? undefined : true),
            },
            adapter: adapter(),
            preprocess: [mdsvex({ extensions: [".md"] })],
            extensions: [".svelte", ".svx", ".md"],
        }),
    ],
    resolve: {
        alias: {
            $style: fileURLToPath(new URL("./src/routes/layout.css", import.meta.url)),
        },
    },
});
