import remarkCallout from "@r4ai/remark-callout";

/**
 * Options for remark-callout. They contain functions, which cannot be passed
 * through `next.config.mjs` with Turbopack, so they are applied here.
 *
 * @type {import("@r4ai/remark-callout").Options}
 */
const options = {
  root: (callout) => {
    return {
      tagName: "callout-root",
      properties: {
        type: callout.type,
        isFoldable: callout.isFoldable.toString(),
        defaultFolded: callout.defaultFolded?.toString(),
      },
    };
  },
  title: (callout) => ({
    tagName: "callout-title",
    properties: {
      type: callout.type,
      isFoldable: callout.isFoldable.toString(),
    },
  }),
  body: () => ({
    tagName: "callout-body",
    properties: {},
  }),
};

/** remark-callout with the options above pre-applied. */
export default function remarkCalloutWithOptions() {
  return remarkCallout(options);
}
