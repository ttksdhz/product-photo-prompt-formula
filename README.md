# The Product Photo Prompt Formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/ttksdhz/product-photo-prompt-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/ttksdhz/product-photo-prompt-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

One reusable fill-in prompt formula plus one filled example that turns any
small product into a studio-quality e-commerce photo.

Bounty: https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b

## How it works

`generator.js` is a deterministic, seeded generator (mulberry32). It holds
three formula templates — each a pair of a fill-in template and the pattern
for its filled example — and a word bank for every slot: product, lighting,
background, camera angle, lens, style, and props. A seed picks one template
and one value per slot; the same seed always produces the same two lines.

`main.ts` generates the canonical line (seed 2815), checks it is byte for
byte the text in `submission.txt`, checks the limits (1–780 characters,
under 120 words), writes it to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`), and prints it.

```sh
node generator.js --batch 5   # see five candidate lines
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The submitted entry

431 characters, 66 words:

```text
[Product] photographed with [lighting] lighting, set against a [background] background, captured from a [camera angle] angle using a [lens] lens, styled in [style] style with [props] props.
Example: A sleek stainless-steel water bottle photographed with soft diffused lighting, set against a matte white background, captured from a 45° angle using an 85mm prime lens, styled in minimalist style with a single sprig of mint as prop.
```

## Other lines the generator can produce

Seed 2816:

```text
Studio photo of [Product]: [lighting] lighting, [background] background, [camera angle] angle, [lens] lens, [style] style, [props] props.
Example: Studio photo of A handmade ceramic coffee mug: warm golden-hour lighting, deep charcoal background, top-down flat-lay angle, 85mm prime lens, rustic style, a folded linen cloth as prop.
```

Seed 2817:

```text
[Product] shot under [lighting] lighting on a [background] background, seen from a [camera angle] angle through a [lens] lens, in [style] style with [props] props.
Example: A minimalist leather card wallet shot under bright natural window lighting on a deep charcoal background, seen from a top-down flat-lay angle through a 50mm prime lens, in minimalist style with a folded linen cloth as prop.
```

Seed 2818:

```text
Studio photo of [Product]: [lighting] lighting, [background] background, [camera angle] angle, [lens] lens, [style] style, [props] props.
Example: Studio photo of A sleek stainless-steel water bottle: soft diffused lighting, matte white background, top-down flat-lay angle, 50mm prime lens, modern editorial style, a single sprig of mint as prop.
```

## License

MIT — see [LICENSE](LICENSE).
