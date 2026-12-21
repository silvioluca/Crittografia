"""Rigenera js/testi.js. Dalla cartella del sito: python3 strumenti/costruisci-testi.py strumenti/tappe.json"""
import json, sys
ID = {'Che cos': 'testo-definizione', 'Atbash': 'atbash', 'La scitala': 'testo-scitala', 'La scacchiera': 'polibio', 'Il cifrario di Cesare': 'testo-cesare',
      'Al-Kindi': 'testo-frequenze', 'Leon Battista': 'testo-alberti', 'Tritemio': 'tritemio', 'La griglia di Cardano': 'cardano', 'Bellaso': 'bellaso',
      'La griglia di Vigen': 'testo-vigenere', 'Maria Stuarda': 'maria-stuarda', 'Eulero': 'eulero', 'Gauss': 'gauss', 'Il cifrario Playfair': 'playfair',
      'Babbage': 'babbage-kasiski', 'La griglia girevole': 'testo-griglia', 'Il principio di Kerckhoffs': 'kerckhoffs', 'Il telegramma': 'zimmermann',
      'Vernam': 'vernam', 'La macchina Enigma': 'testo-enigma', 'Rejewski': 'rejewski', 'Turing': 'turing', 'Shannon': 'shannon', 'Diffie': 'diffie-hellman',
      'DES': 'des', 'RSA': 'rsa', 'Curve': 'curve-ellittiche', 'AES': 'aes', 'Crittografia post': 'post-quantistica'}
fuori = {}
for s in json.load(open(sys.argv[1], encoding='utf-8')):
    k = [v for p, v in ID.items() if s['titolo'].startswith(p)]
    assert len(k) == 1, s['titolo']
    fuori[k[0]] = {a: b for a, b in s.items() if b}
assert len(fuori) == len(ID), set(ID.values()) - set(fuori)
open('js/testi.js', 'w', encoding='utf-8').write('/* Generato da costruisci-testi.py. Correggere testi/tappe.json, non questo file. */\nconst TESTI = ' + json.dumps(fuori, ensure_ascii=False, indent=1) + ';\n')
