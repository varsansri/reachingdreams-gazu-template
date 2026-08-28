#!/usr/bin/env python3
"""Build the Shopify theme files for the editorial storefront from the static concept.

Reads index.html / app.js / products.json from this repo and writes
  layout/rd-editorial.liquid
  templates/index.liquid
  sections/rd-editorial.liquid
  assets/rd-editorial.js
into the theme folder given as argv[1].
"""
import json, re, sys, os

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DST = sys.argv[1]

html = open(os.path.join(SRC, "index.html"), encoding="utf-8").read()
js = open(os.path.join(SRC, "app.js"), encoding="utf-8").read()
products = json.load(open(os.path.join(SRC, "products.json"), encoding="utf-8"))

# ---------------------------------------------------------------- body markup
body = html.split("<body>", 1)[1].rsplit("</body>", 1)[0]

ASSET_MAP = {
    "assets/editorial/hero-walk-v2.png": "rd-ed-hero-walk.png",
    "assets/editorial/campaign-banner.png": "rd-ed-campaign.png",
    "assets/editorial/category-oversized.png": "rd-ed-cat-oversized.png",
    "assets/editorial/category-graphics.png": "rd-ed-cat-graphics.png",
    "assets/editorial/category-everyday.png": "rd-ed-cat-everyday.png",
    "assets/rd-favicon.png": "rd-favicon.png",
}
for p in products:
    ASSET_MAP["assets/cutouts/%s.png" % p["handle"]] = "rd-ed-cut-%s.png" % p["handle"]
    for img in p["images"]:
        ASSET_MAP[img] = "rd-ed-p-" + img.rsplit("/", 1)[1]


def asset_urls(text):
    for old, new in sorted(ASSET_MAP.items(), key=lambda kv: -len(kv[0])):
        text = text.replace(old, "{{ '%s' | asset_url }}" % new)
    return text


body = asset_urls(body)

# Store links become same-origin now that this IS the store.
body = body.replace("https://xu3h0v-gg.myshopify.com/", "/")
body = body.replace('href="https://xu3h0v-gg.myshopify.com"', 'href="/collections/all"')
# ...and same-origin links should not open a new tab.
body = re.sub(r'(<a\b[^>]*\bhref="/[^"]*"[^>]*?)\s*target="_blank"\s*rel="noreferrer"', r"\1", body)
# The bag now drives the real Shopify cart, so its button goes to checkout.
body = body.replace('href="/collections/all">Continue at Shopify ↗', 'href="/checkout">Checkout ↗')
body = body.replace(">Live Shopify store ↗<", ">Shop all ↗<")
body = body.replace(
    "This concept bag is saved on this device. Final availability and checkout are handled by Shopify.",
    "Your bag is saved on this device. Availability and checkout are handled by Shopify.")
body = body.replace("Add to concept bag", "Add to bag")

# ------------------------------------------------------------------ page data
lines = []
for p in products:
    d = dict(p)
    d["images"] = ["@@%s@@" % ASSET_MAP[i] for i in p["images"]]
    d["cutout"] = "@@%s@@" % ("rd-ed-cut-%s.png" % p["handle"])
    d["url"] = "/products/%s" % p["handle"]
    blob = json.dumps(d, ensure_ascii=False)
    blob = re.sub(r'"@@([^"]+)@@"', r"""{{ '\1' | asset_url | json }}""", blob)
    # Variant ids for the real Shopify product, keyed by size.
    variants = (
        "{%%- assign _p = all_products['%s'] -%%}"
        "{%%- assign _pairs = '' -%%}"
        "{%%- for _v in _p.variants -%%}"
        "{%%- if _p.options.size == 1 or _v.option2 == %s -%%}"
        "{%%- capture _pairs %%}{{ _pairs }}{%% if _pairs != '' %%},{%% endif %%}"
        "{{ _v.option1 | json }}:{{ _v.id }}{%% endcapture -%%}"
        "{%%- endif -%%}"
        "{%%- endfor -%%}"
    ) % (p["handle"], json.dumps(p.get("color", "Black")))
    blob = blob[:-1] + ', "variants": { {{- _pairs -}} } }'
    lines.append(variants + blob)

data_script = (
    "<script>\n  window.RD_DATA = {\n    products: [\n      "
    + ",\n      ".join(lines)
    + "\n    ]\n  };\n</script>\n"
)

# The concept is one page; a store is many. Split its body into the chrome that
# every template needs and the homepage body that only index renders.
def generated(what):
    return (
        "{%- comment -%}\n"
        "  Reaching Dreams — " + what + ".\n"
        "  Generated from the reachingdreams-gazu-template concept by\n"
        "  scripts/build-shopify-theme.py. Edit the concept, not this file.\n"
        "{%- endcomment -%}\n"
    )


chrome_top, rest = body.split('<main id="main">', 1)
home_main, chrome_bottom = rest.split("</main>", 1)

header_snippet = generated("header, announcement bar and skip link") + chrome_top.strip() + "\n"
footer_snippet = generated("footer, overlays and icon sprite") + chrome_bottom.strip() + "\n"
data_snippet = generated("catalogue data for the storefront JS") + data_script
section = (
    generated("editorial homepage body")
    + '<main id="main">'
    + home_main
    + "</main>"
    + '\n\n{% schema %}\n{\n  "name": "RD editorial home",\n  "settings": []\n}\n{% endschema %}\n'
)

# ---------------------------------------------------------------------- layout
head = html.split("<head>", 1)[1].split("</head>", 1)[0]
head = asset_urls(head)
head = head.replace('<link rel="stylesheet" href="styles.css">',
                    "{{ 'rd-editorial.css' | asset_url | stylesheet_tag }}")
head = head.replace('<script src="app.js" defer></script>',
                    "<script src=\"{{ 'rd-editorial.js' | asset_url }}\" defer></script>")
head = head.replace(
    "<link rel=\"icon\" href=\"{{ 'rd-favicon.png' | asset_url }}\">",
    "{%- if settings.favicon != blank -%}\n"
    "      <link rel=\"icon\" type=\"image/png\" href=\"{{ settings.favicon | image_url: width: 48, height: 48 }}\">\n"
    "    {%- else -%}\n"
    "      <link rel=\"icon\" href=\"{{ 'rd-favicon.png' | asset_url }}\">\n"
    "    {%- endif -%}")
head = head.replace("<title>Reaching Dreams — Editorial Store Concept</title>", "")
head = re.sub(r'\n\s*<meta\s+property="og:[^>]*>', "", head, flags=re.S)
head = re.sub(r'\n\s*<meta\s+name="description"[^>]*>', "", head, flags=re.S)

head = head.replace(
    "{{ 'rd-editorial.css' | asset_url | stylesheet_tag }}",
    "{{ 'rd-editorial.css' | asset_url | stylesheet_tag }}\n"
    "    {{ 'rd-editorial-pages.css' | asset_url | stylesheet_tag }}")

layout = (
    "<!doctype html>\n<html lang=\"{{ request.locale.iso_code }}\""
    "{% if request.design_mode %} class=\"shopify-design-mode\"{% endif %}>\n"
    "  <head>" + head.rstrip() + "\n"
    "    {%- render 'meta-tags' -%}\n"
    "    {{ content_for_header }}\n"
    "  </head>\n\n"
    "  <body class=\"rd-editorial template-{{ template.name }}\">\n"
    "    {%- render 'rd-ed-data' -%}\n"
    "    {%- render 'rd-ed-header' -%}\n"
    "    {{ content_for_layout }}\n"
    "    {%- render 'rd-ed-footer' -%}\n"
    "  </body>\n</html>\n"
)

template = "{% layout 'rd-editorial' %}\n{% section 'rd-editorial' %}\n"

# -------------------------------------------------------------------------- js
def patch(pattern, replacement, count=0, flags=0):
    global js
    new, n = re.subn(pattern, replacement, js, count=count, flags=flags)
    if n == 0:
        raise SystemExit("patch did not apply: %s" % pattern[:70])
    js = new


patch(r'  try \{\n    const response = await fetch\("products\.json".*?\n  \}\n',
      "  state.products = (window.RD_DATA && window.RD_DATA.products) || FALLBACK_PRODUCTS;\n",
      count=1, flags=re.S)
patch(r'`assets/cutouts/\$\{card\.dataset\.handle\}\.png`', "rdCutout(card.dataset.handle)")
patch(r'`assets/cutouts/\$\{product\.handle\}\.png`', "rdCutout(product.handle)")
patch(r'(  const source = new Image\(\);\n)', r'\1  source.crossOrigin = "anonymous";\n', count=1)

helpers = '''
/* --- Shopify bridge ------------------------------------------------------ */
function rdCutout(handle) {
  const data = window.RD_DATA && window.RD_DATA.products;
  const product = data && data.find((entry) => entry.handle === handle);
  return (product && product.cutout) || `assets/cutouts/${handle}.png`;
}

let rdCartSync = Promise.resolve();

/* The Shopify cart is the truth: it survives across pages, and the product page
   adds to it directly. Mirror it into the drawer's local state on every load so
   the bag badge and the drawer never disagree with what checkout will charge. */
async function hydrateCartFromShopify() {
  if (!window.RD_DATA) return;
  try {
    const cart = await (await fetch("/cart.js", { cache: "no-store" })).json();
    state.cart = cart.items.map((item) => {
      const sizeOption = (item.options_with_values || []).find(
        (option) => /size/i.test(option.name));
      const size = sizeOption ? sizeOption.value : String(item.variant_title || "").split(" / ")[0];
      return {
        key: `${item.handle}:${size}`,
        handle: item.handle,
        size,
        quantity: item.quantity,
        variantId: item.variant_id,
      };
    });
    writeStore("rd-cart", state.cart);
  } catch (error) {
    console.info("Keeping the locally stored bag.", error);
  }
}

function syncShopifyCart() {
  if (!window.RD_DATA) return;

  const items = state.cart
    .map((item) => {
      const product = findProduct(item.handle);
      const id = item.variantId || (product && product.variants && product.variants[item.size]);
      return id ? { id, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  rdCartSync = rdCartSync
    .then(() => fetch("/cart/clear.js", { method: "POST" }))
    .then(() => {
      if (!items.length) return null;
      return fetch("/cart/add.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items })
      });
    })
    .catch(() => {});
}

'''
js = js.replace("\nfunction addToCart(handle, size) {", helpers + "function addToCart(handle, size) {", 1)
js = js.replace(
    '  writeStore("rd-cart", state.cart);\n  renderCart();\n  updateCounts();\n  quickView.close();',
    '  writeStore("rd-cart", state.cart);\n  syncShopifyCart();\n  renderCart();\n  updateCounts();\n  quickView.close();', 1)
js = js.replace(
    'function removeFromCart(key) {\n  state.cart = state.cart.filter((item) => item.key !== key);\n  writeStore("rd-cart", state.cart);',
    'function removeFromCart(key) {\n  state.cart = state.cart.filter((item) => item.key !== key);\n  writeStore("rd-cart", state.cart);\n  syncShopifyCart();', 1)

# The header, search, bag and footer now render on every template, but the grids,
# the newsletter and the #shop anchor only exist on the homepage.
patch(r'(function renderProducts\(\) \{\n)', r'\1  if (!productGrid) return;\n', count=1)
patch(r'(function renderNewDrops\(\) \{\n)', r'\1  if (!newGrid) return;\n', count=1)
patch(r'  document\.querySelector\("#newsletter-form"\)\.addEventListener\(',
      '  document.querySelector("#newsletter-form")?.addEventListener(', count=1)
patch(r'  const hero = document\.querySelector\("\.hero"\);\n  if \(matchMedia\(',
      '  const hero = document.querySelector(".hero");\n  if (hero && matchMedia(', count=1)
patch(r'(  state\.products = \(window\.RD_DATA && window\.RD_DATA\.products\) \|\| FALLBACK_PRODUCTS;\n)',
      r'\1\n  await hydrateCartFromShopify();\n', count=1)
patch(r'''      const target = document\.querySelector\(filterLink\.getAttribute\("href"\)\) \|\| document\.querySelector\("#shop"\);\n'''
      r'''      document\.querySelectorAll\("dialog\[open\]"\)\.forEach\(\(dialog\) => dialog\.close\(\)\);\n'''
      r'''      requestAnimationFrame\(\(\) => target\.scrollIntoView\(\{ behavior: "smooth", block: "start" \}\)\);\n''',
      '      const target = document.querySelector(filterLink.getAttribute("href")) || document.querySelector("#shop");\n'
      '      if (!target) { location.href = "/" + filterLink.getAttribute("href"); return; }\n'
      '      document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());\n'
      '      requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));\n',
      count=1)
patch(r'''    if \(event\.target\.closest\("\[data-show-wishlist\]"\)\) \{\n'''
      r'''      setFilter\("wishlist"\);\n'''
      r'''      document\.querySelector\("#shop"\)\.scrollIntoView\(\{ behavior: "smooth" \}\);\n'''
      r'''    \}\n''',
      '    if (event.target.closest("[data-show-wishlist]")) {\n'
      '      const shop = document.querySelector("#shop");\n'
      '      if (!shop) { location.href = "/#shop"; return; }\n'
      '      setFilter("wishlist");\n'
      '      shop.scrollIntoView({ behavior: "smooth" });\n'
      '    }\n',
      count=1)

# In-page anchors in the shared chrome should jump home when their target is elsewhere.
js = js.replace('''  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("cart-open")) closeCart();
  });''',
'''  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor || anchor.hasAttribute("data-filter-link")) return;
    const hash = anchor.getAttribute("href");
    if (hash.length > 1 && !document.querySelector(hash)) {
      event.preventDefault();
      location.href = "/" + hash;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("cart-open")) closeCart();
  });''', 1)


# ------------------------------------------------------------------- write out
def write(rel, text):
    path = os.path.join(DST, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="utf-8", newline="\n").write(text)
    print("wrote %-34s %7d bytes" % (rel, len(text)))


write("sections/rd-editorial.liquid", section)
write("snippets/rd-ed-header.liquid", header_snippet)
write("snippets/rd-ed-footer.liquid", footer_snippet)
write("snippets/rd-ed-data.liquid", data_snippet)
write("layout/rd-editorial.liquid", layout)
write("templates/index.liquid", template)
write("assets/rd-editorial.js", js)
