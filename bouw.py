"""Voegt src/* samen tot index.html en zet de vertalingen en logo's erin."""
import base64, json, pathlib
hier = pathlib.Path(__file__).parent
uit = ''.join(p.read_text(encoding='utf-8') for p in sorted((hier / 'src').iterdir()))
talen = {p.stem: json.loads(p.read_text(encoding='utf-8')) for p in sorted((hier / 'talen').glob('*.json'))}
uit = uit.replace('@@TALEN@@', json.dumps(talen, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
for sleutel, naam in (('NGNG_WIT', 'ngng-wit.png'), ('NGNG_KLEUR', 'ngng-kleur.png')):
    data = base64.b64encode((hier / 'assets' / naam).read_bytes()).decode()
    uit = uit.replace(f'@@{sleutel}@@', 'data:image/png;base64,' + data)
(hier / 'index.html').write_text(uit, encoding='utf-8', newline='\n')
print(len(uit), 'tekens')
