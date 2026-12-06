use once_cell::sync::Lazy;

use crate::models::{CratesData, Guide, Invariant, SpecsData, WikiData};

pub struct SiteData {
    pub specs: SpecsData,
    pub crates: CratesData,
    pub wiki: WikiData,
    pub invariants: Vec<Invariant>,
    pub guides: Vec<Guide>,
    pub total_crate_apis: usize,
    pub invariant_categories: Vec<String>,
}

pub static DATA: Lazy<SiteData> = Lazy::new(|| {
    let specs: SpecsData =
        serde_json::from_str(include_str!("../data/specs.json")).expect("valid specs.json");
    let crates: CratesData =
        serde_json::from_str(include_str!("../data/crates.json")).expect("valid crates.json");
    let wiki: WikiData =
        serde_json::from_str(include_str!("../data/wiki.json")).expect("valid wiki.json");
    let invariants: Vec<Invariant> =
        serde_json::from_str(include_str!("../data/invariants.json"))
            .expect("valid invariants.json");
    let guides: Vec<Guide> =
        serde_json::from_str(include_str!("../data/guides.json")).expect("valid guides.json");

    let total_crate_apis = crates.crates.iter().map(|c| c.total_apis()).sum();

    let mut invariant_categories: Vec<String> = Vec::new();
    for inv in &invariants {
        if !invariant_categories.contains(&inv.category) {
            invariant_categories.push(inv.category.clone());
        }
    }

    SiteData {
        specs,
        crates,
        wiki,
        invariants,
        guides,
        total_crate_apis,
        invariant_categories,
    }
});
