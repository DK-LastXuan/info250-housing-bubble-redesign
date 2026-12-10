# Where Is Vancouver? Redesigning a Viral Housing-Bubble Map for Clarity and Honesty

*By Group 14 · Information Visualization · December 2026*

<a href="https://github.com/DK-LastXuan/info250-housing-bubble-redesign" target="_blank" rel="noopener noreferrer">GitHub</a> · [Live interactive article](https://dk-lastxuan.github.io/info250-housing-bubble-redesign/)

> **Abstract.** Viral data posters grab attention quickly, yet visual shortcuts often hide comparisons readers care about most. We examine and redesign Visual Capitalist and Terzo’s December 2025 map of the *UBS Global Real Estate Bubble Index* across 21 major cities. After replicating the poster in Python, we found that fewer than half of the cities carry map labels or scores, one-decimal rounding creates phantom ties, and unaligned spikes hinder comparison. Guided by cognitive theory, graphical integrity, and in-class critique, we built a high-contrast dark redesign placing all 21 cities on one zero-based scale beside direct-labeled regional maps—plus an offline interactive explorer. Removing clutter while respecting human vision turns a flashy poster into a trustworthy analytical graphic.

---

## Why One Missing City Matters {#overview}

Few economic metrics feel as personal as housing affordability. Whether you are choosing where to work after graduation or saving for an apartment, a headline about **global real estate bubble risk** triggers one immediate question: *Where does my city sit—and how does it compare with places I know?*

On December 17, 2025, Visual Capitalist and Terzo published *The Biggest Real Estate Bubble Risks* ([original poster on Voronoi](https://www.voronoiapp.com/real-estate/Mapped-The-Biggest-Housing-Bubble-Risks-Globally-7348)), based on the [2025 UBS Global Real Estate Bubble Index](https://www.ubs.com/global/en/media/display-page-ndp/en-20250923-grebi25.html) (data collected through August 28, 2025). The poster makes a strong first impression: Miami, Tokyo, and Zurich anchor one global story, and a callout highlights Miami’s steep price-to-rent gap.

Yet a quick lookup exposes deeper cracks. Find **Toronto** in the North American circle below: a blue spike carries its name, rank (#8), and score (0.8). Now try **Vancouver**. Its name sits four places after Toronto along the top strip, but on the map it has no name, badge, or score. You see the *order*, not the *gap*.

We redesigned this graphic to preserve its global scope and dark style while giving someone looking up Vancouver, Milan, or São Paulo the same clarity as someone looking up Miami.

---

## Reading the Poster—and Rebuilding It First {#replica}

Understanding a chart begins with its **context**. The poster targets a broad business and social-media **readership**; its **purpose** is explanatory, summarizing UBS’s 2025 snapshot across 21 cities. The data are **time-sensitive**: each score reflects conditions collected through August 28, 2025 (combining price-to-rent, price-to-income, credit, and construction measures). Higher values signal greater valuation imbalance—not a crash date—and one city never represents an entire country.

Its **visual variables** use four channels: **position** (geography on the map; rank 1–21 along the top strip), **length** (spike height for index score), **color** (four ordered risk tiers), and **numbered badges** (linking top-10 cities across views).

Before changing anything, we **replicated the poster in Python** from verified UBS scores (checked against report page 5) and Natural Earth geometry (Figures 1–2), exposing every crowding bottleneck in Europe and North America.

<div class="compare-grid">
  <figure>
    <span class="fig-badge">Original Poster</span>
    <img src="figures/fig1_original_poster.png" alt="Original 2025 housing bubble poster">
    <figcaption><strong>Figure 1.</strong> Published poster by Visual Capitalist and Terzo (Dec. 17, 2025; UBS data collected through Aug. 28, 2025). Try finding a name and score for Toronto, then Vancouver.</figcaption>
  </figure>
  <figure>
    <span class="fig-badge">Python Replica</span>
    <img src="figures/fig2_replica.png" alt="Python replica of original poster">
    <figcaption><strong>Figure 2.</strong> Our Python reconstruction using UBS 2025 scores and Natural Earth geometry, reproducing the tilted strip, one-decimal spikes, circular lenses, and selective top-10 labels.</figcaption>
  </figure>
</div>

---

## Four Flaws Exposed by Cognitive and Visual Principles {#audit}

### 1. Selective labeling creates a spotlight bias

Auditing every city on the original map revealed a clear skew: **all 7 High- and Elevated-risk cities carry direct map labels, only 3 of 7 Moderate-risk cities do, and 0 of 7 Low-risk cities do** (Figure 3).

![Direct map label audit by risk class](figures/fig3_label_coverage.png)
*Figure 3. Direct name-and-score map labels by risk class. Every low-risk market—including London, New York, Paris, and São Paulo—goes unlabeled.*

Classic cognitive theory notes that human **working memory** holds only a few items at once (often cited as roughly 7 ± 2 chunks). Leaving 11 cities unlabeled requires readers to look back and forth between the rotated top strip, tiny flag icons, and unmarked spikes—adding lookup steps and inviting **cognitive tunneling**, where attention locks onto three pink peaks while the rest of the dataset fades into the background.

### 2. Tilted text, unaligned baselines, and rounding blur comparisons

Adding 11 map labels alone would still leave three structural flaws:

- **Rotated text slows scanning.** All 21 names on the top strip tilt at 45 degrees; horizontal labels read left to right naturally.
- **Unaligned baselines weaken proportional judgment.** Because spikes rise from different latitudes, readers lack a common origin. **São Paulo’s cyan mark points downward**, yet without a shared zero line or printed score, its negative value (−0.10) is easy to miss.
- **Rounding blurs gaps while missing labels hide ties.** As Figure 4 shows, one-decimal rounding turns Tokyo (1.59) and Zurich (1.55) into identical 1.6 labels—hiding a 0.04 gap—while Frankfurt (0.76) and Vancouver (0.76), **tied at the reported two-decimal precision**, lack map scores altogether. Rounding also creates gapped brackets (below 0.5, 0.6–1.0, 1.1–1.5, 1.6 and above) instead of UBS’s official thresholds (< 0.50, 0.50–1.00, 1.00–1.50, > 1.50; no surveyed city sits on 0.50, 1.00, or 1.50, and boundary inclusion follows UBS’s methodology).

![Rounding distortion vs exact tie](figures/fig4_rounding_ties.png)
*Figure 4. One-decimal rounding blurs Tokyo and Zurich’s 0.04 difference into identical 1.6 labels, while missing labels leave Frankfurt and Vancouver’s 0.76 tie invisible on the map.*

### 3. Revising after feedback: why we dropped our first draft’s extra panel {#feedback}

Strong visualizations emerge through **revision and outside feedback**. Our first redesign draft added a second panel titled *"Gap to next city"* to highlight the sharp 0.44-point drop after Zurich (1.55 to 1.11), alongside a small locator naming only three cities.

During an **in-class working-session critique**, reviewers flagged two issues. First, *"gap to next city"* required decoding a second derived axis for differences already visible on one scale. Second, comparing only adjacent rows forced Vancouver (0.76) against Munich (0.64, gap 0.12) instead of Toronto (0.80, gap 0.04) (Figure 5), while naming only three cities on a 21-dot locator discarded geographic information from the original poster.

![Earlier draft vs revised shared scale](figures/fig5_draft_comparison.png)
*Figure 5. Worked reconstruction on four selected cities contrasting our earlier adjacent-gap draft (left) with a shared score axis (right; zoomed to 0.60–0.85 for local detail), letting readers compare any pair freely.*

That critique crystallized our core rule: **never discard original information to look simpler, and let one honest scale support every comparison.**

---

## The Redesign: One Zero-Based Scale, Three Direct-Labeled Maps {#redesign}

Figure 6 presents our revised static visualization. It retains every surveyed city, exact two-decimal score, published order, official UBS risk class, geographic position, Miami’s steep price-to-rent gap, and the August 28, 2025 data cutoff—while keeping the original obsidian dark palette so it reads as an improved evolution of the same poster.

<div class="wide-showcase">
  <figure>
    <img src="figures/fig6_static_redesign.png" alt="Final static dark redesign showing all 21 cities on a zero-baseline lollipop scale alongside world, North America, and Europe maps">
    <figcaption><strong>Figure 6.</strong> Final static redesign: one zero-based horizontal scale (left) paired with a world overview and direct-labeled North America (A) and Europe (B) insets (right).</figcaption>
  </figure>
</div>

Five targeted changes drive the improvement—and generalize to other charts:

1. **A shared zero-baseline lollipop scale.** Anchoring all 21 stems at 0 restores **proportional representation**. Names read horizontally, two-decimal scores align cleanly, pairs tied at the reported precision (Toronto/Sydney 0.80; Frankfurt/Vancouver 0.76) match visibly, and **São Paulo (−0.10)** extends left of zero. *General rule:* use one zero-based axis whenever rankings carry magnitudes or negative values.
2. **Higher data-ink ratio.** We stripped heavy boxes, halos, rank medallions, map graticules, and 21 colorful flags—over half containing bright red that competes with High-risk crimson—using muted 3-letter ISO codes (USA, CAN, CHE) instead. Subtle four-tier bands, colored rank digits, and a borderless summary (21, 3, 1.73, −0.10) keep hierarchy clean. *General rule:* cut decoration competing with data.
3. **Ordered hues paired with distinct shapes.** Matching **proceduralization** (cool = calm, red = alert), we use a monotonic palette (**steel blue ■ → warm gold ● → burnt orange ◆ → crimson ▲**) plus four shapes so risk classes stay readable without relying on color alone. *General rule:* pair ordered palettes with redundant shapes.
4. **Direct labeling across three maps.** **The world overview labels six cities, while the enlarged North America (A) and Europe (B) insets label the remaining fifteen (6 and 9 respectively)**—each showing name and exact score (Vancouver 0.76, Zurich 1.55). Clean A / B labels replace diagonal zoom lines that would slice across continents. *General rule:* pair crowded regions with labeled insets.
5. **Offline interactive linking.** Built from the same Python SVG, Figure 7 applies **Shneiderman’s framework**: **Relate** (click any city row or map label for single-city focus across views while dimming the other 20), **Filter** (tier buttons to **highlight** a class), and **Details-on-demand** (tooltips, tie alerts, Miami’s price-to-rent context, and guided tour), plus a keyboard-accessible *View maps* control on narrow screens.

<div class="wide-showcase interactive-wrapper" id="figure-7">
  <iframe class="explorer-frame" src="explorer.html" title="Interactive 2025 Global Real Estate Bubble Risk Explorer"></iframe>
  <p class="print-fallback"><strong>Figure 7 (Interactive Edition):</strong> Available interactively in <code>explorer.html</code> and <code>article.html</code>; all 21 values and regional locations match the static view in Figure 6 above.</p>
  <p class="caption screen-only"><strong>Figure 7.</strong> Interactive edition built from the exact same Python SVG. Click <strong>Vancouver</strong> for single-city focus across views, click <strong>Low</strong> to highlight all seven cities left unlabeled on the original poster (clicking any city exits tier mode into single-city focus), or <a href="explorer.html" target="_blank" rel="noopener noreferrer">open full-screen</a>.</p>
</div>

---

## Final Reflections and Trade-Offs

Our automated SVG audit verifies that all **21 city names, two-decimal scores, and interactive attributes** are present in the vector output (6 global, 6 North America, 9 Europe), preserving both reported ties and São Paulo’s negative value; manual checks across desktop and 390 px mobile viewports confirmed label separation and horizontal scroll usability.

Still, every design involves trade-offs. Giving all 21 markets equal clarity requires a wider layout than a vertical phone poster, so narrow screens rely on horizontal scrolling, the *View maps* shortcut, or the city dropdown. Moreover, a single 2025 snapshot documents valuation imbalances through August 28, 2025—not future crash timing. Where a publication only wants a quick teaser on three outliers, selective callouts may suffice; whenever readers are invited to look up *their own city*, completeness and honest scales matter far more than dramatic spikes.

---

## Key Takeaways: Toward More Honest Visualizations

Five practical habits travel directly from this redesign to any chart you build or read:

1. **Answer every reader’s lookup, not just the top headline.** If 21 items are ranked, make every value recoverable.
2. **Give geography and quantity their own channels.** Use maps for place, a shared zero-baseline axis for magnitude, and consistent names, colors, and shapes to connect them.
3. **Protect precision and readability.** Avoid unnecessary rounding, align legend thresholds with source definitions, and keep labels horizontal.
4. **Spend color and ink on data alone.** Match ordered palettes to human intuition, pair hue with shape, and cut decorative clutter.
5. **Iterate with real readers.** When critique exposes confusion over an extra panel or label, treat that friction as a signal to simplify.

On the original poster, Vancouver is just number 12 in a list. On the redesigned map, a reader can find it on Canada’s west coast, read its score of 0.76, and decide which city to compare it with. Before sharing your next chart, ask one simple question: *Can every reader find the point they came looking for—and trust the comparison their eyes are making?*

---

## Community Sharing & Sources {#community}

<div class="community-card">
  <div class="community-title">Open Sharing &amp; Community Publication</div>
  <p>Our notebook, data, and interactive essay are shared publicly:</p>
  <ul class="community-list">
    <li><strong>GitHub &amp; Live Page:</strong> <a href="https://github.com/DK-LastXuan/info250-housing-bubble-redesign" target="_blank" rel="noopener noreferrer">Repository</a> · <a href="https://dk-lastxuan.github.io/info250-housing-bubble-redesign/" target="_blank" rel="noopener noreferrer">GitHub Pages</a>.</li>
    <li><strong>X / Twitter:</strong> <a href="https://x.com/Frank88325487/status/2130718496925585863" target="_blank" rel="noopener noreferrer">#MakeoverMonday thread</a>.</li>
    <li><strong>Makeover Monday (2026 W2):</strong> <a href="https://makeovermonday.vercel.app/submissions/2026/2" target="_blank" rel="noopener noreferrer">2026 W2 gallery</a> (submitted via official portal; awaiting listing).</li>
  </ul>
</div>

- **Original visualization:** Visual Capitalist & Terzo, *Mapped: The Biggest Housing Bubble Risks Globally* (December 17, 2025), publicly available on [Voronoi](https://www.voronoiapp.com/real-estate/Mapped-The-Biggest-Housing-Bubble-Risks-Globally-7348).
- **Underlying data:** UBS, *Global Real Estate Bubble Index 2025* (September 2025, pp. 5, 24–25; data collected through August 28, 2025), [official UBS release](https://www.ubs.com/global/en/media/display-page-ndp/en-20250923-grebi25.html).
- **Geographic geometry:** [Natural Earth](https://www.naturalearthdata.com/downloads/) (1:110m countries and 1:10m populated places, public domain).
- **Reproducible source code:** All verification checks, poster replication, audit figures, static redesign, and interactive explorer generation live step by step in `Housing_Risk_Project2.ipynb`.
