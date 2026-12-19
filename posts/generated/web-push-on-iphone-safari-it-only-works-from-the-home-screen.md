---
title: "Web Push on iPhone Safari: it only works from the Home Screen"
slug: "web-push-on-iphone-safari-it-only-works-from-the-home-screen"
author: "Driftstack"
source: "devto_webdev"
published: "Sat, 19 Dec 2026 04:37:47 +0000"
description: "Web Push on iPhone Safari: it only works from the Home Screen Safari on iPhone supports the Web Push API and the Notification API — with one rule that can ea..."
keywords: "push, notification, safari, page, data, app, event, web"
generated: "2026-12-19T04:39:44.691254"
---

# Web Push on iPhone Safari: it only works from the Home Screen

## Overview

Web Push on iPhone Safari: it only works from the Home Screen Safari on iPhone supports the Web Push API and the Notification API — with one rule that can eat a whole afternoon of testing: on iOS the notification permission prompt only appears for web apps that were added to the Home Screen. Open the same page in a normal Safari tab and nothing happens: Notification.requestPermission() resolves to default without showing a prompt, and pushManager.subscribe() throws NotAllowedError . Since iOS 16.4 the rules are roughly this: The site must be served over HTTPS. It needs a web app manifest with "display": "standalone" or "display": "fullscreen" and at least a 192px and 512px icon. The page must be added to the Home Screen and opened from that icon. Notification.requestPermission() has to be called from a user gesture, not on page load. A service worker must be registered and active before you subscribe. The push subscription still uses the standard Web Push protocol with VAPID keys. If any of those is missing you get the silent default result, which is why so many "push works on Android and desktop" tests fail on the first iPhone they try. The smallest working setup Register a service worker and subscribe from a click handler: // page.js (button click) if ( 'serviceWorker' in navigator && 'PushManager' in window ) { const reg = await navigator . serviceWorker . register ( '/sw.js' ) ; await navigator . serviceWorker . ready ; const permission = await Notification . requestPermission ( ) ; if ( permission !== 'granted' ) return ; const sub = await reg . pushManager . subscribe ( { userVisibleOnly : true , applicationServerKey : urlBase64ToUint8Array ( VAPID_PUBLIC_KEY ) } ) ; await fetch ( '/api/push/subscribe' , { method : 'POST' , body : JSON . stringify ( sub ) } ) ; } The service worker has to show a notification for every push: // sw.js self . addEventListener ( 'push' , ( event ) => { const data = event . data ? event . data . json ( ) : { } ; event . waitUntil ( self . registration . showNotification ( data . title || 'Update' , { body : data . body || '' , icon : '/icon-192.png' , data : { url : data . url || '/' } } ) ) ; } ) ; self . addEventListener ( 'notificationclick' , ( event ) => { event . notification . close ( ) ; event . waitUntil ( clients . openWindow ( event . notification . data . url ) ) ; } ) ; Push payloads are small — keep them to a few kilobytes and fetch the rest when the notification is clicked. Badge and focus navigator.setAppBadge(3) and navigator.clearAppBadge() work for Home Screen web apps; they do nothing in a Safari tab. notificationclick should open or focus the installed app's URL. Calling clients.openWindow is the reliable path when the app is closed. Test on a real device after adding the app from a fresh Safari session: delete the old Home Screen icon first, because an older copy keeps its old manifest and its old permission state. What still works in a Safari tab Service workers, the Cache API and registration.showNotification() work in a normal tab once the page is open. The parts that need the installed app are permission to subscribe, push delivery, and badges. If your product only shows in-page notifications while the user has the tab open, you can skip the manifest — otherwise plan the install flow first. The test Add the page to the Home Screen from Safari, open it from the icon, tap the button, then close the app completely and send a test push from your server. Check that the notification appears with the app closed, that the badge clears when the app opens, and that tapping the notification lands on the page that data points at. Test the page in iPhone Safari We build Driftstack, so bias. It is a browser, not a phone and not an emulator.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/driftstack/web-push-on-iphone-safari-it-only-works-from-the-home-screen-5jn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
