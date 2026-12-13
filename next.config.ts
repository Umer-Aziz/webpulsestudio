import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const versions: Record<string, string> = {};
function scan(dir: string, prefix = "") {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const url = prefix + "/" + entry.name;
    if (entry.isDirectory()) scan(path, url);
    else if (/\.glb$/i.test(entry.name)) {
      versions[url] = createHash("sha256").update(readFileSync(path)).digest("hex").slice(0, 24);
    }
  }
}
scan(join(process.cwd(), "public"));

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_MODEL_VERSIONS: JSON.stringify(versions) },
  async headers() {
    return [
      { source: "/:path*.glb", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      ...Object.entries(versions).map(([source, value]) => ({
        source,
        has: [{ type: "query" as const, key: "v", value }],
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      })),
    ];
  },
};
export default nextConfig;
