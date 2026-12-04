import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const base = defineCloudflareConfig();

/**
 * RIVO is a fully static App Router site, so the default Cloudflare config is
 * all we need: every route is prerendered and served from Workers Static
 * Assets. If caching/ISR is ever added, wire an incremental cache here.
 *
 * `buildCommand` is set explicitly on purpose. OpenNext defaults to running
 * `npm run build`, which in this package *is* `opennextjs-cloudflare build`
 * (so that Workers Builds' default `npm run build` produces a deployable
 * worker). Without this line the two commands would recurse into each other.
 * `defineCloudflareConfig` does not forward `buildCommand`, hence the spread.
 */
export default { ...base, buildCommand: "npx next build" } as typeof base;
