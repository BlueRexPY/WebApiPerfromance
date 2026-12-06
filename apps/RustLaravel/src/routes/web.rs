use laravel::prelude::*;

use crate::http::handlers::{hello, orders};

pub fn routes(route: &mut Router) {
    route.get("/", hello::show);
    route.get("/orders", orders::index);
    route.get("/sse/hello", hello::stream);
    route.get("/sse/orders", orders::stream);

    route.fallback(async || laravel::abort(404));
}
