# Quiz Flow Patterns — The 4-Act Structure

## Overview

Every high-converting web-to-app quiz follows a narrative arc. Users who click an ad are emotionally primed — the quiz must maintain that momentum through a story that ends at a purchase.

## The 4-Act Structure

### Act 1: The Hook (3-4 screens)
**Goal:** Match the ad, build credibility, tell the story, reveal the product.

| Screen | Type | Purpose |
|--------|------|---------|
| 1 | Splash/Landing | Full-bleed image matching the ad creative. Gender/age selection. CTA matches ad. |
| 2 | Social Proof | Big number + star rating + press/app store badges. |
| 3 | Story/Narrative | Tell the character/brand origin story. Hook emotionally. |
| 4 | Product Info | What the user gets. Features framed in persona language. |

**Rules:**
- Screen 1 MUST match the ad creative (same visual, same CTA text)
- No progress bar in Act 1 (reduces "this is a form" feeling)
- Social proof number should be real or defensible (1.5M+ users, app store data)
- Story page is the differentiator — no other fitness quiz tells a story

### Act 2: The Assessment (5-7 screens)
**Goal:** Quick, engaging questions that make the user feel understood.

| Screen | Type | Purpose |
|--------|------|---------|
| 5 | Single-Select | Main goal / primary reason |
| 6 | Single-Select | Current state / readiness level |
| 7 | Encouragement | Break page — motivational, adapts to previous answer |
| 8 | Single-Select | Barrier / what's held them back |
| 9 | Multi-Select | Training targets / areas of focus |
| 10 | Multi-Select | Quick baseline check (consolidated habits) |
| 11 | Single-Select | Experience level / background |

**Rules:**
- Show progress dots starting here (section 1 of 3)
- Max 2-3 questions before an encouragement break
- Auto-advance on single-select (300ms delay)
- CTA button only on multi-select and text inputs
- Consolidate related questions (8 habit pages → 1-2 multi-selects)
- Character image on right side for key questions (BetterMe pattern)

### Act 3: The Reveal (3-4 screens)
**Goal:** Show personalized results, build excitement, establish credibility.

| Screen | Type | Purpose |
|--------|------|---------|
| 12 | Stat Card/Analysis | RPG-style stats computed from answers. Animated bars. |
| 13 | Build Animation | Animated checklist + popup questions. Builds anticipation. |
| 14 | Science/Credibility | One powerful fact (e.g., "66 days"). Not academic. |
| 15 | Time Commitment | "How much time daily?" — anchors to ad promise. |

**Rules:**
- The stat card is the HERO of the quiz. Make it visually stunning.
- Animated bars create a "reveal" moment — 0 to final value over 1.5s
- The build animation makes the user feel their protocol is being custom-made
- Science page: ONE fact, ONE number, minimal text. Not 3 academic citations.
- Include "(recommended)" next to the option matching the ad promise

### Act 4: The Capture (3-4 screens)
**Goal:** Get email/name, show transformation promise, convert to checkout.

| Screen | Type | Purpose |
|--------|------|---------|
| 16 | Loading | Auto-advancing animation (4 seconds). Builds anticipation. |
| 17 | Email Input | Simple. Lock icon + "We never share your information." |
| 18 | Name Input | Short. "What should we call you?" |
| 19-20 | Final Reveal | Stat card callback: current → projected. CTA → checkout. |

**Rules:**
- The final reveal page callbacks to the stat card from Act 3
- Show SAME stats but projected after the program (current → improved)
- "UNTRAINED → LETHAL" or similar aspirational badge transition
- "X% more potential" highlight in accent color
- CTA is the MOST important button in the quiz: "UNLOCK MY PROTOCOL" → /checkout
- Progress dots show section 3/3, fully filled

## Question Design Rules

### Good Questions
- Short (5-10 words max)
- Personal ("What's YOUR goal?" not "What is the goal?")
- Specific to the persona (not generic self-help)
- 4-5 options max per question
- Options are short phrases, not sentences

### Bad Questions
- "How would you describe your current discipline level?" (too formal)
- "On a scale of 1-10..." (boring, feels like a survey)
- "Which of the following best describes..." (corporate)
- Questions with 8+ options (decision fatigue)

### Option Text Style
- First person or imperative: "I start and stop" not "Lack of consistency"
- Conversational: "My own head" not "Self-doubt and fear of failure"
- Short: 3-8 words per option
- Emotionally resonant: the user should think "that's exactly me"

## Data Collection Strategy

Only collect what you NEED:
- Gender (for content personalization)
- Goal (for checkout/onboarding customization)
- Current state (for stat card computation)
- Barrier (for stat card + personalized messaging)
- Training targets (for program customization)
- Physical baseline (for stat card)
- Training experience (for stat card)
- Time commitment (for program customization)
- Email (for marketing)
- Name (for personalization)

Everything else is noise that adds fatigue without value.
