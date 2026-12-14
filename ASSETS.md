# Asset sources and licences

| What | Files | Source | Licence |
|---|---|---|---|
| 3D retro objects (phone, radio, TV, desktop computer, floppy disk, videocassette, joystick, wastebasket, file folder, envelope, sparkles) | `public/retro/*.webp` (non `-anim`) | Microsoft Fluent Emoji, 3D style: https://github.com/microsoft/fluentui-emoji | MIT, © Microsoft Corporation |
| Animated cat, alien monster, rocket, robot, musical notes | `public/retro/*-anim.webp` | Microsoft Fluent Emoji Animated: https://github.com/microsoft/fluentui-emoji-animated | MIT, © Microsoft Corporation |
| Cloud time-lapse behind pricing | `public/sky/clouds-*.mp4` (fetched at build by `scripts/fetch-sky.mjs`) | Mixkit, "Clouds moving in a blue sky, time-lapse" (clip 7016): https://mixkit.co/free-stock-video/clouds-moving-in-a-blue-sky-time-lapse-7016/ | Mixkit Stock Video Free License (free for commercial use, no attribution required) |
| Phone and radio tunes, TV static | `src/components/site/toys/chiptune.ts` | Generated in the browser with the Web Audio API | Pixorra's own |
| Meadow (grass) in pricing | `src/components/site/SkyScene.tsx` | Generated SVG | Pixorra's own |

Images were resized and converted to WebP. Nothing on the site is copied from heyclicky.com; it is only used as a style reference.

The full MIT licence for the Fluent Emoji images is in `public/retro/LICENSE-fluent-emoji.txt`.
