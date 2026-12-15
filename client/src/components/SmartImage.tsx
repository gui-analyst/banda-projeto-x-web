import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type SmartImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  /** Uma URL ou uma lista em ordem de preferência. */
  src: string | string[];
  /** Classe do quadro de reserva exibido quando nenhuma imagem carrega. */
  fallbackClassName?: string;
  /** Texto do quadro de reserva (padrão: o alt). */
  fallbackLabel?: string;
  /** Versão alternativa para telas de celular (até 767px), ex.: foto vertical. */
  mobileSrc?: string;
};

/**
 * Imagem que nunca aparece "quebrada": tenta cada fonte em ordem e, se todas
 * falharem, mostra um quadro com a identidade visual da banda.
 */
export default function SmartImage({
  src,
  alt = '',
  className,
  fallbackClassName,
  fallbackLabel,
  loading = 'lazy',
  mobileSrc,
  ...rest
}: SmartImageProps) {
  const sources = Array.isArray(src) ? src : [src];
  const key = sources.join('|');
  const [index, setIndex] = useState(0);

  useEffect(() => setIndex(0), [key]);

  // YouTube devolve uma miniatura cinza de 120px quando "maxresdefault" não
  // existe; tratamos isso como erro para cair na próxima fonte.
  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalWidth <= 120 && index < sources.length - 1) {
      setIndex((i) => i + 1);
    }
  };

  if (index >= sources.length) {
    return (
      <div
        {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
        className={cn('photo-fallback', className, fallbackClassName)}
      >
        <span className="photo-fallback-x" aria-hidden="true">X</span>
        {(fallbackLabel ?? alt) && (
          <span className="photo-fallback-label">{fallbackLabel ?? alt}</span>
        )}
      </div>
    );
  }

  const img = (
    <img
      {...rest}
      src={sources[index]}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onLoad={handleLoad}
      onError={() => setIndex((i) => i + 1)}
    />
  );

  if (mobileSrc && index === 0) {
    return (
      <picture>
        <source media="(max-width: 767px)" srcSet={mobileSrc} />
        {img}
      </picture>
    );
  }
  return img;
}
