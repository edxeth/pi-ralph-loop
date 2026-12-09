import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function tsFiles(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return tsFiles(path);
		return entry.name.endsWith(".ts") ? [path] : [];
	});
}

// Startup speed: pi loads src through jiti, which fails several lookups for each
// relative "./x.js" that names x.ts before it tries the .ts file. Relative
// imports must name the real .ts file.
test("relative imports in src name the real .ts file, not .js", () => {
	const offenders = tsFiles(join(root, "src")).flatMap((file) =>
		[...readFileSync(file, "utf8").matchAll(/["'](\.{1,2}\/[^"'\n]*\.js)["']/g)].map((match) => `${relative(root, file)}: ${match[1]}`),
	);
	assert.deepEqual(offenders, []);
});
