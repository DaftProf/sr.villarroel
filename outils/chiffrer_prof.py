# -*- coding: utf-8 -*-
"""Chiffre les fiches de l'Espace prof (AES-GCM, clé tirée du code professeur).

Usage :  CODE_PROF='le code' python3 outils/chiffrer_prof.py [fichiers…]
Sans fichier : chiffre toutes les pages docs/Prof/*.html et *_prof.html qui ne le sont pas encore.
Pour modifier une fiche déjà chiffrée : la déchiffrer d'abord avec --dechiffrer, la modifier, puis relancer.
Le code n'est jamais écrit dans le dépôt : seul le « sel » (SITE.selProf dans contenu.js) y est.
"""
import base64, glob, hashlib, json, os, re, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MARQUE = 'data-chiffre-prof="1"'
ITER = 200000

def sel():
    s = open(os.path.join(RACINE, 'contenu.js'), encoding='utf8').read()
    return re.search(r'selProf:\s*"([A-Za-z0-9+/=]+)"', s).group(1)

def cle(code, sel_b64):
    return hashlib.pbkdf2_hmac('sha256', code.strip().lower().encode(), base64.b64decode(sel_b64), ITER, 32)

GABARIT = open(os.path.join(RACINE, 'outils', 'gabarit_prof_chiffre.html'), encoding='utf8').read()

def chiffrer(chemin, k, sel_b64):
    html = open(chemin, encoding='utf8').read()
    if MARQUE in html:
        return False
    iv = os.urandom(12)
    ct = AESGCM(k).encrypt(iv, html.encode('utf8'), None)
    m = re.search(r'<title>(.*?)</title>', html, re.S)
    titre = re.sub(r'[<>&"]', '', m.group(1).strip()) if m else 'Fiche prof'
    out = (GABARIT.replace('%%TITRE%%', titre).replace('%%SEL%%', sel_b64)
           .replace('%%IV%%', base64.b64encode(iv).decode()).replace('%%DATA%%', base64.b64encode(ct).decode()))
    open(chemin, 'w', encoding='utf8').write(out)
    return True

def dechiffrer(chemin, k):
    s = open(chemin, encoding='utf8').read()
    if MARQUE not in s:
        return False
    iv = re.search(r'data-iv="([^"]+)"', s).group(1)
    data = re.search(r'<script type="application/octet-stream" id="enc"[^>]*>([^<]*)</script>', s).group(1).strip()
    html = AESGCM(k).decrypt(base64.b64decode(iv), base64.b64decode(data), None).decode('utf8')
    open(chemin, 'w', encoding='utf8').write(html)
    return True

if __name__ == '__main__':
    code = os.environ.get('CODE_PROF')
    if not code:
        sys.exit("Indique le code : CODE_PROF='…' python3 outils/chiffrer_prof.py")
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    s64 = sel(); k = cle(code, s64)
    if not args:
        args = sorted(set(glob.glob(os.path.join(RACINE, 'docs', 'Prof', '*.html')) + glob.glob(os.path.join(RACINE, 'docs', '**', '*_prof.html'), recursive=True)))
    n = 0
    for f in args:
        if '--dechiffrer' in sys.argv:
            n += dechiffrer(f, k)
        else:
            n += chiffrer(f, k, s64)
    print(('déchiffrés' if '--dechiffrer' in sys.argv else 'chiffrés'), ':', n)
