#include <drogon/drogon.h>
#include <iostream>

int main() {
    std::cout << "Starting TaskNova server (Drogon C++ Framework)..." << std::endl;
    drogon::app().loadConfigFile("./config.json");
    std::cout << "Listening on http://127.0.0.1:8090" << std::endl;
    drogon::app().run();
    return 0;
}
