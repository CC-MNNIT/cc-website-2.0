// Pictures live in images/ (see AGENTS.md); Next only serves files from public/.
import { cpSync } from "node:fs";

cpSync("images", "public/images", { recursive: true });
