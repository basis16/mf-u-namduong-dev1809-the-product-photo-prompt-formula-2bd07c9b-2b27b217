import { mkdirSync, writeFileSync } from "node:fs";

const entry = "FORMULA: [product + material/color] on [background], [lighting], shot at [angle] with [lens], [style/mood], [props/context], ultra-detailed, true color, no text/watermark.\nEXAMPLE: matte sage ceramic mug on warm limestone, soft window light from left, 45-degree hero angle, 85mm lens, calm minimal editorial style, steam curl + linen napkin, ultra-detailed, true color, no text/watermark.\nSWAP: change only bracketed slots; keep light direction, angle, and lens fixed for a consistent catalog set.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
