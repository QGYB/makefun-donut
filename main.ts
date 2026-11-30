import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Vanilla-glazed or cinnamon-crunch donuts
1. Mix 1000 g high-protein bread flour, 500 g milk and 3 eggs (150 g without shells). Cover and rest 20 min at room temp.
2. Add 12 g instant yeast, 110 g sugar and 17 g fine salt. Knead in 80 g soft unsalted butter bit by bit. Knead 10–12 min total, until smooth and a scrap stretches thin enough to see light through.
3. For a full rise, cover at 28°C for 60–90 min, until doubled. Roll 1.5 cm thick and cut 8 cm rings with 3 cm holes. Cover at 28°C for 30–45 min, until puffy and a light poke springs back slowly.
4. For crisp, light shells, fry in 5 cm of neutral oil at 175–180°C, a few at a time, 60–90 sec per side until golden. Drain on a rack.
5. Dip warm tops in 240 g icing sugar whisked with 45 g milk and 5 g vanilla, or toss warm rings in 150 g sugar mixed with 5 g ground cinnamon.
6. For soft centers, stop kneading once the dough passes the stretch test. Fry only to golden and store airtight once cool.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
