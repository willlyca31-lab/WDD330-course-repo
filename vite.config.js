import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    base: "/WDD330-course-repo/LiveMinds",

    build: {
        rollupOptions: {
            input: {
                main: resolve(import.meta.dirname, "index.html"),
                directory: resolve(import.meta.dirname, "directory.html"),
                profile: resolve(import.meta.dirname, "profile.html"),
                about: resolve(import.meta.dirname, "about.html")
            }
        }
    }
});