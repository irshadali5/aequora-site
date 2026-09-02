// Fast JS syntax validation using Bun
const files = [
  "app.js",
  "simulator.js",
  "server.js",
  "data_specs.js",
  "data_crates.js",
  "data_invariants.js",
  "data_guides.js",
  "data_wiki.js"
];

for (const file of files) {
  try {
    const code = await Bun.file(file).text();
    new Function(code);
    console.log(`  ✓ ${file} syntax valid`);
  } catch (err) {
    console.error(`  ❌ Syntax error in ${file}:`, err.message);
    process.exit(1);
  }
}

console.log("🎉 All scripts passed syntax validation.");
