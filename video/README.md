# Fabrikada Kim Ne Yapar?

A short animated video (2 min 7 s, 1280×720, Turkish captions, no audio) that uses animal characters to explain blue-collar and white-collar staff on a production floor, six common production-floor problems, and their solutions.

- `fabrika_ekibi.mp4`: the rendered video
- `anim.html`: the animation (SVG drawn per frame from a time value; open it in a browser and call `render(seconds)` to view any moment)
- `render.js`: renders every frame with Playwright and encodes the MP4 with ffmpeg
- `preview.js`: saves single frames as PNG, e.g. `node preview.js 20 60 115`

To re-render after editing `anim.html` (needs Node, Playwright with Chromium, and ffmpeg):

```
cd video
node render.js
```

Scene texts, durations and captions are in the `scenes` array in `anim.html`.
