// Guest naming + personalised links. Shared by /admin (writes links) and /[guest] (reads them),
// so the preview in admin always matches what the guest sees.

/** `key` is the short code carried in the link as ?to=… ("Dear" adds nothing to the link). */
export const PREFIXES = [
  { label: "Mr.", key: "mr", format: (n: string) => `Mr. ${n}` },
  { label: "Mrs.", key: "mrs", format: (n: string) => `Mrs. ${n}` },
  { label: "Miss", key: "miss", format: (n: string) => `Miss ${n}` },
  { label: "Mr. & Mrs.", key: "couple", format: (n: string) => `Mr. & Mrs. ${n}` },
  { label: "Family", key: "family", format: (n: string) => `${n} and Family` },
  // the message already opens with "Dear", so this one leaves the name as it is
  { label: "Dear", key: "", format: (n: string) => n },
] as const;

export type PrefixLabel = (typeof PREFIXES)[number]["label"];

const SLUG = /^[a-z]+(-[a-z]+)*$/;
const RESERVED = ["admin", "api"]; // real routes a guest link must not collide with

const fromSlug = (s: string) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

/** Path segment (already URL-decoded) -> guest name. */
export const nameFromPath = (path: string) => (SLUG.test(path) ? fromSlug(path) : path.trim());

/** Guest name -> path segment. Pretty slug when it can be turned back into the exact name, else percent-encoded. */
function pathFromName(name: string) {
  const slug = name.toLowerCase().replace(/ /g, "-");
  if (SLUG.test(slug) && !RESERVED.includes(slug) && (fromSlug(slug) === name || name === name.toLowerCase())) return slug;
  // also escape the punctuation that chat apps tend to cut off the end of a link
  return encodeURIComponent(name).replace(/[!'()*.~]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

export function displayName(name: string, key = "") {
  return (PREFIXES.find((p) => p.key === key) ?? PREFIXES[PREFIXES.length - 1]).format(name);
}

export function buildInvite(baseUrl: string, prefix: PrefixLabel, rawName: string) {
  const name = rawName.trim().replace(/\s+/g, " ").replace(/^dear /i, "");
  const { key } = PREFIXES.find((p) => p.label === prefix)!;
  const path = pathFromName(name);
  return {
    displayName: displayName(nameFromPath(decodeURIComponent(path)), key),
    link: `${baseUrl.replace(/\/+$/, "")}/${path}${key ? `?to=${key}` : ""}`,
  };
}
