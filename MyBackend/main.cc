
#include <drogon/drogon.h>

int main()
{
    // Set server address and port
    drogon::app().addListener("0.0.0.0", 5555);

    drogon::app().setDocumentRoot("./views");
    // Create our first API
    drogon::app().registerHandler(
        "/api/hello",
        [](const drogon::HttpRequestPtr &req,
           std::function<void(const drogon::HttpResponsePtr &)> &&callback)
        {
            Json::Value data;
            data["message"] = "Hello from Drogon Backend!";

            auto response =
                drogon::HttpResponse::newHttpJsonResponse(data);

            callback(response);
        }
    );

    // Start server
    drogon::app().run();

    return 0;
}
