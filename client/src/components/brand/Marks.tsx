import { cn } from '@/lib/utils';
import {
  LOGO_H_RED,
  LOGO_H_VIEWBOX,
  LOGO_H_WHITE,
  LOGO_STACK_DARK,
  LOGO_STACK_RED,
  LOGO_STACK_VIEWBOX,
  LOGO_STACK_WHITE,
  X_PATH,
  X_TRIANGLES,
  X_VIEWBOX,
} from './paths';

const RED = '#EE3F3E';
const WHITE = '#F5F5F5';

type MarkProps = { className?: string; title?: string; style?: React.CSSProperties };

/** Símbolo X oficial (com as linhas de velocidade e os triângulos). */
export function XMark({
  className,
  title,
  style,
  triangles = true,
  mono = false,
}: MarkProps & { triangles?: boolean; mono?: boolean }) {
  return (
    <svg
      viewBox={X_VIEWBOX}
      className={className}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path d={X_PATH} fill={mono ? 'currentColor' : RED} />
      {triangles && <path d={X_TRIANGLES} fill={mono ? 'currentColor' : WHITE} />}
    </svg>
  );
}

/** Logo horizontal oficial: PROJETO ▸X◂ */
export function LogoHorizontal({ className, style }: MarkProps) {
  return (
    <svg viewBox={LOGO_H_VIEWBOX} className={cn('w-auto', className)} style={style} role="img" aria-label="Projeto X" focusable="false">
      <path d={LOGO_H_RED} fill={RED} />
      <path d={LOGO_H_WHITE} fill={WHITE} />
    </svg>
  );
}

/** Logo empilhado oficial (PROJETO sobre o X). */
export function LogoStacked({ className, style }: MarkProps) {
  return (
    <svg viewBox={LOGO_STACK_VIEWBOX} className={cn('w-auto', className)} style={style} role="img" aria-label="Projeto X" focusable="false">
      <path d={LOGO_STACK_DARK} fill="#201E1E" />
      <path d={LOGO_STACK_RED} fill={RED} />
      <path d={LOGO_STACK_WHITE} fill={WHITE} />
    </svg>
  );
}

/** X "pincelado" simples, como os X coloridos da roupa do mascote. */
export function BrushX({ className, style }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor" focusable="false">
      <path d="M16.004 3C8.837 3 3.004 8.832 3.004 16c0 2.29.6 4.528 1.74 6.5L3 29l6.68-1.71A12.95 12.95 0 0 0 16.004 29C23.17 29 29 23.168 29 16S23.17 3 16.004 3Zm0 23.6c-1.95 0-3.86-.53-5.53-1.53l-.4-.24-3.96 1.02 1.06-3.86-.26-.41A10.56 10.56 0 0 1 5.4 16c0-5.85 4.76-10.6 10.6-10.6 5.85 0 10.6 4.75 10.6 10.6 0 5.85-4.75 10.6-10.6 10.6Zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor" focusable="false">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
    </svg>
  );
}
