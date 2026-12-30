# मरुधर दल · Marudhar Dal

Call a team of six desert heroes and lead them on missions by voice, in Marwadi (मारवाड़ी).

You are the Commander. Pick a hero, press **Call** and talk. They answer out loud, each with their own voice and personality. Tap another hero during the call and the mission carries on.

Made for DevFest Jodhpur 2026 with Gemini Live and Agora.

![Marudhar Dal team screen](docs/images/team.png)

## The team

| Hero | Who they are | Personality |
|---|---|---|
| आंधी (Aandhi) | Storm runner | Bold and impatient |
| जंतर (Jantar) | Star inventor | Wise and fussy |
| बावड़ी (Bavdi) | Stepwell guardian | Calm and caring |
| गोडावण (Godawan) | Sky scout | Proud and dramatic |
| कठपुतली (Kathputli) | Living puppet | Cheeky joker |
| भाखर (Bhakhar) | Living sandstone hill | Slow and gentle |

All six are original characters inspired by Marwar.

## Example mission

**1. Ask Godawan what he sees.** He reports a dust storm in the north.

![Call with Godawan](docs/images/call-godawan.png)

**2. Switch to Jantar for a plan.** He already knows about the storm.

![Call with Jantar](docs/images/call-jantar.png)

## Features

- Live voice conversation in Marwadi
- Six heroes with their own voices and animated avatars
- Switch heroes during a call without losing the story
- Live transcript of both sides
- Works on phones and computers

## How we built it

1. **English starter:** we began with Agora's open-source voice app.
2. **Marwadi shopkeeper:** we switched it to Gemini Live 1 and a Marwadi agent who takes grocery orders.
3. **Hero team:** we added six heroes, their avatars and voices, and switching during a call.

![Step 2: the first Marwadi agent](docs/images/shop-agent.jpg)

**Built with:** Next.js, React, TypeScript, Agora Conversational AI and Gemini Live 1.

## Run it

You need [Node.js 22+](https://nodejs.org/en/download), [pnpm](https://pnpm.io/installation), an [Agora project](https://console.agora.io/) with Conversational AI and Signaling turned on, and a [Google API key](https://aistudio.google.com/apikey).

1. Clone this repo and open a terminal in its folder.
2. Install the packages and create your settings file:

   ```bash
   pnpm install
   cp .env.local.example .env.local
   ```

3. Add your Agora App ID, Agora App Certificate and Google API key to `.env.local`.
4. Start the app:

   ```bash
   pnpm dev
   ```

5. Open [localhost:3000](http://localhost:3000), pick a hero and allow the microphone.

To change a hero's voice, greeting or personality, edit [`lib/heroes.ts`](lib/heroes.ts).

## Credits

Based on Agora's [starter app](https://github.com/AgoraIO-Community/agora-gemini-mllm-nextjs) and the [Gemini and Agora voice agents workshop](https://github.com/anandwana001/gemini-agora-voice-agents-workshop-india). Released under the [MIT License](LICENSE).
