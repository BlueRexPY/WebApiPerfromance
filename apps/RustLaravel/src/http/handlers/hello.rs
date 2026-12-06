use laravel::http::sse::EventStream;
use laravel::prelude::*;
use serde_json::{Value, json};

pub async fn show() -> Json<Value> {
    Json(json!({ "message": "Hello, World!" }))
}

pub async fn stream() -> EventStream {
    EventStream::channel(async |events| {
        events.send(Json(json!({ "message": "Hello, World!" }))).await?;

        Ok(())
    })
}
