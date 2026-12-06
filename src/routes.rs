use askama::Template;
use axum::{
    extract::{Path, Query},
    http::StatusCode,
    response::{Html, IntoResponse, Response},
    Form, Json,
};
use serde::{Deserialize, Serialize};

use crate::{
    data::DATA,
    markdown::{render_markdown, TocItem},
    models::{CrateInfo, CrateLayer, Guide, Invariant, SpecDoc, WikiPage},
    simulator::SimulatorState,
};

pub struct HtmlTemplate<T>(pub T);

impl<T: Template> IntoResponse for HtmlTemplate<T> {
    fn into_response(self) -> Response {
        match self.0.render() {
            Ok(html) => Html(html).into_response(),
            Err(err) => (
                StatusCode::INTERNAL_SERVER_ERROR,
                format!("Template error: {err}"),
            )
                .into_response(),
        }
    }
}

pub struct OverviewTierView<'a> {
    pub id: &'a str,
    pub title: &'a str,
    pub desc: &'a str,
    pub parts: &'a [String],
    pub first_part: &'a str,
}

#[derive(Template)]
#[template(path = "overview.html")]
pub struct OverviewTemplate<'a> {
    pub active_tab: &'static str,
    pub total_apis: usize,
    pub tiers: Vec<OverviewTierView<'a>>,
    pub layers: &'a [CrateLayer],
}

pub async fn overview() -> impl IntoResponse {
    let tiers = DATA
        .specs
        .tiers
        .iter()
        .map(|t| OverviewTierView {
            id: &t.id,
            title: &t.title,
            desc: &t.desc,
            parts: &t.parts,
            first_part: t.parts.first().map(|s| s.as_str()).unwrap_or("01"),
        })
        .collect();

    HtmlTemplate(OverviewTemplate {
        active_tab: "overview",
        total_apis: DATA.total_crate_apis,
        tiers,
        layers: &DATA.crates.layers,
    })
}

pub struct ArchTierSidebar<'a> {
    pub title: &'a str,
    pub docs: Vec<&'a SpecDoc>,
}

#[derive(Template)]
#[template(path = "arch.html")]
pub struct ArchTemplate<'a> {
    pub active_tab: &'static str,
    pub tiers: Vec<ArchTierSidebar<'a>>,
    pub doc: &'a SpecDoc,
    pub rendered_html: String,
    pub toc: Vec<TocItem>,
    pub prev_doc: Option<&'a SpecDoc>,
    pub next_doc: Option<&'a SpecDoc>,
}

pub async fn arch_index() -> impl IntoResponse {
    render_arch("part-01").into_response()
}

pub async fn arch_part(Path(id): Path<String>) -> impl IntoResponse {
    render_arch(&id).into_response()
}

fn render_arch(id: &str) -> Response {
    let docs = &DATA.specs.docs;
    let idx = docs
        .iter()
        .position(|d| d.id == id || d.slug == id || d.part_num_str == id)
        .unwrap_or(0);
    let doc = &docs[idx];
    let prev_doc = if idx > 0 { Some(&docs[idx - 1]) } else { None };
    let next_doc = if idx + 1 < docs.len() {
        Some(&docs[idx + 1])
    } else {
        None
    };

    let tiers = DATA
        .specs
        .tiers
        .iter()
        .map(|t| ArchTierSidebar {
            title: &t.title,
            docs: docs.iter().filter(|d| d.tier_id == t.id).collect(),
        })
        .collect();

    let rendered = render_markdown(&doc.content);

    HtmlTemplate(ArchTemplate {
        active_tab: "arch",
        tiers,
        doc,
        rendered_html: rendered.html,
        toc: rendered.toc,
        prev_doc,
        next_doc,
    })
    .into_response()
}

#[derive(Deserialize)]
pub struct CratesQuery {
    pub layer: Option<String>,
    pub q: Option<String>,
}

#[derive(Template)]
#[template(path = "crates.html")]
pub struct CratesTemplate<'a> {
    pub active_tab: &'static str,
    pub total_apis: usize,
    pub layers: &'a [CrateLayer],
    pub crates: Vec<&'a CrateInfo>,
    pub selected_layer: String,
    pub query: String,
}

#[derive(Template)]
#[template(path = "partials/crates_grid.html")]
pub struct CratesGridPartial<'a> {
    pub crates: Vec<&'a CrateInfo>,
}

fn filter_crates<'a>(layer: &str, query: &str) -> Vec<&'a CrateInfo> {
    let q = query.trim().to_ascii_lowercase();
    DATA.crates
        .crates
        .iter()
        .filter(|c| layer == "all" || layer.is_empty() || c.layer_id == layer)
        .filter(|c| {
            if q.is_empty() {
                return true;
            }
            c.name.to_ascii_lowercase().contains(&q)
                || c.description.to_ascii_lowercase().contains(&q)
                || c.traits.iter().any(|t| t.name.to_ascii_lowercase().contains(&q))
                || c.structs.iter().any(|s| s.name.to_ascii_lowercase().contains(&q))
                || c.enums.iter().any(|e| e.name.to_ascii_lowercase().contains(&q))
        })
        .collect()
}

pub async fn crates_index(Query(params): Query<CratesQuery>) -> impl IntoResponse {
    let selected_layer = params.layer.unwrap_or_else(|| "all".to_string());
    let query = params.q.unwrap_or_default();
    let crates = filter_crates(&selected_layer, &query);
    HtmlTemplate(CratesTemplate {
        active_tab: "crates",
        total_apis: DATA.total_crate_apis,
        layers: &DATA.crates.layers,
        crates,
        selected_layer,
        query,
    })
}

pub async fn crates_partial(Query(params): Query<CratesQuery>) -> impl IntoResponse {
    let layer = params.layer.unwrap_or_else(|| "all".to_string());
    let query = params.q.unwrap_or_default();
    let crates = filter_crates(&layer, &query);
    HtmlTemplate(CratesGridPartial { crates })
}

#[derive(Template)]
#[template(path = "partials/crate_modal.html")]
pub struct CrateModalPartial<'a> {
    pub krate: &'a CrateInfo,
    pub dependents: &'a [String],
}

pub async fn crate_modal(Path(name): Path<String>) -> impl IntoResponse {
    match DATA.crates.crates.iter().find(|c| c.name == name) {
        Some(krate) => HtmlTemplate(CrateModalPartial {
            krate,
            dependents: DATA.crate_dependents(&krate.name),
        })
        .into_response(),
        None => (StatusCode::NOT_FOUND, "Crate not found").into_response(),
    }
}

#[derive(Template)]
#[template(path = "wiki.html")]
pub struct WikiTemplate<'a> {
    pub active_tab: &'static str,
    pub active_id: String,
    pub page_title: String,
    pub pages: &'a [WikiPage],
    pub rendered_html: String,
    pub toc: Vec<TocItem>,
}

pub async fn wiki_home() -> impl IntoResponse {
    let rendered = render_markdown(&DATA.wiki.home);
    HtmlTemplate(WikiTemplate {
        active_tab: "wiki",
        active_id: "home".to_string(),
        page_title: "Wiki Home".to_string(),
        pages: &DATA.wiki.pages,
        rendered_html: rendered.html,
        toc: rendered.toc,
    })
}

pub async fn wiki_page(Path(id): Path<String>) -> impl IntoResponse {
    if let Some(page) = DATA.wiki.pages.iter().find(|p| p.id == id) {
        let rendered = render_markdown(&page.content);
        HtmlTemplate(WikiTemplate {
            active_tab: "wiki",
            active_id: page.id.clone(),
            page_title: page.title.clone(),
            pages: &DATA.wiki.pages,
            rendered_html: rendered.html,
            toc: rendered.toc,
        })
        .into_response()
    } else {
        wiki_home().await.into_response()
    }
}

#[derive(Template)]
#[template(path = "guides.html")]
pub struct GuidesTemplate<'a> {
    pub active_tab: &'static str,
    pub guides: &'a [Guide],
    pub guide: &'a Guide,
    pub rendered_html: String,
    pub toc: Vec<TocItem>,
}

pub async fn guides_index() -> impl IntoResponse {
    render_guide(&DATA.guides[0].id)
}

pub async fn guides_page(Path(id): Path<String>) -> impl IntoResponse {
    render_guide(&id)
}

fn render_guide(id: &str) -> Response {
    let guide = DATA
        .guides
        .iter()
        .find(|g| g.id == id)
        .unwrap_or(&DATA.guides[0]);
    let rendered = render_markdown(&guide.content);
    HtmlTemplate(GuidesTemplate {
        active_tab: "guides",
        guides: &DATA.guides,
        guide,
        rendered_html: rendered.html,
        toc: rendered.toc,
    })
    .into_response()
}

#[derive(Deserialize)]
pub struct InvariantsQuery {
    pub category: Option<String>,
    pub q: Option<String>,
}

#[derive(Template)]
#[template(path = "invariants.html")]
pub struct InvariantsTemplate<'a> {
    pub active_tab: &'static str,
    pub categories: &'a [String],
    pub invariants: Vec<&'a Invariant>,
    pub selected_category: String,
    pub query: String,
}

#[derive(Template)]
#[template(path = "partials/invariants_grid.html")]
pub struct InvariantsGridPartial<'a> {
    pub invariants: Vec<&'a Invariant>,
}

fn filter_invariants<'a>(category: &str, query: &str) -> Vec<&'a Invariant> {
    let q = query.trim().to_ascii_lowercase();
    DATA.invariants
        .iter()
        .filter(|inv| category == "all" || category.is_empty() || inv.category == category)
        .filter(|inv| {
            if q.is_empty() {
                return true;
            }
            inv.code.to_ascii_lowercase().contains(&q)
                || inv.name.to_ascii_lowercase().contains(&q)
                || inv.description.to_ascii_lowercase().contains(&q)
        })
        .collect()
}

pub async fn invariants_index(Query(params): Query<InvariantsQuery>) -> impl IntoResponse {
    let selected_category = params.category.unwrap_or_else(|| "all".to_string());
    let query = params.q.unwrap_or_default();
    let invariants = filter_invariants(&selected_category, &query);
    HtmlTemplate(InvariantsTemplate {
        active_tab: "invariants",
        categories: &DATA.invariant_categories,
        invariants,
        selected_category,
        query,
    })
}

pub async fn invariants_partial(Query(params): Query<InvariantsQuery>) -> impl IntoResponse {
    let category = params.category.unwrap_or_else(|| "all".to_string());
    let query = params.q.unwrap_or_default();
    let invariants = filter_invariants(&category, &query);
    HtmlTemplate(InvariantsGridPartial { invariants })
}

#[derive(Template)]
#[template(path = "partials/invariant_modal.html")]
pub struct InvariantModalPartial<'a> {
    pub inv: &'a Invariant,
}

pub async fn invariant_modal(Path(code): Path<String>) -> impl IntoResponse {
    match DATA
        .invariants
        .iter()
        .find(|i| i.code.eq_ignore_ascii_case(&code))
    {
        Some(inv) => HtmlTemplate(InvariantModalPartial { inv }).into_response(),
        None => (StatusCode::NOT_FOUND, "Invariant not found").into_response(),
    }
}

#[derive(Template)]
#[template(path = "simulator.html")]
pub struct SimulatorTemplate {
    pub active_tab: &'static str,
    pub sim: SimulatorState,
    pub state_json: String,
    pub client_pretty: String,
    pub transport_pretty: String,
    pub server_pretty: String,
}

#[derive(Template)]
#[template(path = "partials/simulator_state.html")]
pub struct SimulatorStatePartial {
    pub sim: SimulatorState,
    pub state_json: String,
    pub client_pretty: String,
    pub transport_pretty: String,
    pub server_pretty: String,
}

pub async fn simulator_index() -> impl IntoResponse {
    let sim = SimulatorState::default();
    let state_json = serde_json::to_string(&sim).unwrap_or_default();
    let client_pretty = sim.client_pretty();
    let transport_pretty = sim.transport_pretty();
    let server_pretty = sim.server_pretty();
    HtmlTemplate(SimulatorTemplate {
        active_tab: "simulator",
        sim,
        state_json,
        client_pretty,
        transport_pretty,
        server_pretty,
    })
}

#[derive(Deserialize)]
pub struct SimulatorActionForm {
    pub state: Option<String>,
    pub action: String,
    pub mode: Option<String>,
}

pub async fn simulator_action(Form(form): Form<SimulatorActionForm>) -> impl IntoResponse {
    let mut sim: SimulatorState = form
        .state
        .as_deref()
        .and_then(|s| serde_json::from_str(s).ok())
        .unwrap_or_default();
    sim.apply(&form.action, form.mode.as_deref());
    let state_json = serde_json::to_string(&sim).unwrap_or_default();
    let client_pretty = sim.client_pretty();
    let transport_pretty = sim.transport_pretty();
    let server_pretty = sim.server_pretty();
    HtmlTemplate(SimulatorStatePartial {
        sim,
        state_json,
        client_pretty,
        transport_pretty,
        server_pretty,
    })
}

#[derive(Deserialize)]
pub struct SearchQuery {
    pub q: Option<String>,
    pub filter: Option<String>,
}

pub struct SearchResultItem {
    pub kind: &'static str,
    pub title: String,
    pub subtitle: String,
    pub url: String,
    pub is_modal: bool,
}

#[derive(Template)]
#[template(path = "partials/search_results.html")]
pub struct SearchResultsPartial {
    pub query: String,
    pub results: Vec<SearchResultItem>,
}

pub async fn search_partial(Query(params): Query<SearchQuery>) -> impl IntoResponse {
    let query = params.q.unwrap_or_default();
    let q = query.trim().to_ascii_lowercase();
    let filter = params.filter.unwrap_or_else(|| "all".to_string());
    let mut results = Vec::new();

    if !q.is_empty() {
        if filter == "all" || filter == "specs" {
            for doc in &DATA.specs.docs {
                if doc.title.to_ascii_lowercase().contains(&q)
                    || doc.slug.to_ascii_lowercase().contains(&q)
                    || doc.summary.to_ascii_lowercase().contains(&q)
                {
                    results.push(SearchResultItem {
                        kind: "SPEC",
                        title: format!("Part {} — {}", doc.part_num_str, doc.slug),
                        subtitle: doc.summary.clone(),
                        url: format!("/arch/{}", doc.id),
                        is_modal: false,
                    });
                }
                if results.len() >= 25 {
                    break;
                }
            }
        }
        if (filter == "all" || filter == "crates") && results.len() < 25 {
            for c in &DATA.crates.crates {
                if c.name.to_ascii_lowercase().contains(&q)
                    || c.description.to_ascii_lowercase().contains(&q)
                {
                    results.push(SearchResultItem {
                        kind: "CRATE",
                        title: c.name.clone(),
                        subtitle: c.description.clone(),
                        url: format!("/partials/crate/{}", c.name),
                        is_modal: true,
                    });
                }
                if results.len() >= 25 {
                    break;
                }
            }
        }
        if (filter == "all" || filter == "invariants") && results.len() < 25 {
            for inv in &DATA.invariants {
                if inv.code.to_ascii_lowercase().contains(&q)
                    || inv.name.to_ascii_lowercase().contains(&q)
                    || inv.description.to_ascii_lowercase().contains(&q)
                {
                    results.push(SearchResultItem {
                        kind: "INVARIANT",
                        title: format!("{} — {}", inv.code, inv.name),
                        subtitle: inv.description.clone(),
                        url: format!("/partials/invariant/{}", inv.code),
                        is_modal: true,
                    });
                }
                if results.len() >= 25 {
                    break;
                }
            }
        }
        if (filter == "all" || filter == "guides") && results.len() < 25 {
            for g in &DATA.guides {
                if g.title.to_ascii_lowercase().contains(&q)
                    || g.subtitle.to_ascii_lowercase().contains(&q)
                {
                    results.push(SearchResultItem {
                        kind: "GUIDE",
                        title: g.title.clone(),
                        subtitle: g.subtitle.clone(),
                        url: format!("/guides/{}", g.id),
                        is_modal: false,
                    });
                }
                if results.len() >= 25 {
                    break;
                }
            }
        }
        if (filter == "all" || filter == "wiki") && results.len() < 25 {
            for w in &DATA.wiki.pages {
                if w.title.to_ascii_lowercase().contains(&q)
                    || w.id.to_ascii_lowercase().contains(&q)
                {
                    results.push(SearchResultItem {
                        kind: "WIKI",
                        title: w.title.clone(),
                        subtitle: w.file_name.clone(),
                        url: format!("/wiki/{}", w.id),
                        is_modal: false,
                    });
                }
                if results.len() >= 25 {
                    break;
                }
            }
        }
    }

    HtmlTemplate(SearchResultsPartial { query, results })
}


#[derive(Serialize)]
pub struct ApiStats {
    pub specs: usize,
    pub tiers: usize,
    pub crates: usize,
    pub layers: usize,
    pub invariants: usize,
    pub guides: usize,
    pub wiki_pages: usize,
    pub total_apis: usize,
}

#[derive(Serialize)]
pub struct ApiCrateDetail<'a> {
    #[serde(flatten)]
    pub krate: &'a CrateInfo,
    pub dependents: &'a [String],
}

pub async fn api_stats() -> Json<ApiStats> {
    Json(ApiStats {
        specs: DATA.specs.docs.len(),
        tiers: DATA.specs.tiers.len(),
        crates: DATA.crates.crates.len(),
        layers: DATA.crates.layers.len(),
        invariants: DATA.invariants.len(),
        guides: DATA.guides.len(),
        wiki_pages: DATA.wiki.pages.len(),
        total_apis: DATA.total_crate_apis,
    })
}

pub async fn api_crate_detail(Path(name): Path<String>) -> Response {
    match DATA.crates.crates.iter().find(|c| c.name == name) {
        Some(krate) => Json(ApiCrateDetail {
            krate,
            dependents: DATA.crate_dependents(&krate.name),
        })
        .into_response(),
        None => (StatusCode::NOT_FOUND, "Crate not found").into_response(),
    }
}

pub async fn api_invariant_detail(Path(code): Path<String>) -> Response {
    match DATA
        .invariants
        .iter()
        .find(|i| i.code.eq_ignore_ascii_case(&code))
    {
        Some(inv) => Json(inv).into_response(),
        None => (StatusCode::NOT_FOUND, "Invariant not found").into_response(),
    }
}
