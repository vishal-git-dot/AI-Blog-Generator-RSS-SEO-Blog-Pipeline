---
title: "Deploying a FastAPI App with a Background Worker on a Small VPS"
slug: "deploying-a-fastapi-app-with-a-background-worker-on-a-small-vps"
author: "Badreddine Outla"
source: "devto_python"
published: "Thu, 31 Dec 2026 23:00:19 +0000"
description: "A tutorial app runs with one command. A real one needs a process manager, a reverse proxy, HTTPS, a queue and a database. This is the layout I use for an ema..."
keywords: "sudo, verify, app, worker, srv, service, nginx, venv"
generated: "2026-12-31T23:19:33.403446"
---

# Deploying a FastAPI App with a Background Worker on a Small VPS

## Overview

A tutorial app runs with one command. A real one needs a process manager, a reverse proxy, HTTPS, a queue and a database. This is the layout I use for an email verification service on Ubuntu 22.04: Nginx, Gunicorn, FastAPI, Redis with RQ, and PostgreSQL. Why a worker Verifying thousands of addresses takes too long for an HTTP request. The API stores a job and returns immediately. A separate RQ worker does the slow part and writes progress to the database. Install sudo apt update sudo apt install -y python3-venv nginx redis-server postgresql sudo adduser --system --group app sudo mkdir -p /srv/verify # copy your code into /srv/verify, then: cd /srv/verify sudo python3 -m venv .venv sudo .venv/bin/pip install -r requirements.txt gunicorn uvicorn-worker sudo chown -R app:app /srv/verify Create the database and keep secrets in /srv/verify/.env , readable only by the service user. sudo -u postgres createuser -P verify sudo -u postgres createdb -O verify verify sudo chmod 600 /srv/verify/.env The API service /etc/systemd/system/verify-api.service : [Unit] Description=Verify API After=network.target postgresql.service redis-server.service [Service] User=app WorkingDirectory=/srv/verify EnvironmentFile=/srv/verify/.env ExecStart=/srv/verify/.venv/bin/gunicorn app.main:app -k uvicorn_worker.UvicornWorker -w 2 -b 127.0.0.1:8000 Restart=always [Install] WantedBy=multi-user.target The worker service /etc/systemd/system/verify-worker.service is the same file with a different description and command: ExecStart=/srv/verify/.venv/bin/python -m app.workers.run_worker sudo systemctl daemon-reload sudo systemctl enable --now verify-api verify-worker journalctl -u verify-worker -f Forgetting the worker is an easy mistake: the site loads normally while jobs stay queued forever. Nginx and HTTPS server { listen 80; server_name verify.example.com; client_max_body_size 20m; location / { proxy_pass http://127.0.0.1:8000 ; proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr; proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; proxy_set_header X-Forwarded-Proto $scheme; } } Save it under sites-available, link it into sites-enabled, then: sudo nginx -t && sudo systemctl reload nginx sudo apt install -y certbot python3-certbot-nginx sudo certbot --nginx -d verify.example.com Firewall and memory sudo ufw allow OpenSSH sudo ufw allow 'Nginx Full' sudo ufw enable On a server with about 1 GB of RAM, I had a container repeatedly stopped by the kernel’s out-of-memory killer. Adding swap helped: sudo fallocate -l 2G /swapfile sudo chmod 600 /swapfile sudo mkswap /swapfile && sudo swapon /swapfile echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab Swap is a safety net, not extra RAM. Keep the Gunicorn worker count low on small machines. Before you call it done Run one real job from upload to download, reboot the server and run it again, and set up database backups. If your app talks to port 25, test it, because many hosts block it.

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/badreddine_outla/deploying-a-fastapi-app-with-a-background-worker-on-a-small-vps-23b4

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
