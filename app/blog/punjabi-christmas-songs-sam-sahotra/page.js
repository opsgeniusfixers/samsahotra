import Link from 'next/link'
import {releases, videos} from '../../../lib/catalog.mjs'
import {guide} from '../guide'
import styles from '../blog.module.css'

const {title, description, path, image, date} = guide
const single = releases.find(song => song.slug === 'khushiyaan')
const tappe = videos.find(video => video.videoId === 'EB3jtJXoygY')
const url = 'https://samsahotra.com' + path

export const metadata = {
  title, description, alternates: {canonical: path},
  openGraph: {type: 'article', url, title, description, publishedTime: date,
    images: [{url: image, width: 1334, height: 774, alt: 'Sam Sahotra playing acoustic guitar'}]},
  twitter: {card: 'summary_large_image', title, description, images: [image]},
}

const post = {
  '@context': 'https://schema.org', '@type': 'BlogPosting',
  headline: title, description, image, datePublished: date, mainEntityOfPage: url,
  author: {'@type': 'Organization', name: 'Sam Sahotra Music', url: 'https://samsahotra.com/'},
  about: {'@id': 'https://samsahotra.com/#artist'},
}

export default function ChristmasGuide() {
  return <main id="main-content" className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(post).replace(/</g, '\\u003c')}} />
    <article>
      <header>
        <Link className="eyebrow" href="/blog">← MUSIC BLOG</Link>
        <h1>{title}</h1>
        <time dateTime={date}>{guide.label}</time> · Sam Sahotra Music
      </header>
      <img className={styles.photo} src={image} width={1334} height={774} alt="Sam Sahotra playing acoustic guitar" />
      <div className={styles.copy}>
        <p className={styles.intro}>If you could send just one Christmas song to someone you haven’t spoken to in a while, which one would you choose?</p>
        <p>There’s a surprisingly good answer tucked away in the last few verses of “Christmas De Tappe.” Start the playlist with a greeting that will sound familiar in many Punjabi homes this December.</p>

        <h2>1. Happy Wada Din</h2>
        <p>Say the title out loud. You switch languages after the very first word. “Happy” comes easily in English, and then comes <em lang="pa-Latn">Wada Din</em>, the Punjabi name for Christmas. It means “the big day.”</p>
        <p>You might also see it written <a href="https://worship.calvin.edu/resources/articles/celebrating-christmas-pakistan"><em lang="pa-Latn">Wadda Din</em></a>. In Urdu, the greeting uses <em lang="ur-Latn">Bara Din</em>. If the people around your table grew up speaking different languages, try asking what they called Christmas as children. You may hear “Christmas,” “Wada Din” and “Bara Din” before the song is over.</p>
        <p>“Happy Wada Din” and the next song both appear on Sam Sahotra’s album <Link href="/music/the-light"><em>The Light</em></Link>. Play them back to back and listen for those two Punjabi words to come around again.</p>
        <p className={styles.listen}><a href="https://music.apple.com/us/album/happy-wada-din/1721545110?i=1721545120">Play Happy Wada Din on Apple Music ↗</a></p>

        <h2>2. Christmas De Tappe</h2>
        <p>The opening verses give us one image of Jesus after another. He is the light of the world, a star, a healer. Then, near the end, the song turns to the people singing it.</p>
        <p>When you hear <em lang="pa-Latn">Wadda Din</em>, listen closely to what follows. The next line asks everyone celebrating Christmas to make peace and go to one another. The final verse takes that thought a step further, singing of Jesus bringing the world back to God.</p>
        <p>That little turn is why this is the song to send if you’ve been putting off a call. You could send it with a voice note as simple as “I heard this and thought of you. Can we talk on Christmas morning?”</p>
        <p>Pastor Bashir Khurshid wrote the words to a traditional melody. Akash Pervaiz provided the music, and Sam sang the song and directed the video, which he shared in December 2018.</p>
        <p className={styles.listen}><a href={tappe.url}>Watch Christmas De Tappe on YouTube ↗</a></p>

        <h2>3. Khushiyaan</h2>
        <p><em lang="pa-Latn">Khushiyaan</em> is plural. In English, you could call it “joys.” Think of the difference between wishing someone joy and asking them to name the things that brought them joy this year.</p>
        <p>That’s a good way to finish this little playlist. As the song celebrating the birth of Jesus Christ comes to an end, give everyone a turn. Maybe it was a new baby in the family. Maybe it was the sound of a familiar voice on the phone after a long silence.</p>
        <p>Sam Sahotra wrote and composed <Link href="/music/khushiyaan">“Khushiyaan.”</Link> Akash Pervaiz handled the music, mixing and mastering. SS Records released the single on December 10, 2026.</p>
        <p className={styles.listen}>
          <a href="https://www.youtube.com/watch?v=AMxD8OSTaf8">Watch Khushiyaan ↗</a>
          <a href={single.spotify}>Spotify ↗</a>
          <a href={single.href}>Apple Music ↗</a>
        </p>

        <h2>One more for Christmas morning</h2>
        <p>While the first cup of tea is brewing, put on <Link href="/music/yesu-aya-hai">“Yesu Aya Hai”</Link> from December 2025. Its title says in three words what the whole celebration is about. Jesus has come.</p>
        <p><Link href="/videos/gospel">Explore more of Sam’s Christmas and gospel videos →</Link></p>
      </div>
    </article>
  </main>
}
