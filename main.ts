import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = `[FACE]+[STYLE/LIGHT]+{scene:rain cafe}{pose:chin-on-hand}{wardrobe:rust coat}{camera:close-up eye-level} Locks verbatim,swap slots only;new face=replace FACE only.
FACE MARA34F:long-oval chin:jaw1:2.6,high cheekbones;almond eyes1.05 apart,hooded;straight low brows;narrow straight nose;mouth=inner-eye span,thin top lip,scar L-corner;olive skin+pores,moles R-cheek/L-jaw/neck;straight hairline,center-part dark hair. ANCHOR:'Mara oval,eyes1.05,low brows,scar,3 moles'
STYLE/LIGHT:'85mm f/2 photo,warm key45L 3200K,cool rim135R 6500K,contrast4:1,#1E2A32 #C8A87A #7A3B2E #E8DCC8,fine grain,no plastic'
SCENES+locks:1 cafe/rust:Mara oval,eyes1.05,low brows,scar,3 moles. 2 desert/white:Mara oval,eyes1.05,low brows,scar,3 moles. 3 neon/denim(neon bg):Mara oval,eyes1.05,low brows,scar,3 moles.
CHECK pass/fail:almond1.05;low brows;scar+moles;hands5 fingers,joints ok;keyL/rimR;4hex,no creep;grain+pores,no wax/noise;overlay S1 50% eyes/nose/mouth align,no drift. Fail=new seed only.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
