import random
from playwright.sync_api import sync_playwright

proxies = [
    {"server": "http://proxy1.example.com:8000", "username": "user", "password": "pass"},
    {"server": "http://proxy2.example.com:8000", "username": "user", "password": "pass"},
    {"server": "http://proxy3.example.com:8000", "username": "user", "password": "pass"}
]

proxy = random.choice(proxies)

with sync_playwright() as p:
    browser = p.chromium.launch(proxy=proxy)
    context = browser.new_context()
    page = context.new_page()
    page.goto("https://httpbin.org/ip")
    print(page.text_content("body"))
    browser.close()
