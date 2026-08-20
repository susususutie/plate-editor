import type { Value } from "platejs";

import { createLowlight } from "lowlight";
import { KEYS } from "platejs";

export const codeBlockLowlight = createLowlight();

let loadGrammarsPromise: Promise<void> | undefined;

export function loadCodeBlockGrammars() {
  if (loadGrammarsPromise) return loadGrammarsPromise;

  loadGrammarsPromise = import("./all-grammars")
    .then(({ default: grammars }) => {
      codeBlockLowlight.register(grammars);
    })
    .catch((error: unknown) => {
      loadGrammarsPromise = undefined;
      throw error;
    });

  return loadGrammarsPromise;
}

export async function loadCodeBlockGrammarsForValue(value: Value) {
  if (hasCodeBlock(value)) {
    await loadCodeBlockGrammars();
  }
}

function hasCodeBlock(nodes: Value): boolean {
  return nodes.some((node) => {
    if (node.type === KEYS.codeBlock) return true;

    return "children" in node && hasCodeBlock(node.children as Value);
  });
}
