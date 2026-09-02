import { test, expect, describe } from "bun:test";

describe("Aequora Sync Portal - Bun Test Suite", () => {

  test("data_specs.js has exactly 50 specs across 12 tiers", async () => {
    const content = await Bun.file("./data_specs.js").text();
    const sandbox = {};
    eval(content.replace("window.", "sandbox."));
    const specs = sandbox.AEQUORA_SPECS_DATA;

    expect(specs).toBeDefined();
    expect(specs.tiers.length).toBe(12);
    expect(specs.docs.length).toBe(50);

    for (const doc of specs.docs) {
      expect(doc.id).toBeDefined();
      expect(doc.title).toBeDefined();
      expect(doc.content.length).toBeGreaterThan(100);
      expect(doc.tierId).toBeDefined();
    }
  });

  test("data_crates.js has exactly 94 crates across 9 layers with public APIs", async () => {
    const content = await Bun.file("./data_crates.js").text();
    const sandbox = {};
    eval(content.replace("window.", "sandbox."));
    const crates = sandbox.AEQUORA_CRATES_DATA;

    expect(crates).toBeDefined();
    expect(crates.layers.length).toBe(9);
    expect(crates.crates.length).toBe(94);

    let totalApis = 0;
    for (const crate of crates.crates) {
      expect(crate.name).toBeDefined();
      expect(crate.layerId).toBeDefined();
      expect(crate.description).toBeDefined();
      expect(Array.isArray(crate.traits)).toBe(true);
      expect(Array.isArray(crate.structs)).toBe(true);
      expect(Array.isArray(crate.enums)).toBe(true);
      const apiCount = crate.totalTraits + crate.totalStructs + crate.totalEnums + crate.totalFunctions + crate.totalTypes;
      expect(apiCount).toBeGreaterThan(0);
      totalApis += apiCount;
    }
    expect(totalApis).toBeGreaterThan(1500);
  });

  test("data_wiki.js contains complete official wiki documentation", async () => {
    const content = await Bun.file("./data_wiki.js").text();
    const sandbox = {};
    eval(content.replace("window.", "sandbox."));
    const wiki = sandbox.AEQUORA_WIKI_DATA;

    expect(wiki).toBeDefined();
    expect(wiki.home.length).toBeGreaterThan(1000);
    expect(wiki.sidebar.length).toBeGreaterThan(500);
    expect(wiki.pages.length).toBe(50);
  });

  test("data_invariants.js has exactly 346 normative invariants", async () => {
    const content = await Bun.file("./data_invariants.js").text();
    const sandbox = {};
    eval(content.replace("window.", "sandbox."));
    const invs = sandbox.AEQUORA_INVARIANTS_DATA;

    expect(invs).toBeDefined();
    expect(invs.length).toBe(346);

    for (const inv of invs) {
      expect(inv.code.startsWith("AEQ-INV-")).toBe(true);
      expect(inv.name).toBeDefined();
      expect(inv.category).toBeDefined();
      expect(inv.description).toBeDefined();
    }
  });

  test("data_guides.js has exactly 8 comprehensive guides", async () => {
    const content = await Bun.file("./data_guides.js").text();
    const sandbox = {};
    eval(content.replace("window.", "sandbox."));
    const guides = sandbox.AEQUORA_GUIDES_DATA;

    expect(guides).toBeDefined();
    expect(guides.length).toBe(8);

    for (const guide of guides) {
      expect(guide.id).toBeDefined();
      expect(guide.title).toBeDefined();
      expect(guide.content.length).toBeGreaterThan(50);
    }
  });

  test("simulator.js executes 4-phase transaction lifecycle", async () => {
    const content = await Bun.file("./simulator.js").text();
    const sandboxWindow = {};
    const sandboxDoc = { getElementById: () => null };

    eval(`(function(window, document) { ${content} })(sandboxWindow, sandboxDoc);`);

    expect(sandboxWindow.AequoraSimulator).toBeDefined();
    const sim = sandboxWindow.AequoraSimulator;

    sim.init();
    sim.mutateLocalEntity();
    sim.simulateRemoteCommit();
    sim.runAntiEntropyRepair();
    sim.compactOutbox();
    sim.reset();
  });

  test("index.html and styles.css exist and are valid", async () => {
    const indexHtml = await Bun.file("./index.html").text();
    expect(indexHtml.includes('data-theme="dark"')).toBe(true);
    expect(indexHtml.includes("50")).toBe(true);
    expect(indexHtml.includes("346")).toBe(true);

    const stylesCss = await Bun.file("./styles.css").text();
    expect(stylesCss.includes(":root")).toBe(true);
    expect(stylesCss.includes("@media (max-width: 1024px)")).toBe(true);
  });
});
