import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { dependencies } from "./package.json";
import { federation } from "@module-federation/vite";

const HOST_PORT = 3000;

export default defineConfig({
  plugins: [
    react({ reactRefreshHost: `http://localhost:${HOST_PORT}` }),
    federation({
      name: "host",
      remotes: {
        mfe1: {
          type: "module",
          name: "mfe1",
          entry: "http://localhost:3001/remoteEntry.js",
          entryGlobalName: "mfe1",
          shareScope: "default",
        },
        mfe2: {
          type: "module",
          name: "mfe2",
          entry: "http://localhost:3002/remoteEntry.js",
          entryGlobalName: "mfe2",
          shareScope: "default",
        },
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: dependencies.react,
          strictVersion: false,
        },
        "react-dom": {
          singleton: true,
          requiredVersion: dependencies["react-dom"],
          strictVersion: false,
        },
      },
    }),
  ],
  server: {
    port: HOST_PORT,
  },
});
