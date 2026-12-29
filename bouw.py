"""Voegt src/* samen tot index.html en zet de vertalingen, lettertypen en logo's erin."""
import base64, json, pathlib
hier = pathlib.Path(__file__).parent


def data(pad, soort):
    return f'data:{soort};base64,' + base64.b64encode((hier / 'assets' / pad).read_bytes()).decode()


LETTERS = (('Anton', 'anton', '400', ''), ('Archivo', 'archivo', '900', 'font-stretch:125%;'), ('Kalam', 'kalam', '700', ''),
           ('Oswald', 'oswald', '500 700', ''), ('Pirata One', 'pirataone', '400', ''), ('Special Elite', 'specialelite', '400', ''))
letters = '\n'.join(f"@font-face{{font-family:'{naam}';font-weight:{dikte};{extra}src:url({data(f'fonts/{bestand}.woff2', 'font/woff2')}) format('woff2')}}"
                    for naam, bestand, dikte, extra in LETTERS)
talen = {p.stem: json.loads(p.read_text(encoding='utf-8')) for p in sorted((hier / 'talen').glob('*.json'))}

uit = ''.join(p.read_text(encoding='utf-8') for p in sorted((hier / 'src').iterdir()))
for sleutel, waarde in (('TALEN', json.dumps(talen, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')), ('LETTERS', letters),
                        ('NGNG_WIT', data('ngng-wit.png', 'image/png')), ('NGNG_KLEUR', data('ngng-kleur.png', 'image/png'))):
    uit = uit.replace(f'@@{sleutel}@@', waarde)
(hier / 'index.html').write_text(uit, encoding='utf-8', newline='\n')
print(len(uit), 'tekens')
