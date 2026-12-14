import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import AudienceStrip from '../components/AudienceStrip';
import { EducationCampusArt } from '../components/HeroIllustrations';
import CaseStudiesSection from '../components/CaseStudiesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import { FeatureExplorer } from '../components/FeatureShowcase';
import JourneySection from '../components/JourneySection';
import { CapabilityIcon } from '../components/Icons';
import FaqSection from '../components/FaqSection';
import DemoSection from '../components/DemoSection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { EDUCATION_DATA } from '../data/education';
import { PAGE_META } from '../data/site';

export default function EducationPage() {
  const {
    hero,
    strip,
    obstacles,
    caseStudies,
    testimonials,
    features,
    journey,
    capabilities,
    faqs,
    demo,
  } = EDUCATION_DATA;

  return (
    <Layout meta={PAGE_META.education}>
      {/* Compact Mint Academic Blueprint Hero */}
      <section className="hero-shell hero-education">
        <div className="wrap hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">
              <span className="pulse-dot" />
              {hero.kicker}
            </span>
            <h1>{hero.title}</h1>
            <p className="lead">{hero.lead}</p>
            <div className="hero-cta">
              <a className="btn primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </a>
              <a className="btn line" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </a>
            </div>
            <div className="hero-mini-grid" aria-label="Admissions workflow">
              <div className="hero-mini-item">
                <strong>Priya · 4 touchpoints</strong>
                <span>One student profile</span>
              </div>
              <div className="hero-mini-item">
                <strong>Walk-ins today</strong>
                <span>Ad clicks this week</span>
              </div>
              <div className="hero-mini-item">
                <strong>Add-on offers</strong>
                <span>At the right moment</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <EducationCampusArt label={hero.artLabel} cards={hero.floatingCards} />
          </motion.div>
        </div>
      </section>

      {/* Built for */}
      <AudienceStrip rows={[strip]} />

      {/* Diagnostic Obstacles */}
      <section className="band grid-bg">
        <div className="wrap">
          <Reveal className="band-head">
            <h2>{obstacles.heading}</h2>
          </Reveal>
          <StaggerGroup className="cols">
            {obstacles.items.map((item, idx) => (
              <StaggerItem key={item.title}>
                <article className="diag-card" style={{ height: '100%' }}>
                  <span className="diag-num">0{idx + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Case Studies */}
      <CaseStudiesSection data={caseStudies} />

      {/* Testimonials */}
      <TestimonialsSection data={testimonials} />

      {/* Interactive 3-tab feature explorer */}
      <section className="band mint-layer">
        <div className="wrap">
          <FeatureExplorer features={features} includeLearning={false} />
        </div>
      </section>

      {/* Journey */}
      <JourneySection data={journey} />

      {/* Capabilities */}
      <section className="band grid-bg" id="features">
        <div className="wrap">
          <Reveal className="band-head">
            <h2>{capabilities.heading}</h2>
          </Reveal>
          <StaggerGroup className="cols">
            {capabilities.items.map((item) => (
              <StaggerItem key={item.title}>
                <article className="cap-card" style={{ height: '100%' }}>
                  <div className="cap-icon-box">
                    <CapabilityIcon name={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="soft" style={{ marginTop: 8, fontSize: 14 }}>
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection data={faqs} />

      {/* Demo */}
      <DemoSection data={demo} />
    </Layout>
  );
}
