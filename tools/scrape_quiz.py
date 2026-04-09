"""
Smart quiz scraper v2 - inspects DOM to find actual clickable quiz elements.
Scrapes both BetterMe and Headway quizzes.
"""
import os
import time
from playwright.sync_api import sync_playwright

def scrape_quiz(page, name, output_dir, max_steps=35):
    os.makedirs(output_dir, exist_ok=True)
    step = 0

    def save(label):
        nonlocal step
        step += 1
        path = os.path.join(output_dir, f"{step:02d}_{label}.png")
        page.screenshot(path=path, full_page=False)  # viewport only
        print(f"  [{name}] Step {step}: {label} -> {path}")

    def wait():
        page.wait_for_timeout(2000)
        try:
            page.wait_for_load_state("networkidle", timeout=5000)
        except:
            pass
        page.wait_for_timeout(500)

    save("landing")
    prev_url = page.url
    prev_text = ""

    for i in range(max_steps):
        # Get current page text for change detection
        try:
            cur_text = page.locator("h1, h2, h3, [class*='title'], [class*='Title'], [class*='question'], [class*='Question']").first.inner_text(timeout=2000)
        except:
            cur_text = str(i)

        clicked = False

        # Debug: print all visible clickable elements
        try:
            all_btns = page.locator("button:visible, [role='button']:visible, a[href]:visible")
            count = all_btns.count()
            if count > 0 and not clicked:
                texts = []
                for j in range(min(count, 10)):
                    try:
                        t = all_btns.nth(j).inner_text(timeout=500)
                        texts.append(f"'{t[:40]}'" if t.strip() else "(empty)")
                    except:
                        texts.append("(err)")
                print(f"  Visible buttons: {', '.join(texts)}")
        except:
            pass

        # Strategy 1: Find actual quiz answer options by looking for specific patterns
        # BetterMe uses divs with images inside card-like containers
        answer_selectors = [
            # Text-based answer buttons (most common pattern)
            "[data-testid*='answer']",
            "[data-testid*='option']",
            "[class*='AnswerButton']",
            "[class*='answer-button']",
            "[class*='quiz-option']",
            "[class*='quiz-answer']",
            # Card-based answers with footers (BetterMe pattern)
            "[class*='CardFooter'] button",
            "[class*='card-footer'] button",
            # Direct arrow/chevron buttons inside cards
            "[class*='card'] [class*='arrow']",
            "[class*='card'] [class*='chevron']",
            "[class*='card'] svg",
            # Generic patterns
            "li button",
            "li[role='button']",
            "label:has(input[type='radio'])",
        ]

        for sel in answer_selectors:
            try:
                els = page.locator(sel)
                if els.count() > 0 and els.first.is_visible(timeout=1000):
                    els.first.click()
                    clicked = True
                    print(f"  Clicked answer: {sel}")
                    break
            except:
                continue

        # Strategy 2: Click specific text buttons
        if not clicked:
            for text in ["18-29", "18-24", "25-34", "Continue", "CONTINUE", "Next", "NEXT",
                         "Yes", "GET MY PLAN", "Start", "BEGIN", "Let's go",
                         "Agree", "I agree", "Accept"]:
                try:
                    btn = page.get_by_text(text, exact=False).first
                    if btn.is_visible(timeout=1000):
                        btn.click()
                        clicked = True
                        print(f"  Clicked text: '{text}'")
                        break
                except:
                    continue

        # Strategy 3: Click the primary/main CTA button (usually styled differently)
        if not clicked:
            for sel in [
                "button[class*='primary']",
                "button[class*='Primary']",
                "button[class*='cta']",
                "button[class*='CTA']",
                "button[class*='continue']",
                "button[class*='Continue']",
                "button[class*='next']",
                "button[class*='Next']",
                "button[class*='submit']",
                # Last resort: any non-nav button
                "main button",
                "[class*='content'] button",
            ]:
                try:
                    el = page.locator(sel).first
                    if el.is_visible(timeout=1000):
                        el.click()
                        clicked = True
                        print(f"  Clicked CTA: {sel}")
                        break
                except:
                    continue

        if not clicked:
            # Absolute last resort - click any button that isn't in the header
            try:
                btns = page.locator("button:visible")
                for j in range(btns.count()):
                    btn = btns.nth(j)
                    box = btn.bounding_box()
                    if box and box["y"] > 100:  # Skip header buttons
                        txt = btn.inner_text(timeout=500)
                        btn.click()
                        clicked = True
                        print(f"  Clicked fallback button at y={box['y']}: '{txt[:30]}'")
                        break
            except:
                pass

        if not clicked:
            print(f"  No clickable elements found. Done.")
            break

        wait()

        # Check if page actually changed
        new_url = page.url
        try:
            new_text = page.locator("h1, h2, h3, [class*='title'], [class*='Title']").first.inner_text(timeout=2000)
        except:
            new_text = ""

        if new_url != prev_url or new_text != prev_text or new_text != cur_text:
            save("step")
            prev_url = new_url
            prev_text = new_text
        else:
            # Page didn't change - try screenshot anyway
            save("step_nochange")

        # Check for paywall keywords
        try:
            body = page.inner_text("body", timeout=3000).lower()
            if any(kw in body for kw in ["your plan is ready", "checkout", "subscribe now",
                                          "start your", "get your plan", "payment",
                                          "per month", "per year", "trial"]):
                save("paywall")
                print(f"  Reached paywall/offer page!")
                break
        except:
            pass

    return step


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    # ---- BetterMe ----
    print("\n=== BETTERME CALISTHENICS ===")
    ctx = browser.new_context(
        viewport={"width": 390, "height": 844},
        device_scale_factor=2,
        user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15"
    )
    pg = ctx.new_page()
    pg.goto("https://betterme-calisthenics.com/first-page-brand-palette?flow=1500", timeout=30000)
    pg.wait_for_timeout(4000)
    try:
        pg.wait_for_load_state("networkidle", timeout=10000)
    except:
        pass
    scrape_quiz(pg, "BetterMe", os.path.expanduser("~/Desktop/quiz_screenshots/betterme_v2"))
    ctx.close()

    # ---- Headway ----
    print("\n=== HEADWAY ===")
    ctx2 = browser.new_context(
        viewport={"width": 390, "height": 844},
        device_scale_factor=2,
        user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15"
    )
    pg2 = ctx2.new_page()
    pg2.goto("https://makeheadway.com/onboarding/self-growth/landing?quizId=quiz1&splitId=37", timeout=30000)
    pg2.wait_for_timeout(4000)
    try:
        pg2.wait_for_load_state("networkidle", timeout=10000)
    except:
        pass
    scrape_quiz(pg2, "Headway", os.path.expanduser("~/Desktop/quiz_screenshots/headway_v2"))
    ctx2.close()

    browser.close()
    print("\nAll done!")
