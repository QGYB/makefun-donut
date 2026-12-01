import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Vanilla Cloud Donuts with Salted Honey Glaze or Chocolate Dip
Ingredients: 1 kg high-protein bread flour, 12 g instant yeast, 110 g sugar, 17 g fine salt, 3 eggs (150 g), 500 g milk at 30°C, 90 g soft butter, 10 g vanilla.
1. Mix flour, milk, eggs and vanilla. Cover; rest 20 min so the strong flour hydrates and relaxes.
2. Add yeast, sugar, salt. Knead 5 min; add butter in bits; knead 10 min more, until a pinch stretches thin without tearing.
3. Cover; proof at 27°C for 75 min, until doubled.
4. Roll 1.5 cm thick; cut 8 cm rings. Proof at 27°C for 40 min, until puffy.
5. Fry in 175°C neutral oil, 3 at a time, 75 sec per side, until deep gold. Drain on a rack.
Honey glaze: whisk 250 g icing sugar, 40 g honey, 40 g hot milk, 2 g salt; dip warm.
Chocolate dip: melt 150 g dark chocolate in 100 g hot cream; dip cooled.
Tips
Not greasy: keep oil at 170–180°C; cooler oil soaks in.
Full rise: a floured poke should spring back slowly.
Stay soft: add no extra flour; glaze warm, store airtight.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
