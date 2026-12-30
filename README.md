# मरुधर दल · Marudhar Dal

**Call a team of six desert heroes and lead them on missions, speaking Marwadi (मारवाड़ी).**

You are the Commander. Pick a hero, press Call and talk. They answer out loud in Marwadi, in their own voice and with their own personality. Need someone else? Tap another hero in the middle of the call and the mission carries on.

Built for DevFest Jodhpur 2026 with Gemini Live and the Agora Conversational AI Engine.

![The team screen, with Aandhi selected and all six heroes below](docs/images/team.png)

## Meet the team

| <img src="docs/images/heroes/aandhi.png" width="130" alt="Aandhi"> | <img src="docs/images/heroes/jantar.png" width="130" alt="Jantar"> | <img src="docs/images/heroes/bavdi.png" width="130" alt="Bavdi"> | <img src="docs/images/heroes/godawan.png" width="130" alt="Godawan"> | <img src="docs/images/heroes/kathputli.png" width="130" alt="Kathputli"> | <img src="docs/images/heroes/bhakhar.png" width="130" alt="Bhakhar"> |
|:---:|:---:|:---:|:---:|:---:|:---:|
| **आंधी**<br>Aandhi | **जंतर**<br>Jantar | **बावड़ी**<br>Bavdi | **गोडावण**<br>Godawan | **कठपुतली**<br>Kathputli | **भाखर**<br>Bhakhar |
| Storm runner | Star inventor | Stepwell guardian | Sky scout | Trick mistress | Living hill |
| Bold and impatient | Wise, fussy about details | Calm and caring | Proud and dramatic | Cheeky joker | Slow and gentle |

All six are original characters inspired by Marwar: its sandstorms, astronomy, stepwells, puppets, red sandstone, and the godawan (great Indian bustard), Rajasthan's state bird.

## A mission in two calls

**1. Ask the scout.** The Commander asks Godawan what he can see from above. He reports a dust storm rising in the north and offers to fly higher.

![Call with Godawan, with the Marwadi transcript on the left](docs/images/call-godawan.png)

**2. Switch to the planner.** The Commander taps Jantar and asks, "What did Godawan tell me? Now give me a plan." Jantar already knows about the storm, and offers to measure its speed with his brass machine.

![Call with Jantar, who continues the same mission](docs/images/call-jantar.png)

These are real calls. For the screenshots, a text-to-speech voice spoke the Commander's lines.

## What it does

- **Speaks Marwadi.** Heroes are told to stay in Marwadi even if you speak Hindi or English.
- **Six voices, six personalities.** Each hero has their own voice, greeting, strengths and weak spot.
- **Carries the mission over.** When you switch hero, the last few turns go along as a recap.
- **Avatars that react.** They blink, move and look different while listening, thinking and speaking. They are drawn in code as SVG, with no image files to load.
- **Live transcript.** Both sides of the call appear as text while you talk.
- **Recovers from busy servers.** If Agora is briefly unavailable, the app retries. If the hero still can't join, you return to the team screen with a clear message.
- **Works on phones.** The layout adapts to small screens.

<img src="docs/images/phone.png" width="260" alt="The team screen on a phone, with Bhakhar selected">

## How it grew

| Step 1: English starter | Step 2: Marwadi shopkeeper | Step 3: Hero team |
|:---:|:---:|:---:|
| <img src="docs/images/quickstart.gif" width="270" alt="Agora's starter app"> | <img src="docs/images/shop-agent.jpg" width="270" alt="The first Marwadi agent greeting the caller"> | <img src="docs/images/team.png" width="270" alt="The Marudhar Dal team screen"> |
| Agora's open-source starter: one English-speaking agent. | The workshop agent, Dhapu, takes grocery orders in Marwadi using Gemini Live 1. | Six heroes with avatars, their own voices, and switching during a call. |

## How it works

```mermaid
sequenceDiagram
    actor You as Commander
    participant App as Browser
    participant API as Next.js API
    participant Agora as Agora Conversational AI
    participant Gemini as Gemini Live 1

    You->>App: Pick a hero and press Call
    App->>API: Ask for a channel and token
    App->>API: Invite the hero
    API->>Agora: Start agent with the hero's voice and personality
    Agora->>Gemini: Open a live speech session
    Agora-->>App: Hero joins and greets you
    You->>App: Speak
    App->>Agora: Your voice
    Agora->>Gemini: Your voice
    Gemini-->>Agora: Spoken Marwadi reply
    Agora-->>App: Hero's voice and transcript
    You->>App: Tap another hero
    App->>API: Stop this hero, invite the next with a recap
```

Your voice goes straight to one speech-to-speech model, so there are no separate speech-to-text and text-to-speech steps. The Google key and the Agora certificate stay on the server.

**Built with:** Next.js 16, React 19, TypeScript, Tailwind CSS, Agora RTC and RTM, the `agora-agents` SDK, and Gemini Live 1.

### What we added to the starter

| File | What it does |
|---|---|
| [`lib/heroes.ts`](lib/heroes.ts) | The six heroes: names, voices, greetings and personalities |
| [`components/HeroAvatar.tsx`](components/HeroAvatar.tsx) | The animated avatars |
| [`components/HeroPicker.tsx`](components/HeroPicker.tsx) | The team screen and the row for switching heroes |
| [`app/api/invite-agent/route.ts`](app/api/invite-agent/route.ts) | Starts the chosen hero, passes on the recap and retries when Agora is busy |
| [`lib/agent-persona.ts`](lib/agent-persona.ts) | Dhapu the shopkeeper from step 2, used when no hero is chosen |

## Run it yourself

You need:

- [Node.js](https://nodejs.org/en/download) 22 or later, and [pnpm](https://pnpm.io/installation)
- An [Agora](https://console.agora.io/) project with Conversational AI and Signaling (RTM) turned on
- A [Google API key](https://aistudio.google.com/apikey) that can use the Gemini Live models

Clone this repository, open a terminal in its folder, and run:

```bash
pnpm install
cp .env.local.example .env.local
```

Fill in the three values in `.env.local`. Git ignores this file, so your keys stay on your computer.

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_AGORA_APP_ID` | Agora Console, in your project |
| `NEXT_AGORA_APP_CERTIFICATE` | Agora Console, in your project |
| `GOOGLE_API_KEY` | Google AI Studio |

Then start the app:

```bash
pnpm dev
```

Open [localhost:3000](http://localhost:3000), pick a hero, press **Call** and allow the microphone. Headphones help prevent echo.

### Things to say

| Hero | Try | Meaning |
|---|---|---|
| Godawan | गोडावण, ऊपर सूं कांई दीखै है? | Godawan, what can you see from up there? |
| Jantar | जंतर, आज रात रो प्लान बताओ। | Jantar, tell me tonight's plan. |
| Kathputli | कठपुतली, दुश्मन नै कीकर चकमो देवां? | Kathputli, how do we trick the enemy? |
| Bhakhar | भाखर, गाँव री रक्षा कीकर करोला? | Bhakhar, how will you protect the village? |

## Make it your own

Change a hero's `voice`, `greeting` or `personality` in [`lib/heroes.ts`](lib/heroes.ts), save, and start a new call. To add a hero, give them an entry there and draw their avatar in [`components/HeroAvatar.tsx`](components/HeroAvatar.tsx).

## Checks

```bash
pnpm run lint
pnpm run typecheck
pnpm run build
```

The starter's `pnpm run verify:api` still expects its original English agent and default model, so it fails on this version.

## Good to know

- You talk to one hero at a time.
- Keep **Gemini Live 1** selected under Voice settings. Gemini Live Duplex 1 only speaks English.
- Calls use your own Agora and Google quota.

## Credits

- Built on Agora's [agora-gemini-mllm-nextjs](https://github.com/AgoraIO-Community/agora-gemini-mllm-nextjs) starter. The files in `docs/ai` and `AGENTS.md` come from it and describe the original version.
- The shopkeeper persona comes from the [Gemini and Agora voice agents workshop](https://github.com/anandwana001/gemini-agora-voice-agents-workshop-india).

Released under the [MIT License](LICENSE).
#   M a r u d h a r - D a l - M a r w a d i - v o i c e - h e r o e s  
 