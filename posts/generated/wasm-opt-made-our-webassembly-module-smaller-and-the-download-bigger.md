---
title: "wasm-opt made our WebAssembly module smaller and the download bigger"
slug: "wasm-opt-made-our-webassembly-module-smaller-and-the-download-bigger"
author: "Revobill"
source: "devto_webdev"
published: "Wed, 09 Dec 2026 20:06:14 +0000"
description: "Every guide on shipping Rust to the browser says the same thing: build with opt-level = "s" or "z" , then run wasm-opt from Binaryen over the output. We did ..."
keywords: "wasm, opt, module, brotli, gzip, code, raw, generated"
generated: "2026-12-09T20:21:10.962304"
---

# wasm-opt made our WebAssembly module smaller and the download bigger

## Overview

Every guide on shipping Rust to the browser says the same thing: build with opt-level = "s" or "z" , then run wasm-opt from Binaryen over the output. We did that for months. Then we measured what actually goes over the network, and removed it. The module Revobill has a public e-invoice validator that runs entirely in the browser: the visitor drops a file, and a WebAssembly module in a Web Worker checks it locally, with no upload. The module contains our full inspection core, written in Rust: XML parsing and format detection, extracting the XML from ZUGFeRD PDFs XML Schema validation (generated from the official schemas) the official business rules of XRechnung, ZUGFeRD, Peppol BIS, PINT, NLCIUS, UBL.BE and others, compiled from Schematron into Rust the schemas of several national formats That is a lot of generated code. The raw module is about 52 MB . That is not a typo, and it is fine: the generated rule code is extremely repetitive, so it compresses very well. It is built with this Cargo profile: [profile.local-check-wasm] inherits = "release" opt-level = "s" lto = true codegen-units = 1 panic = "abort" strip = true Until November 2026, the build then ran wasm-opt -Oz --converge over the result. The measurement Same module, before and after wasm-opt . Sizes in bytes. gzip and Brotli at maximum level ( gzip -9 , brotli -q 11 ), which is what a static server or CDN would serve precompressed: Raw gzip -9 Brotli -q 11 rustc output 51,819,779 6,668,624 2,214,572 after wasm-opt -Oz --converge 46,181,452 7,135,399 2,648,469 change −10.9 % +7.0 % +19.6 % wasm-opt did exactly what it promises: the raw module got 11 % smaller. But nobody downloads the raw module. With Brotli, what the visitor actually transfers got 20 % bigger : 2.65 MB instead of 2.21 MB. That one run also took 127 minutes on a desktop i7. Not a one-off We had seen the same pattern earlier on smaller modules, when we measured the XSD validators alone: Module Raw gzip -9 Brotli -q 11 XRechnung schemas, generated −19.0 % +9.4 % +13.1 % ZUGFeRD schemas, generated −18.0 % −2.4 % +1.5 % XRechnung schemas, interpreter −10.0 % +0.8 % +2.3 % ZUGFeRD schemas, interpreter −13.9 % +0.9 % +2.6 % Raw size always went down by 10 to 19 %. Compressed size went up in seven of eight cases, and the worst cases were the modules with the most generated code. We also measured runtime. Validation times with and without wasm-opt were within the noise of each other. So there was no speed benefit either. Why would an optimizer make the download bigger? We have not proven the cause, but the pattern fits a known effect. Compressors like gzip and Brotli work by finding repeated byte sequences. Our generated code is full of them: thousands of rule functions that look almost the same, and tables with the same structure over and over. wasm-opt -Oz attacks exactly that redundancy, but at the instruction level. It merges similar functions, outlines common sequences, renumbers locals and reorders code. The result has fewer bytes but less regularity. The repetition the compressor used to exploit is now partly encoded as calls and indices that look more random to an LZ-style compressor. In short: wasm-opt and Brotli compete for the same redundancy, and Brotli is better at it. This is probably specific to code with a lot of repetition. For a typical hand-written app, wasm-opt usually wins on both counts. That is exactly why you have to measure your own module. What we changed Since 20 November 2026, the browser module is the plain rustc output of the profile above, with no wasm-opt step. The build script says why, so nobody adds it back: # The module is the plain rustc output of that profile. wasm-opt is deliberately not run over it: # it makes the raw module about 11 % smaller but the transferred size larger (Brotli +20 %, # gzip +7 %), gives no runtime gain and costs 18 to 44 minutes of CI time. The results: Smaller downloads: about 0.43 MB less with Brotli, 0.47 MB less with gzip. Faster CI: the Docker build got 18 minutes shorter, the end-to-end pipeline about 44 minutes. No runtime cost , as measured. We still run wasm-opt on the other WebAssembly bundle, the Dioxus web app client. That one is ordinary application code, and there it helps. How to check this for your own module It takes five minutes: # rustc output ls -l module.wasm gzip -9 -c module.wasm | wc -c brotli -q 11 -c module.wasm | wc -c # after wasm-opt wasm-opt -Oz module.wasm -o module.opt.wasm ls -l module.opt.wasm gzip -9 -c module.opt.wasm | wc -c brotli -q 11 -c module.opt.wasm | wc -c Compare the compressed numbers, not the raw ones, and use the compression your server actually sends. If your server compresses on the fly at a lower level, measure that level too. Then decide whether the step earns its CI time. TL;DR wasm-opt -Oz made our 52 MB generated-code module 11 % smaller raw, but 7 % bigger with gzip and 20 % bigger with Brotli . No measurable runtime gain, and 127 minutes of build time. Code with a lot of repetition compresses well, and wasm-opt removes the repetition that compressors rely on. Measure the size of what goes over the wire, not the size on disk. Revobill receives, validates and archives e-invoices for German businesses. The validator from this series runs in your browser at revobill.io/en/validate . Your file never leaves your machine.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/revobill/wasm-opt-made-our-webassembly-module-smaller-and-the-download-bigger-48jg

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
