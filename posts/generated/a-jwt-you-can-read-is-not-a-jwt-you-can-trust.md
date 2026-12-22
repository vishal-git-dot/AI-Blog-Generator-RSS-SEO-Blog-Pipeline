---
title: "A JWT you can read is not a JWT you can trust"
slug: "a-jwt-you-can-read-is-not-a-jwt-you-can-trust"
author: "Toolsy Hub"
source: "devto_webdev"
published: "Tue, 22 Dec 2026 13:41:39 +0000"
description: "Paste a token into any decoder and the claims show up at once. That feels like the token was checked. It was not. The first two parts of a JWT are base64url ..."
keywords: "token, header, const, payload, key, signature, jwt, you"
generated: "2026-12-22T13:45:23.012734"
---

# A JWT you can read is not a JWT you can trust

## Overview

Paste a token into any decoder and the claims show up at once. That feels like the token was checked. It was not. The first two parts of a JWT are base64url text, and anyone can read or rewrite them. Here is the whole decode in a few lines: const b64 = s => JSON . parse ( Buffer . from ( s . replace ( /-/ g , "+" ) . replace ( / _ / g , "/" ) , "base64" ) . toString ( "utf8" ) ) const [ header , payload ] = token . split ( "." ) console . log ( b64 ( header ) , b64 ( payload ) ) // { alg: 'HS256', typ: 'JWT' } { sub: '1234567890', name: 'Jane Doe', iat: 1735689600 } No key, no secret. Now change the payload and keep the old signature: const forged = Buffer . from ( JSON . stringify ( { sub : "1" , admin : true } ) ) . toString ( "base64url" ) // header.forged.oldSignature still decodes fine: // { sub: '1', admin: true } A decoder shows the forged claims just as happily. The only thing that tells the two tokens apart is the signature check. For an HS256 token that check is one HMAC over header.payload , which WebCrypto does in the browser: const enc = new TextEncoder ( ) const key = await crypto . subtle . importKey ( "raw" , enc . encode ( "your-256-bit-secret" ) , { name : "HMAC" , hash : "SHA-256" } , false , [ "sign" , "verify" ] ) const sig = await crypto . subtle . sign ( "HMAC" , key , enc . encode ( header + "." + payload ) ) const signature = Buffer . from ( sig ) . toString ( "base64url" ) await crypto . subtle . verify ( "HMAC" , key , Buffer . from ( signature , "base64url" ) , enc . encode ( header + "." + payload ) ) // true await crypto . subtle . verify ( "HMAC" , key , Buffer . from ( signature , "base64url" ) , enc . encode ( header + "." + forged ) ) // false Same signature, one changed payload, false . That is all verification is. Three rules that follow from this: Never read admin: true from a decoded token on the client and act on it. Verify on the server, with a key the client never sees. Pin the algorithm you expect. Do not let the token's own alg header choose how it is checked. Decoding is still useful for debugging: expiry ( exp ), who issued it ( iss ) and which audience it is for ( aud ) are all readable, so you can see why a request was rejected. If you want to look at a token without sending it anywhere, I put a decoder together that runs in the page and can also check an HS256 secret or an RSA or ECDSA public key: https://www.toolsy-hub.com/tools/jwt-decoder It does not upload the token. Do not paste a live production token into any website anyway; use one from a test environment.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/toolsyhub/a-jwt-you-can-read-is-not-a-jwt-you-can-trust-4b9k

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
