import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { videoEmbed, type Video } from '@/data/site';
import { useDialog } from '@/components/site/a11y';
import { EASE } from '@/components/site/motion';

function Modal({ video, onClose }: { video: Video; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useDialog(ref, onClose);

  return createPortal(
    <motion.div
      ref={ref}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-xl md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="relative w-full max-w-6xl"
        onClick={(e) => e.stopPropagation()}
        initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          reduce
            ? { opacity: 0, transition: { duration: 0.2 } }
            : { opacity: 0, y: 24, scale: 0.98, transition: { duration: 0.25, ease: EASE } }
        }
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="display line-clamp-1 text-xl md:text-3xl">{video.title}</p>
          <button type="button" autoFocus onClick={onClose} className="icon-btn shrink-0" aria-label="Fechar vídeo">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_0_120px_-20px_rgba(238,63,62,0.55)] ring-1 ring-white/10">
          <iframe
            className="h-full w-full"
            src={videoEmbed(video.id)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export default function VideoModal({ video, onClose }: { video: Video | null; onClose: () => void }) {
  return <AnimatePresence>{video && <Modal key={video.id} video={video} onClose={onClose} />}</AnimatePresence>;
}
