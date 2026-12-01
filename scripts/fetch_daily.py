import json
import os
from datetime import datetime, timezone
import requests
from dotenv import load_dotenv

load_dotenv()

CLIENT_ID = os.getenv("SPOTIFY_CLIENT_ID")
CLIENT_SECRET = os.getenv("SPOTIFY_CLIENT_SECRET")
REFRESH_TOKEN = os.getenv("SPOTIFY_REFRESH_TOKEN")


def get_access_token() -> str:
    res = requests.post(
        "https://accounts.spotify.com/api/token",
        data={
            "grant_type": "refresh_token",
            "refresh_token": REFRESH_TOKEN,
        },
        auth=(CLIENT_ID, CLIENT_SECRET),
        timeout=15,
    )
    res.raise_for_status()
    return res.json()["access_token"]


def fetch_spotify_data(token: str) -> dict:
    headers = {"Authorization": f"Bearer {token}"}

    top_tracks_res = requests.get(
        "https://api.spotify.com/v1/me/top/tracks",
        headers=headers,
        params={"time_range": "short_term", "limit": 20},
        timeout=15,
    )
    top_tracks_res.raise_for_status()
    top_tracks = top_tracks_res.json()

    top_artists_res = requests.get(
        "https://api.spotify.com/v1/me/top/artists",
        headers=headers,
        params={"time_range": "short_term", "limit": 20},
        timeout=15,
    )
    top_artists_res.raise_for_status()
    top_artists = top_artists_res.json()

    recent_res = requests.get(
        "https://api.spotify.com/v1/me/player/recently-played",
        headers=headers,
        params={"limit": 50},
        timeout=15,
    )
    recent_res.raise_for_status()
    recent = recent_res.json()

    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    return {
        "date": today,
        "top_tracks": [
            {
                "rank": idx + 1,
                "id": t["id"],
                "name": t["name"],
                "artists": [a["name"] for a in t["artists"]],
                "album_image": t["album"]["images"][0]["url"] if t["album"]["images"] else None,
            }
            for idx, t in enumerate(top_tracks.get("items", []))
        ],
        "top_artists": [
            {
                "rank": idx + 1,
                "id": a["id"],
                "name": a["name"],
                "genres": a.get("genres", []),
                "image": a["images"][0]["url"] if a["images"] else None,
            }
            for idx, a in enumerate(top_artists.get("items", []))
        ],
        "recently_played": [
            {
                "played_at": item["played_at"],
                "id": item["track"]["id"],
                "name": item["track"]["name"],
                "artists": [a["name"] for a in item["track"]["artists"]],
            }
            for item in recent.get("items", [])
        ],
    }


if __name__ == "__main__":
    token = get_access_token()
    snapshot = fetch_spotify_data(token)
    os.makedirs("data", exist_ok=True)

    daily_file = f"data/{snapshot['date']}.json"
    with open(daily_file, "w", encoding="utf-8") as f:
        json.dump(snapshot, f, ensure_ascii=False, indent=2)

    with open("data/latest.json", "w", encoding="utf-8") as f:
        json.dump(snapshot, f, ensure_ascii=False, indent=2)

    dates = sorted(
        [
            fn.replace(".json", "")
            for fn in os.listdir("data")
            if fn.endswith(".json") and fn not in ("latest.json", "index.json")
        ],
        reverse=True,
    )
    with open("data/index.json", "w", encoding="utf-8") as f:
        json.dump({"dates": dates}, f, ensure_ascii=False, indent=2)

    print(f"Aggiornati {daily_file}, latest.json e index.json")