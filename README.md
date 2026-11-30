# GoldView

A free, open-source charting app for **gold (XAUUSD)**. It runs as a desktop app or in your browser, with no account, no subscription and no API keys.

## What it does

- **Opens on gold.** The chart starts on gold futures (`GC=F`), and the watchlist starts with the markets that move gold:

  | Section | Symbols |
  | --- | --- |
  | Gold | Gold futures (`GC=F`), PAX Gold (`PAXGUSDT`, a gold-backed token that trades 24/7) |
  | What moves gold | US Dollar Index (`DX-Y.NYB`), US 10-year yield (`^TNX`), silver (`SI=F`), gold miners ETF (`GDX`) |

- **A gold theme**, in dark and light mode (switch it under the palette icon).
- **Any timeframe**, from 1 minute to monthly, including custom ones like 2m, 45m or 3H.
- **100 built-in indicators**, plus your own indicators and strategies written in JavaScript, with backtesting.
- **Drawing tools, price alerts, bar replay with paper trading**, and 1 to 8 charts on one screen.
- **News and an economic calendar**, so you can see CPI, Fed and jobs-report days coming.
- Everything is saved on your own computer.

The [guide](docs/GUIDE.md) covers keyboard shortcuts, symbol formats, and writing your own indicators and strategies.

Other markets (stocks, forex, crypto, indices) still work: search for any symbol with the 🔍 button.

## Get it

Download the file for your computer from [Releases](../../releases/latest):

| Your computer | File |
| --- | --- |
| **Windows** | `GoldView-for-Windows-Portable-x.y.z.exe` (no install, just run it), or the installer `GoldView-for-Windows-Setup-x.y.z.exe` (updates itself) |
| **Mac with Apple silicon** (M1 and later) | `GoldView-for-Mac-Apple-Silicon-x.y.z.dmg` |
| Mac with an Intel processor | `GoldView-Intel-Mac-x.y.z.dmg` |
| Linux | `GoldView-Linux-x.y.z.AppImage` (updates itself) or `GoldView-Linux-x.y.z.deb` |

The app isn't code-signed, so the first launch shows a warning:
- **Windows:** in "Windows protected your PC", click **More info → Run anyway**.
- **macOS:** drag GoldView into Applications and open it. When macOS says it can't verify the app, click **Cancel** (not Move to Trash), then go to **System Settings → Privacy & Security** and click **Open Anyway**.

### Android tablet or phone (and iPad)

Open **https://andyc98-jpg.github.io/goldview/** in Chrome, then tap **⋮ → Install app** (on iPad, Safari → Share → **Add to Home Screen**). It opens full screen like any other app.

The web version has no data server of its own, so:
- Without a key it opens on **PAX Gold** (`PAXGUSDT`), which tracks spot gold 24/7. Other crypto works without a key too.
- With a free key from [Twelve Data](https://twelvedata.com/pricing) (800 requests a day; paste it under ⚙ once, it stays on that device), the chart switches to spot **XAUUSD** by itself. Past candles, the live price, the watchlist and paper-trading fills all use the same spot price, which updates **once a minute**. That costs 60 requests an hour, so the free key covers roughly 8–10 hours of charting a day. Prices only update while the page is open in front of you.
- Twelve Data has no dollar index or 10-year yield, so the web watchlist uses ETFs that follow them: **UUP** (the dollar index), **IEF** (7–10 year Treasuries, which move opposite to yields) and **SLV** (silver).

On the desktop app, `GC=F` is **gold futures** (from Yahoo, tick by tick, no key), which trade a few dollars above spot.

### Behind a firewall

If Yahoo or Binance are blocked where you are, route the app through a proxy: ⚙ → **Network proxy**.

## Run from source

Requires [Node.js](https://nodejs.org/) 22 or newer.

```bash
git clone https://github.com/andyc98-jpg/goldview.git
cd goldview
npm install
npm run desktop     # the desktop app
npm start           # or the same app in your browser at http://localhost:5173
```

Run the tests with `npm test`.

### Making a release

1. Bump `version` in `package.json`.
2. Push a tag such as `v0.1.0`. GitHub Actions builds Windows, macOS and Linux versions and attaches them to a release.

To build for just your own computer, run `npm run dist`; the files appear in `dist/`.

## Data sources

Gold futures, the dollar index, yields and stocks come from Yahoo Finance. Crypto prices, including PAX Gold, come straight from the exchanges (Binance, Coinbase and others). The desktop app runs a small data server that only listens on your own computer.

Prices are for charting and research, not for trading decisions. Futures and Yahoo data can be delayed.

## Credits

GoldView started as a fork of [Wickline](https://github.com/keptaduona/wickline), an MIT-licensed charting platform. Charts are drawn with [TradingView Lightweight Charts™](https://github.com/tradingview/lightweight-charts).

## License

[MIT](LICENSE)
