import {defineConfig} from "vite"

// Static multi-page site. Deployed at the domain root (CNAME), so base "/".
export default defineConfig({
  base: "/",
  appType: "mpa",
  build: {
    target: "es2022",
    rollupOptions: {
      input: ["index.html", "cv/index.html", "projects/index.html", "articles/index.html"]
    }
  }
})
