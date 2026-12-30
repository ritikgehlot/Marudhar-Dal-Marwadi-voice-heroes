'use client';

import { Loader2, Phone } from 'lucide-react';
import { HeroAvatar } from './HeroAvatar';
import { ModelSelect } from './ModelSelect';
import { ThinkingLevelChoice } from './ThinkingLevelChoice';
import { HEROES, HERO_LIST, type HeroId } from '@/lib/heroes';
import {
  MODEL_OPTIONS,
  supportsThinkingLevel,
  type SupportedModel,
  type ThinkingLevel,
} from '@/lib/gemini-live-models';

type HeroPickerProps = {
  heroId: HeroId;
  onHeroChange: (id: HeroId) => void;
  isLoading: boolean;
  error: string | null;
  onStart: () => void;
  model: SupportedModel;
  onModelChange: (model: SupportedModel) => void;
  thinkingLevel: ThinkingLevel | undefined;
  onThinkingLevelChange: (level: ThinkingLevel | undefined) => void;
};

export function HeroPicker({
  heroId, onHeroChange, isLoading, error, onStart,
  model, onModelChange, thinkingLevel, onThinkingLevelChange,
}: HeroPickerProps) {
  const hero = HEROES[heroId];

  return (
    <div className="h-full w-full overflow-y-auto bg-[#120d18] text-left text-[#fbf1e2]">
      <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center gap-6 px-5 pb-20 pt-6 md:px-8">
        <header>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">मरुधर दल</h1>
          <p className="mt-1 text-base text-[#cdbfae]">
            खम्मा घणी, कमांडर सा! Your team is ready. Who do you want to call?
          </p>
        </header>

        <section className="grid items-center gap-6 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-10" aria-live="polite">
          <HeroAvatar key={heroId} heroId={heroId} mood={isLoading ? 'thinking' : 'idle'}
            className="mx-auto w-52 animate-fade-up md:w-full" />
          <div>
            <h2 className="text-4xl font-bold leading-tight" style={{ color: hero.color }}>
              {hero.name} <span className="text-2xl font-medium text-[#fbf1e2]">{hero.roman}</span>
            </h2>
            <p className="mt-1 text-lg font-medium">{hero.title}</p>
            <p className="mt-3 max-w-prose text-[#cdbfae]">{hero.power}. {hero.about}</p>
            <p className="mt-4 text-sm text-[#cdbfae]">Try saying</p>
            <p className="text-lg">“{hero.tryLine}”</p>

            <button
              type="button" onClick={onStart} disabled={isLoading}
              className="mt-5 inline-flex h-12 items-center gap-2 rounded-full px-7 text-base font-semibold text-[#1a1016] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-70"
              style={{ backgroundColor: hero.color }}
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Phone className="h-5 w-5" />}
              {isLoading ? `Calling ${hero.roman}...` : `Call ${hero.roman}`}
            </button>
            {error && <p role="alert" className="mt-3 text-sm text-[#ff9a8a]">{error}</p>}

            <details className="mt-4 max-w-sm text-sm text-[#cdbfae]">
              <summary className="cursor-pointer">Voice settings</summary>
              <ModelSelect label="Model" options={MODEL_OPTIONS} value={model} onChange={onModelChange} disabled={isLoading} />
              {supportsThinkingLevel(model) && (
                <ThinkingLevelChoice thinkingLevel={thinkingLevel} onThinkingLevelChange={onThinkingLevelChange} disabled={isLoading} />
              )}
            </details>
          </div>
        </section>

        <HeroStrip activeId={heroId} onSelect={onHeroChange} disabled={isLoading} />
      </div>
    </div>
  );
}

/** The six-hero row, used before a call to choose and during one to switch. */
export function HeroStrip({ activeId, onSelect, disabled, compact = false }: {
  activeId: HeroId; onSelect: (id: HeroId) => void; disabled: boolean; compact?: boolean;
}) {
  return (
    <div role="group" aria-label="Marudhar Dal team"
      className={compact ? 'flex flex-wrap justify-center gap-2' : 'grid grid-cols-3 gap-3 sm:grid-cols-6'}>
      {HERO_LIST.map((hero) => {
        const active = hero.id === activeId;
        return (
          <button
            key={hero.id} type="button" aria-pressed={active}
            aria-label={`${compact ? 'Switch to' : 'Choose'} ${hero.roman}, ${hero.title}`}
            disabled={disabled} onClick={() => onSelect(hero.id)}
            className={`group rounded-2xl p-1.5 text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:cursor-wait ${
              active ? 'bg-white/15' : 'opacity-75 hover:bg-white/10 hover:opacity-100'
            } ${compact ? 'w-[4.25rem]' : ''}`}
          >
            <HeroAvatar heroId={hero.id} className="w-full" />
            <span className={`mt-1 block truncate font-medium ${compact ? 'text-xs' : 'text-base'}`}>{hero.name}</span>
          </button>
        );
      })}
    </div>
  );
}
