use laravel::testing::prelude::*;

#[laravel::test]
async fn the_hello_world_endpoint_returns_json(app: Application) {
    app.get("/")
        .await
        .assert_ok()
        .assert_json(json!({ "message": "Hello, World!" }));
}
