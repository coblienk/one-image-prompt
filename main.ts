// One Image Prompt That Always Works — entry program.
// Writes the two-line entry text to /output/entry.txt:
// line 1, a reusable image-generation prompt (low light from the left works
// for people, objects, rooms and landscapes alike, while "mid-task" keeps any
// subject caught in a believable moment instead of posed);
// line 2, the one concrete visual detail that prompt forces in every frame.
import { mkdirSync, writeFileSync } from "node:fs";

const prompt =
  "Candid 35mm photo, low light from the left, subject mid-task, long soft shadow falling to the right";
const forcedDetail = "long soft shadow falling right";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${prompt}\n${forcedDetail}`, "utf8");
