cmake_minimum_required(VERSION 3.20)
project(ammo_dna_cli CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# 只编库，不编 Bullet 的 demo / 测试
set(BUILD_BULLET2_DEMOS OFF CACHE BOOL "" FORCE)
set(BUILD_OPENGL3_DEMOS OFF CACHE BOOL "" FORCE)
set(BUILD_UNIT_TESTS OFF CACHE BOOL "" FORCE)
set(BUILD_CPU_DEMOS OFF CACHE BOOL "" FORCE)
set(BUILD_MULTITHREADING OFF CACHE BOOL "" FORCE)
set(BUILD_DEMOS OFF CACHE BOOL "" FORCE)
set(BUILD_EXTRAS ON CACHE BOOL "" FORCE)
set(USE_GRAPHICAL_BENCHMARK OFF CACHE BOOL "" FORCE)
set(USE_GLUT OFF CACHE BOOL "" FORCE)

add_subdirectory("P:/ammo.js-kripken/bullet" bullet_build)

add_executable(ammo_dna_cli main.cpp)
target_include_directories(ammo_dna_cli PRIVATE
  "P:/ammo.js-kripken/bullet/src"
  "P:/ammo.js-kripken/bullet/Extras/Serialize")
target_link_libraries(ammo_dna_cli PRIVATE
  BulletDynamics
  BulletCollision
  BulletSoftBody
  LinearMath
  BulletFileLoader
  BulletWorldImporter)

if (MSVC)
  target_compile_options(ammo_dna_cli PRIVATE /utf-8 /EHsc)
endif()
