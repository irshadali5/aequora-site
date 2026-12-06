#[cfg(not(target_arch = "wasm32"))]
#[tokio::main]
async fn main() {
    use tower_http::services::ServeDir;

    let app = aequora_site::build_router().fallback_service(ServeDir::new("public"));
    let port = std::env::var("PORT").unwrap_or_else(|_| "8088".to_string());
    let addr = format!("0.0.0.0:{port}");
    let listener = tokio::net::TcpListener::bind(&addr).await.unwrap();
    println!("Aequora Sync (Axum + Askama + HTMX) listening on http://{addr}");
    axum::serve(listener, app).await.unwrap();
}

#[cfg(target_arch = "wasm32")]
fn main() {}
