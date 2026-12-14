// generator.js — deterministic product-photo prompt formula generator.
//
// A seeded generator for "The Product Photo Prompt Formula" (make.fun).
// Every output is two lines: a reusable fill-in template whose photographic
// decisions are locked as slots, plus one filled example on a specific small
// product. The same seed always produces the same two lines.
//
// Usage:
//   node generator.js                print the canonical entry line
//   node generator.js --seed 42      print the line for seed 42
//   node generator.js --batch 5      print 5 candidate lines (seeds 0..4)
//   node generator.js --batch 5 100  print 5 candidate lines (seeds 100..104)
//
// SPDX-License-Identifier: MIT

// mulberry32: a tiny, fast, deterministic PRNG. The same integer seed always
// yields the same stream of numbers in [0, 1).
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The indefinite article for a lens name: "an 85mm prime" (eighty-five starts
// with a vowel sound) but "a 50mm prime" and "a 35mm lens". The formula line
// keeps the plain "[lens]" slot; only the filled example needs the article.
export function articleFor(word) {
  return /^[aeiou8]/i.test(word.trim()) ? "an" : "a";
}

function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

// Each template is a pair: the fill-in formula (line 1, bracket slots) and
// the pattern for the filled example (line 2, {slot} placeholders). The
// filled example keeps the formula's sentence shape and resolves every slot.
export const TEMPLATES = [
  {
    formula:
      "[Product] photographed with [lighting] lighting, set against a [background] background, captured from a [camera angle] angle using a [lens] lens, styled in [style] style with [props] props.",
    filled:
      "{product} photographed with {lighting} lighting, set against a {background} background, captured from a {angle} angle using {lensArticle} {lens} lens, styled in {style} style with {props}.",
  },
  {
    formula:
      "[Product] shot under [lighting] lighting on a [background] background, seen from a [camera angle] angle through a [lens] lens, in [style] style with [props] props.",
    filled:
      "{product} shot under {lighting} lighting on a {background} background, seen from a {angle} angle through {lensArticle} {lens} lens, in {style} style with {props}.",
  },
  {
    formula:
      "Studio photo of [Product]: [lighting] lighting, [background] background, [camera angle] angle, [lens] lens, [style] style, [props] props.",
    filled:
      "Studio photo of {product}: {lighting} lighting, {background} background, {angle} angle, {lens} lens, {style} style, {props}.",
  },
];

// Word banks. The first entry of each bank is the canonical choice used by
// the submitted entry line; the rest give the generator its variety.
export const BANKS = {
  product: [
    "A sleek stainless-steel water bottle",
    "A handmade ceramic coffee mug",
    "A minimalist leather card wallet",
    "A pair of matte black wireless earbuds",
  ],
  lighting: ["soft diffused", "bright natural window", "warm golden-hour"],
  background: ["matte white", "warm beige seamless paper", "deep charcoal"],
  angle: ["45°", "top-down flat-lay", "eye-level"],
  lens: ["85mm prime", "50mm prime", "35mm"],
  style: ["minimalist", "rustic", "modern editorial"],
  props: [
    "a single sprig of mint as prop",
    "a folded linen cloth as prop",
    "a few scattered coffee beans as props",
  ],
};

// The seed whose output is the submitted entry. Found by scanning seeds for
// the draw that picks template 0 and the first bank entry of every slot
// (seed 2815 is the first such seed); the canonical line is verified by
// main.ts against submission.txt on every run.
export const CANONICAL_SEED = 2815;

// Draw one full entry (formula line + filled example line) for a seed.
export function generateLine(seed) {
  const rng = mulberry32(seed);
  const template = pick(rng, TEMPLATES);
  const values = {
    product: pick(rng, BANKS.product),
    lighting: pick(rng, BANKS.lighting),
    background: pick(rng, BANKS.background),
    angle: pick(rng, BANKS.angle),
    lens: pick(rng, BANKS.lens),
    style: pick(rng, BANKS.style),
    props: pick(rng, BANKS.props),
  };
  const example = template.filled
    .replace("{product}", values.product)
    .replace("{lighting}", values.lighting)
    .replace("{background}", values.background)
    .replace("{angle}", values.angle)
    .replace("{lensArticle}", articleFor(values.lens))
    .replace("{lens}", values.lens)
    .replace("{style}", values.style)
    .replace("{props}", values.props);
  return `${template.formula}\nExample: ${example}`;
}

// The submitted entry text: the generator's canonical output.
export const ENTRY_TEXT = generateLine(CANONICAL_SEED);

// Small command-line interface: print one line, or a batch of candidates.
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args[0] === "--batch") {
    const count = Number.parseInt(args[1] ?? "5", 10) || 5;
    const start = Number.parseInt(args[2] ?? "0", 10) || 0;
    for (let i = 0; i < count; i += 1) {
      const seed = start + i;
      console.log(`--- seed ${seed} ---`);
      console.log(generateLine(seed));
    }
  } else if (args[0] === "--seed") {
    console.log(generateLine(Number.parseInt(args[1] ?? "0", 10) || 0));
  } else {
    console.log(ENTRY_TEXT);
  }
}
