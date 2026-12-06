use laravel::Application;
use laravel::foundation::ApplicationBuilder;

use crate::routes;

pub fn configure() -> ApplicationBuilder {
    Application::configure().with_routing(|routing, _| {
        routing.routes(routes::web::routes).health("/up");
    })
}

pub fn create() -> Application {
    configure().create()
}
