use laravel::db;
use laravel::http::sse::EventStream;
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::Serialize;

#[derive(Debug, Serialize, db::FromRow)]
pub struct Order {
    pub id: i32,
    pub customer_id: i32,
    pub total_cents: i32,
    pub status: String,
    pub created_at: Timestamp,
}

pub async fn index() -> laravel::Result<Json<Vec<Order>>> {
    Ok(Json(find().await?))
}

pub async fn stream() -> EventStream {
    EventStream::channel(async |events| {
        for order in find().await? {
            events.send(Json(order)).await?;
        }

        Ok(())
    })
}

async fn find() -> laravel::Result<Vec<Order>> {
    db::query!(
        "SELECT id, customer_id, total_cents, status, created_at
         FROM orders
         LIMIT 100 OFFSET 1000"
    )
    .select_as::<Order>()
    .await
}
