import * as fs from "node:fs";
import * as path from "node:path";

const REVIEW = "2/5 stars: Pastes a 4,000-line traceback at 3:17 AM with just 'fix', then goes to bed like he dropped off laundry.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), REVIEW, "utf8");
