import Link from 'next/link';
import BrandLinks from './brand-links';
import {catalog} from '../lib/site-catalog.mjs';

const release = catalog.find(song => song.slug === 'khushiyaan');
const video = 'https://www.youtube.com/watch?v=AMxD8OSTaf8';
const external = {target: '_blank', rel: 'noopener noreferrer'};

function Arrow(){return <span aria-hidden="true">↗</span>}
export default function Home(){
  return <main id="main-content">
    <section className="artist-hero" aria-labelledby="hero-title">
      <style>{`
        .release-hero .artist-intro h1 {font-size:clamp(46px,7.25vw,104px);letter-spacing:-.055em}
        .release-hero .artist-roles {font:italic 26px/1.25 var(--serif);color:var(--gold)}
        .release-hero .artist-actions {display:grid;grid-template-columns:1fr 1fr;max-width:358px}
        .release-hero .primary {grid-column:1/-1}
        .release-hero .artist-actions a {white-space:nowrap;padding-inline:12px}
        .release-hero figcaption a:hover {color:var(--gold)}
        @media(max-width:900px){
          .release-hero .artist-intro h1 {font-size:clamp(46px,15vw,86px)}
          .release-hero .artist-roles {font-size:22px}
          .release-hero .artist-actions {margin-inline:auto}
          .release-hero .artist-kicker {font-size:9px;letter-spacing:.15em}
        }
        @media(max-width:360px){
          .release-hero .artist-actions a {padding-inline:6px;gap:5px}
        }
      `}</style>
      <div className="shell artist-hero-grid release-hero">
        <div className="artist-intro">
          <div className="eyebrow artist-kicker"><span aria-hidden="true"/> OUT NOW · CHRISTMAS SINGLE</div>
          <h1 id="hero-title">{release.title}</h1>
          <p className="artist-roles">by Sam Sahotra</p>
        </div>
        <figure className="artist-portrait">
          <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3BgIywJNmn2P0G4O6tVOHZM9M9j/c790fbea-af10-46a7-a50e-20d21b62d598.jpg" width={1334} height={774} fetchPriority="high" loading="eager" alt="Sam Sahotra playing acoustic guitar"/>
          <figcaption>
            <Link href="/music">EXPLORE MUSIC <Arrow/></Link>
            <span aria-hidden="true"/>
            <Link href="/about">BIOGRAPHY <Arrow/></Link>
          </figcaption>
        </figure>
        <div className="artist-story">
          <p>Celebrate the birth of Jesus Christ with this Punjabi Christmas song, written and composed by Sam Sahotra.</p>
          <div className="artist-actions">
            <a className="button primary" href={video} {...external}><span aria-hidden="true">▶</span> Watch on YouTube <Arrow/></a>
            <a className="button secondary" href={release.spotify} {...external}>Spotify <Arrow/></a>
            <a className="button secondary" href={release.href} {...external}>Apple Music <Arrow/></a>
          </div>
        </div>
      </div>
    </section>
<section className="platform-band" aria-label="Streaming platforms"><div className="shell platforms"><div className="platform-heading"><p className="micro-label">YOUR MUSIC. YOUR WAY.</p><strong>Listen everywhere.</strong></div><BrandLinks items={['spotify','apple','itunes','youtube','soundcloud']} variant="stream" label="Music streaming platforms"/></div></section>
<section className="home-explore"><div className="shell section"><div className="heading"><div><div className="eyebrow">DISCOVER MORE</div><h2>Explore the <em>website.</em></h2></div></div><div className="explore-grid">{[['radio','Radio','Listen to Punjabi and gospel songs online.','♫'],['music/albums','Albums','Browse original band and solo albums.','♫'],['music/singles','Singles','Explore individual music releases.','♪'],['videos/commercial','Commercial music videos','Watch Punjabi and commercial music videos.','▶'],['videos/gospel','Gospel music videos','Watch songs of faith and Christmas music.','▶'],['blog','Music blog','Three Punjabi Christmas songs by Sam Sahotra.','✎'],['about','Biography','Explore the artist’s journey, faith and purpose.','✦'],['ventures','Ventures','Explore business and humanitarian initiatives.','↗'],['connect','Connect','Follow the latest updates and social profiles.','↗'],['contact','Contact','Bookings, collaborations and media inquiries.','✉']].map(([slug,title,description,icon])=><Link id={slug.replaceAll('/','-')} key={slug} href={'/'+slug} className="explore-card"><span className="explore-icon" aria-hidden="true">{icon}</span><div><h3>{title}</h3><p>{description}</p></div><Arrow/></Link>)}</div></div></section>
</main>}
