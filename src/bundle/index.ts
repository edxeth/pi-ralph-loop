import { readFileSync, realpathSync } from "node:fs";

import { validateRequiredFile } from "./paths.ts";
import { parseBundleItemsJson } from "./schema.ts";
import { type RalphBundle, REQUIRED_BUNDLE_FILES } from "./types.ts";

export {
	evaluateBundleCompleteFileGate,
	evaluateBundleFileGate,
} from "./file-gates.ts";
export { evaluateCompleteGate, evaluateNextGate } from "./item-gates.ts";
export { parseBundleItemsJson } from "./schema.ts";
export { createBundleSnapshot } from "./snapshot.ts";
export { evaluateVerificationGates } from "./verification-gates.ts";

export function loadRalphBundle(workspaceRoot: string): RalphBundle {
	const root = realpathSync(workspaceRoot);
	const files = Object.fromEntries(
		REQUIRED_BUNDLE_FILES.map((file) => [
			file,
			validateRequiredFile(root, file),
		]),
	) as RalphBundle["files"];
	const items = parseBundleItemsJson(
		readFileSync(files[".ralph/items.json"], "utf8"),
	);
	return { root, files, items };
}
