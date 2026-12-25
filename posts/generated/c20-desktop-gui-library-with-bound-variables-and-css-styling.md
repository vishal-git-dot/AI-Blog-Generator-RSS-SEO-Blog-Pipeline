---
title: "C++20 desktop GUI library with bound variables and CSS styling"
slug: "c20-desktop-gui-library-with-bound-variables-and-css-styling"
author: "dvdsvds"
source: "devto_webdev"
published: "Fri, 25 Dec 2026 22:18:35 +0000"
description: "cx::gui is a C++20 library for building desktop applications from widgets. Widgets are bound to program variables, and styles are written in CSS syntax. Repo..."
keywords: "gui, name, css, window, library, input, agree, button"
generated: "2026-12-25T22:38:50.566091"
---

# C++20 desktop GUI library with bound variables and CSS styling

## Overview

cx::gui is a C++20 library for building desktop applications from widgets. Widgets are bound to program variables, and styles are written in CSS syntax. Repository: https://github.com/cx-cpp/gui How it works A widget keeps a reference to the variable it is bound to. It shows the current value and writes user input back to the variable. The program does not copy values between the UI and its own state. #include <cx/gui/ui.hpp> #include <cstdio> #include <string> using namespace cx :: gui ; int main ( ) { Window window ( "Sign up" , 420 , 320 ) ; Renderer renderer ( window ) ; if ( ! window . ok ( ) || ! renderer . ok ( ) ) return 1 ; std :: string name ; float volume = 0.5f ; bool agree = false ; Ui ui ( window , renderer ) ; if ( ! ui . watchStyle ( "assets/style.css" ) ) { std :: printf ( "%s\n" , ui . styleError ( ) . c_str ( ) ) ; } ui . add ( column ( label ( "Name: " , name ) , input ( "Your name" , name ) , label ( "Volume" ) , slider ( volume , 0 , 1 ) , checkbox ( "I agree to the terms" , agree ) , button ( "Send" , [ & ] { ui . toast ( "Sent by " , name ) ; } ) . icon ( "check" ) . enabled ( agree ) ) . style ( "card" ) ) ; ui . run ( ) ; } label("Name: ", name) updates while the user types into input . .enabled(agree) disables the button while the checkbox is unchecked. watchStyle reloads the CSS file when it is saved, so style changes appear without a rebuild. Styling The library applies a built-in light style. Application CSS overrides only the properties it sets. .card { padding : 16px ; gap : 10px ; } button { background : #16a34a ; color : #ffffff ; } button : hover { background : #15803d ; } Supported CSS includes selectors, pseudo-classes, pseudo-elements such as checkbox::box , variables, gradients, shadows, transitions and @import . Layout uses CSS flexbox properties. Widgets Text and buttons: label , button , checkbox , radio , toggle Text input: input , textarea , with clipboard support and Hangul IME composition Numbers: spin , slider , progress Lists: combo , list , table with sortable columns, tree Containers: column , row , scroll , hsplit , vsplit , collapse , tabs Overlays: dialog , tooltip , contextmenu , toast notifications Window parts: custom title bar, menu bar with shortcuts, status bar 44 built-in SVG icons and native file dialogs Requirements and platforms The library requires C++20 and CMake 3.21 or newer. It uses SDL3 internally and downloads it during the build when it is not installed. Platform Compiler Status Windows MinGW-w64 GCC 15.2 (MSYS2 ucrt64) Checked manually Linux (Ubuntu 24.04) GCC 13.3, Clang 18.1 Automated tests pass Windows Visual Studio Not tested macOS Apple Clang Not tested Try it The template repository builds as is: git clone --depth 1 https://github.com/cx-cpp/gui-template myapp cd myapp cmake -S . -B build cmake --build build ./build/myapp To add the library to an existing CMake project: include ( FetchContent ) FetchContent_Declare ( gui GIT_REPOSITORY https://github.com/cx-cpp/gui GIT_TAG main ) FetchContent_MakeAvailable ( gui ) target_link_libraries ( myapp PRIVATE cx::gui ) The project has no numbered releases yet, and the API may change. It is licensed under MIT. Bug reports and feedback are welcome in the repository's issues.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/dvdsvds/c20-desktop-gui-library-with-bound-variables-and-css-styling-1a51

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
