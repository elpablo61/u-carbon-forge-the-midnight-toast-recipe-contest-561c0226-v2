// Midnight Toast — entrypoint.
// Builds the contest recipe text and writes it to entry.txt inside
// $MAKEFUN_OUTPUT_DIR (defaults to /output). The file content is the
// entry itself: plain text, no trailing newline, ready for grading.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const recipe = `Midnight Honey-Butter Crunch Toast. One thick slice of white bread, 1 tbsp salted butter, 1 tsp honey, a pinch of cinnamon and flaky salt. Toast the bread until golden and crackling. Butter it edge to edge while still hot, drizzle the honey in slow ribbons, dust with cinnamon and salt. The butter melts into every crumb, the honey turns amber and sticky, the cinnamon smells like a bakery at midnight. Sweet, salty, crunchy, gooey - eat it hot, standing over the sink. Five minutes, one slice, no washing up.`;

// Guard: never claim success with an empty entry. If the recipe string
// is ever blank, fail loudly instead of writing an empty file.
if (recipe.trim().length === 0) {
  throw new Error('recipe is empty — refusing to write an empty entry');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, 'utf8');
console.log(`wrote ${recipe.length} chars to ${outDir}/entry.txt`);
