import type { LanguageHandler } from "./types";

const registry: LanguageHandler[] = [];

export function register(handler: LanguageHandler) {
  registry.push(handler);
}

export function resolve(file: string) {
  return registry.find(h =>
    h.extensions.some(ext => file.endsWith(ext))
  );
}