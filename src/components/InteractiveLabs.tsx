import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { LabType } from '../types/curriculum';

interface InteractiveLabProps {
  labType: LabType;
  disabled: boolean;
  onValidChange: (isValid: boolean) => void;
}

export function InteractiveLab({
  labType,
  disabled,
  onValidChange
}: InteractiveLabProps) {
  switch (labType) {
    case 'maillard':
      return <MaillardLab disabled={disabled} onValidChange={onValidChange} />;
    case 'lpf-filter':
      return <LpfFilterLab disabled={disabled} onValidChange={onValidChange} />;
    case 'albedo-climate':
      return <AlbedoClimateLab disabled={disabled} onValidChange={onValidChange} />;
    case 'css-flexbox':
      return <CssFlexboxLab disabled={disabled} onValidChange={onValidChange} />;
    case 'catalan-apostrophe':
      return <CatalanApostropheLab disabled={disabled} onValidChange={onValidChange} />;
  }
}

/* 1. MAILLARD THERMAL LAB (Cuina Intermèdia) */
function MaillardLab({
  disabled,
  onValidChange
}: {
  disabled: boolean;
  onValidChange: (v: boolean) => void;
}) {
  const [temp, setTemp] = useState(95);
  const [humidity, setHumidity] = useState(70);

  const effectiveSurfaceTemp = humidity > 35 ? Math.min(temp, 102) : temp;
  const isMaillardOptimal =
    effectiveSurfaceTemp >= 145 &&
    effectiveSurfaceTemp <= 175 &&
    humidity <= 20;

  useEffect(() => {
    onValidChange(isMaillardOptimal);
  }, [isMaillardOptimal, onValidChange]);

  let regimeLabel = 'Evaporació i cocció al vapor (sense daurat)';
  let regimeTone = 'text-sky-700 bg-sky-50 border-sky-200';
  if (humidity > 20 && temp >= 140) {
    regimeLabel = 'Excés d’humitat superficial: l’aigua bloqueja els 140 °C';
    regimeTone = 'text-amber-800 bg-amber-50 border-amber-200';
  } else if (effectiveSurfaceTemp > 195) {
    regimeLabel = 'Piròlisi i carbonització: compostos amargs';
    regimeTone = 'text-rose-700 bg-rose-50 border-rose-200';
  } else if (isMaillardOptimal) {
    regimeLabel = 'Finestra òptima de Maillard: daurat i aromes torrats';
    regimeTone = 'text-emerald-800 bg-emerald-50 border-emerald-200';
  } else if (effectiveSurfaceTemp >= 120 && humidity <= 20) {
    regimeLabel = 'Escalfament previ: acosta’t als 145–175 °C';
    regimeTone = 'text-amber-800 bg-amber-50 border-amber-200';
  }

  const crustHue =
    effectiveSurfaceTemp < 130
      ? '#CBD5E1'
      : isMaillardOptimal
        ? '#B45309'
        : effectiveSurfaceTemp > 195
          ? '#1E293B'
          : '#D97706';

  return (
    <div className="grid gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-12">
      <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 md:col-span-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Estat molecular de la superfície</span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            T real: {effectiveSurfaceTemp} °C
          </span>
        </div>

        <svg
          viewBox="0 0 260 130"
          className="my-4 h-36 w-full"
          aria-label="Diagrama tèrmic de la reacció de Maillard"
        >
          <rect x="20" y="95" width="220" height="14" rx="4" fill="#334155" />
          <rect
            x="55"
            y="45"
            width="150"
            height="50"
            rx="8"
            fill="#F1F5F9"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          <rect
            x="55"
            y="83"
            width="150"
            height="12"
            rx="4"
            fill={crustHue}
          />
          {humidity > 20 && (
            <g fill="#0284C7" opacity="0.75">
              <circle cx="85" cy="30" r="4" />
              <circle cx="125" cy="22" r="5" />
              <circle cx="165" cy="32" r="4" />
              <circle cx="105" cy="18" r="3" />
              <circle cx="148" cy="26" r="3.5" />
            </g>
          )}
        </svg>

        <div className={`rounded-lg border px-3 py-2 text-xs font-medium ${regimeTone}`}>
          {regimeLabel}
        </div>
      </div>

      <div className="flex flex-col justify-center space-y-5 md:col-span-6">
        <div>
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <label htmlFor="maillard-temp">Temperatura de la paella</label>
            <span className="font-mono text-slate-900 tabular-nums">{temp} °C</span>
          </div>
          <input
            id="maillard-temp"
            type="range"
            min={80}
            max={220}
            step={5}
            value={temp}
            disabled={disabled}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="mt-2 w-full accent-blue-700"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
            <span>80 °C</span>
            <span>150 °C</span>
            <span>220 °C</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <label htmlFor="maillard-humidity">Humitat superficial del tall</label>
            <span className="font-mono text-slate-900 tabular-nums">{humidity}%</span>
          </div>
          <input
            id="maillard-humidity"
            type="range"
            min={0}
            max={100}
            step={5}
            value={humidity}
            disabled={disabled}
            onChange={(e) => setHumidity(Number(e.target.value))}
            className="mt-2 w-full accent-blue-700"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
            <span>0% (Eixut)</span>
            <span>50%</span>
            <span>100% (Mullat)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. LPF SYNTH FILTER LAB (Producció Musical) */
function LpfFilterLab({
  disabled,
  onValidChange
}: {
  disabled: boolean;
  onValidChange: (v: boolean) => void;
}) {
  const [cutoff, setCutoff] = useState(4200);
  const [resonance, setResonance] = useState(1.2);
  const [isPlaying, setIsPlaying] = useState(false);

  const isTarget = cutoff >= 400 && cutoff <= 900 && resonance >= 3.0 && resonance <= 6.0;

  useEffect(() => {
    onValidChange(isTarget);
  }, [isTarget, onValidChange]);

  const playPreviewTone = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, ctx.currentTime);
      filter.Q.setValueAtTime(resonance, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.75);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      setIsPlaying(true);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
      osc.onended = () => {
        setIsPlaying(false);
        void ctx.close();
      };
    } catch {
      setIsPlaying(false);
    }
  };

  // Compute SVG response curve on logarithmic x-axis (50 Hz to 16000 Hz)
  const minLog = Math.log10(50);
  const maxLog = Math.log10(16000);
  const cutoffNorm = (Math.log10(cutoff) - minLog) / (maxLog - minLog);
  const cx = 20 + cutoffNorm * 240;
  const peakY = Math.max(14, 58 - resonance * 4.5);

  const pathD = `M 20 58 L ${Math.max(22, cx - 28)} 58 Q ${cx - 8} ${peakY} ${cx} ${peakY} Q ${cx + 10} ${peakY} ${Math.min(260, cx + 22)} 85 L 265 118`;

  return (
    <div className="grid gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-12">
      <div className="rounded-lg border border-slate-200 bg-white p-4 md:col-span-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Corba de resposta VCF (LPF 24 dB/oct)</span>
          <button
            type="button"
            onClick={playPreviewTone}
            disabled={isPlaying}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <Volume2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            <span>{isPlaying ? 'Sonant...' : 'Escoltar nota'}</span>
          </button>
        </div>

        <svg
          viewBox="0 0 280 130"
          className="mt-3 h-36 w-full"
          aria-label="Corba de freqüència del filtre passa-baixos"
        >
          <line x1="20" y1="58" x2="265" y2="58" stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1={cx} y1="12" x2={cx} y2="118" stroke="#CBD5E1" strokeDasharray="3 3" />
          <path d={pathD} fill="none" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx={cx} cy={peakY} r="4.5" fill="#1D4ED8" />
          <text x="20" y="126" fontSize="9" fill="#64748B" fontFamily="monospace">
            50 Hz
          </text>
          <text x="125" y="126" fontSize="9" fill="#64748B" fontFamily="monospace">
            1 kHz
          </text>
          <text x="235" y="126" fontSize="9" fill="#64748B" fontFamily="monospace">
            16 kHz
          </text>
        </svg>
      </div>

      <div className="flex flex-col justify-center space-y-5 md:col-span-6">
        <div>
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <label htmlFor="lpf-cutoff">Freqüència de tall (Cutoff)</label>
            <span className="font-mono text-slate-900 tabular-nums">{cutoff} Hz</span>
          </div>
          <input
            id="lpf-cutoff"
            type="range"
            min={100}
            max={8000}
            step={50}
            value={cutoff}
            disabled={disabled}
            onChange={(e) => setCutoff(Number(e.target.value))}
            className="mt-2 w-full accent-blue-700"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
            <span>100 Hz</span>
            <span>400–900 Hz</span>
            <span>8.000 Hz</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <label htmlFor="lpf-q">Ressonància (Q)</label>
            <span className="font-mono text-slate-900 tabular-nums">{resonance.toFixed(1)}</span>
          </div>
          <input
            id="lpf-q"
            type="range"
            min={0.5}
            max={10}
            step={0.5}
            value={resonance}
            disabled={disabled}
            onChange={(e) => setResonance(Number(e.target.value))}
            className="mt-2 w-full accent-blue-700"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
            <span>0.5 (Pla)</span>
            <span>4.5 (Focalitzat)</span>
            <span>10.0 (Agut)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. PLANETARY ALBEDO & GREENHOUSE LAB (Climatologia) */
function AlbedoClimateLab({
  disabled,
  onValidChange
}: {
  disabled: boolean;
  onValidChange: (v: boolean) => void;
}) {
  const [albedo, setAlbedo] = useState(0.5);
  const [greenhouseDelta, setGreenhouseDelta] = useState(12);

  // Stefan-Boltzmann simplified planetary equilibrium
  // S0 = 1361 W/m2 -> absorbed average = (1361/4)*(1 - albedo)
  const absorbed = (1361 / 4) * (1 - albedo);
  const sigma = 5.67e-8;
  const tBareKelvin = Math.pow(absorbed / sigma, 0.25);
  const tBareC = tBareKelvin - 273.15;
  const tSurfaceC = tBareC + greenhouseDelta;

  const isBalanced = tSurfaceC >= 14.0 && tSurfaceC <= 16.0;

  useEffect(() => {
    onValidChange(isBalanced);
  }, [isBalanced, onValidChange]);

  return (
    <div className="grid gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-12">
      <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 md:col-span-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Balanç energètic calculat</span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            Absorció: {absorbed.toFixed(0)} W/m²
          </span>
        </div>

        <div className="my-4 grid grid-cols-2 gap-4 border-y border-slate-100 py-4">
          <div>
            <span className="text-xs text-slate-500">Sense atmosfera</span>
            <p className="font-mono mt-1 text-xl font-semibold text-slate-700 tabular-nums">
              {tBareC.toFixed(1)} °C
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Superfície resultant</span>
            <p
              className={`font-mono mt-1 text-2xl font-bold tabular-nums ${
                isBalanced
                  ? 'text-emerald-700'
                  : tSurfaceC < 14
                    ? 'text-sky-700'
                    : 'text-rose-700'
              }`}
            >
              {tSurfaceC > 0 ? `+${tSurfaceC.toFixed(1)}` : tSurfaceC.toFixed(1)} °C
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600">
          {isBalanced
            ? 'Equilibri actual assolit: clima temperat apte per a aigua líquida global.'
            : tSurfaceC < 14
              ? 'Planeta massa fred: redueix l’albedo (~0,30) o augmenta l’efecte hivernacle (+33 °C).'
              : 'Sobreescalfament radiatiu: augmenta l’albedo o redueix el forçament.'}
        </p>
      </div>

      <div className="flex flex-col justify-center space-y-5 md:col-span-6">
        <div>
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <label htmlFor="climate-albedo">Albedo planetària (α)</label>
            <span className="font-mono text-slate-900 tabular-nums">{albedo.toFixed(2)}</span>
          </div>
          <input
            id="climate-albedo"
            type="range"
            min={0.1}
            max={0.7}
            step={0.05}
            value={albedo}
            disabled={disabled}
            onChange={(e) => setAlbedo(Number(e.target.value))}
            className="mt-2 w-full accent-blue-700"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
            <span>0.10 (Fosc)</span>
            <span>0.30 (Terra)</span>
            <span>0.70 (Glacial)</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm font-medium text-slate-700">
            <label htmlFor="climate-geh">Efecte hivernacle atmosfèric (ΔT)</label>
            <span className="font-mono text-slate-900 tabular-nums">+{greenhouseDelta} °C</span>
          </div>
          <input
            id="climate-geh"
            type="range"
            min={0}
            max={45}
            step={1}
            value={greenhouseDelta}
            disabled={disabled}
            onChange={(e) => setGreenhouseDelta(Number(e.target.value))}
            className="mt-2 w-full accent-blue-700"
          />
          <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
            <span>0 °C (Sense GEH)</span>
            <span>+33 °C (Natural)</span>
            <span>+45 °C</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. CSS FLEXBOX ALIGNMENT LAB (Programació Integrativa) */
function CssFlexboxLab({
  disabled,
  onValidChange
}: {
  disabled: boolean;
  onValidChange: (v: boolean) => void;
}) {
  const [direction, setDirection] = useState<'row' | 'column'>('column');
  const [justify, setJustify] = useState<'flex-start' | 'center' | 'space-between'>('flex-start');
  const [align, setAlign] = useState<'flex-start' | 'center' | 'flex-end'>('flex-start');

  const isTarget =
    direction === 'row' && justify === 'space-between' && align === 'center';

  useEffect(() => {
    onValidChange(isTarget);
  }, [isTarget, onValidChange]);

  return (
    <div className="grid gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-12">
      <div className="md:col-span-6">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
          <span>Previsualització en viu del contenidor</span>
          <span className="font-mono text-slate-700">display: flex</span>
        </div>
        <div
          className="flex h-44 w-full rounded-lg border border-dashed border-slate-300 bg-white p-3 transition-all"
          style={{
            flexDirection: direction,
            justifyContent: justify,
            alignItems: align
          }}
        >
          <div className="flex h-10 w-14 items-center justify-center rounded-md bg-blue-700 font-mono text-xs font-semibold text-white">
            01
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-md bg-slate-800 font-mono text-xs font-semibold text-white">
            02
          </div>
          <div className="flex h-10 w-14 items-center justify-center rounded-md bg-blue-700 font-mono text-xs font-semibold text-white">
            03
          </div>
        </div>
      </div>

      <div className="space-y-4 md:col-span-6">
        <div>
          <span className="font-mono text-xs font-semibold text-slate-700">
            flex-direction
          </span>
          <div className="mt-1.5 flex gap-2">
            {(['row', 'column'] as const).map((val) => (
              <button
                key={val}
                type="button"
                disabled={disabled}
                onClick={() => setDirection(val)}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  direction === val
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="font-mono text-xs font-semibold text-slate-700">
            justify-content
          </span>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {(['flex-start', 'center', 'space-between'] as const).map((val) => (
              <button
                key={val}
                type="button"
                disabled={disabled}
                onClick={() => setJustify(val)}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  justify === val
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="font-mono text-xs font-semibold text-slate-700">
            align-items
          </span>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {(['flex-start', 'center', 'flex-end'] as const).map((val) => (
              <button
                key={val}
                type="button"
                disabled={disabled}
                onClick={() => setAlign(val)}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  align === val
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. CATALAN APOSTROPHE LAB (Català A1) */
const APOSTROPHE_WORDS = [
  { id: 'w1', word: 'universitat', expected: 'la', rule: 'Femení + u àtona → NO s’apostrofa' },
  { id: 'w2', word: 'illa', expected: "l'", rule: 'Femení + i tònica → SÍ s’apostrofa' },
  { id: 'w3', word: 'història', expected: 'la', rule: 'Femení + h + i àtona → NO s’apostrofa' },
  { id: 'w4', word: 'institut', expected: "l'", rule: 'Masculí + vocal → SÍ s’apostrofa sempre' }
] as const;

function CatalanApostropheLab({
  disabled,
  onValidChange
}: {
  disabled: boolean;
  onValidChange: (v: boolean) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({
    w1: 'el',
    w2: 'el',
    w3: 'el',
    w4: 'el'
  });

  const allCorrect = APOSTROPHE_WORDS.every(
    (item) => answers[item.id] === item.expected
  );

  useEffect(() => {
    onValidChange(allCorrect);
  }, [allCorrect, onValidChange]);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
      {APOSTROPHE_WORDS.map((item) => {
        const chosen = answers[item.id];
        return (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-sm font-semibold text-blue-700">
                {chosen === "l'" ? "l'" : `${chosen} `}
                <span className="font-sans text-slate-900">{item.word}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              {(['el', 'la', "l'"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={disabled}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [item.id]: opt }))
                  }
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    chosen === opt
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
