'use client';

import { useId, type ReactNode } from 'react';
import { HEROES, type HeroId } from '@/lib/heroes';

export type HeroMood = 'idle' | 'listening' | 'thinking' | 'talking' | 'away';

type ArtProps = { u: string };

/** Eyes that blink together. `lash` draws a kohl line, as worn in Marwar. */
function Eyes({ y, gap, iris, rx = 11, ry = 7.5, lash = '#1d1210', white = '#fff8ec' }: {
  y: number; gap: number; iris: string; rx?: number; ry?: number; lash?: string; white?: string;
}) {
  return (
    <g className="hero-eyes">
      {[150 - gap, 150 + gap].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={white} />
          <g className="hero-iris">
            <circle cx={x} cy={y} r={ry * 0.82} fill={iris} />
            <circle cx={x} cy={y} r={ry * 0.42} fill="#120b0a" />
            <circle cx={x - 2} cy={y - 2.4} r={1.7} fill="#fff" />
          </g>
          <path
            d={i === 0
              ? `M${x + rx} ${y + 1} Q${x} ${y - ry * 1.7} ${x - rx - 5} ${y - 2}`
              : `M${x - rx} ${y + 1} Q${x} ${y - ry * 1.7} ${x + rx + 5} ${y - 2}`}
            fill="none" stroke={lash} strokeWidth="3" strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

/** A resting smile that swaps for an open, moving mouth while talking. */
function Mouth({ y, w = 15, lip }: { y: number; w?: number; lip: string }) {
  return (
    <g>
      <path className="hero-smile" d={`M${150 - w} ${y} Q150 ${y + w * 0.75} ${150 + w} ${y}`}
        fill="none" stroke={lip} strokeWidth="4" strokeLinecap="round" />
      <g className="hero-mouth">
        <ellipse cx="150" cy={y + 4} rx={w * 0.85} ry="9" fill="#4a1218" stroke={lip} strokeWidth="3.5" />
        <path d={`M${150 - w * 0.55} ${y - 1} H${150 + w * 0.55}`} stroke="#fff4e4" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Aandhi({ u }: ArtProps) {
  return (
    <>
      <g className="hero-drift" fill="none" strokeLinecap="round" opacity=".75">
        <path d="M18 250 C70 205 60 150 120 128 S230 60 288 96" stroke="#f6b45c" strokeWidth="7" />
        <path d="M8 190 C60 176 78 104 150 78 S250 44 292 40" stroke="#c76bd0" strokeWidth="4" />
        <path d="M30 300 C96 270 214 296 292 214" stroke="#f08a24" strokeWidth="5" />
      </g>
      {/* flying odhani */}
      <path className="hero-drift" d="M196 96 C250 84 262 130 296 118 C280 160 250 158 236 204 C226 240 204 238 196 220Z" fill={`url(#${u}cloth)`} />
      <path d="M50 360 C52 292 92 264 150 262 C208 264 248 292 250 360Z" fill="#5a2a78" />
      <path d="M92 276 L150 338 L208 276 L196 266 L150 310 L104 266Z" fill="#f08a24" />
      <path d="M92 276 L150 338 L208 276" fill="none" stroke="#ffd98a" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      <path d="M130 222 h40 v40 q-20 20 -40 0Z" fill="#94552f" />
      {/* hair and face */}
      <path d="M88 168 C78 84 118 56 152 56 C200 56 224 96 212 176 C206 214 196 226 186 232 L112 230 C98 222 90 200 88 168Z" fill="#24141c" />
      <path d="M102 150 C100 104 124 88 150 88 C178 88 200 104 198 150 C196 200 176 236 150 238 C124 236 104 200 102 150Z" fill={`url(#${u}skin)`} />
      <path d="M100 146 C108 104 140 92 152 90 C132 104 120 118 100 146Z M200 146 C196 112 170 94 152 90 C172 106 186 120 200 146Z" fill="#24141c" />
      {/* wrapped scarf with bandhani dots */}
      <path d="M84 136 C84 66 126 44 156 46 C204 50 224 90 216 138 C196 96 176 84 150 84 C122 84 100 100 84 136Z" fill={`url(#${u}cloth)`} />
      {[[102, 98], [118, 76], [140, 62], [164, 62], [186, 74], [202, 98], [128, 80], [152, 74], [176, 82]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#fff0c4" />
      ))}
      {/* goggles pushed up */}
      <g stroke="#ffdf9e" strokeWidth="4" fill="#6b3f8f">
        <ellipse cx="128" cy="106" rx="17" ry="11" /><ellipse cx="172" cy="106" rx="17" ry="11" />
      </g>
      <path d="M118 103 l10 -4 M162 103 l10 -4" stroke="#f3d5ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M112 136 Q126 126 139 135 M161 135 Q174 126 188 136" fill="none" stroke="#24141c" strokeWidth="5" strokeLinecap="round" />
      <Eyes y={154} gap={25} iris="#b86a1e" />
      <path d="M150 158 q-7 22 2 24 q5 1 8 -2" fill="none" stroke="#7c4022" strokeWidth="3" strokeLinecap="round" />
      <circle cx="160" cy="178" r="3" fill="#ffd45e" />
      <path d="M108 176 l14 5 M108 185 l12 3" stroke="#f6b45c" strokeWidth="3" strokeLinecap="round" />
      <Mouth y={203} lip="#a5353f" />
    </>
  );
}

function Jantar({ u }: ArtProps) {
  return (
    <>
      {/* turning star dial */}
      <g className="hero-spin" style={{ transformOrigin: '150px 140px' }}>
        <circle cx="150" cy="140" r="122" fill="none" stroke="#d9a441" strokeWidth="4" />
        <circle cx="150" cy="140" r="106" fill="none" stroke="#d9a441" strokeWidth="1.5" strokeDasharray="3 8" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M150 14 l5 14 h-10Z" fill="#f2cf7d" transform={`rotate(${i * 30} 150 140)`} />
        ))}
        <circle cx="236" cy="54" r="9" fill="#ffe9ad" /><circle cx="52" cy="212" r="6" fill="#9db7ff" />
      </g>
      <path d="M44 360 C46 294 90 266 150 264 C210 266 254 294 256 360Z" fill="#202f73" />
      {[[80, 318], [104, 340], [210, 330], [226, 306], [92, 294], [196, 298]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 6} l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2Z`} fill="#f2cf7d" />
      ))}
      <path d="M98 160 C96 116 122 96 150 96 C178 96 204 116 202 160 C202 206 178 236 150 238 C122 236 98 206 98 160Z" fill={`url(#${u}skin)`} />
      <path d="M96 156 q-14 2 -10 20 q4 14 16 12Z M204 156 q14 2 10 20 q-4 14 -16 12Z" fill="#a9683f" />
      {/* pagri */}
      <path d="M82 128 C74 70 118 38 154 38 C200 38 228 74 218 128 C194 104 108 104 82 128Z" fill="#2c3f8f" />
      <path d="M84 122 C104 76 160 58 216 84 M92 94 C126 54 172 50 204 60 M86 128 C130 92 184 92 218 126" fill="none" stroke="#5f78d6" strokeWidth="8" strokeLinecap="round" />
      <circle cx="150" cy="84" r="17" fill="#d9a441" stroke="#fff0c0" strokeWidth="2.5" />
      <path d="M150 84 L150 70 M150 84 L160 89" stroke="#3b2808" strokeWidth="3" strokeLinecap="round" />
      <path d="M150 66 C144 46 156 34 150 18 C166 32 164 50 156 66Z" fill="#f2cf7d" />
      <path d="M110 142 Q124 130 140 141 M160 141 Q176 130 190 142" fill="none" stroke="#f5f1e8" strokeWidth="8" strokeLinecap="round" />
      <Eyes y={160} gap={25} iris="#3e5fc4" ry={7} />
      {/* brass eyepiece */}
      <circle cx="175" cy="160" r="19" fill="rgba(157,183,255,.18)" stroke="#d9a441" strokeWidth="5" />
      <path d="M194 164 C214 184 208 226 216 262" fill="none" stroke="#d9a441" strokeWidth="2.5" />
      <path d="M150 164 q-9 24 1 27 q6 1 9 -3" fill="none" stroke="#7c4022" strokeWidth="3" strokeLinecap="round" />
      {/* beard */}
      <path d="M99 178 C104 200 122 196 150 198 C178 196 196 200 201 178 C210 234 184 300 150 316 C116 300 90 234 99 178Z" fill="#f5f1e8" />
      <path d="M122 220 Q124 262 140 288 M178 220 Q176 262 160 288 M150 236 V300" fill="none" stroke="#cfc8ba" strokeWidth="3" strokeLinecap="round" />
      <Mouth y={214} w={13} lip="#a65546" />
      <path d="M150 200 C134 192 112 198 96 188 C104 214 132 214 150 204 C168 214 196 214 204 188 C188 198 166 192 150 200Z" fill="#fffdf7" />
    </>
  );
}

function Bavdi({ u }: ArtProps) {
  return (
    <>
      {/* stepwell pattern */}
      <g fill="none" stroke="#3fc6bd" strokeWidth="3" opacity=".55">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${10 + i * 22} ${60 + i * 26} h24 v26 M${290 - i * 22} ${60 + i * 26} h-24 v26`} />
        ))}
      </g>
      <path d="M48 360 C50 290 92 264 150 262 C208 264 250 290 252 360Z" fill="#0f6f78" />
      <path d="M130 222 h40 v42 q-20 20 -40 0Z" fill="#7a4526" />
      <path d="M100 270 Q150 326 200 270" fill="none" stroke="#e9eef0" strokeWidth="9" />
      {[112, 131, 150, 169, 188].map((x, i) => (
        <path key={x} d={`M${x} ${[290, 302, 306, 302, 290][i]} l7 12 -7 10 -7 -10Z`} fill="#8ff0e6" stroke="#fff" strokeWidth="1.5" />
      ))}
      {/* long hair and veil */}
      <path d="M78 300 C60 190 70 60 150 56 C230 60 240 190 222 300 C206 270 204 220 202 160 L98 160 C96 220 94 270 78 300Z" fill={`url(#${u}cloth)`} />
      <path d="M78 300 C60 190 70 60 150 56 C230 60 240 190 222 300" fill="none" stroke="#c9fff7" strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M96 170 C92 106 118 82 150 82 C182 82 208 106 204 170Z" fill="#15191f" />
      <path d="M103 154 C102 110 126 94 150 94 C174 94 198 110 197 154 C196 202 174 236 150 238 C126 236 104 202 103 154Z" fill={`url(#${u}skin)`} />
      <path d="M102 144 C112 112 136 100 150 92 C164 100 188 112 198 144 C196 104 176 88 150 88 C124 88 104 104 102 144Z" fill="#15191f" />
      {/* stepped crown */}
      <path d="M98 86 h14 v-14 h14 v-14 h14 v-14 h20 v14 h14 v14 h14 v14 h14 l-8 14 q-44 -14 -88 0Z" fill="#dfe9ea" stroke="#2f8f92" strokeWidth="3" />
      <path d="M150 52 C140 68 138 76 150 82 C162 76 160 68 150 52Z" fill="#25b3a7" />
      <path d="M150 88 v18" stroke="#dfe9ea" strokeWidth="3" /><circle cx="150" cy="113" r="7" fill="#8ff0e6" stroke="#fff" strokeWidth="2" />
      <path d="M113 138 Q126 129 139 138 M161 138 Q174 129 187 138" fill="none" stroke="#15191f" strokeWidth="4" strokeLinecap="round" />
      <Eyes y={156} gap={25} iris="#1c9c93" />
      <path d="M150 160 q-6 22 2 24 q5 1 8 -2" fill="none" stroke="#5f2f18" strokeWidth="3" strokeLinecap="round" />
      <circle cx="140" cy="182" r="8" fill="none" stroke="#e9eef0" strokeWidth="2.5" />
      <g fill="#8ff0e6"><circle cx="150" cy="222" r="2.4" /><circle cx="143" cy="219" r="1.8" /><circle cx="157" cy="219" r="1.8" /></g>
      <Mouth y={202} lip="#a33d4b" />
      {/* floating water */}
      <g className="hero-float">
        <circle cx="244" cy="244" r="28" fill={`url(#${u}orb)`} stroke="#c9fff7" strokeWidth="2" />
        <path d="M226 246 q9 -8 18 0 t18 0" fill="none" stroke="#fff" strokeWidth="2.5" />
        <circle cx="222" cy="204" r="6" fill="#8ff0e6" /><circle cx="266" cy="200" r="4" fill="#8ff0e6" />
      </g>
    </>
  );
}

function Godawan({ u }: ArtProps) {
  return (
    <>
      {/* wings */}
      {[1, -1].map((side) => (
        <g key={side} transform={side === 1 ? undefined : 'translate(300 0) scale(-1 1)'}>
          <g className="hero-wing">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M100 292 C${70 - i * 8} ${270 - i * 14} ${30 - i * 2} ${230 - i * 26} ${10 + i * 10} ${214 - i * 26} C${26 + i * 8} ${262 - i * 18} ${60 + i * 4} 306 112 316Z`}
                fill={i % 2 ? '#a96a34' : '#7d4a24'} stroke="#f0d3a4" strokeWidth="1.5" />
            ))}
          </g>
        </g>
      ))}
      <path d="M70 360 C70 300 104 274 150 272 C196 274 230 300 230 360Z" fill="#8c5529" />
      {[[100, 326], [124, 340], [150, 330], [176, 340], [200, 326], [112, 304], [188, 304]].map(([x, y]) => (
        <path key={x} d={`M${x - 10} ${y} q10 14 20 0`} fill="none" stroke="#e7bd84" strokeWidth="3" strokeLinecap="round" />
      ))}
      {/* long white neck */}
      <path d="M112 300 C120 250 112 220 104 180 L196 180 C188 220 180 250 188 300 Q150 324 112 300Z" fill="#f7f0e2" />
      <path d="M108 284 Q150 306 192 284 L194 298 Q150 322 106 298Z" fill="#1f1a1c" />
      <path d="M128 226 q6 8 0 16 M150 234 q6 8 0 16 M172 226 q-6 8 0 16" fill="none" stroke="#d8c9ac" strokeWidth="3" strokeLinecap="round" />
      {/* head, black crown and crest */}
      <path d="M92 150 C90 104 118 84 150 84 C182 84 210 104 208 150 C206 192 180 212 150 212 C120 212 94 192 92 150Z" fill={`url(#${u}skin)`} />
      <path d="M88 132 C88 80 122 62 152 62 C186 62 212 82 212 132 C190 108 110 108 88 132Z" fill="#1f1a1c" />
      <path d="M150 66 C140 44 116 38 100 44 C118 48 124 60 132 70Z M156 66 C156 40 174 26 194 28 C178 38 176 54 172 70Z" fill="#1f1a1c" />
      {/* flying cap goggles */}
      <path d="M90 122 Q150 92 210 122" fill="none" stroke="#c0392b" strokeWidth="9" />
      <circle cx="150" cy="106" r="10" fill="#ffcf5c" stroke="#7d2018" strokeWidth="3" />
      <path d="M108 136 L138 142 M192 136 L162 142" stroke="#1f1a1c" strokeWidth="5" strokeLinecap="round" />
      <Eyes y={154} gap={28} iris="#e2a11b" rx={12} ry={11} />
      {/* beak */}
      <path className="hero-beak-low" d="M130 186 Q150 214 170 186 Q150 192 130 186Z" fill="#a8752f" />
      <path d="M124 178 C134 164 166 164 176 178 C170 190 158 192 150 204 C142 192 130 190 124 178Z" fill="#e0a94e" stroke="#8a5a1d" strokeWidth="2.5" />
      <path d="M140 176 l5 2 M160 176 l-5 2" stroke="#6b4312" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Kathputli({ u }: ArtProps) {
  return (
    <>
      {/* control bar and strings */}
      <g className="hero-sway" style={{ transformOrigin: '150px 0px' }}>
        <path d="M70 22 H230 M150 8 V36" stroke="#a8682f" strokeWidth="9" strokeLinecap="round" />
        <path d="M78 26 L52 254 M222 26 L248 254 M126 24 L118 84 M174 24 L182 84" stroke="#ffd45e" strokeWidth="1.8" />
        <path d="M54 360 C56 300 96 268 150 266 C204 268 244 300 246 360Z" fill={`url(#${u}cloth)`} />
        {[70, 102, 134, 166, 198, 230].map((x, i) => (
          <path key={x} d={`M${x - 12} 360 L${x} ${318 - (i % 5 === 0 ? 0 : 14)} L${x + 12} 360Z`} fill={i % 2 ? '#ffd45e' : '#2bb58a'} />
        ))}
        {/* jointed wooden hands */}
        {[52, 248].map((x) => (
          <g key={x}>
            <circle cx={x} cy="262" r="13" fill="#c98b52" stroke="#7a4a22" strokeWidth="2.5" />
            <path d={`M${x - 8} 252 l-3 -12 M${x} 249 v-13 M${x + 8} 252 l3 -12`} stroke="#c98b52" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
        <path d="M136 226 h28 v42 h-28Z" fill="#b87a43" /><path d="M136 244 h28" stroke="#7a4a22" strokeWidth="3" />
        {/* veil, head */}
        <path d="M76 262 C62 150 84 58 150 56 C216 58 238 150 224 262 C208 246 204 214 204 160 H96 C96 214 92 246 76 262Z" fill={`url(#${u}cloth)`} />
        <path d="M76 262 C62 150 84 58 150 56 C216 58 238 150 224 262" fill="none" stroke="#ffd45e" strokeWidth="6" />
        <path d="M100 152 C100 104 124 88 150 88 C176 88 200 104 200 152 C200 204 174 236 150 238 C126 236 100 204 100 152Z" fill={`url(#${u}skin)`} stroke="#7a4a22" strokeWidth="2" />
        <path d="M112 122 q12 6 10 20 M190 126 q-10 10 -8 24 M120 214 q10 -4 14 6" fill="none" stroke="#a5683a" strokeWidth="1.8" opacity=".7" />
        <path d="M100 142 C108 106 134 94 150 90 C166 94 192 106 200 142 C198 100 176 84 150 84 C124 84 102 100 100 142Z" fill="#1b1117" />
        <path d="M150 80 v24" stroke="#ffd45e" strokeWidth="4" /><circle cx="150" cy="110" r="9" fill="#e5407f" stroke="#ffd45e" strokeWidth="3" />
        <path d="M106 134 Q124 116 142 134 M158 134 Q176 116 194 134" fill="none" stroke="#1b1117" strokeWidth="5" strokeLinecap="round" />
        <Eyes y={154} gap={26} iris="#1b1117" rx={16} ry={11} lash="#1b1117" />
        <circle cx="116" cy="186" r="11" fill="#e5407f" opacity=".55" /><circle cx="184" cy="186" r="11" fill="#e5407f" opacity=".55" />
        <path d="M150 162 v18 h7" fill="none" stroke="#7a4a22" strokeWidth="3" strokeLinecap="round" />
        <circle cx="136" cy="184" r="11" fill="none" stroke="#ffd45e" strokeWidth="3" />
        {/* carved jaw */}
        <path d="M130 194 V234 M170 194 V234" stroke="#7a4a22" strokeWidth="2.5" />
        <Mouth y={204} w={14} lip="#c01f3d" />
        <g fill="#ffd45e">{[94, 206].map((x) => <path key={x} d={`M${x} 178 l9 14 -9 16 -9 -16Z`} />)}</g>
      </g>
    </>
  );
}

function Bhakhar({ u }: ArtProps) {
  return (
    <>
      <g className="hero-float" fill="#b85c3a">
        <path d="M34 120 l16 -10 14 12 -8 16 -18 -2Z" /><path d="M254 92 l14 -6 10 12 -10 12 -14 -4Z" /><path d="M262 172 l9 -4 7 8 -7 8 -9 -3Z" />
      </g>
      {/* boulder shoulders */}
      <path d="M10 360 L18 284 L56 240 L104 232 L196 232 L246 242 L284 286 L292 360Z" fill={`url(#${u}rock)`} />
      <path d="M18 284 L70 292 L56 240 M284 286 L232 294 L246 242 M70 292 L62 360 M232 294 L240 360" fill="none" stroke="#7a3520" strokeWidth="4" strokeLinejoin="round" />
      {/* glowing carved window in the chest */}
      <path d="M112 360 V306 Q112 294 122 290 Q134 286 150 268 Q166 286 178 290 Q188 294 188 306 V360Z" fill="#7a3520" />
      <path className="hero-glow" d="M122 360 V310 Q124 300 134 296 Q144 290 150 282 Q156 290 166 296 Q176 300 178 310 V360Z" fill="#ffc861" />
      <path d="M136 296 V360 M150 284 V360 M164 296 V360 M122 324 H178 M122 344 H178" stroke="#7a3520" strokeWidth="4" />
      {/* head of layered stone */}
      <path d="M82 214 L74 142 L94 82 L138 58 L186 64 L218 98 L226 150 L214 216 L178 248 L120 246Z" fill={`url(#${u}rock)`} />
      <path d="M94 82 L132 98 L138 58 M186 64 L178 100 L218 98 M132 98 L178 100 M74 142 L100 128 L132 98 M226 150 L200 128 L178 100" fill="none" stroke="#94462b" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M94 82 L132 98 L178 100 L186 64 L138 58Z" fill="#f0a077" opacity=".55" />
      <path d="M88 196 l18 6 -6 18 M210 188 l-16 10 8 18" fill="none" stroke="#94462b" strokeWidth="3" />
      {/* carved flowers, brow */}
      {[112, 188].map((x) => (
        <g key={x} fill="#94462b"><circle cx={x} cy="116" r="3" /><circle cx={x - 6} cy="116" r="2.4" /><circle cx={x + 6} cy="116" r="2.4" /><circle cx={x} cy="110" r="2.4" /><circle cx={x} cy="122" r="2.4" /></g>
      ))}
      <path d="M98 146 L142 138 L144 150 L100 158Z M202 146 L158 138 L156 150 L200 158Z" fill="#94462b" />
      <Eyes y={166} gap={27} iris="#ffb52e" rx={12} ry={8} lash="#5f2817" white="#3d1a10" />
      <path d="M142 162 L136 190 L164 190 L158 162Z" fill="#dd8259" stroke="#94462b" strokeWidth="3" strokeLinejoin="round" />
      {/* great stone moustache */}
      <Mouth y={214} w={18} lip="#7a3520" />
      <path d="M150 196 L122 198 L92 214 L84 200 L98 212 L124 210 L150 206 L176 210 L202 212 L216 200 L208 214 L178 198Z" fill="#8a3f26" stroke="#6b2e1a" strokeWidth="2.5" strokeLinejoin="round" />
      {/* the beloved cactus */}
      <g className="hero-sway" style={{ transformOrigin: '56px 246px' }}>
        <path d="M56 246 V198 M56 224 H40 V208 M56 216 H72 V202" fill="none" stroke="#3f8f4f" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M56 240 V200 M40 218 V210 M72 212 V205" stroke="#8fd08a" strokeWidth="2" strokeDasharray="2 5" />
        <circle cx="56" cy="189" r="7" fill="#ff6f9c" /><circle cx="56" cy="189" r="3" fill="#ffe08a" />
      </g>
    </>
  );
}

const ART: Record<HeroId, (props: ArtProps) => ReactNode> = {
  aandhi: Aandhi, jantar: Jantar, bavdi: Bavdi, godawan: Godawan, kathputli: Kathputli, bhakhar: Bhakhar,
};

const SKIN: Record<HeroId, [string, string]> = {
  aandhi: ['#c98552', '#94552f'],
  jantar: ['#d39a69', '#a9683f'],
  bavdi: ['#a9683f', '#7a4526'],
  godawan: ['#fffaf0', '#dccdb0'],
  kathputli: ['#e2ab70', '#c08047'],
  bhakhar: ['#e58d62', '#b85c3a'],
};

const CLOTH: Record<HeroId, [string, string]> = {
  aandhi: ['#ffb347', '#d9541e'],
  jantar: ['#2c3f8f', '#202f73'],
  bavdi: ['#25b3a7', '#0b4f63'],
  godawan: ['#a96a34', '#7d4a24'],
  kathputli: ['#f0508c', '#a11c5b'],
  bhakhar: ['#e58d62', '#a34a2c'],
};

export function HeroAvatar({ heroId, mood = 'idle', className }: {
  heroId: HeroId; mood?: HeroMood; className?: string;
}) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '');
  const hero = HEROES[heroId];
  const Art = ART[heroId];

  return (
    <svg viewBox="0 0 300 360" className={`hero-avatar ${className ?? ''}`} data-mood={mood}
      role="img" aria-label={`${hero.roman}, ${hero.title}`}>
      <defs>
        <radialGradient id={`${u}bg`} cx=".5" cy=".4" r=".75">
          <stop offset="0" stopColor={hero.glow} /><stop offset="1" stopColor="#120d18" />
        </radialGradient>
        <linearGradient id={`${u}skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={SKIN[heroId][0]} /><stop offset="1" stopColor={SKIN[heroId][1]} />
        </linearGradient>
        <linearGradient id={`${u}cloth`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={CLOTH[heroId][0]} /><stop offset="1" stopColor={CLOTH[heroId][1]} />
        </linearGradient>
        <linearGradient id={`${u}rock`} x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stopColor="#e58d62" /><stop offset="1" stopColor="#a34a2c" />
        </linearGradient>
        <radialGradient id={`${u}orb`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#d6fffa" /><stop offset="1" stopColor="#1594a3" />
        </radialGradient>
        <clipPath id={`${u}clip`}><rect width="300" height="360" rx="28" /></clipPath>
      </defs>
      <g clipPath={`url(#${u}clip)`}>
        <rect width="300" height="360" fill={`url(#${u}bg)`} />
        <circle className="hero-halo" cx="150" cy="150" r="118" fill={hero.color} opacity=".16" />
        <g className="hero-body"><Art u={u} /></g>
      </g>
      <rect x="2" y="2" width="296" height="356" rx="27" fill="none" stroke={hero.color} strokeWidth="4" opacity=".8" />
    </svg>
  );
}
