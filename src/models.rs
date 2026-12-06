use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SpecsData {
    pub tiers: Vec<SpecTier>,
    pub docs: Vec<SpecDoc>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct SpecTier {
    pub id: String,
    pub title: String,
    pub desc: String,
    pub icon: String,
    pub parts: Vec<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SpecDoc {
    pub id: String,
    pub part_number: u32,
    pub part_num_str: String,
    pub slug: String,
    pub file_name: String,
    pub title: String,
    pub tier_id: String,
    pub summary: String,
    pub read_time: String,
    pub word_count: usize,
    pub invariants: Vec<String>,
    pub tags: Vec<String>,
    pub content: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CratesData {
    pub layers: Vec<CrateLayer>,
    pub crates: Vec<CrateInfo>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct CrateLayer {
    pub id: String,
    pub name: String,
    pub desc: String,
    pub icon: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CrateInfo {
    pub name: String,
    pub version: String,
    pub layer_id: String,
    pub layer_name: String,
    pub description: String,
    #[serde(default)]
    pub doc_header: String,
    #[serde(default)]
    pub dependencies: Vec<String>,
    #[serde(default)]
    pub traits: Vec<TraitInfo>,
    #[serde(default)]
    pub structs: Vec<StructInfo>,
    #[serde(default)]
    pub enums: Vec<EnumInfo>,
    #[serde(default)]
    pub functions: Vec<FnInfo>,
    #[serde(default)]
    pub types: Vec<TypeInfo>,
    #[serde(default)]
    pub total_traits: usize,
    #[serde(default)]
    pub total_structs: usize,
    #[serde(default)]
    pub total_enums: usize,
    #[serde(default)]
    pub total_functions: usize,
    #[serde(default)]
    pub total_types: usize,
    #[serde(default)]
    pub cargo_toml: String,
    #[serde(default)]
    pub example_code: String,
}

impl CrateInfo {
    pub fn total_apis(&self) -> usize {
        self.total_traits + self.total_structs + self.total_enums + self.total_functions + self.total_types
    }
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct TraitInfo {
    pub name: String,
    #[serde(default)]
    pub docs: String,
    #[serde(default)]
    pub methods: Vec<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct StructInfo {
    pub name: String,
    #[serde(default)]
    pub docs: String,
    #[serde(default)]
    pub methods: Vec<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct EnumInfo {
    pub name: String,
    #[serde(default)]
    pub docs: String,
    #[serde(default)]
    pub variants: Vec<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct FnInfo {
    pub name: String,
    #[serde(default)]
    pub docs: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct TypeInfo {
    pub name: String,
    #[serde(default)]
    pub docs: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WikiData {
    pub home: String,
    pub sidebar: String,
    #[serde(default)]
    pub footer: String,
    pub pages: Vec<WikiPage>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WikiPage {
    pub id: String,
    pub file_name: String,
    pub title: String,
    pub content: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Invariant {
    pub code: String,
    pub number: u32,
    pub name: String,
    pub description: String,
    pub category: String,
    #[serde(default)]
    pub model_assertion: String,
    #[serde(default)]
    pub property_test: String,
    #[serde(default)]
    pub adapter_test: String,
    #[serde(default)]
    pub diagnostic: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Guide {
    pub id: String,
    pub title: String,
    pub subtitle: String,
    pub icon: String,
    pub badge: String,
    pub content: String,
}
