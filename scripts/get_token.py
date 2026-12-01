import os
import urllib.parse
import requests
from dotenv import load_dotenv

load_dotenv()

CLIENT_ID = os.getenv("SPOTIFY_CLIENT_ID")
CLIENT_SECRET = os.getenv("SPOTIFY_CLIENT_SECRET")
REDIRECT_URI = os.getenv("SPOTIFY_REDIRECT_URI")
SCOPES = "user-top-read user-read-recently-played"

if not CLIENT_ID or not CLIENT_SECRET or not REDIRECT_URI:
    raise ValueError("Assicurati che SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET e SPOTIFY_REDIRECT_URI siano nel file .env")

auth_url = "https://accounts.spotify.com/authorize?" + urllib.parse.urlencode({
    "client_id": CLIENT_ID,
    "response_type": "code",
    "redirect_uri": REDIRECT_URI,
    "scope": SCOPES,
})

print("1. Apri questo link nel browser e autorizza l'app:\n")
print(auth_url)
print("\n2. Dopo l'autorizzazione verrai reindirizzato a http://127.0.0.1:8888/callback?code=...")
redirected_url = input("Incolla qui l'URL completo dalla barra del browser: ").strip()

parsed = urllib.parse.urlparse(redirected_url)
code = urllib.parse.parse_qs(parsed.query).get("code", [None])[0]

if not code:
    raise ValueError("Codice non trovato nell'URL incollato.")

response = requests.post(
    "https://accounts.spotify.com/api/token",
    data={
        "grant_type": "authorization_code",
        "code": code,
        "redirect_uri": REDIRECT_URI,
    },
    auth=(CLIENT_ID, CLIENT_SECRET),
    timeout=15,
)
response.raise_for_status()
tokens = response.json()

print("\nSALVA QUESTO REFRESH_TOKEN NEL TUO FILE .env E NEI GITHUB SECRETS:")
print(tokens["refresh_token"])