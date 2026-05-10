#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const name = (process.argv[2] || "mynapi")
	.toLowerCase()
	.replace(/[^a-z0-9-_]/g, "-");

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const templateDir = path.join(rootDir, "../template");
const targetDir = path.resolve(name);

console.log(`\n🔨 init-napi`);
console.log(`📦 Creating ${name}...\n`);

if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length) {
	console.error(`❌ ${name} already exists and is not empty`);
	process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });

for (const file of fs.readdirSync(templateDir)) {
	const from = path.join(templateDir, file);
	const to = path.join(targetDir, file);

	let content = fs.readFileSync(from, "utf8");
	content = content.replaceAll("{{name}}", name);

	fs.writeFileSync(to, content);
	console.log(`✓ ${file}`);
}

console.log(`\n✅ Done`);
console.log(`cd ${name}`);
console.log(`npm install`);
console.log(`npm run dev\n`);