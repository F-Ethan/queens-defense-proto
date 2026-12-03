# Queens Defense (throwaway prototype)

Single-file browser prototype: Queens puzzle + tower defense. Open `index.html` (no build, no deps). Current build: **qd-v2**.

URL params: `?seed=123` fixed board, `?daily` date-seeded board. Debug panel at the bottom tunes everything live.

## Controls
- Tap an empty square to place a tower (Queens rules).
- Tap a tower, then a square (or drag it) to move it. Moves always cost coins (default 15).
- **Mark X**: toggle Mark mode, then tap a square to add or clear an X note. Marks are notes only, but a marked square will not take a tower until you un-X it. Marks clear on Play Again.
- Select an unlocked tower and hit **Remove** to take it back (default cost 0; locked towers cannot be removed).
- Bots spawn from the **center of the board** and walk to a random free square of their color.
- Sitting bots drain coins (default 0.5/s each). The HUD under the coin count shows the drain rate.

`test-core.js` (node) checks the generator/solver on 300 seeds.
