'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import type { CaseStudyImage, Project } from '@/types/content';
import { materoCaseStudy as story, site } from '@/content/site';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion/gsap';
import CTAButton from '@/components/primitives/CTAButton';
import ThemeToggle from '@/components/primitives/ThemeToggle.client';
import FooterClose from '@/components/sections/FooterClose/FooterClose';
import styles from './MateroCaseStudy.module.css';

/* ─── Chapter metadata for shared ArtSwapy scroll chapter indicator ─── */
const CHAPTERS = [
  { id: 'hero', label: 'Hero' },
  { id: 'intro', label: 'Overview' },
  { id: 'logo', label: 'The Mark' },
  { id: 'palette', label: 'Type & Colour' },
  { id: 'frontage', label: 'Frontage' },
  { id: 'elements', label: 'Elements' },
  { id: 'collateral', label: 'Collateral' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'applications', label: 'Fleet' },
  { id: 'digital', label: 'Digital' },
  { id: 'closing', label: 'Contact' }
] as const;

interface MateroCaseStudyProps {
  project: Project;
  prevProject: Project;
  nextProject: Project;
  enquiryHref: string;
}

export default function MateroCaseStudy({
  project,
  prevProject,
  nextProject,
  enquiryHref
}: MateroCaseStudyProps) {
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
    <div ref={flowRef} className={`cs-softtouch-flow ${styles.materoFlow}`}>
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
            1. Hero — Full-bleed opening shot (matero-01-hero-truck.jpg)
            ========================================================================= */}
        <section
          id="hero"
          className={`cs-st-sec cs-st-hero ${styles.heroSection}`}
          data-chapter="hero"
          aria-label="Matero Hero"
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
                <span className="cs-st-cat mono">DELIVERY · BUILDING MATERIALS</span>
                <span className="cs-st-pill mono">{project.discipline ?? 'Brand Identity & Brand Applications'}</span>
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
            3. Logo — Cream on Rust & Rust on Cream + Wordmark Story
            ========================================================================= */}
        <section
          id="logo"
          className="cs-st-sec cs-st-guttered"
          data-chapter="logo"
          data-st-stage
          aria-label="Matero Wordmark Variants"
        >
          <div className="cs-st-paired-grid-2">
            {story.logoStory.images.map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>
        </section>

        <section className="cs-st-sec cs-st-story" aria-label="Matero Wordmark Story">
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              {story.logoStory.paragraphs.map((paragraph) => (
                <div key={paragraph} className="cs-st-story-col" data-st-item>
                  <p className="cs-st-story-lead">{paragraph}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. [ FONTS & COLOUR ] — Type & Palette Sheet + Ratio Bar + Swatch Specs
            ========================================================================= */}
        <section
          id="palette"
          className="cs-st-sec cs-st-process-note"
          data-chapter="palette"
          aria-label="Fonts and Colour Palette"
        >
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ FONTS &amp; COLOUR ]</span>
                <h2 className="cs-st-strategy-heading">{story.typePalette.heading}</h2>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <p className="cs-st-strategy-body">{story.typePalette.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Matero Typography and Colour System">
          <div className={`cs-st-panel-single ${styles.neutralPanel}`} data-st-media="single">
            {renderClickableImage(story.typePalette.image, 'cs-st-img-natural')}
          </div>

          <div className={styles.paletteSpecimenWrap}>
            <div className={styles.paletteBar} role="list" aria-label="Matero brand colour proportions">
              {story.typePalette.colors.map((color) => (
                <div
                  key={color.name}
                  role="listitem"
                  className={`${styles.paletteSegment} ${color.darkText ? styles.paletteSegmentDark : ''}`}
                  style={{ backgroundColor: color.hex, flexGrow: color.share }}
                  title={`${color.name} (${color.hex}) — ${color.share}%`}
                >
                  {color.label ? (
                    <span>{color.label}</span>
                  ) : (
                    <span className={styles.paletteSegmentMutedLabel}>{`${color.name} · ${color.share}%`}</span>
                  )}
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
            5. Office & Warehouse Frontage (matero-05-office-front.jpg)
            ========================================================================= */}
        <section
          id="frontage"
          className="cs-st-sec cs-st-guttered"
          data-chapter="frontage"
          data-st-stage
          aria-label="Matero Office and Warehouse Frontage"
        >
          <div className={`cs-st-panel-single ${styles.neutralPanel}`} data-st-media="single">
            {renderClickableImage(story.frontageImage, 'cs-st-img-natural')}
          </div>
        </section>

        {/* =========================================================================
            6. [ GRAPHIC ELEMENTS ] — Icon Family & Wordmark Pattern
            ========================================================================= */}
        <section
          id="elements"
          className="cs-st-sec cs-st-process-note"
          data-chapter="elements"
          aria-label="Graphic Elements"
        >
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ GRAPHIC ELEMENTS ]</span>
                <h2 className="cs-st-strategy-heading">{story.graphicElements.heading}</h2>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <p className="cs-st-strategy-body">{story.graphicElements.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Matero Icon Family and Wordmark Pattern">
          <div className="cs-st-paired-grid-2">
            {story.graphicElements.images.map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            7. [ COLLATERAL ] — Stationery, Crew Gear, Visiting Cards & Notebooks
            ========================================================================= */}
        <section
          id="collateral"
          className="cs-st-sec cs-st-process-note"
          data-chapter="collateral"
          aria-label="Branded Collateral"
        >
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ COLLATERAL ]</span>
                <h2 className="cs-st-strategy-heading">{story.collateral.heading}</h2>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <p className="cs-st-strategy-body">{story.collateral.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Matero Collateral Showcase">
          <div className="cs-st-paired-grid-3">
            {[story.collateral.primaryImage, ...story.collateral.stackedImages].map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>

          <div className={`cs-st-paired-grid-2 ${styles.gridTopGap}`}>
            {story.collateral.bottomImages.map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            8. [ 01 · THE CHALLENGE ] & [ 02 · STRATEGIC SOLUTION ] + Packaging & Delivery
            ========================================================================= */}
        <section
          id="packaging"
          className="cs-st-sec cs-st-process-note"
          data-chapter="packaging"
          aria-label="The Challenge and Strategic Solution"
        >
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ 01 · THE CHALLENGE ]</span>
                <h2 className="cs-st-strategy-heading">{story.challenge.heading}</h2>
                <p className="cs-st-strategy-body">{story.challenge.body}</p>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ 02 · STRATEGIC SOLUTION ]</span>
                <h2 className="cs-st-strategy-heading">{story.solution.heading}</h2>
                <p className="cs-st-strategy-body">{story.solution.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Matero Packing Tape and Delivery Boxes">
          <div className={`cs-st-panel-single ${styles.neutralPanel}`} data-st-media="single">
            {renderClickableImage(story.solution.tapeImage, 'cs-st-img-natural')}
          </div>

          <div className={`cs-st-paired-grid-2 ${styles.gridTopGap}`}>
            {story.solution.deliveryImages.map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            9. [ BRAND APPLICATIONS ] — Centered Title Card (matches Softtouch Outdoor Media)
               + Fleet Livery, Rider & Site Supervisor
            ========================================================================= */}
        <section
          id="applications"
          className="cs-st-sec cs-st-second-title"
          data-chapter="applications"
          aria-label="Brand Applications and Fleet Livery"
        >
          <div className="cs-st-container">
            <div className="cs-st-intro-card cs-st-card-centered" data-st-card>
              <div className="cs-st-meta-row cs-st-meta-centered" data-st-item>
                <span className="cs-st-tag mono">[ BRAND APPLICATIONS ]</span>
                <span className="cs-st-cat mono">Nagpur, India</span>
              </div>
              <div className="cs-st-title-wrap cs-st-title-centered">
                <h2 className="cs-st-monument-title">{story.applications.heading}</h2>
                <span className="cs-st-title-thread cs-st-thread-centered" data-st-thread aria-hidden="true" />
              </div>
              <p className="cs-st-lead-summary cs-st-lead-centered" style={{ marginBottom: 0 }} data-st-item>
                {story.applications.body}
              </p>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Matero Fleet and Field Presence">
          <div className={`cs-st-panel-single ${styles.neutralPanel}`} data-st-media="single">
            {renderClickableImage(story.applications.truckImage, 'cs-st-img-natural')}
          </div>

          <div className={`cs-st-paired-grid-2 ${styles.gridTopGap}`}>
            {story.applications.fieldImages.map((image) => (
              <div key={image.src} className={`cs-st-panel-cell ${styles.neutralPanel}`} data-st-media="col">
                {renderClickableImage(image, 'cs-st-img-natural')}
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            10. [ DIGITAL ] — App Icon
            ========================================================================= */}
        <section id="digital" className="cs-st-sec cs-st-process-note" data-chapter="digital" aria-label="Digital Presence">
          <div className="cs-st-container">
            <div className="cs-st-story-box" data-st-card>
              <div className="cs-st-story-col" data-st-item>
                <span className="mono cs-st-cat">[ DIGITAL ]</span>
                <h2 className="cs-st-strategy-heading">{story.digital.heading}</h2>
              </div>
              <div className="cs-st-story-col" data-st-item>
                <p className="cs-st-strategy-body">{story.digital.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cs-st-sec cs-st-guttered" data-st-stage aria-label="Matero Mobile App Icon">
          <div className={`cs-st-panel-single ${styles.neutralPanel}`} data-st-media="single">
            {renderClickableImage(story.digital.image, 'cs-st-img-natural')}
          </div>
        </section>

        {/* =========================================================================
            11. Closing — Exact Softtouch Collaboration Banner & Study Pagination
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
