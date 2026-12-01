import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Golden Halo Donuts
1. Mix 1000 g high-protein bread flour, 500 g milk and 3 eggs (about 150 g out of shell). Cover and rest 20 min at 22°C.
2. Add 12 g instant yeast, 110 g sugar and 17 g fine salt. Knead 5 min, then knead in 80 g soft unsalted butter bit by bit. Knead 8–12 min more. Tip: Stop when a scrap stretches to a thin film you can see through.
3. Cover and let rise at 26°C for 60–90 min, until doubled. Roll 1.5 cm thick and cut 8 cm rings with 3 cm holes. Cover and let rise at 26°C for 30–45 min. Tip: Puffy rings are ready when a light poke springs back slowly.
4. Heat 5 cm neutral oil to 175–180°C. Fry 60–90 sec per side until deep gold and crisp. Drain on a rack for 1 min. Tip: Fry in small batches and bring oil back to 175–180°C between batches.
5. Whisk 240 g icing sugar, 45 g milk and 5 g vanilla extract for a glassy glaze. Dip warm tops in it, or roll warm rings in 150 g sugar mixed with 5 g ground cinnamon for a fragrant crunch. Inside, the crumb is airy and buttery.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
