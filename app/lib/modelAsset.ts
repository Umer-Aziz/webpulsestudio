const versions: Record<string, string> = JSON.parse(process.env.NEXT_PUBLIC_MODEL_VERSIONS || "{}");
export function modelAsset(path: string): string {
  const version = versions[path];
  return version ? path + "?v=" + version : path;
}
