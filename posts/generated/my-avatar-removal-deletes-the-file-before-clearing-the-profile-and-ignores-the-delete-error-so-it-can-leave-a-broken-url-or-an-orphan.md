---
title: "My avatar removal deletes the file before clearing the profile — and ignores the delete error, so it can leave a broken URL or an orphan"
slug: "my-avatar-removal-deletes-the-file-before-clearing-the-profile-and-ignores-the-delete-error-so-it-can-leave-a-broken-url-or-an-orphan"
author: "Krish Verma"
source: "devto_webdev"
published: "Mon, 28 Dec 2026 15:53:12 +0000"
description: "CineHindi by Krish Verma is a Hindi-first movie discovery project I build in public, and this week I found an ordering bug in something much smaller than dis..."
keywords: "file, avatar, profile, delete, not, fails, error, url"
generated: "2026-12-28T15:59:50.587027"
---

# My avatar removal deletes the file before clearing the profile — and ignores the delete error, so it can leave a broken URL or an orphan

## Overview

CineHindi by Krish Verma is a Hindi-first movie discovery project I build in public, and this week I found an ordering bug in something much smaller than discovery: removing a profile avatar. The upload path is careful about which step fails first. The removal path does the same two operations in the opposite order, ignores one of the errors, and can therefore fail in two opposite directions. The code lives in src/lib/avatar.ts in the Movix repository . An avatar is a file in Supabase Storage plus an avatar_url column on profiles . No transaction spans storage and Postgres from the browser client, so the order of the two calls — and what happens when the second fails — is the whole design. Upload gets the order right Before anything is stored, prepareAvatar rejects non-image files and anything over 6 MB, centre-crops the picture onto a 320 by 320 canvas, and re-encodes it as WebP at quality 0.86. Then uploadAvatar does three steps in a deliberate sequence: Upload the new file to a fresh timestamped path, with upsert: false . Update profiles.avatar_url to the new public URL. Only after that succeeds, delete the old file, whose path is parsed back out of the previous URL. If step 2 fails, the code deletes the file it just uploaded and throws "Your avatar uploaded but the profile could not be updated." That is the correct failure shape: the profile still points at the old avatar, the old file still exists, and the only casualty is a new file nobody ever referenced. A reader never sees a broken image because the visible pointer only moves after its target exists. There is a soft spot — the cleanup deletes do not check their own errors, so a failed cleanup leaves an orphaned file. But an orphan is invisible; it costs storage, not correctness on screen. Removal reverses it, then ignores the error removeAvatar does the mirror image, in the wrong order: const oldPath = avatarPathFromUrl ( previousUrl ) if ( oldPath ) { await supabase . storage . from ( 'avatars' ) . remove ( [ oldPath ] ) } const { error } = await supabase . from ( 'profiles' ) . update ( { avatar_url : null , updated_at : new Date ( ) . toISOString ( ) } ) . eq ( 'id' , userId ) if ( error ) throw new Error ( 'Could not remove your avatar. Please try again.' ) Two separate problems hide in those few lines. First, the file is deleted before the pointer is cleared. If the profile update then fails — a dropped connection, a row-level security rejection, anything — the function throws and the account page shows "Could not remove your avatar." But the deletion already happened. avatar_url still contains the old public URL, and that URL now points at a file that no longer exists. The account page and the profile page both render a plain image element whenever avatar_url is truthy, with no error handler and no fallback, so the user is left looking at a broken image precisely because removal half-succeeded. The navbar at least has an initials fallback behind its avatar component; the two larger profile surfaces do not. Second, the storage delete's result is never inspected. Supabase storage calls resolve with an error field rather than throwing, and this code does not destructure it. So if the delete fails but the profile update succeeds, the function returns normally and the UI cheerfully reports "Avatar removed." The picture disappears from the profile, which is what the user wanted — but the file is still sitting in a public bucket, and now nothing in the database references it. Worse, the only record of its path was the URL that was just nulled, so a later cleanup pass has nothing to work from. The user asked for their photo to be removed; the visible half complied and the stored half silently did not. So one function, two failure modes pointing in opposite directions: delete succeeds and the update fails, you get a dangling URL; delete fails and the update succeeds, you get an unreferenced file and a false success message. Which one you get depends on which network call happens to fail. The fix I am leaning towards The upload path already contains the answer: move the pointer first, delete second. Clear avatar_url , and only then remove the file. If clearing fails, nothing has changed and the avatar is intact. If clearing succeeds and the delete fails, the worst case is the invisible orphan that upload already tolerates — and that delete error should be surfaced or logged rather than swallowed, because "removed" is a claim about the file, not just about the profile row. Ideally the orphan gets recorded somewhere a cleanup job can retry it, since the URL needed to find it is gone from the profile. The lesson: when two systems cannot share a transaction, decide which inconsistency you can live with, then order the calls so failures land there. A dangling pointer is user-visible. An orphaned file is a storage bill. Those are not equivalent. If you have handled storage-plus-database deletes from a client before: do you clear the pointer first and accept orphans, delete first and accept dangling references, or is there a third option — a tombstone row, a soft-delete flag, a server function — that you would reach for instead? — Krish Verma, creator of CineHindi

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/krish_verma_77e28d3fd63ca/my-avatar-removal-deletes-the-file-before-clearing-the-profile-and-ignores-the-delete-error-so-1471

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
