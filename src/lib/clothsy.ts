import { Clothsy } from "clothsy-ai";

// Server-only Clothsy client. Reads CLOTHSY_API_KEY from the environment.
// Never import this file from a client component.
export function clothsy(): Clothsy {
  return new Clothsy();
}
