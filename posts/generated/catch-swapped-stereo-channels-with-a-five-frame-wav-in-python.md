---
title: "Catch swapped stereo channels with a five-frame WAV in Python"
slug: "catch-swapped-stereo-channels-with-a-five-frame-wav-in-python"
author: "Snugpoly"
source: "devto_python"
published: "Fri, 25 Dec 2026 13:15:05 +0000"
description: "The first three WAV files here are all 64 bytes. One has its ears swapped and one is silent: copy 64 intact swap 64 left and right exchanged mute 64 silent c..."
keywords: "file, bytes, one, frame, wav, ears, copy, frames"
generated: "2026-12-25T13:24:54.174878"
---

# Catch swapped stereo channels with a five-frame WAV in Python

## Overview

The first three WAV files here are all 64 bytes. One has its ears swapped and one is silent: copy 64 intact swap 64 left and right exchanged mute 64 silent cut 60 expected 20 bytes of sound, got 16 A size check passes those three, and the swapped one even has the right peak level. A hash would tell you a file changed, but not how. This short script names the fault. It's for build steps that should copy a 16-bit stereo WAV unchanged and leave a WAV you can open. If your engine compresses or packs its audio, run it on the last WAV before that step. Using it takes two commands: one makes the test file, one checks what your build did to it. The trick is a tiny stereo file where you know which ear gets the first pulse . The test signal Each row below is one stereo frame. Read down a column to follow one channel. frame left right 0 0 0 1 1200 0 2 0 0 3 0 -600 4 0 0 The first pulse is on the left at frame 1. The second is on the right at frame 3. They have different signs and sizes so a swap leaves a distinctive trace. These five frames are test data for a file check, far too short for a listening exercise. Build a good copy and three broken ones Save this as ears.py and run python3 ears.py with Python 3.10 or newer. The default run stays in memory and uses only the standard library. from io import BytesIO from pathlib import Path import struct import sys import wave frames = [ ( 0 , 0 ) , ( 1200 , 0 ) , ( 0 , 0 ) , ( 0 , - 600 ) , ( 0 , 0 ) ] swapped = [ ( 0 , 0 ) , ( 0 , 1200 ) , ( 0 , 0 ) , ( - 600 , 0 ) , ( 0 , 0 ) ] def encode ( rows ) : buf = BytesIO ( ) with wave . open ( buf , "wb" ) as w : w . setparams ( ( 2 , 2 , 48000 , 0 , "NONE" , "" ) ) w . writeframes ( b "" . join ( struct . pack ( "<hh" , * p ) for p in rows ) ) return buf . getvalue ( ) def inspect ( blob ) : with wave . open ( BytesIO ( blob ) , "rb" ) as w : found = tuple ( w . getparams ( ) [ : 4 ] ) if found != ( 2 , 2 , 48000 , 5 ) : return f "format is {found}, expected (2, 2, 48000, 5)" raw = w . readframes ( 6 ) # one more than it should hold if len ( raw ) != 20 : return f "expected 20 bytes of sound, got {len(raw)}" pairs = list ( struct . iter_unpack ( "<hh" , raw ) ) if pairs == frames : return "intact" if pairs == swapped : return "left and right exchanged" if not any ( raw ) : return "silent" return f "samples changed: {pairs}" source = encode ( frames ) args = sys . argv [ 1 : ] if not args : for name , blob in [ ( "copy" , source ) , ( "swap" , encode ( swapped ) ) , ( "mute" , encode ( [ ( 0 , 0 ) ] * 5 ) ) , ( "cut" , source [ : - 4 ] ) , ] : print ( name , len ( blob ) , inspect ( blob ) ) elif args == [ "--make" ] : with open ( "ears.wav" , "xb" ) as f : f . write ( source ) elif len ( args ) == 1 : result = inspect ( Path ( args [ 0 ] ) . read_bytes ( ) ) print ( result ) raise SystemExit ( 0 if result == "intact" else 1 ) else : raise SystemExit ( "Supply one exported fixture" ) That prints the four lines from the top of this post. The middle column is the file size in bytes. The numbers in a format message are channels, bytes per sample, sample rate and frames. The format string <hh reads two little-endian signed 16-bit integers per frame, left first. Five frames take 20 bytes. The last copy still declares five frames because we cut four bytes off the end without updating its header. That's why the code counts the bytes it got before unpacking. It asks for a sixth frame so that an unfinished extra frame inside the audio data shows up too. Bytes added to the file after the audio data are ignored by Python's reader, so this script won't notice those. Put it through your build Run python3 ears.py --make in a scratch folder containing the script. It creates ears.wav and refuses to overwrite an existing file. Include that file in a test build that should copy PCM audio unchanged. Keep the fixture out of your release. Run python3 ears.py build/ears.wav with the actual path to the exported fixture. An intact export prints intact and exits with status 0. A mismatch exits with status 1. Unreadable files and unsupported formats can stop Python with an error. Try a plain file copy as a control. If it passes and the build copy reports a swap, inspect the channel mapping in the exporter. If both pass and the game still sounds reversed, check the mixer's routing and the playback device next. This test ends at the exported file. Use this fixture only for a step that promises to preserve the samples. Resampling, normalizing or trimming silence can all change the result on purpose. An unrelated sound won't match these five frames either.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/snugpoly/catch-swapped-stereo-channels-with-a-five-frame-wav-in-python-2pn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
