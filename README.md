![Python](https://img.shields.io/badge/python-3.10+-blue)
![Node.js](https://img.shields.io/badge/node.js-20+-green)


# Cloudflare 1020 Bypass Examples (Python & Node.js)
[![HasData_bannner](banner.png)](https://hasdata.com/?utm_source=github&utm_medium=syndication&utm_campaign=cloudflare-1020&utm_content=cloudflare-bypass-readme)

This repo contains examples of bypassing **Cloudflare 1020** errors using **Playwright + Stealth** with **residential proxies**, **rotating headers**, and **basic anti-bot evasion tricks**. Works in **Node.js** and **Python**.

## Table of Contents

1. [Requirements](#requirements)
2. [Project Structure](#project-structure)
3. [Bypass Examples](#bypass-examples)
   * [Playwright Basic](#playwright-basic)
   * [Playwright + Stealth](#playwright--stealth)
   * [Residential Proxy Rotation](#residential-proxy-rotation)
   * [User-Agent + Header Spoofing](#user-agent--header-spoofing)
   * [Human-like Behavior](#human-like-behavior)
   * [Full Flow Example](#full-flow-example)

## Requirements

**Python 3.10+** or **Node.js 20+**

### Python Setup

Required packages, pinned in `requirements.txt`:

- `playwright` 1.66.1
- `playwright-stealth` 2.0.3

Install:

```bash
pip install -r requirements.txt
playwright install chromium
```

`playwright-stealth` 2.x has no `stealth_sync` or `stealth_async`. The scripts call `Stealth().apply_stealth_sync(page)` and `await Stealth().apply_stealth_async(page)` instead.

### Node.js Setup

Required packages, pinned in `package.json`:

- `playwright` 1.66.1
- `playwright-extra` 4.3.6
- `puppeteer-extra-plugin-stealth` 2.11.2

Install:

```bash
npm install
npx playwright install chromium
```

The stealth plugin for `playwright-extra` comes from `puppeteer-extra-plugin-stealth`. The npm package `playwright-extra-plugin-stealth` is an empty placeholder that throws an error on import.

## Project Structure

```
cloudflare-bypass/
│
├── Python/
│   ├── basic_playwright.py
│   ├── stealth_playwright.py
│   ├── proxy_rotation.py
│   ├── header_rotation.py
│   ├── human_behavior.py
│   ├── full_flow_example.py
│
├── NodeJS/
│   ├── basic_playwright.js
│   ├── stealth_playwright.js
│   ├── proxy_rotation.js
│   ├── header_rotation.js
│   ├── human_behavior.js
│   ├── full_flow_example.js
│
├── requirements.txt
├── package.json
└── README.md
```

Each script shows one tactic for avoiding Cloudflare 1020, and the full flow example combines them. Run a script from the repo root, for example `python Python/stealth_playwright.py` or `node NodeJS/stealth_playwright.js`. In December 2026 all 12 scripts ran without errors on these pinned versions.

`proxy_rotation` and `full_flow_example` ship with placeholder proxies (`proxy1.example.com`). Replace the `proxies` / `PROXIES` list with your own proxies before running them, or they fail to connect.

The tables below name the values to change in each script. They are set directly in the code, there are no command-line options.

## Bypass Examples


### Playwright Basic

Basic page load using vanilla Playwright (likely to trigger CAPTCHA or 1020).
| In the code                               | Description            | Value in the script     |
| ----------------------------------------- | ---------------------- | ----------------------- |
| `url`                                     | Target URL to load     | `'https://example.com'` |
| `timeout` in `page.goto()`                | Maximum wait time (ms) | `60000`                 |
| file name in `open()` / `writeFileSync()` | File to save page HTML | `'page.html'`           |


### Playwright + Stealth

Hide `webdriver` flag, spoof plugins, patch headless indicators.

| In the code                | Description                  | Value in the script     |
| -------------------------- | ---------------------------- | ----------------------- |
| URL in `page.goto()`       | URL to visit and scrape      | `'https://example.com'` |
| `headless` in `launch()`   | Run browser in headless mode | `True` / `true`         |
| `timeout` in `page.goto()` | Maximum wait time (ms)       | `60000`                 |


### Residential Proxy Rotation

Add a pool of rotating residential proxies for better IP reputation.

| In the code          | Description                                                                         | Value in the script                                                                    |
| -------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `proxies`            | Proxy pool (`server`, `username`, `password`), one entry picked at random per run   | `{"server": "http://proxy1.example.com:8000", "username": "user", "password": "pass"}` |
| URL in `page.goto()` | Page that shows the exit IP                                                         | `'https://httpbin.org/ip'`                                                             |


### User-Agent + Header Spoofing

Randomized headers and modern user agents for each session.
| In the code                    | Description                                                                              | Value in the script                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `headers_list` / `headersList` | Header sets (User-Agent, Accept-Language, Accept-Encoding), one picked at random per run | `{"User-Agent": "Mozilla/5.0 ...", "Accept-Language": "en-US,en;q=0.9"}` |
| URL in `page.goto()`           | Page that echoes the request headers                                                     | `'https://httpbin.org/headers'`                                          |


### Human-like Behavior

Add mouse movement, scrolling, and timed delays.
| In the code               | Description                     | Value in the script                                           |
| ------------------------- | ------------------------------- | ------------------------------------------------------------- |
| URL in `page.goto()`      | Page to interact with           | `'https://example.com'`                                       |
| `mouse.move(x, y, steps)` | Five moves to random points     | `page.mouse.move(x, y, steps=random.randint(5, 25))`          |
| `window.scrollBy()`       | Three scrolls down, one back up | `page.evaluate(...)` with `window.innerHeight * 0.8`          |
| `mouse.click(x, y)`       | One click at a random point     | `page.mouse.click(bx, by)`                                    |
| sleeps between actions    | Random pauses for realism       | `asyncio.sleep(random.uniform(0.2, 0.6))` / `await sleep(ms)` |


### Full Flow Example

All combined: stealth, headers, proxies, behavior — in one script.

| In the code                                                  | Description                                                      | Value in the script                                                                      |
| ------------------------------------------------------------ | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `PROXIES`                                                    | Proxy pool with server, login and password, one picked at random | `{server: 'http://proxy1.example.com:8000', username: 'username', password: 'password'}` |
| `USER_AGENTS`                                                | User agent strings, one picked at random                         | `'Mozilla/5.0 (Windows NT 10.0; Win64; x64)...'`                                         |
| URL in `page.goto()`                                         | URL to navigate and scrape                                       | `'https://example.com'`                                                                  |
| `headless` in `launch()`                                     | Whether to run browser in headless mode                          | `True` (Python) / `true` (Node.js)                                                       |
| sleeps in `human_like_interaction` / `humanLikeInteraction`  | Random delays between actions                                    | 0.5 to 2 seconds                                                                         |


These examples come from the HasData team. HasData is a web scraping API for high-volume structured data, with [ready APIs for more than 30 sources](https://hasdata.com/apis/?utm_source=github&utm_medium=syndication&utm_campaign=cloudflare-1020&utm_content=cloudflare-bypass-readme-link) under one key.

## Disclaimer

These examples are for **educational purposes** only. Learn more about [the legality of web scraping](https://hasdata.com/blog/is-web-scraping-legal?utm_source=github&utm_medium=syndication&utm_campaign=cloudflare-1020&utm_content=cloudflare-bypass-readme).



## 📎 More Resources

* [How to Bypass Cloudflare 1020](https://hasdata.com/blog/bypass-cloudflare-1020?utm_source=github&utm_medium=syndication&utm_campaign=cloudflare-1020&utm_content=cloudflare-bypass-readme)
* [Join the community on Discord](https://hasdata.com/join-discord)
* [Star this repo if helpful ⭐](#)
