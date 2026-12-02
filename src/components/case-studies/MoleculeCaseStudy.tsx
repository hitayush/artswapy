'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import type { MoleculeImage, Project } from '@/types/content';
import { moleculeCaseStudy as story, site } from '@/content/site';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion/gsap';
import CTAButton from '@/components/primitives/CTAButton';
import ThemeToggle from '@/components/primitives/ThemeToggle.client';
import FooterClose from '@/components/sections/FooterClose/FooterClose';
import styles from './MoleculeCaseStudy.module.css';

const CHAPTERS = [
  { id: 'hero', label: 'Hero' },
  { id: 'intro', label: 'Overview' },
  { id: 'logo', label: 'The Mark' },
  { id: 'big-idea', label: 'Big Idea' },
  { id: 'palette', label: 'Type & Palette' },
  { id: 'graphics', label: 'Graphics' },
  { id: 'collateral', label: 'Collateral' },
  { id: 'solution', label: 'Lab Manual' },
  { id: 'photography', label: 'Photography' },
  { id: 'applications', label: 'Signage' },
  { id: 'social', label: 'Social' },
  { id: 'closing', label: 'Contact' }
] as const;

interface MoleculeCaseStudyProps {
  project: Project;
  prevProject: Project;
  nextProject: Project;
  enquiryHref: string;
}

function Figure({
  image,
  className = '',
  onOpen,
  loading = 'lazy'
}: {
  image: MoleculeImage;
  className?: string;
  onOpen?: (image: MoleculeImage) => void;
  loading?: 'eager' | 'lazy';
}) {
  const imageElement = (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={loading}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
    />
  );

  return (
    <figure className={`${styles.figure} ${className}`} data-molecule-item>
      {onOpen ? (
        <button
          className={styles.imageButton}
          type="button"
          onClick={() => onOpen(image)}
          aria-label={`View larger image: ${image.alt}`}
        >
          {imageElement}
        </button>
      ) : (
        imageElement
      )}
    </figure>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className={styles.eyebrow}>{children}</span>;
}

export default function MoleculeCaseStudy({
  project,
  prevProject,
  nextProject,
  enquiryHref
}: MoleculeCaseStudyProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const [activeImage, setActiveImage] = useState<MoleculeImage | null>(null);

  const hasDistinctNext = nextProject.id !== prevProject.id && nextProject.id !== project.id && !nextProject.comingSoon;

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (activeImage && !dialog.open) dialog.showModal();
    if (!activeImage && dialog.open) dialog.close();
  }, [activeImage]);

  useGSAP(
    () => {
      const page = pageRef.current;
      if (!page) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const progressBar = progressRef.current;
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: page,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15
            }
          });
        }

        const chapterEl = chapterRef.current;
        const chapterSections = page.querySelectorAll<HTMLElement>('[data-chapter]');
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

        const heroMedia = page.querySelector<HTMLElement>('[data-molecule-hero-media]');
        if (heroMedia) {
          gsap.fromTo(
            heroMedia,
            { clipPath: 'inset(6% 3% 6% 3%)', scale: 1.03, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: 'art.soft',
              delay: 0.08
            }
          );
        }

        const thread = page.querySelector<HTMLElement>('[data-molecule-thread]');
        if (thread) {
          gsap.fromTo(
            thread,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 0.7,
              ease: 'art.inOut',
              scrollTrigger: {
                trigger: thread,
                start: 'top 90%',
                once: true
              }
            }
          );
        }

        page.querySelectorAll<HTMLElement>('[data-molecule-reveal]').forEach((section) => {
          const items = section.querySelectorAll<HTMLElement>('[data-molecule-item]');
          if (!items.length) return;
          gsap.fromTo(
            items,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: 'art.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 86%',
                once: true
              }
            }
          );
        });

        const images = Array.from(page.querySelectorAll('img'));
        const refresh = () => ScrollTrigger.refresh();
        images.forEach((image) => {
          if (!image.complete) image.addEventListener('load', refresh, { once: true });
        });
        return () => images.forEach((image) => image.removeEventListener('load', refresh));
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const allAnimated = page.querySelectorAll('[data-molecule-hero-media], [data-molecule-item], [data-molecule-thread]');
        gsap.set(allAnimated, { clearProps: 'all' });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className={styles.page}>
      {/* Shared thin orange scroll progress bar */}
      <div
        ref={progressRef}
        className="cs-st-progress-bar"
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Desktop chapter indicator nav (matches Softtouch shared pattern) */}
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

      {/* Shared ArtSwapy Studio Top Navigation Bar */}
      <header className="cs-topbar">
        <div className="cs-topbar-inner">
          <Link href="/" className="cs-back-link" aria-label="Back to ArtSwapy studio">
            <span className="arrow-back" aria-hidden="true">←</span>
            <span>Back to Studio</span>
          </Link>
          <div className="cs-brand-mark">
            <Link href="/" className="wordmark">{site.name}</Link>
          </div>
          <div className="cs-topbar-action">
            <ThemeToggle />
            <CTAButton
              href={enquiryHref}
              label="Enquire like this"
              size="sm"
              ariaLabel="Enquire about a project like Molecule"
            />
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {/* 1. Full-bleed Hero Image (matches PDF opening) */}
        <section id="hero" className={styles.heroMediaSection} data-chapter="hero" aria-label="Molecule Coffee Co. Hero">
          <div className={styles.heroMediaFrame} data-molecule-hero-media>
            <Figure
              image={story.heroImage}
              className={styles.heroImage}
              onOpen={setActiveImage}
              loading="eager"
            />
          </div>
        </section>

        {/* 2. Monumental Case Study Intro & Metadata Strip */}
        <section id="intro" className={styles.introSection} data-chapter="intro" data-molecule-reveal aria-labelledby="molecule-title">
          <div className={styles.introGrid}>
            <div className={styles.introTitleCol} data-molecule-item>
              <div className={styles.metaStack}>
                <Eyebrow>[ CASE STUDY ]</Eyebrow>
                <span className={styles.metaSub}>CAFÉ · COFFEE LAB</span>
                <span className={styles.metaSub}>BRAND IDENTITY &amp; CAFÉ EXPERIENCE</span>
              </div>
              <h1 id="molecule-title" className={styles.monumentTitle}>MOLECULE</h1>
            </div>
            <p className={styles.introSummary} data-molecule-item>
              {project.summary}
            </p>
          </div>

          <dl className={styles.specs} data-molecule-item>
            {story.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. Logo Pair (Positive & Reversed) + Editorial Explanation */}
        <section id="logo" className={styles.section} data-chapter="logo" data-molecule-reveal aria-label="Molecule Logo System">
          <div className={styles.twoImages}>
            {story.logoStory.images.map((image) => (
              <Figure key={image.src} image={image} className={styles.brandArt} onOpen={setActiveImage} />
            ))}
          </div>
          <div className={styles.logoCopyGrid}>
            {story.logoStory.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.bodyCopy} data-molecule-item>
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* 4. [ THE BIG IDEA ] — Periodic-table style principle tiles */}
        <section id="big-idea" className={styles.section} data-chapter="big-idea" data-molecule-reveal aria-labelledby="molecule-idea-heading">
          <div className={styles.splitHeader} data-molecule-item>
            <div>
              <Eyebrow>[ THE BIG IDEA ]</Eyebrow>
              <h2 id="molecule-idea-heading" className={styles.sectionTitle}>{story.bigIdea.heading}</h2>
            </div>
            <p className={styles.splitLead}>{story.bigIdea.body}</p>
          </div>

          <div className={styles.principlesGrid}>
            {story.bigIdea.principles.map((principle) => (
              <article key={principle.name} className={styles.principleCard} data-molecule-item>
                <div className={styles.elementTile} aria-hidden="true">
                  <span className={styles.elementNumber}>{principle.number}</span>
                  <span className={styles.elementSymbol}>{principle.symbol}</span>
                </div>
                <h3>{principle.name}</h3>
                <p>{principle.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. [ TYPE & PALETTE ] + Proportional Palette Bar + Interior Wall Showcase */}
        <section id="palette" className={styles.section} data-chapter="palette" data-molecule-reveal aria-labelledby="molecule-palette-heading">
          <div className={styles.splitHeader} data-molecule-item>
            <div>
              <Eyebrow>[ TYPE &amp; PALETTE ]</Eyebrow>
              <h2 id="molecule-palette-heading" className={styles.sectionTitle}>{story.typePalette.heading}</h2>
            </div>
            <p className={styles.splitLead}>{story.typePalette.body}</p>
          </div>

          <Figure image={story.typePalette.image} className={styles.brandArt} onOpen={setActiveImage} />

          <div className={styles.paletteBar} role="list" aria-label="Molecule proportional colour palette" data-molecule-item>
            {story.typePalette.colors.map((color) => (
              <div
                key={color.name}
                role="listitem"
                className={`${styles.paletteSegment} ${color.darkText ? styles.paletteSegmentDark : ''}`}
                style={{ backgroundColor: color.hex, flexGrow: color.share }}
                title={`${color.name} (${color.hex}) — ${color.share}%`}
              >
                {color.label && <span>{color.label}</span>}
              </div>
            ))}
          </div>
        </section>

        {/* Full-bleed Interior Espresso Bar photo (follows Type & Palette in PDF) */}
        <section className={styles.fullBleedSection} data-molecule-reveal aria-label="Molecule Espresso Bar Interior">
          <Figure image={story.typePalette.interiorImage} className={styles.fullBleedFigure} onOpen={setActiveImage} />
        </section>

        {/* 6. [ GRAPHIC ELEMENTS ] */}
        <section id="graphics" className={styles.section} data-chapter="graphics" data-molecule-reveal aria-labelledby="molecule-graphics-heading">
          <div className={styles.splitHeader} data-molecule-item>
            <div>
              <Eyebrow>[ GRAPHIC ELEMENTS ]</Eyebrow>
              <h2 id="molecule-graphics-heading" className={styles.sectionTitle}>{story.graphicSystem.heading}</h2>
            </div>
            <p className={styles.splitLead}>{story.graphicSystem.body}</p>
          </div>

          <Figure image={story.graphicSystem.image} className={styles.brandArt} onOpen={setActiveImage} />
        </section>

        {/* 7. [ COLLATERAL ] — Bento collage matching PDF */}
        <section id="collateral" className={styles.section} data-chapter="collateral" data-molecule-reveal aria-labelledby="molecule-collateral-heading">
          <div className={styles.splitHeader} data-molecule-item>
            <div>
              <Eyebrow>[ COLLATERAL ]</Eyebrow>
              <h2 id="molecule-collateral-heading" className={styles.sectionTitle}>{story.collateral.heading}</h2>
            </div>
            <p className={styles.splitLead}>{story.collateral.body}</p>
          </div>

          <div className={styles.collateralTopGrid}>
            <Figure image={story.collateral.primaryImage} className={styles.collateralPrimary} onOpen={setActiveImage} />
            <div className={styles.collateralStack}>
              {story.collateral.stackedImages.map((image) => (
                <Figure key={image.src} image={image} className={styles.brandArt} onOpen={setActiveImage} />
              ))}
            </div>
          </div>

          <div className={styles.collateralBottomGrid}>
            {story.collateral.bottomImages.map((image) => (
              <Figure key={image.src} image={image} className={styles.brandArt} onOpen={setActiveImage} />
            ))}
          </div>
        </section>

        {/* 8. [ 01 THE CHALLENGE ] & [ 02 STRATEGIC SOLUTION ] + Periodic Menu + Lab Manual & Naming Table */}
        <section id="solution" className={styles.section} data-chapter="solution" data-molecule-reveal aria-labelledby="molecule-challenge-heading">
          <div className={styles.narrativeBlock} data-molecule-item>
            <div className={styles.splitHeader}>
              <div>
                <Eyebrow>[ 01 · THE CHALLENGE ]</Eyebrow>
                <h2 id="molecule-challenge-heading" className={styles.sectionTitle}>{story.challenge.heading}</h2>
              </div>
              <p className={styles.splitLead}>{story.challenge.body}</p>
            </div>
          </div>

          <div className={styles.narrativeBlock} data-molecule-item>
            <div className={styles.splitHeader}>
              <div>
                <Eyebrow>[ 02 · STRATEGIC SOLUTION ]</Eyebrow>
                <h2 className={styles.sectionTitle}>{story.solution.heading}</h2>
              </div>
              <p className={styles.splitLead}>{story.solution.body}</p>
            </div>
          </div>

          <Figure image={story.solution.periodicImage} className={styles.brandArt} onOpen={setActiveImage} />

          <div className={styles.manualNamingGrid}>
            <Figure image={story.solution.manualImage} className={styles.brandArt} onOpen={setActiveImage} />
            <dl className={styles.namingTable} data-molecule-item aria-label="Molecule café science naming system">
              {story.solution.naming.map((item) => (
                <div key={item.label} className={styles.namingRow}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 9. [ PHOTOGRAPHY ] — 4-up portrait drink & glassware series */}
        <section id="photography" className={styles.section} data-chapter="photography" data-molecule-reveal aria-labelledby="molecule-photo-heading">
          <div className={styles.splitHeader} data-molecule-item>
            <div>
              <Eyebrow>[ PHOTOGRAPHY ]</Eyebrow>
              <h2 id="molecule-photo-heading" className={styles.sectionTitle}>{story.photography.heading}</h2>
            </div>
            <p className={styles.splitLead}>{story.photography.body}</p>
          </div>

          <div className={styles.photoGrid}>
            {story.photography.images.map((image) => (
              <Figure key={image.src} image={image} className={styles.photoArt} onOpen={setActiveImage} />
            ))}
          </div>
        </section>

        {/* 10. [ BRAND APPLICATIONS ] — Storefront & Signage */}
        <section id="applications" className={styles.section} data-chapter="applications" data-molecule-reveal aria-labelledby="molecule-applications-heading">
          <div className={styles.splitHeader} data-molecule-item>
            <div>
              <Eyebrow>[ BRAND APPLICATIONS ]</Eyebrow>
              <h2 id="molecule-applications-heading" className={styles.sectionTitle}>{story.applications.heading}</h2>
            </div>
            <p className={styles.splitLead}>{story.applications.body}</p>
          </div>

          <Figure image={story.applications.image} className={styles.brandArt} onOpen={setActiveImage} />
        </section>

        {/* 11. [ SOCIAL MEDIA ] — Nine formulas for launch */}
        <section id="social" className={styles.section} data-chapter="social" data-molecule-reveal aria-labelledby="molecule-social-heading">
          <div className={styles.splitHeader} data-molecule-item>
            <div>
              <Eyebrow>[ SOCIAL MEDIA ]</Eyebrow>
              <h2 id="molecule-social-heading" className={styles.sectionTitle}>{story.social.heading}</h2>
            </div>
            <p className={styles.splitLead}>{story.social.body}</p>
          </div>

          <Figure image={story.social.image} className={styles.socialFigure} onOpen={setActiveImage} />
        </section>

        {/* 12. [ START A COLLABORATION ] — Full-bleed dark band matching PDF */}
        <section id="closing" className={styles.collabBand} data-chapter="closing" data-molecule-reveal aria-labelledby="molecule-collaboration-heading">
          <div className={styles.collabInner}>
            <div className={styles.collabContent} data-molecule-item>
              <Eyebrow>[ START A COLLABORATION ]</Eyebrow>
              <h2 id="molecule-collaboration-heading" className={styles.collabTitle}>
                {story.collaboration.heading}
              </h2>
              <p className={styles.collabBody}>{story.collaboration.body}</p>
              <div className={styles.collabAction}>
                <CTAButton href={enquiryHref} label="Start your project" />
              </div>
            </div>
          </div>
        </section>

        {/* 13. Prev Study / All Work Strip (matching PDF) */}
        <section className={styles.studyNavBand} aria-label="Case study navigation">
          <nav className={styles.studyNavInner}>
            <Link href={prevProject.href ?? `/work/${prevProject.id}/`} className={styles.studyNavItem}>
              <span className={styles.studyNavKicker}>← PREVIOUS STUDY</span>
              <strong className={styles.studyNavTitle}>{prevProject.name}</strong>
              <span className={styles.studyNavMeta}>{prevProject.category}</span>
            </Link>

            {hasDistinctNext ? (
              <Link href={nextProject.href ?? `/work/${nextProject.id}/`} className={`${styles.studyNavItem} ${styles.studyNavRight}`}>
                <span className={styles.studyNavKicker}>NEXT STUDY →</span>
                <strong className={styles.studyNavTitle}>{nextProject.name}</strong>
                <span className={styles.studyNavMeta}>{nextProject.category}</span>
              </Link>
            ) : (
              <Link href="/#work" className={`${styles.studyNavItem} ${styles.studyNavRight}`}>
                <span className={styles.studyNavKicker}>ALL WORK →</span>
                <strong className={styles.studyNavTitle}>Studio</strong>
                <span className={styles.studyNavMeta}>BACK TO ARTSWAPY</span>
              </Link>
            )}
          </nav>
        </section>
      </main>

      {/* Shared ArtSwapy Studio Footer */}
      <FooterClose />

      {/* Accessible Native Lightbox Dialog */}
      <dialog
        ref={lightboxRef}
        className={styles.lightbox}
        aria-label="Molecule case study image viewer"
        onClick={(event) => {
          if (event.target === lightboxRef.current) setActiveImage(null);
        }}
        onClose={() => setActiveImage(null)}
      >
        {activeImage && (
          <div className={styles.lightboxContent}>
            <form method="dialog">
              <button className={styles.lightboxClose} aria-label="Close image viewer">
                Close <span aria-hidden="true">×</span>
              </button>
            </form>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
            />
            <p>{activeImage.alt}</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
