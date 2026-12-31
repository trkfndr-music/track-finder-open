# Track Finder

Find music by place, mood or genre, and keep what you like in a digital CD book.

This is a small, open source version of the search and save features in TRK FNDR, a human-curated music discovery platform. It runs entirely in the browser: no account, database or API keys.

Maintained by CJ Galvin.

## Run it

You need Node.js 20 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:8080.

## Add your own music

Edit `src/data/tracks.json`. The included artists, tracks and covers are made up.

```json
{
  "id": "11",
  "title": "Track title",
  "artist": "Artist name",
  "genre": "Hip-Hop",
  "subGenre": "Boom Bap",
  "mood": "Chill",
  "city": "Atlanta",
  "state": "Georgia",
  "artworkUrl": null,
  "youtubeUrl": "https://www.youtube.com/watch?v=...",
  "isStaffPick": false
}
```

- Moods and genres must match the lists in `src/lib/catalog.ts`. `npm test` checks this.
- For music from outside the US, put the province, state or country in `state`.
- With a `youtubeUrl`, a track gets a preview button that uses YouTube's own player.
- Only add artwork you have permission to use.

Saved tracks stay in the visitor's browser. Clearing site data removes them.

## Check your changes

```sh
npm test
npm run lint
npm run build
```

Bug reports and pull requests are welcome.

## License

The code is available under the [MIT License](LICENSE). The license does not grant any rights to the TRK FNDR name or logo. If you publish your own version, please use your own name and branding.
