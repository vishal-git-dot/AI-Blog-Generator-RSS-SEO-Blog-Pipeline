---
title: "Request ID Tracing and Consistent JSON Errors in FastAPI"
slug: "request-id-tracing-and-consistent-json-errors-in-fastapi"
author: "Vishal S P"
source: "devto_python"
published: "Tue, 29 Dec 2026 14:25:22 +0000"
description: "When an API user hits a 500 error in production, finding the exact server log line for that failure is painful if your logs and HTTP responses don't share a ..."
keywords: "request, app, fastapi, logger, logging, get, headers, import"
generated: "2026-12-29T14:47:34.739799"
---

# Request ID Tracing and Consistent JSON Errors in FastAPI

## Overview

When an API user hits a 500 error in production, finding the exact server log line for that failure is painful if your logs and HTTP responses don't share a tracking ID. In this guide, I built a minimal FastAPI app that attaches an X-Request-ID to every request, injects it automatically into Python logs using ContextVar , and returns consistent JSON error responses—even when an endpoint crashes unexpectedly. Setup Create requirements.txt : fastapi>=0.115.0 uvicorn>=0.32.0 httpx>=0.27.0 Install the dependencies: pip install -r requirements.txt The App ( app.py ) import logging import uuid from contextvars import ContextVar from fastapi import FastAPI, Request from fastapi.responses import JSONResponse request_id_ctx: ContextVar[str] = ContextVar("request_id", default="-") class RequestIdFilter(logging.Filter): def filter(self, record: logging.LogRecord) -> bool: record.request_id = request_id_ctx.get() return True handler = logging.StreamHandler() handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] [req_id=%(request_id)s] %(message)s")) handler.addFilter(RequestIdFilter()) logger = logging.getLogger("api") logger.setLevel(logging.INFO) logger.addHandler(handler) logger.propagate = False app = FastAPI() class OrderNotFoundError(Exception): def init (self, order_id: int): self.order_id = order_id @app.middleware("http") async def add_request_id(request: Request, call_next): req_id = request.headers.get("X-Request-ID") or str(uuid.uuid4()) request.state.request_id = req_id token = request_id_ctx.set(req_id) logger.info("%s %s started", request.method, request.url.path) try: response = await call_next(request) finally: request_id_ctx.reset(token) response.headers["X-Request-ID"] = req_id return response @app.exception_handler(OrderNotFoundError) async def order_not_found_handler(request: Request, exc: OrderNotFoundError): req_id = getattr(request.state, "request_id", "-") logger.warning("Order %s not found", exc.order_id) return JSONResponse( status_code=404, headers={"X-Request-ID": req_id}, content={ "error": "order_not_found", "message": f"Order {exc.order_id} does not exist", "request_id": req_id, }, ) @app.exception_handler(Exception) async def unhandled_error_handler(request: Request, exc: Exception): req_id = getattr(request.state, "request_id", "-") token = request_id_ctx.set(req_id) try: logger.exception("Unhandled error") finally: request_id_ctx.reset(token) return JSONResponse( status_code=500, headers={"X-Request-ID": req_id}, content={ "error": "internal_server_error", "message": "Something went wrong", "request_id": req_id, }, ) @app.get("/orders/{order_id}") async def get_order(order_id: int): if order_id != 1: raise OrderNotFoundError(order_id) logger.info("Fetched order %s", order_id) return {"order_id": order_id, "status": "paid"} @app.get("/crash") async def crash_route(): raise RuntimeError("database connection lost") How It Works ContextVar + logging.Filter: Instead of manually passing request_id to every logger.info(...) call, RequestIdFilter reads the active request_id_ctx for the current async task and adds [req_id=...] to every log line automatically. Reusing client-sent IDs: If a caller sends an X-Request-ID header (like an API gateway or frontend), the middleware keeps it; otherwise it generates a fresh UUID. Fixing the FastAPI 500 gotcha: When /crash raises an unhandled RuntimeError, FastAPI's ServerErrorMiddleware catches it after add_request_id's finally: block resets request_id_ctx back to "-". Saving request.state.request_id on the request object and temporarily re-binding request_id_ctx inside unhandled_error_handler keeps the same request_id in both the crash log and the JSON 500 response. Testing All 3 Cases ( test_requests.py ) import json import httpx BASE_URL = " http://127.0.0.1:8000 " requests_to_run = [ ("GET", "/orders/1", {}), ("GET", "/orders/99", {"X-Request-ID": "client-trace-42"}), ("GET", "/crash", {}), ] with httpx.Client(base_url=BASE_URL) as client: for method, path, headers in requests_to_run: res = client.request(method, path, headers=headers) print(f"=== {method} {path} -> {res.status_code} ===") print(f"X-Request-ID: {res.headers.get('x-request-id')}") print(json.dumps(res.json(), indent=2)) print() Start the server in Terminal 1 ( uvicorn app:app --host 127.0.0.1 --port 8000 ) and run python test_requests.py in Terminal 2. Server logs: Client responses: Full code on GitHub: https://github.com/VishalSP007/fastapi-request-id-errors

## Key Insights

This article was discovered from the latest RSS feeds and automatically transformed into a readable blog post.

### What You Should Know

- Trending topic in the developer community
- Relevant technology discussion
- Worth exploring for deeper research

## Original Source

https://dev.to/vishal_s_p/request-id-tracing-and-consistent-json-errors-in-fastapi-47cn

## Conclusion

Technology moves quickly. Following curated RSS feeds helps developers stay informed about emerging tools, frameworks, and industry trends.
