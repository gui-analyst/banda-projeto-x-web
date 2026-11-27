import { useEffect } from 'react';
import { X } from 'lucide-react';
import { videoEmbed, type Video } from '@/data/site';

export default function VideoModal({ video, onClose }: { video: Video | null; onClose: () => void }) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 modal-in"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-4 mb-3">
          <h3 className="text-white text-sm md:text-lg font-bold display-font line-clamp-1">{video.title}</h3>
          <button
            onClick={onClose}
            className="shrink-0 w-10 h-10 rounded-full border border-white/30 text-white hover:bg-[#FF2E4A] hover:border-[#FF2E4A] flex items-center justify-center transition-colors"
            aria-label="Fechar vídeo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-[0_0_60px_rgba(255,46,74,0.35)]">
          <iframe
            className="w-full h-full"
            src={videoEmbed(video.id)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
