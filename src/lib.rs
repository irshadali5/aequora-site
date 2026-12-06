pub mod data;
pub mod markdown;
pub mod models;
pub mod routes;
pub mod simulator;

use axum::{
    routing::{get, post},
    Router,
};

pub fn build_router() -> Router {
    Router::new()
        .route("/", get(routes::overview))
        .route("/arch", get(routes::arch_index))
        .route("/arch/{id}", get(routes::arch_part))
        .route("/crates", get(routes::crates_index))
        .route("/partials/crates", get(routes::crates_partial))
        .route("/partials/crate/{name}", get(routes::crate_modal))
        .route("/wiki", get(routes::wiki_home))
        .route("/wiki/{id}", get(routes::wiki_page))
        .route("/guides", get(routes::guides_index))
        .route("/guides/{id}", get(routes::guides_page))
        .route("/invariants", get(routes::invariants_index))
        .route("/partials/invariants", get(routes::invariants_partial))
        .route("/partials/invariant/{code}", get(routes::invariant_modal))
        .route("/simulator", get(routes::simulator_index))
        .route("/simulator/action", post(routes::simulator_action))
        .route("/partials/search", get(routes::search_partial))
        .route("/api/stats", get(routes::api_stats))
        .route("/api/crates/{name}", get(routes::api_crate_detail))
        .route("/api/invariants/{code}", get(routes::api_invariant_detail))
        .route("/health", get(|| async { "ok" }))
}

#[cfg(target_arch = "wasm32")]
mod cf_worker {
    use super::build_router;
    use tower_service::Service;
    use worker::*;

    #[event(fetch)]
    async fn fetch(
        req: HttpRequest,
        _env: Env,
        _ctx: Context,
    ) -> Result<axum::http::Response<axum::body::Body>> {
        console_error_panic_hook::set_once();
        let mut router = build_router();
        Ok(router.call(req).await.unwrap())
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::Body;
    use axum::http::{Request, StatusCode};
    use tower_service::Service;

    #[test]
    fn datasets_loaded_with_expected_counts() {
        assert_eq!(data::DATA.specs.tiers.len(), 12);
        assert_eq!(data::DATA.specs.docs.len(), 50);
        assert_eq!(data::DATA.crates.layers.len(), 9);
        assert_eq!(data::DATA.crates.crates.len(), 94);
        assert_eq!(data::DATA.wiki.pages.len(), 50);
        assert_eq!(data::DATA.invariants.len(), 346);
        assert_eq!(data::DATA.guides.len(), 8);
        assert!(data::DATA.total_crate_apis > 1500);
    }

    #[tokio::test]
    async fn routes_return_200_html() {
        let mut app = build_router();
        for path in [
            "/",
            "/arch",
            "/arch/part-01",
            "/crates",
            "/wiki",
            "/guides",
            "/invariants",
            "/simulator",
            "/partials/crates?layer=layer-0",
            "/partials/crate/aequora",
            "/partials/invariants?q=Idempotent",
            "/partials/invariant/AEQ-INV-001",
            "/partials/search?q=Merkle",
            "/api/stats",
            "/api/crates/aequora",
            "/api/invariants/AEQ-INV-001",
            "/health",
        ] {
            let req = Request::builder().uri(path).body(Body::empty()).unwrap();
            let resp = app.call(req).await.unwrap();
            assert_eq!(resp.status(), StatusCode::OK, "failed on {path}");
        }

        for missing in ["/api/crates/nonexistent-crate", "/api/invariants/AEQ-INV-999999"] {
            let req = Request::builder().uri(missing).body(Body::empty()).unwrap();
            let resp = app.call(req).await.unwrap();
            assert_eq!(resp.status(), StatusCode::NOT_FOUND, "expected 404 on {missing}");
        }
    }

    #[test]
    fn reverse_dependencies_index_is_populated() {
        assert!(!data::DATA.crate_dependents.is_empty());
        assert!(data::DATA.crate_dependents("nonexistent-crate").is_empty());
    }

    #[test]
    fn simulator_lifecycle_works() {
        let mut sim = simulator::SimulatorState::default();
        assert_eq!(sim.server_seq, 1);
        sim.apply("toggle_offline", None);
        assert!(sim.is_offline);
        sim.apply("mutate", None);
        assert_eq!(sim.outbox_count, 1);
        assert_eq!(sim.server_seq, 1);
        sim.apply("toggle_offline", None);
        assert!(!sim.is_offline);
        assert_eq!(sim.outbox_count, 0);
        assert_eq!(sim.server_seq, 2);
    }
}
