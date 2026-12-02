import createNextDocsMDX from "next-docs-mdx/config"
import { remarkCodeHike, recmaCodeHike } from "codehike/mdx"
import { generateSearchIndex } from "./scripts/generate-search-index.mjs"
import { buildSkillArchive } from "./scripts/build-skill.mjs"
// import fs from "node:fs"
// import { jsx, toJs } from "estree-util-to-js"
// function recmaPlugin() {
//   return (tree) => {
//     const result = toJs(tree, { handlers: jsx })
//     // console.log("```js")
//     // console.log(result.value)
//     // console.log("```")
//     fs.writeFileSync("recma.js", result.value)
//   }
// }

/** @type {import('codehike/mdx').CodeHikeConfig} */
const chConfig = {
  components: {
    code: "Code",
    inlineCode: "InlineCode",
  },
  // ignoreCode: (codeblock) => codeblock.lang === "mermaid",
  // syntaxHighlighting: {
  //   theme: "github-dark",
  // },
}

await generateSearchIndex()
await buildSkillArchive()

const withMDX = createNextDocsMDX({
  mdxOptions: {
    remarkPlugins: [[remarkCodeHike, chConfig]],
    recmaPlugins: [[recmaCodeHike, chConfig]],
    // jsx: true,
  },
})

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Configuration pour GitHub Pages
  // Si votre repo n'est pas username.github.io, définissez BASE_PATH dans le workflow
  // Exemple: BASE_PATH=/nom-de-votre-repo
  // L'export statique n'est activé que si GITHUB_ACTIONS est défini (dans le workflow CI/CD)
  output: process.env.GITHUB_ACTIONS === 'true' ? 'export' : undefined,
  basePath: process.env.BASE_PATH || '',
  assetPrefix: process.env.BASE_PATH || '',
  env: { NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH || '' },
  images: {
    // Images non optimisées uniquement pour l'export statique (GitHub Pages)
    unoptimized: process.env.GITHUB_ACTIONS === 'true',
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  webpack: (config) => {
    // fix https://github.com/microsoft/TypeScript-Website/pull/3022
    config.module.exprContextCritical = false
    return config
  },
}

export default withMDX(config)
