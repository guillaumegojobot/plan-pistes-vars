# Plan des pistes Vars – Risoul

Carte interactive avec GPS. La position reste sur le téléphone, sauf si on la partage avec un groupe.

Données © contributeurs OpenStreetMap (ODbL), via Overture Maps. Relief : Terrain Tiles (AWS). Plan non officiel : vérifier les ouvertures auprès de la station.

## Groupe

« Groupe » permet de voir la position de ses proches. La clé du groupe est dans le lien d'invitation (`#g=…`) : toute personne qui l'a voit les positions. Elles sont chiffrées sur le téléphone (AES-GCM) puis relayées par des serveurs MQTT publics (HiveMQ, EMQX), qui ne peuvent pas les lire, et expirent après 6 heures.

`mqtt.min.js` : MQTT.js 5.18.1, licence MIT.

`barlow-*.woff2` : police Barlow, © The Barlow Project Authors, licence SIL Open Font License 1.1 (https://openfontlicense.org).
