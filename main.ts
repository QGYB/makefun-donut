import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Vanilla Velvet & Cinnamon Crunch Donuts
1. Mix 1000 g high-protein bread flour, 500 g milk and 3 eggs (about 150 g out of shell). Cover and rest 20 min at 22°C.
2. Add 12 g instant yeast, 110 g sugar and 17 g fine salt. Knead 5 min, then work in 80 g soft unsalted butter a little at a time. Knead 8–12 min more. Tip: Stop when a scrap stretches thin enough to see light through.
3. Cover at 26°C for 60–90 min, until doubled. Roll 1.5 cm thick and cut 8 cm rings with 3 cm holes. Cover at 26°C for 30–45 min. Tip: Fry when puffy and a light poke springs back slowly.
4. Heat 5 cm neutral oil to 175–180°C. Fry 60–90 sec per side until deep gold, then drain on a rack for 1 min. Tip: Fry a few at a time and let the oil come back to 175–180°C between batches.
5. For a shiny vanilla glaze, whisk 240 g icing sugar, 45 g milk and 5 g vanilla extract and dip warm tops. Or toss warm rings in 150 g sugar mixed with 5 g ground cinnamon. Bite through the crackly shell into a pillowy crumb.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
