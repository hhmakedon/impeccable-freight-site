"""Test the four-step quote form against a mocked FormSubmit endpoint."""
import asyncio
import json
import os
from pathlib import Path
import sys
from tempfile import gettempdir
from urllib.parse import parse_qs
from playwright.async_api import async_playwright
BASE = os.environ.get("QUOTE_TEST_BASE_URL", "http://localhost:4321").rstrip("/")
OUT = Path(os.environ.get("QUOTE_TEST_SCREENSHOTS", Path(gettempdir()) / "impeccable-quote-screenshots"))
ROUTE = "/routes/chicago-to-miami-enclosed-car-transport/"
FORM_ENDPOINT = "https://formsubmit.co/test-quote-endpoint"

async def visible_step(pg):
    return await pg.evaluate("[...document.querySelectorAll('[data-step]')].filter(e=>e.tagName!=='LI' && e.offsetParent!==null).map(e=>e.dataset.step)")

async def fill_to_summary(pg):
    await pg.goto(BASE + "/quote/"); await pg.wait_for_load_state("networkidle")
    # validation: empty step 1 must block
    await pg.click("#next"); await pg.wait_for_timeout(200)
    errs = await pg.evaluate("[...document.querySelectorAll('[aria-invalid=true]')].length")
    assert errs >= 2, f"expected validation errors on empty step 1, got {errs}"
    await pg.fill("#pickup_zip", "123"); await pg.fill("#delivery_zip", "33139"); await pg.click("#next"); await pg.wait_for_timeout(200)
    assert await pg.evaluate("document.querySelector('#pickup_zip').getAttribute('aria-invalid')") == "true", "bad ZIP accepted"
    await pg.fill("#pickup_zip", "60601"); await pg.click("#next"); await pg.wait_for_timeout(250)
    await pg.select_option("#car_year", "2023")
    await pg.select_option("#car_make", "Ferrari")
    await pg.fill("#car_model", "296 GTB")
    await pg.click("#next"); await pg.wait_for_timeout(250)
    await pg.locator("input[name=transport_type][value=Enclosed]").check(force=True)
    await pg.click("#next"); await pg.wait_for_timeout(250)
    await pg.fill("#name", "Test Lead")
    await pg.fill("#email", "test@example.com"); await pg.fill("#phone", "(312) 555-0100")
    await pg.fill("#message", "Automated preview test")

async def run(viewport, tag, mobile=False):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("QUOTE_TEST_CHROME"))
        ctx = await b.new_context(viewport=viewport, device_scale_factor=1 if not mobile else 2, is_mobile=mobile, has_touch=mobile)
        submitted = []

        async def mock_formsubmit(route):
            request = route.request
            if request.url != FORM_ENDPOINT or request.method != "POST":
                await route.abort()
                return
            submitted.append(parse_qs(request.post_data or ""))
            await route.fulfill(status=303, headers={"location": BASE + "/quote/thank-you/"})

        await ctx.route("https://formsubmit.co/**", mock_formsubmit)
        pg = await ctx.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        await pg.goto(BASE + "/"); await pg.wait_for_load_state("networkidle"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f"{OUT}/home-{tag}.png", full_page=True)
        await pg.goto(BASE + ROUTE); await pg.wait_for_load_state("networkidle"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f"{OUT}/route-chicago-miami-{tag}.png", full_page=True)
        await pg.goto(BASE + "/quote/"); await pg.wait_for_load_state("networkidle"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f"{OUT}/quote-step1-{tag}.png", full_page=True)
        await fill_to_summary(pg)
        if mobile:
            await pg.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
        await pg.wait_for_timeout(300)
        await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f"{OUT}/quote-summary-{tag}.png", full_page=True)
        sms = pg.locator("#quote-sms-consent")
        assert not await sms.is_checked()
        if not mobile:
            await sms.check()
        await pg.click("#submit")
        await pg.wait_for_url("**/quote/thank-you/**", timeout=8000)
        await pg.wait_for_load_state("networkidle"); await pg.wait_for_timeout(400)
        assert len(submitted) == 1, f"Expected one quote submission, got {len(submitted)}"
        expected = {
            "_next": [BASE + "/quote/thank-you/"],
            "_subject": ["New quote request from Impeccable Freight"],
            "pickup_zip": ["60601"], "delivery_zip": ["33139"],
            "car_year": ["2023"], "car_make": ["Ferrari"], "car_model": ["296 GTB"],
            "transport_type": ["Enclosed"],
            "name": ["Test Lead"], "email": ["test@example.com"], "phone": ["(312) 555-0100"],
            "message": ["Automated preview test"],
        }
        for field, value in expected.items():
            assert submitted[0].get(field) == value, f"Incorrect value for {field}"
        assert submitted[0].get("sms_consent") == (None if mobile else ["yes"])
        assert await pg.evaluate("localStorage.getItem('impeccable_leads')") is None
        assert await pg.get_by_role("heading", name="Request received.").is_visible()
        thanks = "/quote/thank-you" in pg.url
        await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f"{OUT}/quote-thankyou-{tag}.png", full_page=True)
        # URL prefill from QuickQuote
        await pg.goto(BASE + "/quote/?from=60601&to=85251&type=single&sms_consent=yes"); await pg.wait_for_load_state("networkidle"); await pg.wait_for_timeout(300)
        assert not await pg.locator("#quote-sms-consent").is_checked()
        step = await visible_step(pg)
        prefill_ok = await pg.evaluate("""() => {
          const z = document.querySelector('#pickup_zip')?.value === '60601'
                 && document.querySelector('#delivery_zip')?.value === '85251';
          const t = document.querySelector('input[name=transport_type][value=Enclosed]')?.checked;
          return z && t;
        }""")
        await pg.goto(BASE + "/")
        await pg.fill("#qq-from", "60601")
        await pg.fill("#qq-to", "85251")
        await pg.locator("#qq-sms-consent").check()
        await pg.locator(".qq button[type=submit]").click()
        await pg.wait_for_url("**/quote/?from=60601&to=85251")
        assert await pg.locator("#quote-sms-consent").is_checked()
        # mobile nav
        navok = None
        if mobile:
            await pg.goto(BASE + "/"); await pg.click(".burger"); await pg.wait_for_timeout(300)
            navok = await pg.is_visible("#mobile-nav")
            await pg.screenshot(path=f"{OUT}/home-mobile-nav-{tag}.png")
        print(json.dumps({"tag": tag, "thanks_url": thanks, "posts": len(submitted),
                          "prefill_step": step, "prefill_ok": prefill_ok,
                          "mobile_nav": navok, "js_errors": errors}, default=str))
        ok = thanks and prefill_ok and (not mobile or navok) and not errors
        await b.close(); return ok

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    r1 = await run({"width": 1440, "height": 900}, "desktop")
    r2 = await run({"width": 390, "height": 844}, "mobile", mobile=True)
    sys.exit(0 if r1 and r2 else 1)
asyncio.run(main())
