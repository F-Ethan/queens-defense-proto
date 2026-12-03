# Queens Defense (throwaway prototype)

Single-file browser prototype: Queens puzzle + tower defense. Open `index.html` (no build, no deps). Current build: **qd-v3**.

URL params: `?seed=123` fixed board, `?daily` date-seeded board. Debug panel at the bottom tunes everything live.

## Controls
- Tap an empty square to place a tower (Queens rules). Placing and moving share one coin cost (default 15). Removal is free.
- Tap a tower, then a square (or drag it) to move it.
- **Mark X**: toggle Mark mode, then tap a square to add or clear an X note. Marks are notes only, but a marked square will not take a tower until you un-X it. Marks clear on Play Again.
- Select an unlocked tower and hit **Remove** to take it back (locked towers cannot be removed).
- Bots spawn from the **center of the board** and walk to a random free square of their color.
- Sitting bots drain coins (default 0.5/s each). The HUD under the coin count shows the drain rate.
- A live **mistakes** count sits in the HUD. A mistake is placing or moving a tower onto a non-solution square. Wins are rated 1–3 stars (0–1 mistakes = 3★, 2–3 = 2★, 4+ = 1★). A loss shows no stars.

`test-core.js` (node) checks the generator/solver on 300 seeds.
