cmake_minimum_required(VERSION 3.16)
project(TaskNova LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Point CMake directly to the installed vcpkg packages under C:\vcpkg\packages
set(VCPKG_PACKAGES_DIR "C:/vcpkg/packages" CACHE PATH "Path to vcpkg packages directory")
set(_VCPKG_PKG_ROOTS
    "${VCPKG_PACKAGES_DIR}/drogon_x64-windows"
    "${VCPKG_PACKAGES_DIR}/trantor_x64-windows"
    "${VCPKG_PACKAGES_DIR}/jsoncpp_x64-windows"
    "${VCPKG_PACKAGES_DIR}/openssl_x64-windows"
    "${VCPKG_PACKAGES_DIR}/c-ares_x64-windows"
    "${VCPKG_PACKAGES_DIR}/zlib_x64-windows"
    "${VCPKG_PACKAGES_DIR}/sqlite3_x64-windows"
    "${VCPKG_PACKAGES_DIR}/brotli_x64-windows"
)
list(APPEND CMAKE_PREFIX_PATH ${_VCPKG_PKG_ROOTS})

find_package(Drogon CONFIG REQUIRED)
find_package(Jsoncpp REQUIRED)

add_executable(tasknova
    src/main.cpp
    src/algorithms/TaskLinkedList.cpp
    src/controllers/TaskController.cpp
)

target_include_directories(tasknova PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}/src
)

target_link_libraries(tasknova PRIVATE
    Drogon::Drogon
    Jsoncpp_lib
)

if(WIN32)
    target_compile_definitions(tasknova PRIVATE NOMINMAX WIN32_LEAN_AND_MEAN _CRT_SECURE_NO_WARNINGS)
endif()

# Copy runtime DLLs from vcpkg package bin directories beside the executable
if(WIN32)
    set(_RUNTIME_DLL_DIRS
        "${VCPKG_PACKAGES_DIR}/drogon_x64-windows/bin"
        "${VCPKG_PACKAGES_DIR}/trantor_x64-windows/bin"
        "${VCPKG_PACKAGES_DIR}/jsoncpp_x64-windows/bin"
        "${VCPKG_PACKAGES_DIR}/openssl_x64-windows/bin"
        "${VCPKG_PACKAGES_DIR}/c-ares_x64-windows/bin"
        "${VCPKG_PACKAGES_DIR}/zlib_x64-windows/bin"
        "${VCPKG_PACKAGES_DIR}/sqlite3_x64-windows/bin"
        "${VCPKG_PACKAGES_DIR}/brotli_x64-windows/bin"
    )
    foreach(_dir IN LISTS _RUNTIME_DLL_DIRS)
        file(GLOB _dlls "${_dir}/*.dll")
        foreach(_dll IN LISTS _dlls)
            add_custom_command(TARGET tasknova POST_BUILD
                COMMAND ${CMAKE_COMMAND} -E copy_if_different "${_dll}" "$<TARGET_FILE_DIR:tasknova>"
            )
        endforeach()
    endforeach()
endif()
