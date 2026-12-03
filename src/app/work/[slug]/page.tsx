import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects, site } from '@/content/site';
import { mailto } from '@/lib/mailto';
import { buildCaseStudyJsonLd, buildPageMetadata, SITE_KEYWORDS } from '@/lib/seo';
import Mark from '@/components/primitives/Mark';
import PlaceholderTag from '@/components/primitives/PlaceholderTag';
import CTAButton from '@/components/primitives/CTAButton';
import RevealRoot from '@/components/primitives/RevealRoot';
import ThemeToggle from '@/components/primitives/ThemeToggle.client';
import SofttouchCaseStudy from '@/components/case-studies/SofttouchCaseStudy';
import MoleculeCaseStudy from '@/components/case-studies/MoleculeCaseStudy';
import MateroCaseStudy from '@/components/case-studies/MateroCaseStudy';
import BonsaiBloomsCaseStudy from '@/components/case-studies/BonsaiBloomsCaseStudy';
import AoneSalesCaseStudy from '@/components/case-studies/AoneSalesCaseStudy';
import FooterClose from '@/components/sections/FooterClose/FooterClose';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return {};

  const title = `${project.name} — ${project.category} (${project.discipline ?? 'Brand Identity'}) Case Study`;
  const description = project.caseStudy
    ? `${project.summary} Explore strategy, visual identity, packaging, communications, and brand applications by ArtSwapy (${site.founder}).`
    : project.summary;

  const ogImage =
    project.id === 'molecule'
      ? '/images/projects/molecule/molecule-og-1200x630.jpg'
      : project.id === 'matero'
        ? '/images/projects/Matero/matero-og-1200x630.jpg'
        : project.id === 'bonsai-blooms'
          ? '/images/projects/BonsaiBlooms/bonsai-og-1200x630.jpg'
          : project.id === 'aone-sales'
            ? '/images/projects/aone/aone-og-1200x630.jpg'
            : (project.image ?? '/opengraph-image');

  const metadata = buildPageMetadata({
    path: `/work/${project.id}/`,
    title,
    description,
    image: ogImage,
    imageAlt: project.preview.alt,
    type: 'article',
    keywords: [
      project.name,
      `${project.name} brand identity`,
      project.category,
      project.discipline ?? 'Brand Strategy & Identity',
      ...(project.caseStudy?.deliverables ?? []),
      ...SITE_KEYWORDS
    ]
  });

  if (project.comingSoon || project.placeholder) {
    return {
      ...metadata,
      robots: {
        index: false,
        follow: true
      }
    };
  }

  return metadata;
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.id === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const navPool = !project.comingSoon
    ? projects.filter((p) => !p.comingSoon)
    : projects;
  const navIndex = Math.max(0, navPool.findIndex((p) => p.id === project.id));
  const prevProject = navPool[(navIndex - 1 + navPool.length) % navPool.length];
  const nextProject = navPool[(navIndex + 1) % navPool.length];

  const enquirySubject = `Project enquiry — inspired by ${project.name}`;
  const enquiryBody = `Hi Swapnil,\n\nI was reviewing the ${project.name} case study and want to discuss a branding project.\n\nMy business is: …\nDeliverables needed: …\nTarget timeline: …\n\nThanks!`;
  const enquiryHref = mailto({
    to: site.email.address,
    subject: enquirySubject,
    body: enquiryBody
  });

  const cs = project.caseStudy;
  const caseStudyJsonLd = buildCaseStudyJsonLd(project);

  return (
    <article className="cs-page" style={{ '--project-accent': project.theme?.accent ?? '#ff551f' } as React.CSSProperties}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudyJsonLd).replace(/</g, '\\u003c')
        }}
      />
      {project.id === 'softtouch' && (
        <link
          rel="preload"
          as="image"
          href={encodeURI('/images/projects/softtouch/softtouch case study-02.jpg')}
          fetchPriority="high"
        />
      )}
      {project.id === 'molecule' && (
        <link
          rel="preload"
          as="image"
          href="/images/projects/molecule/molecule-01-hero-cups.jpg"
          fetchPriority="high"
        />
      )}
      {project.id === 'matero' && (
        <link
          rel="preload"
          as="image"
          href="/images/projects/Matero/matero-01-hero-truck.jpg"
          fetchPriority="high"
        />
      )}
      {project.id === 'bonsai-blooms' && (
        <link
          rel="preload"
          as="image"
          href="/images/projects/BonsaiBlooms/bonsai-01-hero-gate.jpg"
          fetchPriority="high"
        />
      )}
      {project.id === 'aone-sales' && (
        <link
          rel="preload"
          as="image"
          href="/images/projects/aone/aone-01-hero-storefront.jpg"
          fetchPriority="high"
        />
      )}
      {project.id === 'softtouch' ? (
        <SofttouchCaseStudy
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
          enquiryHref={enquiryHref}
        />
      ) : project.id === 'molecule' ? (
        <MoleculeCaseStudy
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
          enquiryHref={enquiryHref}
        />
      ) : project.id === 'matero' ? (
        <MateroCaseStudy
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
          enquiryHref={enquiryHref}
        />
      ) : project.id === 'bonsai-blooms' ? (
        <BonsaiBloomsCaseStudy
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
          enquiryHref={enquiryHref}
        />
      ) : project.id === 'aone-sales' ? (
        <AoneSalesCaseStudy
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
          enquiryHref={enquiryHref}
        />
      ) : (
        <div className="cs-st-case-flow">
          {/* Top Navigation Bar (matching Softtouch) */}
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
            {/* Feature Hero Visual Frame */}
            <RevealRoot as="section" className="cs-st-sec cs-st-guttered" style={{ paddingTop: 'clamp(16px, 2.2vw, 28px)' }}>
              <div className="cs-st-panel-single cs-st-mark-stage" data-r="shutter">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.preview.alt}
                    className="cs-st-img-natural"
                    loading="eager"
                  />
                ) : (
                  <div className="cs-hero-mark" role="img" aria-label={project.preview.alt}>
                    {project.preview.mark ? <Mark id={project.preview.mark} /> : <span>{project.name}</span>}
                  </div>
                )}
              </div>
            </RevealRoot>

            {/* Inset Identity Intro Card (matching Softtouch .cs-st-intro-card) */}
            <RevealRoot as="section" className="cs-st-sec cs-st-intro" aria-label="Project Introduction">
              <div className="cs-st-container">
                <div className="cs-st-intro-card" data-r="rise" style={{ '--i': 0 } as React.CSSProperties}>
                  <div className="cs-st-meta-row">
                    <span className="cs-st-tag mono">[ CASE STUDY{project.year ? ` · ${project.year}` : ''} ]</span>
                    <span className="cs-st-cat mono">{project.category}</span>
                    <span className="cs-st-pill mono">{project.discipline ?? 'Brand Strategy & Identity'}</span>
                    {project.placeholder && <PlaceholderTag>Concept Study</PlaceholderTag>}
                  </div>

                  <div className="cs-st-title-wrap">
                    <h1 className="cs-st-monument-title">{project.name}</h1>
                    <span className="cs-st-title-thread" aria-hidden="true" />
                  </div>

                  <p className="cs-st-lead-summary">{project.summary}</p>

                  <div className="cs-st-specs-grid">
                    <div className="cs-st-spec-box">
                      <span className="spec-label mono">DISCIPLINE</span>
                      <strong className="spec-value">{project.discipline ?? 'Brand Strategy & Identity'}</strong>
                    </div>
                    {cs?.clientType && (
                      <div className="cs-st-spec-box">
                        <span className="spec-label mono">CLIENT TYPE</span>
                        <strong className="spec-value">{cs.clientType}</strong>
                      </div>
                    )}
                    {cs?.timeline && (
                      <div className="cs-st-spec-box">
                        <span className="spec-label mono">TIMELINE</span>
                        <strong className="spec-value">{cs.timeline}</strong>
                      </div>
                    )}
                    <div className="cs-st-spec-box">
                      <span className="spec-label mono">CREATIVE DIRECTION</span>
                      <strong className="spec-value">{site.founder}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </RevealRoot>

            {/* Challenge, Strategic Solution & Deliverables */}
            {cs && (
              <>
                <RevealRoot as="section" className="cs-st-sec cs-st-process-note" aria-label="The Challenge and Strategic Solution">
                  <div className="cs-st-container">
                    <div className="cs-st-story-box" data-r="rise" style={{ '--i': 0 } as React.CSSProperties}>
                      <div className="cs-st-story-col">
                        <span className="mono cs-st-cat" style={{ whiteSpace: 'pre' }}>[ 01 · THE CHALLENGE ]</span>
                        <h2 className="cs-st-strategy-heading">Breaking through category inertia.</h2>
                        <p className="cs-st-strategy-body">{cs.challenge}</p>
                      </div>
                      <div className="cs-st-story-col">
                        <span className="mono cs-st-cat" style={{ whiteSpace: 'pre' }}>[ 02 · STRATEGIC SOLUTION ]</span>
                        <h2 className="cs-st-strategy-heading">Form follows uncompromising meaning.</h2>
                        <p className="cs-st-strategy-body">{cs.solution}</p>
                      </div>
                    </div>
                  </div>
                </RevealRoot>

                {cs.deliverables.length > 0 && (
                  <RevealRoot as="section" className="cs-st-sec cs-st-process-note" aria-label="Deliverables">
                    <div className="cs-st-container">
                      <div className="cs-st-deliverables-box" data-r="rise" style={{ '--i': 0 } as React.CSSProperties}>
                        <span className="mono cs-st-cat">[ CORE DELIVERABLES ARCHITECTURE ]</span>
                        <ul className="cs-deliverables-list">
                          {cs.deliverables.map((item, idx) => (
                            <li key={idx} className="cs-deliverable-item">
                              <span className="bullet-thread" aria-hidden="true">—</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </RevealRoot>
                )}

                {cs.pillars && (
                  <RevealRoot as="section" className="cs-pillars-section" data-inverse-section="">
                    <div className="cs-st-container">
                      <div className="cs-pillars-header">
                        <span className="ph-tag orange-tag" data-r="rise" style={{ '--i': 0 } as React.CSSProperties}>
                          [ THE 5 BRANDING PILLARS ]
                        </span>
                        <h2 className="heading cs-pillars-title" data-r="rise" style={{ '--i': 1 } as React.CSSProperties}>
                          The Complete Brand Architecture
                        </h2>
                        <p className="body muted cs-pillars-subtitle" data-r="rise" style={{ '--i': 2 } as React.CSSProperties}>
                          A rigorous, full-stack brand identity system built to endure across physical and digital touchpoints.
                        </p>
                      </div>

                      <div className="cs-pillars-grid">
                        {Object.entries(cs.pillars).map(([key, pillar], pIdx) => {
                          if (!pillar) return null;
                          return (
                            <article key={key} className="cs-pillar-card" data-r="rise" style={{ '--i': pIdx } as React.CSSProperties}>
                              <span className="pillar-title-tag mono">{pillar.title}</span>
                              <h3 className="pillar-name">{pillar.summary}</h3>
                              <ul className="pillar-details-list">
                                {pillar.details.map((point, i) => (
                                  <li key={i} className="pillar-detail-item">
                                    <span className="pillar-bullet" aria-hidden="true">✦</span>
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  </RevealRoot>
                )}
              </>
            )}

            {/* Iconic Vector Signature Specimen Card (matching Softtouch .cs-st-detail-card) */}
            <RevealRoot as="section" className="cs-st-sec cs-st-detail-section" aria-label="Iconic Vector Signature">
              <div className="cs-st-container cs-st-detail-wrap">
                <div className="cs-st-detail-card" data-r="rise" style={{ '--i': 0 } as React.CSSProperties}>
                  <div className="cs-st-detail-layout">
                    <div className="cs-st-detail-thumb">
                      <div className="cs-st-detail-thumb-mark" role="img" aria-label={project.preview.alt}>
                        {project.preview.mark ? <Mark id={project.preview.mark} /> : <span>{project.name}</span>}
                      </div>
                    </div>
                    <div className="cs-st-detail-content">
                      <span className="mono cs-st-cat">[ ICONIC VECTOR SIGNATURE ]</span>
                      <h3 className="cs-st-detail-title">Geometry, proportion &amp; resonance</h3>
                      <p className="body cs-st-detail-p">
                        Designed to retain instant legibility at 16px favicon scale and monumental impact on architectural signage and tactile packaging finishes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealRoot>

            {/* Closing CTA & Study Navigation (matching Softtouch .cs-st-closing) */}
            <RevealRoot as="section" className="cs-st-sec cs-st-closing" aria-label="Collaboration and Project Navigation">
              <div className="cs-st-container">
                <div className="cs-enquiry-banner" data-r="rise" style={{ '--i': 0 } as React.CSSProperties}>
                  <div className="cs-enquiry-content">
                    <span className="ph-tag orange-tag mono">[ START A COLLABORATION ]</span>
                    <h2 className="heading cs-enquiry-title">Ready for an enduring brand system?</h2>
                    <p className="body muted">
                      Direct founder-to-founder collaboration from initial positioning through production-ready packaging and digital applications.
                    </p>
                  </div>
                  <CTAButton href={enquiryHref} label="Start your project" />
                </div>

                <nav className="cs-pagination-nav-bar" aria-label="Case study navigation" data-r="rise" style={{ '--i': 1 } as React.CSSProperties}>
                  <Link href={prevProject.href ?? `/work/${prevProject.id}/`} className="cs-page-nav cs-nav-prev">
                    <span className="small mono muted">← Previous Study</span>
                    <strong className="nav-project-name">{prevProject.name}</strong>
                    <span className="small muted">{prevProject.category}</span>
                  </Link>

                  <Link href={nextProject.href ?? `/work/${nextProject.id}/`} className="cs-page-nav cs-nav-next">
                    <span className="small mono muted">Next Study →</span>
                    <strong className="nav-project-name">{nextProject.name}</strong>
                    <span className="small muted">{nextProject.category}</span>
                  </Link>
                </nav>
              </div>
            </RevealRoot>
          </main>

          <FooterClose />
        </div>
      )}
    </article>
  );
}
