import Image from 'next/image';
import { Delete, Play, Square } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { asset } from './asset';
import { usePortfolioAudio } from './intro';
import {signalSoundActivity} from './sound-activity';

const tiles = [
  ['eu', 'eu', 'I', '#ffb700'],
  ['querer', 'querer', 'want', '#45bf59'],
  ['agua', 'água', 'water', '#ff8657'],
  ['por-favor', 'por favor', 'please', '#ff6eb9'],
  ['nao', 'não', 'no', '#ff6eb9'],
  ['beber', 'beber', 'drink', '#45bf59'],
  ['leite', 'leite', 'milk', '#ff8657'],
  ['cafe', 'café', 'coffee', '#ff8657'],
] as const;

function sentence(indices: number[], en: number) {
  const words = indices.map((index, i) => {
    const word = tiles[index][1 + en];
    const prev = tiles[indices[i - 1]]?.[0];
    const subject = prev === 'eu' || (prev === 'nao' && tiles[indices[i - 2]]?.[0] === 'eu');
    if (!en && subject && index === 1) return 'quero';
    if (!en && subject && index === 5) return 'bebo';
    if (en && subject && index === 4) return "don't";
    if (en && prev === 'querer' && index === 5) return 'to drink';
    return word;
  });
  const text = words.join(' ').replace(/ (please|por favor)$/, ', $1');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function useYaddaVoice(en: number) {
  const {audible}=usePortfolioAudio();
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const voice = useRef<SpeechSynthesisUtterance | null>(null);
  function stop() {
    if (!voice.current) return;
    voice.current = null;
    window.speechSynthesis.cancel();
    setPlaying(false);
  }
  useEffect(
    () => () => {
      if (voice.current) {
        voice.current = null;
        window.speechSynthesis.cancel();
      }
    },
    [],
  );
  useEffect(()=>{
    if(!audible && voice.current) {
      voice.current=null;
      window.speechSynthesis?.cancel();
      setPlaying(false);
    }
  },[audible]);
  function speak(text: string) {
    signalSoundActivity();
    if(!audible)return;
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return setFailed(true);
    window.speechSynthesis.cancel();
    const line = new SpeechSynthesisUtterance(text);
    voice.current = line;
    line.lang = en ? 'en-US' : 'pt-BR';
    line.onerror = line.onend = (event: SpeechSynthesisEvent) => {
      if (voice.current !== line) return;
      voice.current = null;
      setPlaying(false);
      setFailed(
        event.type === 'error' &&
          !['interrupted', 'canceled'].includes((event as SpeechSynthesisErrorEvent).error),
      );
    };
    setFailed(false);
    setPlaying(true);
    window.speechSynthesis.speak(line);
  }
  return { failed, playing, speak, stop };
}

export function YaddaBoard({ en }: { en: number }) {
  const [selected, setSelected] = useState<number[]>([]);
  const reduced = useReducedMotion();
  const { speak, stop, failed, playing } = useYaddaVoice(en);
  const text = sentence(selected, en);
  function change(next: number[]) {
    stop();
    setSelected(next);
  }
  return (
    <div className="yadda-demo">
      <div className="yadda-pad">
        <h4>{en ? 'Build a sentence' : 'Monte uma frase'}</h4>
        <span>{en ? 'Try “I want water, please”.' : 'Experimente “Eu quero água, por favor”.'}</span>
        <div className="yadda-tiles">
          {tiles.map(([pic, pt, english, color], i) => (
            <motion.button
              type="button"
              key={pic}
              style={{ backgroundColor: color }}
              initial={reduced ? false : { opacity: 0, y: 18, scale: 0.85 }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { delay: i * 0.045, type: 'spring', bounce: 0.28, visualDuration: 0.35 },
              }}
              viewport={{ once: true }}
              whileHover={reduced ? undefined : { y: -5, rotate: i % 2 ? 2 : -2 }}
              whileTap={reduced ? undefined : { scale: 0.91 }}
              disabled={selected.length >= 12}
              onClick={() => change([...selected, i])}
            >
              <Image
                unoptimized
                src={asset('iphone/yadda/cards/' + pic + '.svg')}
                alt=""
                width={76}
                height={76}
              />
              {en ? english : pt}
            </motion.button>
          ))}
        </div>
      </div>
      <div className="yadda-voice" data-speaking={playing}>
        <Image unoptimized src={asset('iphone/yadda/cards/falar.svg')} alt="" width={140} height={140} />
        <output aria-live="polite">
          <motion.span
            key={text}
            initial={reduced ? false : { opacity: 0.4, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {text || (en ? 'Tap a card to start' : 'Toque em um cartão para começar')}
          </motion.span>
        </output>
        <div>
          <button type="button" disabled={!text} onClick={() => (playing ? stop() : speak(text))}>
            {playing ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            {playing ? (en ? 'Stop' : 'Parar') : en ? 'Speak' : 'Falar'}
          </button>
          <button
            type="button"
            aria-label={en ? 'Delete last word' : 'Apagar última palavra'}
            disabled={!text}
            onClick={() => change(selected.slice(0, -1))}
          >
            <Delete size={22} />
          </button>
        </div>
        {failed && (
          <span role="status">
            {en ? 'Voice unavailable on this device.' : 'Voz indisponível neste dispositivo.'}
          </span>
        )}
      </div>
    </div>
  );
}
