"""Sample asking prices from Wallapop search and summarise them per variant."""
import json, re, statistics, sys, time, urllib.parse, urllib.request

API = "https://api.wallapop.com/api/v3/search"
HEADERS = {"User-Agent": "Mozilla/5.0", "X-DeviceOS": "0", "Accept": "application/json"}
PAGES = 5

COMMON_EXCLUDE = (
    r"\bbusco\b|\bcompro\b|\bcambio\b|cambiar[ií]a|averiad|\brot[oa]\b|piezas|no funciona|despiece|"
    r"bloquead|icloud|solo caja|caja vac|\bfundas?\b|carcasa|protector|soporte|cargador|skin|pegatina|"
    r"r[ée]plica|precintad|sin abrir|sin estrenar|alquil"
)

VARIANTS = {
    "ps5": [
        ("PS5 Slim Digital", "ps5 slim digital", r"slim", r"digital", r"\bpro\b|lector|disco"),
        ("PS5 Slim con lector", "ps5 slim lector", r"slim", r"lector|disco|blu|est[aá]ndar|standard", r"digital|\bpro\b"),
        ("PS5 Pro", "ps5 pro", r"\bpro\b", r"ps5|playstation 5|play 5", r"slim|portal|pulse|mando|dualsense"),
        ("Mando DualSense", "mando dualsense ps5", r"\b(mando|dualsense)\b", r".", r"consola|slim|\bpro\b|edge|portal|\+|juegos?\b|base|volante"),
    ],
    "nintendo-switch": [
        ("Switch OLED", "nintendo switch oled", r"oled", r"switch", r"\blite\b|switch 2|joy-?con|mando|\bdock\b solo|juego"),
        ("Switch Lite", "nintendo switch lite", r"\blite\b", r"switch", r"oled|switch 2|mando|juego"),
        ("Switch 2", "nintendo switch 2", r"switch 2", r"consola|nintendo", r"oled|\blite\b|juego|mando|joy-?con|amiibo"),
    ],
    "iphone": [
        ("iPhone 12", "iphone 12", r"iphone 12(?!\s*(pro|mini))", r".", r"\bpro\b|mini|max"),
        ("iPhone 13", "iphone 13", r"iphone 13(?!\s*(pro|mini))", r".", r"\bpro\b|mini|max"),
        ("iPhone 13 Pro", "iphone 13 pro", r"iphone 13 pro(?!\s*max)", r".", r"max"),
        ("iPhone 14", "iphone 14", r"iphone 14(?!\s*(pro|plus))", r".", r"\bpro\b|plus|max"),
        ("iPhone 15", "iphone 15", r"iphone 15(?!\s*(pro|plus))", r".", r"\bpro\b|plus|max"),
    ],
    "bicicleta-electrica": [
        ("Plegable", "bicicleta electrica plegable", r"el[eé]ctrica", r"plegable", r"bater[ií]a suelta|solo bater|kit|motor solo|ni[ñn]o"),
        ("Urbana o de paseo", "bicicleta electrica urbana", r"el[eé]ctrica", r"urbana|paseo|ciudad", r"plegable|solo bater|kit|ni[ñn]o"),
        ("Montaña (eMTB)", "bicicleta electrica montaña", r"el[eé]ctrica|e-?mtb|ebike", r"monta[ñn]a|mtb|btt", r"plegable|solo bater|kit|ni[ñn]o"),
    ],
    "ikea": [
        ("Estantería Kallax", "kallax ikea", r"kallax", r".", r"cesta|caja|inserto|puerta|cajones? kallax solo"),
        ("Cómoda Malm", "comoda malm ikea", r"malm", r"c[oó]moda|cajonera", r"cama|mesita"),
        ("Librería Billy", "billy ikea", r"billy", r".", r"puerta|altillo"),
        ("Sofá Kivik", "sofa kivik ikea", r"kivik", r"sof[aá]", r"funda|cojines solo"),
        ("Sofá cama Friheten", "friheten ikea", r"friheten", r".", r"funda"),
        ("Sillón Poäng", "poang ikea", r"po[aä]ng", r".", r"cojin|funda"),
    ],
}


def fetch(params):
    url = API + "?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=20) as r:
        return json.load(r)


def sample(keywords):
    items, params = [], {"keywords": keywords, "source": "search_box", "latitude": 40.4168, "longitude": -3.7038}
    for _ in range(PAGES):
        data = fetch(params)
        items += data["data"]["section"]["payload"]["items"]
        nxt = (data.get("meta") or {}).get("next_page")
        if not nxt:
            break
        params = {"next_page": nxt}
        time.sleep(1)
    return items


def summarise(prices):
    prices = sorted(prices)
    # Drop the obvious junk (1 € placeholders, bundles priced like a car) before the quartiles.
    med = statistics.median(prices)
    prices = [p for p in prices if 0.35 * med <= p <= 2.5 * med]
    q = statistics.quantiles(prices, n=4)
    return {"n": len(prices), "p25": round(q[0]), "median": round(q[1]), "p75": round(q[2])}


out = {}
for product, variants in VARIANTS.items():
    out[product] = []
    for name, kw, inc_a, inc_b, exc in variants:
        seen, prices = set(), []
        for it in sample(kw):
            t = it["title"].lower()
            if it["id"] in seen or (it.get("reserved") or {}).get("flag"):
                continue
            seen.add(it["id"])
            if not re.search(inc_a, t) or not re.search(inc_b, t) or re.search(exc, t) or re.search(COMMON_EXCLUDE, t):
                continue
            prices.append(it["price"]["amount"])
        stats = summarise(prices) if len(prices) >= 8 else {"n": len(prices)}
        out[product].append({"variant": name, **stats})
        print(product, name, stats, file=sys.stderr)
        time.sleep(1)

json.dump(out, open(sys.argv[1], "w"), ensure_ascii=False, indent=2)
