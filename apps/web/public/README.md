# Brand assets

Drop the two Easely logo files here. `components/logo.tsx` reads both, and
`app/layout.tsx` uses the mark as the favicon and the lockup as the social
preview image.

| File | What it is | Notes |
| --- | --- | --- |
| `easely-logo.png` | Full horizontal lockup — cart icon + "easely" + "Build. Manage. Grow." | Trim the surrounding whitespace before saving, otherwise it renders small in the header. Roughly 4:1, around 640×160. |
| `easely-mark.png` | Square, cart icon only | Used for the favicon and the dashboard sidebar. Around 256×256, transparent background preferred. |

Transparent PNGs are preferred so the mark sits correctly on both the light
header and the dashboard sidebar. SVG works too — update the paths in
`components/logo.tsx` if you use it.
