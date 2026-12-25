#!/usr/bin/env bash
# Futbol Ustası: yanındaki firestore.rules dosyasını Firebase projesine (futbolustasi) yayınlar.
# Yalnız Firestore güvenlik kurallarını değiştirir. Google Cloud Shell'de, proje sahibinin hesabıyla çalışır.
set -euo pipefail
export PROJE="${PROJE:-futbolustasi}" KAYNAK="${KAYNAK:-https://sakaryadangundem.github.io/futbol-ustasi/firebase/firestore.rules}"
echo "Google izin sorarsa Authorize'a bas."
JETON="$(gcloud auth print-access-token)" || { echo "OLMADI: Google izni alınamadı. Komutu yeniden çalıştırıp Authorize'a bas."; exit 1; }
export JETON
python3 - <<'P'
import json, os, sys, urllib.error, urllib.request
proje, api = os.environ['PROJE'], os.environ.get('API', 'https://firebaserules.googleapis.com/v1')
kural = urllib.request.urlopen(os.environ['KAYNAK']).read().decode('utf-8')
if not kural.startswith("rules_version = '2';"):
    sys.exit('OLMADI: kural dosyası indirilemedi, bir dakika sonra yeniden dene.')

def iste(yol, govde, yontem='POST'):
    r = urllib.request.Request(f'{api}/projects/{proje}/{yol}', json.dumps(govde).encode(), method=yontem, headers={
        'Authorization': 'Bearer ' + os.environ['JETON'], 'Content-Type': 'application/json', 'x-goog-user-project': proje})
    return json.load(urllib.request.urlopen(r))

try:
    yeni = iste('rulesets', {'source': {'files': [{'name': 'firestore.rules', 'content': kural}]}})['name']
    surum = {'name': f'projects/{proje}/releases/cloud.firestore', 'rulesetName': yeni}
    try:
        iste('releases', surum)
    except urllib.error.HTTPError as e:
        if e.code != 409:  # 409: daha önce kural yayınlanmış, yenisiyle değiştirilir
            raise
        iste('releases/cloud.firestore', {'release': surum}, 'PATCH')
except urllib.error.HTTPError as e:
    sys.exit(f'OLMADI ({e.code}): ' + e.read().decode('utf-8', 'replace')[:700])
print('TAMAM: kurallar yayınlandı. Bu pencereyi kapatabilirsin.')
P
