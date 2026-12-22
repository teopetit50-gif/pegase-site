"""Toute la matière de la vidéo 6, d'un coup : les douze dégradés généraux et les quatre dégradés de couleur (vente, achat, virement, livraison).
usage : python3 arts.py [numéro ...]   → kit/public/omega6/art<n>.webp"""
import sys, os
import numpy as np
from PIL import Image
from matiere import matiere
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../kit/public/omega6"); G = [6, 16, 1, 22, 14, 11, 8, 21, 15, 10, 23, 2]
I = [0, 1, 2, 3, 0, 4, 1, 3, 2]; J = [0, 1, 2, 3, 4, 1, 2, 4, 2]
C = {12: (31, "f25a22 ff8d4d ffb48c ffd9c4 f9c6d2"), 13: (32, "7b3a9a b070d0 d9a6ea f3d3ee ff9c7a"), 14: (33, "4a66ec 86a2ff b4d2ff dfe9ff ffc9ae"), 15: (34, "17a0a2 63cdc8 a6e4dc dff5ee ffcf9e"),
     # le ciel du matin, derrière l'escalier
     16: (46, "ff8f55 ffc39c ffe2d2 fbd3dc cfe3f8")}
for n in [int(x) for x in sys.argv[1:]] or range(17):
    a = matiere(G[n], 1024, 640) if n < 12 else matiere(C[n][0], 1024, 640, couleurs=J if n == 16 else I, palette=C[n][1])
    Image.fromarray((a * 255).astype(np.uint8)).save(f"{O}/art{n}.webp", quality=94, method=6)
