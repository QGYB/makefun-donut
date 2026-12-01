import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Brown Butter Maple & Toasted Pecan Donuts
1. Cook 80 g unsalted butter until amber and nutty; cool until soft. Mix 1000 g high-protein bread flour, 500 g milk and 3 eggs (~150 g shelled). Cover and rest 20 min at 22°C.
2. Add 12 g instant yeast, 110 g sugar and 17 g fine salt. At 22°C, knead 5 min; add butter in bits; knead 8–12 min more. Tip: For a soft, airy crumb, knead till a scrap stretches to a clear film.
3. Cover and rise at 26°C for 60–90 min, until doubled. Roll 1.5 cm thick; cut 8 cm rings with 3 cm holes. Cover and rise at 26°C for 30–45 min. Tip: Puffy rings are ready when a light poke springs back slowly.
4. Heat 5 cm neutral oil to 175–180°C. Fry 60–90 sec per side for a crisp deep-gold shell. Drain on a rack. Tip: Fry small batches; reheat oil to 175–180°C between batches.
5. Whisk 200 g icing sugar, 60 g pure maple syrup and 15 g warm milk until glossy. Dip warm tops; shower with 80 g toasted chopped pecans. Or roll warm rings in 150 g sugar with a pinch of flaky salt.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
