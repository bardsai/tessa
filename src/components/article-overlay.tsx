import { useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import type { Article } from '../data/articles';

interface Props {
  article: Article;
  onClose: () => void;
}

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const ArticleOverlay = ({ article, onClose }: Props) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isClosing  = useRef(false);

  /* ── Entrance animation ── */
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline();
    tl.fromTo(overlayRef.current,
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 0.65, ease: 'expo.inOut' }
    ).fromTo(contentRef.current,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
      '-=0.25'
    );
  }, []);

  /* ── Exit animation, then unmount ── */
  const handleClose = useCallback(() => {
    if (isClosing.current) return;
    isClosing.current = true;
    if (prefersReducedMotion()) { onClose(); return; }

    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(contentRef.current, { y: -20, opacity: 0, duration: 0.25, ease: 'power3.in' })
      .to(overlayRef.current, { clipPath: 'inset(0% 0 100% 0)', duration: 0.55, ease: 'expo.inOut' }, '-=0.05');
  }, [onClose]);

  /* ── Scroll lock + Escape key ── */
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [handleClose]);

  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] bg-ink overflow-hidden"
      style={{ clipPath: 'inset(100% 0 0 0)' }}
    >
      {/* Sticky header bar */}
      <div className="sticky top-0 z-10 border-b border-bone/8 px-8 md:px-14 py-4 flex items-center justify-between backdrop-blur-md bg-ink/90">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-widest text-bone-dim uppercase">{article.num}</span>
          <span className="w-px h-3 bg-bone/20" />
          <span className="font-mono text-[10px] tracking-widest text-bone-dim uppercase">Dispatches</span>
        </div>

        <button
          onClick={handleClose}
          className="flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-bone-dim hover:text-bone transition-colors duration-200"
          aria-label="Close article"
        >
          <span className="hidden sm:inline">Close</span>
          <CloseIcon />
        </button>
      </div>

      {/* Scrollable content */}
      <div ref={contentRef} className="h-[calc(100vh-57px)] overflow-y-auto">
        <div className="max-w-2xl mx-auto px-8 md:px-14 pt-14 pb-24">

          {/* Article meta */}
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] tracking-widest uppercase text-bone-dim border border-bone/15 px-3 py-1">
              {article.tag}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-bone-dim">{article.readTime}</span>
          </div>

          {/* Title */}
          <h1
            className="font-display font-black leading-[0.92] tracking-[-0.02em] mb-10"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
          >
            {article.title}
          </h1>

          {/* Horizontal rule */}
          <div className="h-px bg-bone mb-10" style={{ opacity: 0.1 }} />

          {/* Body */}
          <div className="space-y-6">
            {article.body.map((para, i) => (
              <p
                key={i}
                className="font-editorial leading-relaxed text-bone-dim"
                style={{ fontSize: 'clamp(16px, 1.6vw, 19px)' }}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-bone/8 flex items-center justify-between">
            <div>
              <div className="font-display font-black text-[16px]">Tessa</div>
              <div className="font-mono text-[11px] text-bone-dim mt-0.5">@Tessara_C · Ghostwriter</div>
            </div>
            <button
              onClick={handleClose}
              className="font-mono text-[11px] tracking-widest uppercase text-bone-dim hover:text-bone transition-colors duration-200 flex items-center gap-2"
            >
              ← Back to Dispatches
            </button>
          </div>

        </div>
      </div>
    </div>,
    document.body
  );
};

export default ArticleOverlay;
