# Builds research/copy/<name>.json from the captures: head meta as given, page text split into blocks, word for word.
import json, os

ROOT = '/Users/mmazurok/Projects/versalo-landing/part-1-landing/research'
CAP = os.path.join(ROOT, 'captures')
OUT = os.path.join(ROOT, 'copy')

# Each block starts at the first line, after the previous block's start, that equals `line`
# (and whose next line starts with `next`, when given). Labels are ours; the text is not.
SITES = {
    'transcy': {
        'name': 'Transcy', 'url': 'https://transcy.io/',
        'blocks': [
            ('header', 'Solutions'),
            ('hero', 'Hola'),
            ('feature_tabs', 'All you need to localize and expand globally'),
            ('recognition', 'Recognized by global leading experts'),
            ('segments', 'EXPLORE SOLUTIONS'),
            ('quote_and_counter', 'This translation app is truly outstanding — feature-rich, fully functional, and capable of real-time automatic translation across multiple languages and countries.'),
            ('translation_features', 'TRANSLATION FEATURES'),
            ('currency_converter', 'CURRENCY CONVERTER'),
            ('switcher', 'LANGUAGE & CURRENCY SWITCHER'),
            ('integrations', 'INTEGRATIONS'),
            ('customer_stories', 'Customer Stories'),
            ('partners', 'Powered by industry leaders'),
            ('reviews', 'Loved by merchants worldwide'),
            ('stats', '250K+'),
            ('blog', 'What’s new at Transcy'),
            ('experts', 'Backed by experts who build top Shopify eCommerce solutions'),
            ('final_cta', 'Ready to go global?'),
            ('footer', 'About'),
        ],
    },
    'weglot': {
        'name': 'Weglot', 'url': 'https://www.weglot.com/',
        'blocks': [
            ('cookie_banner_overlay', 'Cookies'),
            ('header', 'English'),
            ('hero', 'AI website translation that runs itself'),
            ('logo_strip', '111,368+ global brands rely on Weglot to translate their websites'),
            ('feature_platforms', 'Works with any website. Live in minutes.'),
            ('feature_ai_quality', 'AI translation that actually sounds like your brand'),
            ('feature_seo', 'Win search in every language, on every platform'),
            ('feature_workflow', 'A smarter workflow that pretty much runs itself'),
            ('integrations', '+ See all integrations'),
            ('testimonials', 'Businesses like yours recommend Weglot'),
            ('languages', 'Time to open your website to the world'),
            ('resources', 'Learn the best practices to thrive with your multilingual website'),
            ('news', 'What’s new at Weglot'),
            ('final_cta', 'Good things come to those who wait. International traffic doesn’t.'),
            ('footer', 'Product'),
            ('footer_enterprise', ('Weglot for Enterprise', 'Discover a powerful')),
            ('footer_newsletter', 'Subscribe to our newsletter'),
            ('footer_legal', 'Weglot © 2026, Translation as a service.'),
        ],
    },
    'langshop': {
        'name': 'LangShop', 'url': 'https://langshop.io/',
        'blocks': [
            ('header', 'GO TO MAIN CONTENT'),
            ('hero', 'Langshop Home'),
            ('value_props', 'Tailored to Your Business Size'),
            ('features', 'We Help You Expand Globally With Ease'),
            ('demos', 'Interactive Demos'),
            ('integrations', 'Integrates Seamlessly With Other Shopify Apps'),
            ('reviews', 'Merchants Love Us'),
            ('resources', 'Explore More'),
            ('support', 'Get superior support 24/7/365'),
            ('faq', 'Frequently Asked Questions'),
            ('final_cta', 'Start Translating For Free, 14-day Free Trial Available!'),
            ('footer', 'RESOURCES'),
            ('cookie_banner_overlay', 'This website, along with other third-party services, collects personal information and uses cookies or similar technologies for technical purposes. With your consent, these may also be used to enhance your experience, conduct marketing activities, and perform measurement analytics.'),
        ],
    },
}


def lines_of(path):
    # keep each line as given, minus trailing whitespace; drop lines that hold only whitespace
    return [l.rstrip() for l in open(path, encoding='utf-8').read().split('\n') if l.strip()]


def meta_of(path):
    m = json.load(open(path, encoding='utf-8'))
    out = {'title': m['title'], 'lang': m['lang'], 'description': None, 'canonical': [], 'open_graph': {}, 'twitter': {}}
    for t in m['tags']:
        key = t.get('property') or t.get('name')
        if t.get('tag') == 'link' and t.get('rel') == 'canonical':
            out['canonical'].append(t['href'])
        elif key == 'description':
            out['description'] = t['content']
        elif key and key.startswith('og:'):
            out['open_graph'][key] = t['content']
        elif key and key.startswith('twitter:'):
            out['twitter'][key] = t['content']
    return out


os.makedirs(OUT, exist_ok=True)
for slug, site in SITES.items():
    lines = lines_of(os.path.join(CAP, slug, 'desktop-text.txt'))
    starts, pos = [], -1
    for label, marker in site['blocks']:
        line, nxt = (marker if isinstance(marker, tuple) else (marker, None))
        found = next((i for i in range(pos + 1, len(lines))
                      if lines[i] == line and (nxt is None or (i + 1 < len(lines) and lines[i + 1].startswith(nxt)))), None)
        assert found is not None, f'{slug}: marker not found: {label}'
        starts.append(found)
        pos = found
    assert starts[0] == 0, f'{slug}: text before the first block'
    blocks = []
    for n, (label, _) in enumerate(site['blocks']):
        end = starts[n + 1] if n + 1 < len(starts) else len(lines)
        blocks.append({'block': label, 'lines': lines[starts[n]:end]})
    # check: the blocks hold every line once, in the order of the page
    assert [l for b in blocks for l in b['lines']] == lines, f'{slug}: lines lost or reordered'

    meta = meta_of(os.path.join(CAP, slug, 'meta.json'))
    record = {
        'competitor': site['name'],
        'url': site['url'],
        'captured': '2026-12-09',
        'viewport': 'desktop 1440 × 900',
        'text_source': 'page text after scripts run, in page order; block labels are ours, the text is word for word',
        'meta': meta,
        'blocks': blocks,
    }
    if not meta['open_graph'] and not meta['twitter']:
        record['notes'] = ['The page has no Open Graph or Twitter tags.']
    with open(os.path.join(OUT, f'{slug}.json'), 'w', encoding='utf-8') as f:
        json.dump(record, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print(slug, len(lines), 'lines,', len(blocks), 'blocks:', ', '.join(f"{b['block']}={len(b['lines'])}" for b in blocks))
