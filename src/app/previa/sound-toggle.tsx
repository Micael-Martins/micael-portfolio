import { Volume2, VolumeX } from 'lucide-react';
import { usePortfolioAudio } from './intro';
import './sound-toggle.css';

export default function SoundToggle({en, hint=false}:{en:number;hint?:boolean}) {
  const {audible,unsupported,toggleSound,opening}=usePortfolioAudio();
  return <button className="sound-toggle" type="button" onClick={toggleSound} disabled={unsupported}
    aria-pressed={audible} aria-label={en?'Sound effects':'Efeitos sonoros'}>
    {hint && opening && !unsupported && <span className="sound-hint" aria-hidden><i/><i/><i/><i/><i/></span>}
    {audible?<Volume2 size={18}/>:<VolumeX size={18}/>}
  </button>;
}
