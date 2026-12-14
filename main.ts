import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FORMULA: Studio e-commerce photo: [PRODUCT+material+color], centered, 70% of square frame, [ANGLE 45deg/top-down/eye-level], [LENS 85mm f/8, sharp throughout], on [SURFACE], seamless [BACKGROUND], [LIGHT softbox 45deg left + fill right], soft shadow, true color/texture, crisp edges, [PROPS max 2], [MOOD/STYLE]. Negative: no [hands/text/watermark/clutter/blur/warping].
EXAMPLE: matte sage 350ml ceramic mug, centered, 70% of square frame, 45deg, 85mm f/8 sharp throughout, pale oak surface, seamless warm-white background, softbox 45deg left + fill right, soft shadow, true color/texture, crisp edges, linen napkin + coffee beans, calm minimal editorial. Negative: no hands/text/watermark/clutter/blur/warping.
SWAP brackets only; keep angle/lens/light fixed catalog-wide.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
