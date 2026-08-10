import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()],
    }),
  ],
});

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Starts Vite with React and the React Compiler enabled.
PROPS: None.
STATE / HOOKS: None.
EVENTS: None.
API / DATA: None.
CONNECTED FILES:
- Vite uses this file when npm run dev or npm run build is started.
TEAM EXPLANATION:
- This setup tells Vite how to understand React. The compiler helps React optimize components without adding advanced code inside them.
==================================================
*/
