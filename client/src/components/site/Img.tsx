import { imageSet, type ImageKey } from '@/data/site';

type ImgProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> & {
  name: ImageKey;
  /** Versão para celular (até 767px), ex.: foto vertical. */
  mobile?: ImageKey;
  /** Imagem principal da tela (carrega antes de tudo). */
  priority?: boolean;
};

/** Foto responsiva: o navegador escolhe o tamanho certo para a tela. */
export default function Img({ name, mobile, priority = false, sizes = '100vw', alt = '', ...rest }: ImgProps) {
  const s = imageSet(name);
  const img = (
    <img
      src={s.src}
      srcSet={s.srcSet}
      sizes={sizes}
      width={s.width}
      height={s.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      {...rest}
    />
  );
  if (!mobile) return img;
  const m = imageSet(mobile);
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={m.srcSet} sizes={sizes} width={m.width} height={m.height} />
      {img}
    </picture>
  );
}
