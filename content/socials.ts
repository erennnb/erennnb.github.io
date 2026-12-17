import type { Social } from "./types";

// url boşsa link sitede görünmez.
export const socials: Social[] = [
  { id: "github", label: "GitHub", url: "https://github.com/erennnb", handle: "erennnb" },
  { id: "linkedin", label: "LinkedIn", url: "", handle: "" },
  { id: "instagram", label: "Instagram", url: "", handle: "" },
];

export const activeSocials = socials.filter((s) => s.url.trim() !== "");
