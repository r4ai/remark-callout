import { fileURLToPath } from "node:url";
import mdx from "@next/mdx";

// Turbopack (the default bundler since Next.js 16) can only pass serializable
// options to remark/rehype plugins, so remark-callout is configured in a
// separate module and referenced by its path, which @next/mdx resolves
// like a package name (Node.js module resolution).
// See https://nextjs.org/docs/app/guides/mdx#using-plugins-with-turbopack
const remarkCalloutPath = fileURLToPath(
  new URL("./remark-callout.config.mjs", import.meta.url),
);

const withMDX = mdx({
  options: {
    remarkPlugins: [remarkCalloutPath],
    rehypePlugins: [],
  },
});

export default withMDX({
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
});
