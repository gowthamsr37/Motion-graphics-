# Which time series model? (ML Interview Series, cheat sheet)

1080×1920, 30 fps, ~108 s, −14 LUFS. Comp `MLWTS`, stem `Which_Time_Series_Model`.
Deliverables (in `out/`, gitignored): `Which_Time_Series_Model.mp4`, `Which_Time_Series_Model_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Moving average, arima, sarima, Prophet, or L S T M. Which time series model would you use? Forecasting is everywhere, and most people jump straight to L S T M. Here's the cheat sheet. Save this. |
| s2 item | Moving average: the baseline. Tomorrow's chai sales equals the average of the last 7 days. Always start here. If a fancy model can't beat it, don't use the fancy model. |
| s3 item | Arima: for trend, without seasons. It uses past values and past errors, after removing the trend. Explainable, and strong on small data. |
| s4 item | Sarima: arima, plus seasons. Sales spike every Diwali? Sarima learns that yearly pattern. Great for retail and energy data with clear seasons. |
| s5 item | Prophet: made for business data. It handles trend, weekly and yearly seasons, and holidays like Big Billion Days. Easy to use and explain, but not always the most accurate. |
| s6 item | L S T M: a neural network with memory. For millions of sensor readings, with complex patterns, it can win. But on small data, simple models usually beat it. |
| s7 rule | So here's the rule. Always first: moving average. Trend: arima. Seasons: sarima. Holidays: Prophet. Huge data: L S T M. That's the whole cheat sheet. Save this. |
| s8 answer | So in the interview, say this. I start with a baseline, like a moving average. Then arima, or sarima when there are seasons, or Prophet with holidays. And I always split by time, never randomly. That's the answer that gets you selected. Save this. |
| s9 cta | Share this with a friend preparing for interviews, and follow for more interview questions! |

## Accuracy notes
- ARIMA(p,d,q): differencing d makes the series stationary. SARIMA adds seasonal (P,D,Q)s terms.
- Prophet: Taylor & Letham (2017), additive trend + seasonality + holidays.
- Time-series CV: walk-forward / expanding window; random splits leak the future.
- In the M4 competition, simple statistical methods and hybrids were very competitive with pure ML.

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
