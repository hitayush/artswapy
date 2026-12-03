'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import type { CaseStudyImage, Project } from '@/types/content';
import { aoneSalesCaseStudy as story, site } from '@/content/site';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion/gsap';
import CTAButton from '@/components/primitives/CTAButton';
import ThemeToggle from '@/components/primitives/ThemeToggle.client';
import FooterClose from '@/components/sections/FooterClose/FooterClose';
import styles from './AoneSalesCaseStudy.module.css';

/* ─── Chapter metadata for shared ArtSwapy scroll chapter indicator ─── */
const CHAPTERS = [
  { id: 'hero', label: 'Hero' },
  { id: 'intro', label: 'Overview' },
  { id: 'idea', label: 'The Idea' },
  { id: 'logo', label: 'The Mark' },
  { id: 'palette', label: 'Spec Sheet' },
  { id: 'elements', label: 'Flow Graphic' },
  { id: 'touchpoints', label: 'Touchpoints' },
  { id: 'closing', label: 'Contact' }
] as const;

interface AoneSalesCaseStudyProps {
  project: Project;
  prevProject: Project;
  nextProject: Project;
  enquiryHref: string;
}

export default function AoneSalesCaseStudy({
  project,
  prevProject,
  nextProject,
  enquiryHref
}: AoneSalesCaseStudyProps) {
  const flowRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLElement>(null);

  /* ─── Shared Softtouch-style Lightbox state ─── */
  const [lightboxImage, setLightboxImage] = useState<CaseStudyImage | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  const openLightbox = useCallback((image: CaseStudyImage) => {
    setLightboxImage(image);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxImage(null);
  }, []);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (lightboxImage) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxImage]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    const onClose = () => closeLightbox();
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) closeLightbox();
    };
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('click', onClick);
    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('click', onClick);
    };
  }, [closeLightbox]);

  const handleImageKeyDown = useCallback(
    (image: CaseStudyImage) => (e: React.KeyboardEvent<HTMLImageElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(image);
      }
    },
    [openLightbox]
  );

  const hasDistinctNext =
    nextProject.id !== prevProject.id && nextProject.id !== project.id && !nextProject.comingSoon;

  useGSAP(
    () => {
      const root = flowRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        /* Scroll progress bar */
        const progressBar = progressRef.current;
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15
            }
          });
        }

        /* Chapter indicator tracking */
        const chapterEl = chapterRef.current;
        const chapterSections = root.querySelectorAll<HTMLElement>('[data-chapter]');
        if (chapterEl && chapterSections.length > 0) {
          chapterSections.forEach((sec) => {
            ScrollTrigger.create({
              trigger: sec,
              start: 'top 50%',
              end: 'bottom 50%',
              onEnter: () => chapterEl.setAttribute('data-active', sec.dataset.chapter || ''),
              onEnterBack: () => chapterEl.setAttribute('data-active', sec.dataset.chapter || '')
            });
          });
        }

        /* 1. Hero subtle settle (no opacity-0 background bleed) */
        const heroImg = root.querySelector<HTMLElement>('.cs-st-hero-img');
        if (heroImg) {
          gsap.fromTo(
            heroImg,
            { scale: 1.025 },
            {
              scale: 1,
              duration: 0.9,
              ease: 'art.soft'
            }
          );
        }

        /* 2. Editorial cards & section reveals (matches Softtouch choreography) */
        root.querySelectorAll<HTMLElement>('[data-st-card]').forEach((card) => {
          const items = card.querySelectorAll<HTMLElement>('[data-st-item]');
          const thread = card.querySelector<HTMLElement>('[data-st-thread]');
          const tl = gsap.timeline({
            defaults: { ease: 'art.out' },
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          });

          if (items.length > 0) {
            tl.fromTo(items, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.06 }, 0);
          }
          if (thread) {
            tl.fromTo(
              thread,
              { scaleX: 0, transformOrigin: 'left center' },
              { scaleX: 1, duration: 0.7, ease: 'art.inOut' },
              0.15
            );
          }
        });

        /* 3. Media panels — alternating clip-path mask reveals matching Softtouch */
        const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-st-stage]'));
        stages.forEach((stage, stageIdx) => {
          const singlePanels = Array.from(stage.querySelectorAll<HTMLElement>('[data-st-media="single"]'));
          singlePanels.forEach((panel) => {
            const fromClip =
              stageIdx % 2 === 0 ? 'inset(6% 0% 6% 0%)' : 'inset(0% 6% 0% 6%)';
            gsap.fromTo(
              panel,
              { clipPath: fromClip, y: 20, opacity: 0 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'art.out',
                scrollTrigger: {
                  trigger: stage,
                  start: 'top 88%',
                  toggleActions: 'play none none none'
                }
              }
            );
          });

          const colPanels = Array.from(stage.querySelectorAll<HTMLElement>('[data-st-media="col"]'));
          colPanels.forEach((col, i) => {
            gsap.fromTo(
              col,
              { clipPath: 'inset(8% 0% 8% 0%)', y: 18, opacity: 0 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                y: 0,
                opacity: 1,
                duration: 0.72,
                delay: i * 0.08,
                ease: 'art.out',
                scrollTrigger: {
                  trigger: stage,
                  start: 'top 88%',
                  toggleActions: 'play none none none'
                }
              }
            );
          });
        });

        const imgs = Array.from(root.querySelectorAll('img'));
        const onImgLoad = () => ScrollTrigger.refresh();
        imgs.forEach((img) => {
          if (!img.complete) img.addEventListener('load', onImgLoad, { once: true });
        });

        return () => {
          imgs.forEach((img) => img.removeEventListener('load', onImgLoad));
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const allAnimated = root.querySelectorAll(
          '.cs-st-hero-img, [data-st-media], [data-st-card], [data-st-thread], [data-st-item]'
        );
        gsap.set(allAnimated, { clearProps: 'all' });
      });

      return () => mm.revert();
    },
    { scope: flowRef }
  );

  const renderClickableImage = (
    image: CaseStudyImage,
    className: string,
    eager = false
  ) => (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className={`${className} cs-st-clickable-img`}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      onClick={() => openLightbox(image)}
      onKeyDown={handleImageKeyDown(image)}
      role="button"
      tabIndex={0}
    />
  );

  return (
    <div ref={flowRef} className={`cs-softtouch-flow ${styles.aoneFlow}`}>
      {/* ═══ Scroll Progress Bar ═══ */}
      <div
        ref={progressRef}
        className="cs-st-progress-bar"
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* ═══ Chapter Indicator (desktop only) ═══ */}
      <nav
        ref={chapterRef}
        className="cs-st-chapter-nav"
        aria-label="Case study sections"
        data-active="hero"
      >
        {CHAPTERS.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className="cs-st-chapter-dot"
            data-chapter-id={ch.id}
            aria-label={`Jump to ${ch.label}`}
          >
            <span className="cs-st-chapter-indicator-pip" aria-hidden="true" />
            <span className="cs-st-chapter-label">{ch.label}</span>
          </a>
        ))}
      </nav>

      {/* ═══ Shared ArtSwapy Studio Top Navigation Bar ═══ */}
      <header className="cs-topbar">
        <div className="cs-topbar-inner">
          <Link href="/" className="cs-back-link" aria-label="Back to Studio">
            <span className="arrow-back" aria-hidden="true">←</span>
            <span>Back to Studio</span>
          </Link>
          <div className="cs-brand-mark">
            <Link href="/" className="wordmark">
              {site.name}
            </Link>
          </div>
          <div className="cs-topbar-action">
            <ThemeToggle />
            <CTAButton href={enquiryHref} label="Enquire like this" size="sm" />
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {/* =========================================================================
            1. Hero — Full-bleed opening shot (aone-01-hero-storefront.jpg)
            ========================================================================= */}
        <section
          id="hero"
          className={`cs-st-sec cs-st-hero ${styles.heroSection}`}
          data-chapter="hero"
          aria-label="Aone Sales Hero"
        >
          <div className="cs-st-stage-inner">
            {renderClickableImage(
              story.heroImage,
              `cs-st-img-natural cs-st-hero-img ${styles.heroFullscreen}`,
              true
            )}
          </div>
        </section>

        {/* =========================================================================
            2. Inset Identity Intro Card (exact Softtouch card treatment)
            ========================================================================= */}
        <section id="intro" className="cs-st-sec cs-st-intro" data-chapter="intro" aria-label="Project Introduction">
          <div className="cs-st-container">
            <div className="cs-st-intro-card" data-st-card>
              <div className="cs-st-meta-row" data-st-item>
                <span className="cs-st-tag mono">[ CASE STUDY ]</span>
                <span className="cs-st-cat mono">RETAIL · ELECTRICAL GOODS</span>
                <span className="cs-st-pill mono">{project.discipline ?? 'Brand Identity & Rollout'}</span>
              </div>

              <div className="cs-st-title-wrap">
                <h1 className="cs-st-monument-title">{project.name}</h1>
                <span className="cs-st-title-thread" data-st-thread aria-hidden="true" />
              </div>

              <p className="cs-st-lead-summary" data-st-item>
                {project.summary}
              </p>

              <div className="cs-st-specs-grid">
                {story.specs.map((spec) => (
                  <div key={spec.label} className="cs-st-spec-box" data-st-item>
                    <span className="spec-label mono">{spec.label.toUpperCase()}</span>
                    <strong className="spec-value">{spec.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. [ THE IDEA ] — One line. No breaks.
            ========================================================================= */}
        <section id="idea" className="cs-st-sec cs-st-process-note" data-chapter="idea" aria-label="The Idea">
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ THE IDEA ]</span>
                <h2 className="cs-st-strategy-heading">{story.idea.heading}</h2>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <p className="cs-st-strategy-body">{story.idea.body}</p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. Logo Anatomy & Mark Variants
            ========================================================================= */}
        <section id="logo" className="cs-st-sec cs-st-process-note" data-chapter="logo" aria-label="Logo Anatomy">
          <div className="cs-st-container">
            <div className={`cs-st-story-box ${styles.stackedCard}`} data-st-card>
              <div className={styles.anatomyLogoStage} data-st-item>
                {renderClickableImage(story.logoAnatomy.image, styles.anatomyLogoImg)}
              </div>

              <div className={styles.anatomyGrid}>
                {story.logoAnatomy.parts.map((part) => (
                  <article key={part.number} className={styles.anatomyTile} data-st-item>
                    <span className={styles.anatomyNum}>{part.tag}</span>
                    <h3 className={styles.anatomyTitle}>{part.title}</h3>
                    <p className={styles.anatomyDetail}>{part.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Aone Sales Logo Variants">
          <div className="cs-st-paired-grid-3">
            {story.logoAnatomy.variants.map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            5. [ SPEC SHEET ] — Typography & Colour System
            ========================================================================= */}
        <section
          id="palette"
          className="cs-st-sec cs-st-process-note"
          data-chapter="palette"
          aria-label="Spec Sheet"
        >
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ SPEC SHEET ]</span>
                <h2 className="cs-st-strategy-heading">{story.typePalette.heading}</h2>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <p className="cs-st-strategy-body">{story.typePalette.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Aone Sales Typography and Colour System">
          <div className="cs-st-paired-grid-2">
            {story.typePalette.images.map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>

          <div className={styles.paletteSpecimenWrap}>
            <div className={styles.paletteBar} role="list" aria-label="Aone Sales brand colour proportions">
              {story.typePalette.colors.map((color) => (
                <div
                  key={color.name}
                  role="listitem"
                  className={`${styles.paletteSegment} ${color.darkText ? styles.paletteSegmentDark : ''}`}
                  style={{ backgroundColor: color.hex, flexGrow: color.share }}
                  title={`${color.name} (${color.hex}) — ${color.share}%`}
                >
                  <span>{color.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.swatchMetaGrid}>
              {story.typePalette.colors.map((color) => (
                <div key={color.name} className={styles.swatchMetaCard}>
                  <span
                    className={styles.swatchChip}
                    style={{ backgroundColor: color.hex }}
                    aria-hidden="true"
                  />
                  <div className={styles.swatchInfo}>
                    <strong className={styles.swatchName}>
                      {color.name} · {color.hex}
                    </strong>
                    <span className={styles.swatchCode}>{color.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. [ GRAPHIC ELEMENT ] — Flow Graphic
            ========================================================================= */}
        <section
          id="elements"
          className="cs-st-sec cs-st-process-note"
          data-chapter="elements"
          aria-label="Graphic Element"
        >
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ GRAPHIC ELEMENT ]</span>
                <h2 className="cs-st-strategy-heading">{story.flowGraphic.heading}</h2>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <p className="cs-st-strategy-body">{story.flowGraphic.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Aone Sales Flow Graphic">
          <div className={`cs-st-panel-single ${styles.neutralPanel}`} data-st-media="single">
            {renderClickableImage(story.flowGraphic.image, 'cs-st-img-natural')}
          </div>
        </section>

        {/* =========================================================================
            7. [ TOUCHPOINTS ] — Centered Title Card + A Day at Aone Sales
            ========================================================================= */}
        <section
          id="touchpoints"
          className="cs-st-sec cs-st-second-title"
          data-chapter="touchpoints"
          aria-label="A Day at Aone Sales"
        >
          <div className="cs-st-container">
            <div className="cs-st-intro-card cs-st-card-centered" data-st-card>
              <div className="cs-st-meta-row cs-st-meta-centered" data-st-item>
                <span className="cs-st-tag mono">[ TOUCHPOINTS ]</span>
                <span className="cs-st-cat mono">Nagpur, India</span>
              </div>
              <div className="cs-st-title-wrap cs-st-title-centered">
                <h2 className="cs-st-monument-title">{story.touchpoints.heading}</h2>
                <span className="cs-st-title-thread cs-st-thread-centered" data-st-thread aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {story.touchpoints.stops.map((stop) => (
          <div key={stop.id}>
            <section className="cs-st-sec cs-st-process-note" aria-label={`${stop.time} ${stop.title}`}>
              <div className="cs-st-container">
                <div className="cs-st-story-box" data-st-card>
                  <div className="cs-st-story-col" data-st-item>
                    <span className={styles.stopTime}>{stop.time}</span>
                    <h3 className="cs-st-strategy-heading">{stop.title}</h3>
                  </div>
                  <div className="cs-st-story-col" data-st-item>
                    <p className="cs-st-strategy-body">{stop.body}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label={`${stop.title} Visuals`}>
              {stop.wideImage && (
                <div className={`cs-st-panel-single ${styles.neutralPanel}`} data-st-media="single">
                  {renderClickableImage(stop.wideImage, 'cs-st-img-natural')}
                </div>
              )}

              {stop.gridImages.length > 0 && (
                <div className={`cs-st-paired-grid-2 ${stop.wideImage ? styles.gridTopGap : ''}`}>
                  {stop.gridImages.map((image) => (
                    <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                      {renderClickableImage(image, 'cs-st-img-natural')}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        ))}

        {/* =========================================================================
            8. System in Numbers
            ========================================================================= */}
        <section className="cs-st-sec cs-st-process-note" aria-label="The system in numbers">
          <div className="cs-st-container">
            <div className={`cs-st-story-box ${styles.stackedCard}`} data-st-card>
              <span className="mono cs-st-cat" data-st-item>[ THE SYSTEM IN NUMBERS ]</span>
              <div className={styles.countsGrid}>
                {story.counts.map((item) => (
                  <div key={item.label} className={styles.countBox} data-st-item>
                    <strong className={styles.countValue}>{item.value}</strong>
                    <span className={styles.countLabel}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. Closing — Exact Softtouch Collaboration Banner & Study Pagination
            ========================================================================= */}
        <section
          id="closing"
          className="cs-st-sec cs-st-closing"
          data-chapter="closing"
          aria-label="Collaboration and Project Navigation"
        >
          <div className="cs-st-container">
            <div className="cs-enquiry-banner" data-st-card>
              <div className="cs-enquiry-content">
                <span className="ph-tag orange-tag mono" data-st-item>[ START A COLLABORATION ]</span>
                <h2 className="heading cs-enquiry-title" data-st-item>{story.collaboration.heading}</h2>
                <p className="body muted" data-st-item>{story.collaboration.body}</p>
              </div>
              <div data-st-item>
                <CTAButton href={enquiryHref} label="Start your project" />
              </div>
            </div>

            <nav className="cs-pagination-nav-bar" aria-label="Case study navigation" data-st-card>
              <Link href={prevProject.href ?? `/work/${prevProject.id}/`} className="cs-page-nav cs-nav-prev" data-st-item>
                <span className="small mono muted">← Previous Study</span>
                <strong className="nav-project-name">{prevProject.name}</strong>
                <span className="small muted">{prevProject.category}</span>
              </Link>

              {hasDistinctNext ? (
                <Link href={nextProject.href ?? `/work/${nextProject.id}/`} className="cs-page-nav cs-nav-next" data-st-item>
                  <span className="small mono muted">Next Study →</span>
                  <strong className="nav-project-name">{nextProject.name}</strong>
                  <span className="small muted">{nextProject.category}</span>
                </Link>
              ) : (
                <Link href="/#work" className="cs-page-nav cs-nav-next" data-st-item>
                  <span className="small mono muted">All Work →</span>
                  <strong className="nav-project-name">Studio</strong>
                  <span className="small muted">Back to ArtSwapy</span>
                </Link>
              )}
            </nav>
          </div>
        </section>
      </main>

      {/* Shared ArtSwapy Studio Footer */}
      <FooterClose />

      {/* ═══ Shared Softtouch Lightbox Dialog ═══ */}
      <dialog ref={lightboxRef} className="cs-st-lightbox" aria-label="Image detail view">
        {lightboxImage && (
          <div className="cs-st-lightbox-content">
            <button
              className="cs-st-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image detail"
              type="button"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="cs-st-lightbox-img"
            />
          </div>
        )}
      </dialog>
    </div>
  );
}
