import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, MoveUpRight, Code2, BookOpen, Users, Terminal, Compass, Orbit } from 'lucide-react';
import ShowcaseExperience from '@/components/showcase-experience';
import HeroOrbital from '@/components/hero-orbital';
import { getHomeConfig, getPages, getProjects, imagePath } from '@/lib/content';

export default function Home() {
  const config = getHomeConfig();
  const extra = config.extra || {};
  const events = extra.events_carousel || [];
  const features = extra.features_section?.features || [];
  const showcase = (extra.showcase_section?.tabs || []).map((tab: any) => ({
    name: tab.name,
    title: tab.title,
    description: tab.description,
    image: tab.image,
  }));
  const testimonials = extra.social_proof_section?.testimonials || [];
  const cta = extra.final_cta_section || {};
  const projects = getProjects().slice(0, 3);
  const blogs = getPages('blog').slice(0, 3);

  return (
    <>
      <section className="hero dune-hero">
        <div className="hero-image" data-parallax />
        <div className="hero-grain" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="pulse-dot" /> MNNIT ALLAHABAD <span className="kicker-line" /> EST. 2010</div>
          <h1>Ideas are<br /><em>the beginning</em><br />of everything<span className="period">.</span></h1>
          <p className="hero-description">A community of curious minds, relentless builders and problem solvers. We learn together, make things that matter, and push the edge of what’s possible.</p>
          <div className="hero-actions">
            <Link href="/about" className="button button-primary">Discover the club <MoveUpRight size={16} /></Link>
            <Link href="/events" className="text-link">Explore our universe <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <HeroOrbital />
        <div className="hero-side-note">CURIOSITY IS A FORM OF COURAGE</div>
        <div className="hero-bottom">
          <span>01 — 04 / THE BEGINNING</span>
          <span className="hero-scroll-cue">SCROLL TO EXPLORE <ArrowDown size={13} /></span>
          <span>25°29′ N&nbsp; 81°52′ E</span>
        </div>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
      </section>

      <section className="intro-section section-pad">
        <div className="intro-rail"><div className="section-label" data-reveal><span>01</span> / THE COLLECTIVE</div><span className="intro-rail-line" /></div>
        <div className="intro-main">
          <div className="intro-grid">
            <h2 data-reveal>Not just a club.<br /><em>A catalyst.</em></h2>
            <div className="intro-copy" data-reveal>
              <p>We are the Computer Coding Club of MNNIT Allahabad — a space where curiosity turns into capability, ideas turn into products, and people turn into a community.</p>
              <Link href="/about" className="under-link">A little more about us <ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <div className="stats-row" data-reveal>
            <div><strong>2010</strong><span>THE YEAR IT BEGAN</span></div>
            <div><strong>50<span>+</span></strong><span>EVENTS &amp; EXPERIENCES</span></div>
            <div><strong>200<span>+</span></strong><span>ACTIVE MEMBERS</span></div>
            <div><strong>15<span>+</span></strong><span>OPEN SOURCE PROJECTS</span></div>
          </div>
        </div>
      </section>

      <section className="events-section section-pad">
        <div className="section-heading" data-reveal>
          <div><div className="section-label"><span>02</span> / FIELD NOTES</div><h2>Where ideas<br /><em>come alive.</em></h2></div>
          <Link href="/events" className="under-link">All events <ArrowUpRight size={15} /></Link>
        </div>
        <div className="event-grid">
          {events.map((event: any, index: number) => (
            <Link href="/events" className={`event-card event-card-${index + 1}`} key={event.name}>
              <div className="event-image" style={{ backgroundImage: `linear-gradient(0deg,rgba(16,12,8,.88),transparent 75%),url('${imagePath(event.image)}')` }} />
              <span className="event-number">0{index + 1}</span>
              <div className="event-info"><span className="eyebrow">{event.type}</span><h3>{event.name}</h3><p>{event.description}</p><span className="event-cta">EXPLORE <ArrowUpRight size={14} /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-bg" />
        <div className="manifesto-contour manifesto-contour-one" />
        <div className="manifesto-contour manifesto-contour-two" />
        <div className="manifesto-inner" data-reveal><span className="eyebrow">A SIMPLE BELIEF</span><p>We don’t wait for<br />the <em>future.</em><br />We build it.</p><span className="manifesto-caption">LEARN. BUILD. SHARE. REPEAT.</span></div>
        <div className="manifesto-mark" aria-hidden="true"><Image src="/images/logo/cclogo.webp" alt="" width={240} height={215} /></div>
      </section>

      <section className="offer-section section-pad">
        <div className="section-heading" data-reveal>
          <div><div className="section-label"><span>03</span> / THE TOOLKIT</div><h2>Room to <em>grow.</em></h2></div>
          <p className="heading-aside">From first principles to frontier tech —<br />find your path, then make it your own.</p>
        </div>
        <div className="offer-grid">
          {features.map((feature: any, index: number) => {
            const icons = [BookOpen, Code2, Terminal, Users, Compass, Orbit];
            const Icon = icons[index % icons.length];
            return <div className="offer-card" data-reveal key={feature.title}><span className="offer-icon"><Icon size={20} /></span><span className="offer-no">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.desc}</p></div>;
          })}
        </div>
        <div className="offer-bottom"><Link href="/roadmaps" className="button button-outline">Find your roadmap <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="showcase-section section-pad">
        <div className="section-label" data-reveal><span>04</span> / BEYOND THE SCREEN</div>
        <ShowcaseExperience tabs={showcase} />
      </section>

      <section className="selected-section section-pad">
        <div className="section-heading" data-reveal>
          <div><div className="section-label"><span>05</span> / MADE HERE</div><h2>Selected <em>work.</em></h2></div>
          <Link href="/projects" className="under-link">View all projects <ArrowUpRight size={15} /></Link>
        </div>
        <div className="selected-list">
          {projects.map((project: any, index: number) => (
            <a className="selected-item" href={project.repo_url} target="_blank" rel="noreferrer" key={project.title}>
              <span className="selected-index">0{index + 1}</span>
              <div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tech_stack?.map((tech: string) => <span key={tech}>{tech}</span>)}</div></div>
              <ArrowUpRight className="selected-arrow" />
            </a>
          ))}
        </div>
      </section>

      <section className="journal-section section-pad">
        <div className="section-heading" data-reveal>
          <div><div className="section-label"><span>06</span> / THE JOURNAL</div><h2>Thoughts in <em>progress.</em></h2></div>
          <Link href="/blog" className="under-link">Read the journal <ArrowUpRight size={15} /></Link>
        </div>
        <div className="journal-grid">
          {blogs.map((blog, index) => <Link href={`/blog/${blog.slug}`} className="journal-card" key={blog.slug}><span className="eyebrow">{blog.date || 'CC JOURNAL'} · 0{index + 1}</span><h3>{blog.title}</h3><p>{blog.description || 'Ideas, learnings and experiences from the CC community.'}</p><span className="under-link">Read story <ArrowUpRight size={14} /></span></Link>)}
        </div>
      </section>

      <section className="testimonials-section section-pad">
        <div className="section-heading" data-reveal>
          <div><div className="section-label"><span>07</span> / WORDS FROM THE COMMUNITY</div><h2>Built on <em>belonging.</em></h2></div>
          <span className="eyebrow">A FEW WORDS FROM OUR ALUMNI</span>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial: any) => <article className="testimonial-card" key={testimonial.author}><span className="testimonial-quote">“</span><p>{testimonial.quote}</p><div><strong>{testimonial.author}</strong><span>{testimonial.role}</span></div></article>)}
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-orbit" />
        <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>{cta.title || 'Come curious. Leave capable.'}</h2>
        <p>{cta.description || 'There’s always room for one more idea, one more builder, one more possibility.'}</p>
        <Link href={cta.button?.url || '/contact'} className="button button-primary">{cta.button?.text || 'Find your people'} <ArrowUpRight size={16} /></Link>
      </section>
    </>
  );
}
