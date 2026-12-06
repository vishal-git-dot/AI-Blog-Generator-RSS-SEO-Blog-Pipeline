---
title: "IPv4 Subnetting in Python: Let the ipaddress Module Do the Math"
slug: "ipv4-subnetting-in-python-let-the-ipaddress-module-do-the-math"
author: "ZAK"
source: "devto_python"
published: "Sun, 06 Dec 2026 06:50:11 +0000"
description: "Every few months I need to answer a question like "is 10.20.33.7 inside 10.20.32.0/20?" or "how do I split this /24 into four networks?". I used to do it on ..."
keywords: "ipaddress, usable, hosts, net, network, str, you, netmask"
generated: "2026-12-06T06:51:36.918510"
---

# IPv4 Subnetting in Python: Let the ipaddress Module Do the Math

## Overview

Every few months I need to answer a question like "is 10.20.33.7 inside 10.20.32.0/20?" or "how do I split this /24 into four networks?". I used to do it on paper, binary and all. Then I remembered Python ships with a module that does it for you: ipaddress . No install, no dependencies. Here's a practical tour. The basics: networks and their properties import ipaddress net = ipaddress . ip_network ( "192.168.1.0/24" ) net . network_address # 192.168.1.0 net . broadcast_address # 192.168.1.255 net . netmask # 255.255.255.0 net . num_addresses # 256 Usable hosts exclude the network and broadcast addresses, and hosts() handles that: hosts = list ( net . hosts ( ) ) hosts [ 0 ] , hosts [ - 1 ] , len ( hosts ) # (192.168.1.1, 192.168.1.254, 254) "Which network is this host in?" You often have an address with a prefix, like 192.168.1.130/26 from an interface config. ip_network() would reject it (host bits are set), so use ip_interface() : iface = ipaddress . ip_interface ( "192.168.1.130/26" ) iface . network # 192.168.1.128/26 Or pass strict=False to ip_network() to get the same result. Membership tests ipaddress . ip_address ( "192.168.1.42" ) in net # True big = ipaddress . ip_network ( "10.0.0.0/8" ) small = ipaddress . ip_network ( "10.20.0.0/16" ) big . supernet_of ( small ) # True Perfect for allow-lists, firewall rule checks or "is this request coming from our office range?". Splitting a network into subnets Need four equal networks out of a /24? for sub in net . subnets ( new_prefix = 26 ) : print ( sub , sub . num_addresses - 2 , "usable" ) 192.168.1.0/26 62 usable 192.168.1.64/26 62 usable 192.168.1.128/26 62 usable 192.168.1.192/26 62 usable Merging adjacent networks The reverse operation, handy for cleaning up route tables or ACLs: ipaddress . collapse_addresses ( [ ipaddress . ip_network ( "10.0.0.0/25" ) , ipaddress . ip_network ( "10.0.0.128/25" ) , ] ) # [IPv4Network('10.0.0.0/24')] Netmask notation works too ipaddress . ip_network ( "192.168.1.0/255.255.255.0" ) . prefixlen # 24 A tiny subnet summary function Put it together and you get the classic "subnet calculator" output in a few lines: def summarize ( cidr : str ) -> dict : n = ipaddress . ip_network ( cidr , strict = False ) usable = n . num_addresses - 2 if n . prefixlen < 31 else n . num_addresses return { "network" : str ( n . network_address ) , "broadcast" : str ( n . broadcast_address ) , "netmask" : str ( n . netmask ) , "wildcard" : str ( n . hostmask ) , "usable_hosts" : usable , "first_host" : str ( next ( n . hosts ( ) ) ) , "last_host" : str ( n . broadcast_address - 1 ) if n . prefixlen < 31 else str ( n [ - 1 ] ) , } summarize ( "172.16.5.77/20" ) { 'network' : '172.16.0.0' , 'broadcast' : '172.16.15.255' , 'netmask' : '255.255.240.0' , 'wildcard' : '0.0.15.255' , 'usable_hosts' : 4094 , 'first_host' : '172.16.0.1' , 'last_host' : '172.16.15.254' } The /31 and /32 special cases matter: point-to-point links use /31 with both addresses usable (RFC 3021), and a /32 is a single host. When you don't want to open a terminal For quick checks, or to double-check what your script returns, a browser-based IPv4 subnet calculator gives the same breakdown (network, broadcast, mask, wildcard, host range) from any CIDR. Handy when you're on someone else's machine or explaining subnetting to a colleague. Gotchas ip_network("192.168.1.10/24") raises ValueError because host bits are set. Use strict=False or ip_interface() . hosts() on a huge network (say, an IPv6 /64) is a generator: never call list() on it. Addresses support arithmetic: ipaddress.ip_address("192.168.1.10") + 5 gives 192.168.1.15 . All examples tested on Python 3.13. What do you use ipaddress for? I'd love to see other real-world uses in the comments.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/zak_be9a244ae3e2/ipv4-subnetting-in-python-let-the-ipaddress-module-do-the-math-4lnd

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
