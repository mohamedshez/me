import { createHash } from "node:crypto";

// Owner-requested omissions. Fingerprints keep third-party project names out of public source.
const excludedNames = new Set(["0c32a579b17ab5877fed7f2e9a9c5e50acd9b56f4f3603f2cdf33416886ff160","c32b0465e03b538985c835e05324c5c932965ff9b560b0358a6799d3380c1e77"]);
export function isAllowedProjectName(name: string): boolean {
  return !excludedNames.has(createHash("sha256").update(name.trim().toLowerCase()).digest("hex"));
}
