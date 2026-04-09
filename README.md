# Quiz Builder Agent

A Claude Code agent that designs and builds high-converting web-to-app quiz funnels. Built from real-world analysis of BetterMe, Headway, Noom, and Liven quiz funnels.

## What This Is

A knowledge base + toolset + template library for building quiz funnels that convert ad clicks into app subscriptions. Every quiz follows a proven 4-act narrative structure (Hook → Assessment → Reveal → Capture) designed for 15-22 screens.

## How to Use

### As a Claude Code Command

Copy `CLAUDE.md` to your project or reference it as a custom command:

```bash
# In your project's .claude/commands/
cp CLAUDE.md ~/.claude/commands/quiz-builder.md
```

Then invoke with `/quiz-builder` in Claude Code.

### Analyze a Competitor Quiz

```bash
python3 tools/scrape_quiz.py
```

Edit the URL in the script to target any quiz funnel. It uses Playwright to click through and screenshot every screen.

**Prerequisites:**
```bash
pip3 install playwright
python3 -m playwright install chromium
```

### Build a New Quiz

1. Define your persona (who clicks the ad, what the ad promises)
2. Run the scraper on 2-3 competitor quizzes
3. Use CLAUDE.md as context for Claude Code to design your flow
4. Generate code using the templates in `templates/`
5. Deploy to Vercel

## Repo Structure

```
├── CLAUDE.md                    # Agent brain — all design principles + patterns
├── tools/
│   └── scrape_quiz.py           # Playwright quiz scraper
├── templates/
│   ├── page.tsx                 # Main quiz orchestrator (state, routing)
│   ├── theme.ts                 # Warm dark color palette
│   └── components/
│       ├── TProgressBar.tsx     # Dot-based minimal progress bar
│       ├── SplashPage.tsx       # Full-bleed landing with image
│       ├── SocialProofPage.tsx  # Big number + ratings
│       ├── StoryPage.tsx        # Character/brand origin story
│       ├── ProductInfoPage.tsx  # Feature list with icons
│       ├── EncouragementPage.tsx# Motivational break page
│       ├── StatCardPage.tsx     # RPG stat card with animated bars
│       ├── SciencePage.tsx      # Single big fact/number
│       ├── LoadingPage.tsx      # Auto-advancing loading animation
│       └── FinalRevealPage.tsx  # Transformation reveal → checkout
└── knowledge/
    ├── DESIGN_PRINCIPLES.md     # BetterMe + Headway screen analysis
    └── QUIZ_FLOW_PATTERNS.md    # 4-act structure + question design rules
```

## Key Design Principles

- **Warm dark, not cold dark** — Stone/earth tones (#0C0A09), not slate (#111827)
- **Cream text, not white** — #F5F0EB reads softer and more premium
- **Inverted selection** — Selected options flip to cream bg + dark text
- **Cream CTA** — Not orange or blue. Cream on dark = premium
- **20 screens max** — Quiz fatigue kills at 25+
- **Consolidate habits** — 1-2 multi-selects replace 8 separate pages
- **RPG stat card** — Unique differentiator for gamified apps
- **Story page** — No other quiz tells a character story

## Built With

- Next.js 15 + React
- Tailwind CSS
- Playwright (for competitor analysis)
- Vercel (deployment)

## Reference Implementation

The Toji Quiz (JJK anime fitness theme) is the first quiz built with this system. It's a 20-screen funnel with an RPG stat card, character narrative, and BetterMe-inspired dark design.
