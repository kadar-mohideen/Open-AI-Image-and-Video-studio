<p align="center">
  <img src="docs/media/banner.jpg" alt="Open AI Image and Video Studio, with four frames generated in the app" width="100%">
</p>

<h1 align="center">Open AI Image and Video Studio</h1>

<p align="center">
  <b>AI images and videos made on my own PC, with no API key and no paid credits.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Electron-33-47848F?logo=electron&logoColor=white" alt="Electron 33">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite 5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/NVIDIA-RTX_3060_12GB-76B900?logo=nvidia&logoColor=white" alt="NVIDIA RTX 3060 12 GB">
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="MIT License">
</p>

<p align="center">
  <a href="#made-with-this-app">Results</a> ·
  <a href="#the-models">Models</a> ·
  <a href="#what-i-went-through">What I went through</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#installation">Installation</a>
</p>

This is a desktop app that runs image and video models directly on a home graphics card. It is a modified version of [Open-Generative-AI](https://github.com/Anil-matcha/Open-Generative-AI) by Anil-matcha and contributors (MIT license). My work was getting local video to run well on a 12 GB card, and fixing what broke on the way.

"Open" in the name refers to open source. This is an independent project and is not connected with OpenAI.

| 6 image models | 4 video models | About 98 GB | 3 min 30 s |
| :---: | :---: | :---: | :---: |
| in the built-in local list | connected through Wan2GP | of model files on my PC | for a 10-second clip with sound |

## Made with this app

Everything here was generated on an RTX 3060 with 12 GB of video memory and 16 GB of RAM.

### Videos

Click a preview to open the full clip. The previews are silent. The LTX-2 clips have sound.

<table>
  <tr>
    <td width="50%"><a href="docs/media/railway-platform.mp4"><img src="docs/media/railway-platform.webp" alt="A woman in a green coat walks along a foggy railway platform at night" width="100%"></a></td>
    <td width="50%"><a href="docs/media/golden-retriever.mp4"><img src="docs/media/golden-retriever.webp" alt="A golden retriever runs through a meadow at sunset" width="100%"></a></td>
  </tr>
  <tr>
    <td><b>Horror film scene</b><br>LTX-2, picture to video, 241 frames, 3 min 30 s</td>
    <td><b>Golden retriever</b><br>LTX-2, text to video, 241 frames. My first finished video</td>
  </tr>
  <tr>
    <td><a href="docs/media/city-walk.mp4"><img src="docs/media/city-walk.webp" alt="A man in sandals walks across a city square at sunrise" width="100%"></a></td>
    <td><a href="docs/media/foggy-train.mp4"><img src="docs/media/foggy-train.webp" alt="A woman in a red scarf stands by the track as a train approaches in fog" width="100%"></a></td>
  </tr>
  <tr>
    <td><b>Footwear commercial</b><br>LTX-2, text to video, 241 frames with 2K upscale, 3 min 30 s</td>
    <td><b>Train in the fog</b><br>Wan 2.1 1.3B, text to video, 81 frames, 9 min 15 s</td>
  </tr>
</table>

<details>
<summary><b>Show the prompts</b></summary>

**Horror film scene**

> Mira, a woman in her mid-20s, shoulder-length straight dark hair, dark green knee-length wool winter coat, plain red scarf, small black handbag on her left shoulder. Abandoned railway platform at night, wet concrete, rusted steel pillars, flickering fluorescent tubes, low fog, one stationary train with dark windows on the right side of frame. Wide eye-level shot, 35mm lens. [...] Slow dolly in. Cold blue and muted green, deep shadows, film grain.

**Golden retriever**

> A beautiful golden retriever running through a lush green meadow during golden hour. The camera smoothly tracks the dog as it runs through the grass. [...] One continuous shot.

**Footwear commercial**

> Cinematic footwear commercial, photorealistic, shot on 35mm film. [...] Low camera at knee height tracks sideways with him at the same speed, full body in side view, both feet clearly visible, each step landing naturally on the paving. [...] Sound of steady footsteps on stone and soft morning street ambience, no speech, no music.

**Train in the fog**

> Photorealistic film still, medium close shot from the waist up. A young woman with straight shoulder-length dark hair, dark green wool coat and red scarf, standing on a foggy railway platform at night beside an old train. [...] She slowly turns her eyes to the left as the camera moves closer. Fog drifts.

`[...]` marks shortened text. Clips are compressed for GitHub, and the sound level is raised. The opening of the horror scene is trimmed.

</details>

### Images

<table>
  <tr>
    <td width="33%"><img src="docs/media/platform-z-image.jpg" alt="Woman on a railway platform beside a train at night" width="100%"></td>
    <td width="33%"><img src="docs/media/mountain-realistic-vision.jpg" alt="Snowy mountains at sunrise" width="100%"></td>
    <td width="33%"><img src="docs/media/cat-dreamshaper.jpg" alt="Black and white cat with yellow eyes" width="100%"></td>
  </tr>
  <tr>
    <td><b>Z-Image Turbo</b><br>1024 × 1024, 8 steps</td>
    <td><b>Realistic Vision v5.1</b><br>512 × 512, 25 steps</td>
    <td><b>Dreamshaper 8</b><br>512 × 512, 20 steps</td>
  </tr>
  <tr>
    <td><img src="docs/media/character-z-image.jpg" alt="Character reference of Mira in a green coat and red scarf" width="100%"></td>
    <td><img src="docs/media/station-realistic-vision.jpg" alt="Empty foggy railway station at night" width="100%"></td>
    <td><img src="docs/media/start-picture.jpg" alt="Woman in a green coat between railway tracks" width="100%"></td>
  </tr>
  <tr>
    <td><b>Z-Image Turbo</b><br>Character reference</td>
    <td><b>Realistic Vision v5.1</b><br>Location reference</td>
    <td><b>Realistic Vision v5.1</b><br>Start picture for a video</td>
  </tr>
</table>

## The models

Sizes are the real files on my disk, in GB. "Used" means I have finished results from that model.

### 6 image models

These run through stable-diffusion.cpp, which the app installs for you.

| Model | Best for | Default steps | Size | Status on my PC |
| --- | --- | :---: | ---: | --- |
| **Z-Image Turbo** | Photorealistic scenes, the best results I got | 8 | 3.9 GB + 2.9 GB shared files | ✅ Used |
| **Realistic Vision v5.1** | People and places | 25 | 2.1 GB | ✅ Used |
| **Dreamshaper 8** | Artistic and mixed styles | 20 | 2.1 GB | ✅ Used |
| **SDXL Base 1.0** | Larger, detailed images | 30 | 6.9 GB | 📦 Installed |
| **Anything v5** | Anime and illustration | 20 | 2.1 GB | 📦 Installed |
| **Z-Image Base** | More detail, slower | 50 | about 3.5 GB + shared files | ⬇️ Available, not downloaded |

The shared files are the Qwen3-4B text encoder and the FLUX VAE. Both Z-Image models use them.

### 4 video models

These run through [Wan2GP](https://github.com/deepbeepmeep/Wan2GP), a separate Python program.

| Model | Type | Output | Sound | Size | Status on my PC |
| --- | --- | --- | :---: | ---: | --- |
| **LTX-2.3 Distilled (22B)** | Text or picture to video | 720p, optional 2K upscale, 24 fps | Yes | 42 GB | ✅ Used, my main model |
| **Wan 2.1 (1.3B)** | Text to video | 480p, 16 fps | No | 2.9 GB + shared files | ✅ Used |
| **Wan 2.2 Fast (5B)** | Text or picture to video | 720p | No | 8.7 GB + shared files | 📦 Downloaded, no finished clip yet |
| **Wan 2.2 (14B)** | Text or picture to video | 480p | No | 14.9 GB so far | ⏸️ Partly downloaded, heavy for 16 GB of RAM |

The Wan models share a 6.7 GB text encoder. The app also lists Flux.1 Dev, Qwen Image, Hunyuan Video 1.5 and the experimental LTX-2 Two Pictures, which I have not finished setting up.

### Why LTX-2 needs 42 GB

The main model file is only about half of the download.

| Part | Job | Size |
| --- | --- | ---: |
| Diffusion model (int8) | Creates the video | 19.5 GB |
| Gemma 3 12B text encoder | Reads the prompt | 13.2 GB |
| Text connector and projection | Links the prompt to the video model | 6.3 GB |
| Video VAE and upscalers | Turns the result into full-size frames | 2.7 GB |
| Audio VAE and vocoder | Creates the sound | 0.4 GB |
| **Total** | | **42.1 GB** |

All complete model files together take **about 98 GB**: 78 GB for video and 20 GB for images. Wan2GP's Python environment adds about 9 GB.

### Measured speed

Times are from Wan2GP's own logs on my RTX 3060 12 GB.

| Model | Frames | Clip length | Time |
| --- | ---: | ---: | ---: |
| LTX-2 | 49 | 2 s | 1 min 46 s |
| LTX-2 | 121 | 5 s | 2 min 12 s |
| LTX-2 | 137 | 5.7 s | 2 min 25 s |
| LTX-2 | 241 | 10 s | 3 min 20 s to 3 min 42 s |
| Wan 2.1 1.3B | 81 | 5 s | 9 min 15 s to 9 min 30 s |

The very first LTX-2 run took 33 min 43 s because it also downloaded model files.

## What I went through

I started with an open source app and one goal: a short horror film scene, made fully on my own PC. I used Claude as an AI assistant to study the code and write the fixes. I ran the app, tested the results and reported what was wrong.

```mermaid
flowchart TB
  subgraph S1["1. Getting started"]
    direction LR
    A["Study the project<br/>Two apps in one repository"] --> B["First image<br/>Dreamshaper 8 draws a cat"] --> C["Wan 2.2 14B<br/>Stopped early"] --> D["First video<br/>LTX-2, golden retriever"]
  end
  subgraph S2["2. Fixing what broke"]
    direction LR
    E["My picture<br/>is ignored"] --> F["Send it as<br/>the first frame"] --> G["Wrong shape, quiet sound,<br/>blurry faces"] --> H["Add warnings<br/>and louder sound"]
  end
  subgraph S3["3. Better results"]
    direction LR
    I["LTX-2 becomes<br/>the default"] --> J["10-second clips<br/>with sound"] --> K["2K upscale"]
  end
  S1 --> S2 --> S3
```

### The bug that taught me the most

I gave the app a picture of a woman on a railway platform. It gave me back a different woman in a café.

<table>
  <tr>
    <td width="30%"><img src="docs/media/start-picture.jpg" alt="The start picture" width="100%"></td>
    <td width="40%"><img src="docs/media/picture-ignored.webp" alt="Before the fix: an unrelated scene in a cafe" width="100%"></td>
    <td width="30%"><img src="docs/media/picture-fixed.webp" alt="After the fix: the video starts from the picture" width="100%"></td>
  </tr>
  <tr>
    <td><b>My picture</b></td>
    <td><b>Before the fix</b><br>The picture is ignored</td>
    <td><b>After the fix</b><br>The video starts from it</td>
  </tr>
</table>

The app sent the picture to Wan2GP but never told it to use it. One missing setting, `image_prompt_type`, meant that only the text was used.

### Problems and solutions

| Problem | What was really happening | Result |
| --- | --- | --- |
| Downloads seemed to start again every day | Each model has its own files, and I kept trying new models | Large downloads now show a warning first |
| Progress stayed at 2% after 30 GB | The number was fixed in the code | The false percentage is gone |
| The **Advanced** button did nothing | It had no click action | It opens frames, steps, seed, negative prompt and 2K |
| My picture was ignored | The setting that turns it on was never sent | The picture is now the first frame |
| Videos came out square | The video copies the shape of the start picture | The app warns when the shapes do not match |
| Videos seemed silent | The sound was there, but very quiet | Quiet clips are made louder automatically |
| The first seconds showed a grey studio | The start picture had a grey background | Put the person in the scene before making the video |
| Faces blur in motion | Small faces have too little detail for the model | Not solved. A larger face and slow movement help |

### What I learned

- Check which model is selected before clicking **Generate**. One click can start a 30 GB download.
- A picture for a video is the first frame, not a loose reference.
- Upscaling to 2K makes the picture larger. It does not repair a bad face.
- On 16 GB of RAM, a fast distilled model is more useful than a larger one that hardly runs.

## Features

| Works locally, no key needed | What it does |
| --- | --- |
| Text to image | Makes pictures with the image models above |
| Text to video | Describe a scene and get a clip |
| Picture to video | Your picture becomes the first frame |
| Video settings | Frames, steps, seed, negative prompt and 2K upscale |
| Checks before a run | Warns about large downloads, wrong picture shape and small pictures |
| Model manager | Download, check and remove image models in **Settings → Local Models** |

**Experimental:** LTX-2 Two Pictures keeps a background and 1 to 4 people or objects from separate pictures. The interface is tested, but the full model has not been run on real hardware.

**Needs a paid Muapi.ai key:** API mode, Cinema Studio, Lip Sync and the separate web version. These come from the original project, and I do not use them.

### What this version adds

- LTX-2 picture to video, LTX-2 Two Pictures and Wan 2.2 5B Fast in the local list
- LTX-2 as the default local video model
- A working settings panel for local video
- Warnings before large downloads and unsuitable pictures
- Detection of models that are only partly downloaded
- Louder sound for clips that are saved very quietly
- Local images saved to disk together with their settings
- A fix for errors when the image history becomes full
- Tests for the new video and sound code

Everything else was written by the original authors.

## Screenshots

| Image Studio | Video Studio |
| --- | --- |
| ![Image Studio](docs/screenshots/image-studio.png) | ![Video Studio](docs/screenshots/video-studio.png) |

## Technology stack

| Technology | Version | Role |
| --- | --- | --- |
| Electron | 33.4.11 | Desktop window, access to files and local programs |
| Vite | 5.4.21 | Builds the desktop screens |
| JavaScript | ES modules and CommonJS | Desktop screens and main process, without a UI framework |
| Tailwind CSS | 3.4.19 | Styling |
| PostCSS and Autoprefixer | 8.5.12 and 10.5.0 | CSS processing |
| Node.js test runner | Built into Node.js | Automated tests |
| electron-builder | 25.1.8 | Installers |
| ESLint | 9.39.4 | Code checks |
| Next.js | 15.5.15 | Optional web version |
| React | 19.2.5 | Optional web version |

Wan2GP is a separate Python program that you install yourself. There is no database.

## Architecture

```mermaid
flowchart LR
  A[Studio screens<br/>src] -->|window.localAI| B[Bridge<br/>electron/preload.js]
  B -->|IPC| C[Main process<br/>electron/lib]
  C -->|starts wgp.py| D[Wan2GP<br/>video]
  C -->|starts sd-cli| E[stable-diffusion.cpp<br/>images]
  D --> F[Graphics card]
  E --> F
  D --> G[(Files on disk)]
  E --> G
  A -.->|optional, needs a key| H[Muapi.ai]
```

### What happens when you generate a video

```mermaid
sequenceDiagram
  actor You
  participant Studio as Video Studio
  participant Main as Main process
  participant Wan as Wan2GP
  participant GPU as Graphics card
  You->>Studio: Prompt, picture, settings
  Studio->>Studio: Check model, picture shape and size
  Studio->>Main: Generate
  Main->>Main: Write settings.json
  Main->>Wan: Start wgp.py --process
  Wan->>GPU: Create frames and sound
  Wan-->>Main: Progress
  Main-->>Studio: Show progress
  Wan->>Main: Finished MP4
  Main->>Main: Raise the sound if it is too quiet
  Main->>Studio: Show the video
```

## Project structure

```
├── electron/              Desktop main process
│   ├── main.js            Opens the window
│   ├── preload.js         Safe bridge between screens and main process
│   └── lib/               Local image and video engines
├── src/                   Desktop screens
│   ├── main.js            First script, switches between studios
│   ├── components/        Image, Video, Settings and other screens
│   └── lib/               Model lists, languages, API client
├── tests/                 Automated tests
├── packages/
│   ├── studio/            Shared code, used by the desktop and web versions
│   └── ...                Add-ons for the web version
├── app/, components/,     Optional web version (Next.js)
│   lib/, messages/
├── public/                Images
├── scripts/, build/       Packaging helpers
├── docs/                  Pictures and clips for this README
├── setup.ps1, start.ps1   Windows helper scripts
└── package.json           Commands and packages
```

## Prerequisites

| Requirement | Notes |
| --- | --- |
| Windows 10 or 11, 64-bit | Used for development. The original project also supports macOS and Linux |
| [Node.js](https://nodejs.org/) | Tested with versions 22 and 26. npm is included |
| [Git](https://git-scm.com/) | To download the project |
| [Visual C++ Redistributable](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) | For the local image engine |
| [Wan2GP](https://github.com/deepbeepmeep/Wan2GP) | For local video. Follow its own Windows instructions |
| NVIDIA graphics card | For local video. Developed on an RTX 3060 with 12 GB and 16 GB of system memory |
| Free disk space | About 45 GB for LTX-2 alone. About 110 GB for the full set I use, with Wan2GP |

## Installation

Run these commands in PowerShell:

```powershell
git clone https://github.com/kadar-mohideen/Open-AI-Image-and-Video-studio.git
cd Open-AI-Image-and-Video-studio
npm install
npm run electron:dev
```

No `.env` file is needed. The app opens in its own window, not in a browser.

## Run it from VS Code

1. Choose **File → Open Folder** and select the project folder.
2. Choose **Terminal → New Terminal**.
3. The first time only, run `npm install`.
4. Start the app:

   ```powershell
   npm run electron:dev
   ```

5. To stop it, close the app window. If the terminal is still busy, click in it and press **Ctrl + C**.

This command first builds the screens into `dist/`, then opens the Electron window. The desktop app uses no web address or port.

## Make your first video

1. Open **Settings → Local Models**.
2. Under **Wan2GP**, choose your Wan2GP folder. If its Python is not in a folder named `venv`, enter the path to `python.exe` as well.
3. Click **Save**, then **Check**.
4. Open **Video** and click **API** so that it changes to **Local**.
5. Choose **LTX-2 Distilled**, describe your scene and click **Generate**.

The first run downloads about 42 GB of model files. After that, a 121-frame clip (about 5 seconds) took a little over 2 minutes on an RTX 3060 12 GB.

Generated files are stored in `%APPDATA%\open-generative-ai\local-ai`. Videos are in `wan2gp\runs` and images from the built-in engine are in `outputs`.

## Environment variables

All are optional. Do not put real keys in files that you commit.

| Variable | Purpose | Required | Example |
| --- | --- | --- | --- |
| `OPEN_GENERATIVE_AI_LOCAL_AI_DIR` | Stores local models and results in another folder | No | `D:\ai-models` |
| `OPEN_GENERATIVE_AI_SD_CLI` | Uses your own stable-diffusion.cpp program instead of the downloaded one | No | `D:\tools\sd-cli.exe` |
| `UPLOAD_PROXY_ALLOWED_HOSTS` | Web version only: extra hosts allowed for uploads | No | `uploads.example.com` |
| `MUAPI_KEY` | Only for the live check in `scripts/test_minimax_provider.js` | No | `your_key_here` |

## Commands

| Command | What it does |
| --- | --- |
| `npm run electron:dev` | Builds the screens and opens the desktop app |
| `npm run vite:build` | Builds only the desktop screens |
| `npm test` | Runs the automated tests |
| `npm run lint` | Checks the code style |
| `npm run electron:build:win` | Makes a Windows installer in `release/` |
| `npm run dev` | Starts the optional web version at `http://localhost:3000` |
| `npm run build` and `npm run start` | Builds and starts the web version for production |

There is no separate formatting command.

## Deployment

The desktop app is not hosted online. Local video needs a graphics card, Wan2GP and large model files, which free web hosts do not provide. People can run it by following [Installation](#installation), or you can build an installer with `npm run electron:build:win`.

The optional web version can run on a Node.js host or with the included `Dockerfile`. It has no local generation, and every visitor needs their own Muapi.ai key. Update Next.js to a current security release before putting it online.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| The app asks for an API key | Click **API** next to the model name so that it says **Local** |
| `Electron failed to install correctly` | Run `npm rebuild electron --foreground-scripts`, then start again |
| `npm` is not recognized | Install Node.js, then close and reopen VS Code |
| PowerShell blocks a script | Use the `npm` commands above, or run `powershell -ExecutionPolicy Bypass -File .\start.ps1` |
| `Python not found` in Local Models | Enter the full path to the `python.exe` that Wan2GP uses |
| `wgp.py not found` | Choose the main Wan2GP folder, the one that contains `wgp.py` |
| The video has the wrong shape | It copies the shape of the start picture. Use a 16:9 picture for a 16:9 video |
| Faces look blurry | Use a larger start picture with the face closer to the camera |
| The image engine does not start | Open **Settings → Local Models** and click **Repair Engine** |

## Possible improvements

These are ideas, not existing features.

- Open in Local mode when no API key is saved
- Local versions of Cinema Studio and Lip Sync
- Use a reference picture in the local Image Studio
- Longer videos made from several clips

## Credits and license

- Original project: [Open-Generative-AI](https://github.com/Anil-matcha/Open-Generative-AI) by Anil-matcha and contributors
- Add-ons: [Vibe-Workflow](https://github.com/SamurAIGPT/Vibe-Workflow), [Open-Poe-AI](https://github.com/Anil-matcha/Open-Poe-AI) and [Open-AI-Design-Agent](https://github.com/Anil-matcha/Open-AI-Design-Agent)
- Local engines: [Wan2GP](https://github.com/deepbeepmeep/Wan2GP) and [stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp)
- Changes in this version: Kadar Mohideen J

The code is released under the [MIT License](LICENSE). The original copyright notice is kept, as that license requires. Wan2GP and the AI models are not included here and have their own licenses, so check those before you use them commercially.
