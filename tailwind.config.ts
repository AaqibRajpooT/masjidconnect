import type { Config } from "tailwindcss"

const config: Config = {
  theme: {
    extend: {
      screens: {
        xs: "360px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
}

export default config

