type Props = { className?: string; animated?: boolean; id?: string };
export function BrandMark({ className = '', animated = false, id = 'brand' }: Props) {
  return <svg className={className} viewBox="175 105 255 260" role="img" aria-labelledby={`${id}-title`} fill="currentColor">
    <title id={`${id}-title`}>Assinatura MI</title>
    <path className={animated ? 'mi-draw-m' : ''} d="M203 337 V133 C203 119 219 113 229 124 L297 213 Q304 222 311 213 L379 124 C389 113 405 119 405 133 V136 Q405 141 401 144 L379 161 Q376 163 373 167 L313 250 Q304 262 295 250 L237 172 Q233 167 233 174 V337 Q233 344 226 344 H210 Q203 344 203 337Z" />
    <path className={animated ? 'mi-draw-i' : ''} d="M375 180 Q375 174 382 169 L391 163 C398 158 405 162 405 170 V337 Q405 344 398 344 H382 Q375 344 375 337Z" />
    {animated && <path className="mi-trail" d="M420 160V344" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
  </svg>;
}
