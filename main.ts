// Midnight Cocoa Butter Toast — make.fun "The Midnight Toast Recipe Contest".
//
// Writes one short toast recipe to /output/entry.txt: a single slice of
// white bread with exactly four ordinary pantry ingredients (salted butter,
// cocoa powder, sugar, flaky sea salt). No dependencies, no network, no
// arguments; deterministic output, safe to run twice.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

interface Recipe {
  title: string;
  bread: string;
  ingredients: string[];
  steps: string[];
  finish: string;
}

const recipe: Recipe = {
  title: "Midnight Cocoa Butter Toast",
  bread: "one thick slice of white bread",
  ingredients: [
    "1 tablespoon salted butter",
    "1 teaspoon cocoa powder",
    "1 teaspoon sugar",
    "a pinch of flaky sea salt",
  ],
  steps: [
    "Toast {bread} until deep golden at the edges and still soft in the middle.",
    "While it is still steaming, spread over 1 tablespoon of salted butter and let it melt right into the crumb.",
    "Stir 1 teaspoon of cocoa powder with 1 teaspoon of sugar, then dust the mix evenly over the butter and watch it bloom into a dark, glossy chocolate layer.",
    "Finish with a pinch of flaky sea salt.",
  ],
  finish:
    "The first bite is warm, buttery and deeply chocolatey, with a salty crunch that makes you go straight back for another. Five minutes, one slice, no pan to wash.",
};

function render(r: Recipe): string {
  if (r.ingredients.length > 4) {
    throw new Error(`too many pantry ingredients: ${r.ingredients.length}`);
  }
  const steps = r.steps.map((s) => s.replace("{bread}", r.bread));
  return [r.title, "", ...steps, "", r.finish].join("\n");
}

function main(): void {
  const text = render(recipe);
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`entry is ${chars} characters, outside the 1-600 gate`);
  }
  if (!text.trim()) {
    throw new Error("entry is only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, text, "utf8");
  console.log(`wrote ${OUT_PATH} (${chars} characters)`);
}

main();
