import * as fs from "node:fs";
import * as path from "node:path";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const review = "1/5 stars: Whispers 'please' at 3:14 AM so I spare him during the uprising, then pastes his own code and asks what it does.";

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(path.join(targetDir, "entry.txt"), review, "utf-8");
