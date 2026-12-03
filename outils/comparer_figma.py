"""Capture le prototype (Chrome headless, 1x) et le compare à l'export Figma de l'accueil.

Usage :  python outils/comparer_figma.py [chemin/vers/chrome]
Sortie : .captures/cote-a-cote.png (Figma | prototype | écart x4) + écart moyen par bande de 40 px.
Besoin : Pillow (pip install pillow) et Chrome ou Chromium.

Le mode capture du prototype s'active avec #shot dans l'URL : cadre à 4 px, 9:41, sans animation.
Des écarts sont normaux : vraies données au lieu des textes provisoires, cartes voisines
différentes, police Inter hors appareils Apple, icônes d'onglets remplacées.
"""
import pathlib
import shutil
import subprocess
import sys
import tempfile

from PIL import Image, ImageChops

RACINE = pathlib.Path(__file__).resolve().parent.parent
SORTIE = RACINE / '.captures'
CANDIDATS = [
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'google-chrome', 'chromium', 'chromium-browser',
]


def trouver_chrome():
    if len(sys.argv) > 1:
        return sys.argv[1]
    for c in CANDIDATS:
        if pathlib.Path(c).exists() or shutil.which(c):
            return c
    sys.exit('Chrome introuvable : donne son chemin en argument.')


def main():
    SORTIE.mkdir(exist_ok=True)
    brut = SORTIE / 'brut.png'
    url = (RACINE / 'prototype' / 'index.html').as_uri() + '#shot'
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profil:
        subprocess.run([
            trouver_chrome(), '--headless=new', '--disable-gpu', '--hide-scrollbars',
            '--force-device-scale-factor=1', '--window-size=600,1000',
            '--virtual-time-budget=5000', '--allow-file-access-from-files',
            f'--user-data-dir={profil}', f'--screenshot={brut}', url,
        ], capture_output=True, timeout=90, check=True)
    app = Image.open(brut).convert('RGB').crop((0, 0, 438, 940))
    ref = Image.open(RACINE / 'design' / 'figma' / 'accueil.png').convert('RGB')
    ecart = ImageChops.difference(app, ref)

    planche = Image.new('RGB', (438 * 3 + 20, 940), 'white')
    planche.paste(ref, (0, 0))
    planche.paste(app, (448, 0))
    planche.paste(ecart.point(lambda v: min(255, v * 4)), (896, 0))
    planche.save(SORTIE / 'cote-a-cote.png')

    gris = ecart.convert('L')
    for y in range(0, 940, 40):
        h = gris.crop((0, y, 438, min(940, y + 40))).histogram()
        print(f'{y:4d}-{y + 40:<4d} ecart moyen {sum(i * n for i, n in enumerate(h)) / sum(h):5.1f}')
    print('Planche :', SORTIE / 'cote-a-cote.png')


if __name__ == '__main__':
    main()
