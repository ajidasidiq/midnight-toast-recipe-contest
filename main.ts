// Midnight Cocoa Butter Toast — make.fun "The Midnight Toast Recipe Contest".
//
// Writes one short toast recipe to /output/entry.txt: a single slice of
// white bread with exactly four ordinary pantry ingredients (salted butter,
// cocoa powder, sugar, flaky sea salt). No dependencies, no network, no
// arguments; deterministic output, safe to run twice.
//
// Entry contract (enforced in code, not just by convention):
//   - at most 4 pantry ingredients (MAX_INGREDIENTS), each one named in the
//     rendered steps so the list and the instructions cannot drift apart;
//   - entry text between 1 and 600 characters (590 as written);
//   - a 5-minute, one-slice, no-pan recipe: toast, melt, dust, finish.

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

// Contest rule: at most four pantry ingredients besides the bread.
const MAX_INGREDIENTS = 4;

function render(r: Recipe): string {
  if (r.ingredients.length > MAX_INGREDIENTS) {
    throw new Error(
      `too many pantry ingredients: ${r.ingredients.length} (max ${MAX_INGREDIENTS})`,
    );
  }
  const steps = r.steps.map((s) => s.replace("{bread}", r.bread));
  const text = [r.title, "", ...steps, "", r.finish].join("\n");
  // Every listed ingredient must actually appear in the rendered recipe,
  // so the list and the instructions can never drift apart.
  for (const ingredient of r.ingredients) {
    const key = ingredient.replace(/^(1 (tablespoon|teaspoon) |a pinch of )/i, "");
    if (!text.toLowerCase().includes(key.toLowerCase())) {
      throw new Error(`ingredient missing from rendered text: ${ingredient}`);
    }
  }
  return text;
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
