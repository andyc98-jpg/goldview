# GoldView guide

Keyboard shortcuts, symbols, and how to write your own indicators and strategies.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| Any letter | Open symbol search |
| A number (`45`, `240`, `4h`, `1D`…), then `Enter` | Change the timeframe (`Tab` searches symbols instead, e.g. `7203.T`) |
| `/` | Indicators & scripts |
| `Alt+A` | Create a price alert |
| `Alt+T` · `Alt+H` · `Alt+V` | Trend line · horizontal line · vertical line |
| `Alt+R` · `Alt+C` · `Alt+X` | Rectangle · parallel channel · text |
| `Alt+F` · `Alt+M` · `Alt+W` | Fib retracement · measure · anchored VWAP |
| `Alt+↑` · `Alt+↓` | Arrow up · arrow down (type its label right after placing it) |
| `Shift` (while drawing) | Snap the line you are placing or dragging to 0° |
| `Alt+Enter` | Maximize / restore the active chart |
| `Shift+→` · `Shift+↓` | In a replay: next candle · play / pause |
| `Esc` | Cancel drawing / choosing a replay start / close dialog |
| `Delete` / `Backspace` | Delete the selected drawing |
| `Ctrl+D` | Duplicate the selected drawing (the copy is selected, ready to drag) |
| `Ctrl+Z` · `Ctrl+Y` / `Ctrl+Shift+Z` | Undo · redo the last change to the drawings |
| `Ctrl+S` · `Ctrl+Enter` | In the script editor: save · add to chart |

**Using the toolbar:**
- Hover a toolbar button and click the small arrow to see more tools in that group.
- With the cursor tool, click a drawing to select it, then drag it or its handles.
- In a multi-chart layout, click a chart to make it active. The header, toolbar, watchlist and search act on it. Drag the lines between charts to resize them (double-click one for equal sizes).

## Symbols

Symbols are written as `SOURCE:TICKER`:

| Example | Market |
| --- | --- |
| `BINANCE:BTCUSDT` | Crypto spot (any Binance pair) |
| `BINANCEF:BTCUSDT` | Crypto perpetual (Binance USDⓈ-M futures, shown as `BTCUSDT.P`) |
| `COINBASE:BTC-USD` | Crypto spot on Coinbase |
| `BYBIT:BTCUSDT` · `BYBITF:BTCUSDT` | Bybit spot · Bybit perpetual (shown as `BTCUSDT.P`) |
| `OKX:BTC-USDT` · `OKXF:BTC-USDT` | OKX spot · OKX perpetual swap (shown as `BTC-USDT.P`) |
| `YAHOO:AAPL` · `YAHOO:VOW3.DE` · `YAHOO:7203.T` | Stocks (Yahoo suffixes for other exchanges) |
| `YAHOO:SPY` | ETF |
| `YAHOO:^GSPC` · `YAHOO:^GDAXI` | Indices |
| `YAHOO:EURUSD=X` | Forex |
| `YAHOO:GC=F` · `YAHOO:ES=F` | Futures |
| `YAHOO:^TNX` | US 10-year yield |

## Writing your own indicators

Open **Script editor** in the header, pick a starter from **New ▾**, and press **Ctrl+Enter** to save it and put it on the chart. Scripts are plain JavaScript. Every data series is an array with one value per bar, oldest first.

```js
// Two EMAs with a shaded gap and buy/sell markers where they cross.
indicator('EMA Cross Signals', { overlay: true });

const fastLength = input('Fast EMA', 9, { min: 1 });
const slowLength = input('Slow EMA', 21, { min: 1 });

const fast = ta.ema(close, fastLength);
const slow = ta.ema(close, slowLength);

const a = plot(fast, { title: 'Fast', color: '#00BCD4' });
const b = plot(slow, { title: 'Slow', color: '#FF9800' });
fill(a, b, { color: 'rgba(0, 188, 212, 0.08)' });

marker(ta.crossover(fast, slow), { position: 'below', shape: 'up', color: '#089981', text: 'Buy' });
marker(ta.crossunder(fast, slow), { position: 'above', shape: 'down', color: '#F23645', text: 'Sell' });
```

### API

| | |
| --- | --- |
| `indicator(name, { overlay, precision, shortName })` | Name the script. `overlay: true` draws on the price chart, otherwise it gets its own pane. |
| `input(title, default, { min, max, step, options, type })` | A setting shown in the indicator's settings: number, `true`/`false`, text, a list with `options`, or a color picker with `type: 'color'`. Returns its current value. |
| `plot(values, { title, color, style, width })` | Draws a series. `style`: `line`, `histogram`, `dots`, `step`. `color` can be one color, an array with a color per bar, or `(i, value) => color`. Returns an id for `fill`. |
| `hline(price, { color })` | A dashed horizontal level. |
| `fill(a, b, { color })` | Shades between two plots (ids from `plot`) or two numbers. |
| `marker(conditions, { position, shape, color, text, size })` | A marker on every bar where the condition is true. `position`: `above`/`below`; `shape`: `up`, `down`, `circle`, `square`. `size`: shape size multiplier from `0` to `4` (default `1`); `0` hides the shape and keeps the text, for text-only labels. |
| `log(...values)` | Prints to the editor's console. |
| Data | `open high low close volume time hl2 hlc3 ohlc4 bar_index`, `n` (bar count), `symbol`, `timeframe.seconds`, `timeframe.intraday`. |
| `ta.*` | `sma ema wma rma hma dema tema alma kama zlema t3 mcginley vidya trima vwma linreg linregSlope stdev sum cum highest lowest change mom roc shift rsi cci macd bb stoch ppo kst stc zscore percentrank streak laguerreRsi connorsRsi rvi er vhf pfe ulcer stderrBands crossover crossunder cross pivothigh pivotlow`, plus bar-based `atr tr mfi obv wpr vwap psar dmi supertrend atrp eom nvi pvi qstick imi massIndex chaikinVolatility alligator chandelier chandeKroll ssl rwi elderRay smi rvgi squeeze klinger vwmacd starc vwapBands`. |
| Helpers | `na`, `nz(x, 0)`, `add sub mul div max min` (arrays or numbers), `iff(cond, a, b)`, `rgba(hex, alpha)`, and all of `Math`. |

For a visual color setting, use `const color = input('Label color', '#000000', { type: 'color' });` and pass `color` to a plot or marker. It uses the same native color picker as built-in indicators. Color defaults must be six-digit hex strings; saved valid colors are preserved, while invalid or legacy values fall back to the declared default. Returned colors are lowercase. Ordinary text inputs are not changed into color pickers automatically.

**How scripts run:**
- **Isolated:**
  - Each script runs in a Web Worker of its own, with no access to the page, your data or the DOM. A script can only change things inside its own worker, so it can't touch another script's results.
  - Inside the worker, scripts have no network or storage: `fetch`, WebSockets, `importScripts`, IndexedDB and the like are removed before any script runs, and so is the worker's own messaging. In the desktop app, the worker can't reach the network at all.
  - Everything a script sends back (names, colors, settings, numbers, trades) is checked before the app uses it, and a result that is too large, or doesn't have one value per bar, is refused with an error.
- **Time limit:** a script is stopped after 3 seconds, so an endless loop can't freeze the app.
- **Errors:** shown in the editor's console and on the chart, with the line number.
- **Live updates:** saving a script updates every chart that uses it.
- **Your own judgment:** a script can't harm your computer, but its signals can be wrong. Read a strategy before you trade on it.

### Sharing scripts with everyone

**Add someone's script:** open **Indicators → Community** and click it.
- It's copied into **My scripts** and added to the chart.
- **Code** opens it in the editor.
- **♥ Like** opens its page on GitHub, where a 👍 counts as a like.
- When the author publishes a new version, an **Update** button appears.
- **Official example** scripts come with GoldView; the rest are marked **Community** with the author's GitHub name.
- The website version only lists them: community scripts run in the desktop app, where they're cut off from the internet.

**Publish yours:**
1. Click **Publish** in the script editor and add a short description.
2. GitHub opens with the script filled in. Press **Submit new issue** (a free GitHub account is needed).
3. A check runs the script on test data. If it passes, the script shows up in every GoldView app's Community tab a few minutes later.

To update a published script, edit its GitHub issue.

The library lives in this repository's [`community/`](community/) folder; the [community README](community/README.md) explains how it works and how it's moderated.

## Backtesting strategies

Write `strategy()` instead of `indicator()` and place orders. Press **Ctrl+Enter** and the **Strategy Tester** opens with the results:

```js
strategy('EMA Cross Strategy', { capital: 10000, size: { percent: 100 }, commission: 0.1 });

const fast = ta.ema(close, input('Fast EMA', 12));
const slow = ta.ema(close, input('Slow EMA', 26));
plot(fast, { color: '#00BCD4' });
plot(slow, { color: '#FF9800' });

strategy.entry('Long', 'long', ta.crossover(fast, slow));    // an opposite entry reverses the position
strategy.entry('Short', 'short', ta.crossunder(fast, slow));
strategy.exit({ stopLoss: 3, takeProfit: 6 });               // percent from the entry price
```

| | |
| --- | --- |
| `strategy(name, options)` | `capital` (default 10,000), `size`: `{ percent }` of equity (default 100), `{ cash }` or `{ qty }`. Also `commission` and `slippage` (% per fill), `pyramiding` (max entries in one direction, default 1), and `fillOn`: `'open'` (next bar's open, default) or `'close'`. |
| `strategy.entry(id, 'long'\|'short', when, { qty, comment })` | Enter on every bar where `when` is true. `when` is an array, `true`, or `(i) => boolean`. |
| `strategy.close(id, when)` | Close the entries with that id; `null` closes everything. `strategy.closeAll(when)` is the same as `close(null, when)`. |
| `strategy.exit({ stopLoss, takeProfit, trailing, stopPrice, limitPrice, from })` | Protective exits. The first three are percentages; `stopPrice` and `limitPrice` are price arrays or numbers (for example an ATR stop); `from` limits it to one entry id. |
| `strategy.onBar((i, s) => { … })` | Runs once per bar for logic that depends on the open position. `s.position` → `{ side, qty, avgPrice, openProfit, barsInTrade }`; also `s.equity`, `s.long(id)`, `s.short(id)`, `s.close(id)`. |

**How fills work:**
- Signals are read at a bar's close and fill at the **next bar's open** (or the same bar's close with `fillOn: 'close'`), so a strategy can't see the future.
- Stops, targets and trailing stops are checked against each bar's high and low. A gap past a level fills at the open.
- If one bar touches both the stop and the target, the stop is counted first, the conservative choice.
- Commission and slippage apply to every fill.

**What the backtest covers:**
- By default, backtests run over the bars loaded on the chart, and results update live as new bars arrive. On crypto charts, scroll left to load more history; daily stock charts load the full history.
- With **Date range** (desktop app and `npm start`), a backtest runs over every bar between two dates, downloaded first if needed: years of 1-minute crypto, or of US stocks with an Alpaca key. Such a test is a snapshot; press Run to test again.
- The Properties tab overrides the script's settings for that chart.

The engine is plain JavaScript in `public/js/backtest.js`, covered by unit tests (`npm test`).

Past performance doesn't predict future results, and a backtest is only as good as its data and assumptions.

### Adding a built-in indicator

Built-ins live in `public/js/indicators.js`. Add an entry and it appears in the Indicators dialog with settings, legend values and live updates:

```js
momentum: {
  name: 'Momentum', short: 'MOM', description: 'Close minus the close N bars ago',
  category: 'Momentum', overlay: false,
  params: [P('length', 'Length', 10)],
  plots: [{ key: 'mom', title: 'MOM', color: '#00BCD4' }],
  calc: (bars, p) => ({ mom: change(bars.map((b) => b.close), p.length) }),
},
```

