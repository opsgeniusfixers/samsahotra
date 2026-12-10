import Link from 'next/link';
import BrandLinks from './brand-links';
import {Artwork} from './release-library';
import {catalog,links} from '../lib/site-catalog.mjs';
const external={target:'_blank',rel:'noopener noreferrer'};
function Arrow(){return <span aria-hidden="true">↗</span>}
export default function Home(){const latest=catalog[0];return <main id="main-content">
<style>{`
.christmas-hero{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 77% 34%,#6e281e66,transparent 55%),radial-gradient(ellipse at 5% 100%,#50101f66,transparent 55%),linear-gradient(115deg,#180b12,#281016 57%,#11131d);border-bottom:1px solid #e5bd7c40}
.christmas-hero::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 13% 18%,#f6ca8c 0 1px,transparent 2px),radial-gradient(circle at 38% 8%,#d2a770 0 1px,transparent 2px),radial-gradient(circle at 91% 9%,#f6ca8c 0 2px,transparent 4px);opacity:.65}
.christmas-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.95fr);gap:clamp(28px,5.8vw,82px);align-items:center;padding-block:clamp(32px,5vw,70px)}
.christmas-copy{min-width:0;animation:enter .65s var(--ease) both}
.christmas-kicker{display:flex;align-items:center;flex-wrap:wrap;gap:12px;color:#f8d998;font-size:11px;font-weight:700;letter-spacing:.15em}
.christmas-status{display:inline-flex;align-items:center;gap:8px;border:1px solid #e5bd7c80;background:#80192d50;border-radius:999px;padding:8px 13px;letter-spacing:.12em}
.christmas-status::before{content:'';width:7px;height:7px;background:#ffdb93;border-radius:50%;box-shadow:0 0 13px #e5bd7c}
.christmas-title{font:italic 400 clamp(48px,6.9vw,106px)/1.02 var(--serif);letter-spacing:-.065em;color:#ffda92;margin:22px 0 8px;text-shadow:0 4px 30px #e5a83d25;overflow-wrap:normal}
.christmas-byline{font:400 clamp(24px,3vw,40px)/1.2 var(--serif);color:#fff0d4}
.christmas-rule{width:88px;height:1px;background:linear-gradient(90deg,#f5d899,transparent);margin:25px 0}
.christmas-description{font-size:clamp(15px,1.3vw,18px);line-height:1.7;color:#e0c9bb;max-width:470px}
.christmas-credit{margin-top:16px;font-size:13px;color:#f2d7a5}
.christmas-actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-top:26px}
.christmas-actions .button{min-height:48px}
.christmas-actions .primary{background:#f1cd88;border-color:#f1cd88;color:#281016}
.christmas-youtube{display:block;color:#d8b99a;font-size:12px;margin-top:14px}
.christmas-poster{margin:0;width:100%;max-width:550px;justify-self:end;position:relative;border-radius:17px;overflow:hidden;box-shadow:0 20px 68px #0009,0 0 48px #a75e2922;border:1px solid #edc17875;animation:enter .85s var(--ease) both}
.christmas-poster img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain}
.christmas-artist-strip{display:flex;align-items:center;justify-content:space-between;gap:22px;border-top:1px solid #e5bd7c35;padding-block:18px 24px}
.christmas-artist-info strong{display:block;font:400 25px/1.2 var(--serif);color:#fff0d4}
.christmas-artist-info p{color:var(--muted);font-size:12px;margin-top:5px}
.christmas-artist-strip .artist-release-strip{max-width:440px;flex:1}
@media(max-width:900px){.christmas-grid{grid-template-columns:1fr;gap:22px;padding-block:28px}.christmas-copy{text-align:center}.christmas-kicker,.christmas-actions{justify-content:center}.christmas-title{font-size:clamp(49px,11vw,83px);margin-top:16px}.christmas-description{margin-inline:auto}.christmas-rule{margin:16px auto}.christmas-credit{margin-top:10px}.christmas-actions{margin-top:20px}.christmas-poster{justify-self:center;max-width:480px}.christmas-artist-strip{flex-wrap:wrap;justify-content:center;text-align:center}.christmas-artist-strip .artist-release-strip{flex:1 1 100%;text-align:left;max-width:480px}}
@media(max-width:420px){.christmas-kicker{font-size:10px;gap:8px;letter-spacing:.07em}.christmas-title{font-size:clamp(43px,12vw,55px)}.christmas-actions .button{padding-inline:13px}.christmas-poster{border-radius:12px}}
@media(prefers-reduced-motion:reduce){.christmas-copy,.christmas-poster{animation:none}}
`}</style>
<section className="christmas-hero" aria-labelledby="hero-title">
<div className="shell christmas-grid">
<div className="christmas-copy">
<div className="christmas-kicker"><span className="christmas-status">AUDIO OUT NOW</span><span>CHRISTMAS SONG 2026</span></div>
<h1 className="christmas-title" id="hero-title">Khushiyaan</h1>
<p className="christmas-byline">By Sam Sahotra</p>
<div className="christmas-rule" aria-hidden="true"/>
<p className="christmas-description">Celebrate the joy of Christmas and the birth of Jesus Christ with Khushiyaan, a new Punjabi Christmas song. The audio is out now worldwide on Apple Music, iTunes and Spotify.</p>
<p className="christmas-credit">Written and composed by Sam Sahotra · Music, mix &amp; mastering by Akash Pervaiz</p>
<div className="christmas-actions"><a className="button primary" href="https://music.apple.com/us/album/khushiyaan/6845484707?i=6845484708" {...external}><span aria-hidden="true">♫</span> Apple Music / iTunes <Arrow/></a><a className="button secondary" href="https://open.spotify.com/album/7xmF33pfpJZ4sU6qUz6cnK" {...external}>Listen on Spotify <Arrow/></a><Link className="button secondary" href="/music/khushiyaan">Release details <Arrow/></Link></div>
<a className="christmas-youtube" href="https://www.youtube.com/@samsahotra?sub_confirmation=1" {...external}>Subscribe on YouTube <Arrow/></a>
</div>
<figure className="christmas-poster"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3BgIywJNmn2P0G4O6tVOHZM9M9j/8eb9a747-7435-4477-ad2f-84a3d777c7e4.png" width={1248} height={1248} fetchPriority="high" loading="eager" alt="Khushiyaan Christmas Song 2026 by Sam Sahotra — promotional artwork with golden lettering, burgundy JOY, a manger and the star of Bethlehem"/></figure>
</div>
<div className="shell christmas-artist-strip"><div className="christmas-artist-info"><strong>Sam Sahotra</strong><p>Singer · Lyricist · Composer · Humanitarian · Entrepreneur</p></div><Link className="text-link" href="/about">Artist biography <Arrow/></Link>
<Link className="artist-release-strip" href={'/music/'+latest.slug}><div className="artist-release-cover"><Artwork release={latest}/></div><div className="artist-release-info"><span className="micro-label">LATEST RELEASE</span><strong>{latest.title}</strong><small>Sam Sahotra</small></div><span className="artist-release-cta"><span aria-hidden="true">▶</span><Arrow/></span></Link>
</div></section>
<section className="platform-band" aria-label="Streaming platforms"><div className="shell platforms"><div className="platform-heading"><p className="micro-label">YOUR MUSIC. YOUR WAY.</p><strong>Listen everywhere.</strong></div><BrandLinks items={['spotify','apple','itunes','youtube','soundcloud']} variant="stream" label="Music streaming platforms"/></div></section>
<section className="home-explore"><div className="shell section"><div className="heading"><div><div className="eyebrow">DISCOVER MORE</div><h2>Explore the <em>website.</em></h2></div></div><div className="explore-grid">{[['radio','Radio','Listen to Punjabi and gospel songs online.','♫'],['music/albums','Albums','Browse original band and solo albums.','♫'],['music/singles','Singles','Explore individual music releases.','♪'],['videos/commercial','Commercial music videos','Watch Punjabi and commercial music videos.','▶'],['videos/gospel','Gospel music videos','Watch songs of faith and Christmas music.','▶'],['about','Biography','Explore the artist’s journey, faith and purpose.','✦'],['ventures','Ventures','Explore business and humanitarian initiatives.','↗'],['connect','Connect','Follow the latest updates and social profiles.','↗'],['contact','Contact','Bookings, collaborations and media inquiries.','✉']].map(([slug,title,description,icon])=><Link id={slug.replaceAll('/','-')} key={slug} href={'/'+slug} className="explore-card"><span className="explore-icon" aria-hidden="true">{icon}</span><div><h3>{title}</h3><p>{description}</p></div><Arrow/></Link>)}</div></div></section>
</main>}
