import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import AudienceStrip from '../components/AudienceStrip';
import { HomeSignalArt } from '../components/HeroIllustrations';
import { FeatureExplorer } from '../components/FeatureShowcase';
import TestimonialsSection from '../components/TestimonialsSection';
import JourneySection from '../components/JourneySection';
import FaqSection from '../components/FaqSection';
import DemoSection from '../components/DemoSection';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { HOME_DATA } from '../data/home';
import { PAGE_META } from '../data/site';

export default function HomePage() {
  const {
    hero,
    audienceStrips,
    whatChanges,
    features,
    industriesSection,
    testimonials,
    journey,
    // team, // hidden for now
    faqs,
    demo,
  } = HOME_DATA;

  return (
    <Layout meta={PAGE_META.home}>
      {/* Compact Dark Enterprise Command Hero */}
      <section className="hero-shell hero-home hero-dark">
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
              <a className="btn mint" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </a>
              <a className="btn glass" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </a>
            </div>
            <div className="hero-mini-grid" aria-label="Core capabilities">
              <div className="hero-mini-item">
                <strong>4 enquiries → 1</strong>
                <span>Single lead profile</span>
              </div>
              <div className="hero-mini-item">
                <strong>Right pace</strong>
                <span>Matched by source</span>
              </div>
              <div className="hero-mini-item">
                <strong>Day 1 → next sale</strong>
                <span>Guided upsell offers</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <HomeSignalArt
              label={hero.artLabel}
              sources={hero.sources}
              outputs={hero.outputs}
            />
          </motion.div>
        </div>
      </section>

      {/* Audience Strip */}
      <AudienceStrip rows={audienceStrips} />

      {/* Bento Pillars: What changes with CleverIntent */}
      <section className="band slate" id={whatChanges.id}>
        <div className="wrap">
          <Reveal className="band-head">
            <h2>{whatChanges.heading}</h2>
          </Reveal>
          <StaggerGroup className="bento-pillars">
            {whatChanges.items.map((item, idx) => (
              <StaggerItem key={item.linkLabel}>
                <article className="pillar-card" style={{ height: '100%' }}>
                  <span className="pillar-index">0{idx + 1}</span>
                  <p className="big">
                    {item.titlePrefix}
                    <em>{item.titleAccent}</em>
                    {item.titleSuffix || ''}
                  </p>
                  <p className="desc">{item.description}</p>
                  <a className="go" href={item.href}>
                    {item.linkLabel}
                  </a>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Interactive 3-tab feature explorer */}
      <section className="band grid-bg">
        <div className="wrap">
          <FeatureExplorer features={features} includeLearning />
        </div>
      </section>

      {/* Industry Explorer */}
      <section className="band mint-layer">
        <div className="wrap">
          <Reveal className="band-head">
            <h2>{industriesSection.heading}</h2>
          </Reveal>
          <StaggerGroup className="inds">
            {industriesSection.cards.map((card) => (
              <StaggerItem key={card.key}>
                <Link className="ind" to={card.to} style={{ height: '100%' }}>
                  <div className="thumb">
                    <img
                      src={
                        card.key === 'education'
                          ? '/assets/education-campus.jpg'
                          : '/assets/real-estate-skyline.jpg'
                      }
                      alt={card.title}
                      width="960"
                      height="540"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="thumb-badge">
                      {card.key === 'education' ? 'Admissions AI CRM' : 'Property Sales AI CRM'}
                    </span>
                  </div>
                  <div className="bd">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                    <span className="go">{card.cta}</span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection data={testimonials} />

      {/* Journey */}
      <JourneySection data={journey} />

      {/* Team — hidden for now
      <section className="band" id="team">
        <div className="wrap">
          <Reveal className="band-head">
            <h2>{team.heading}</h2>
            <p className="lead">{team.lead}</p>
          </Reveal>
          <StaggerGroup className="team">
            {team.members.map((member) => (
              <StaggerItem key={member.name}>
                <div className="member" style={{ height: '100%' }}>
                  <div className="photo">
                    <img
                      src={member.photo}
                      alt={member.name}
                      width="480"
                      height="480"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
      */}

      {/* FAQ */}
      <FaqSection data={faqs} />

      {/* Demo */}
      <DemoSection data={demo} />
    </Layout>
  );
}
