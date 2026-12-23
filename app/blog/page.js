import Link from 'next/link'
import {guide} from './guide'
import styles from './blog.module.css'

const title = 'Music Blog | Sam Sahotra'
const description = 'Listening guides, song stories and new releases from Sam Sahotra.'
export const metadata = {
  title, description, alternates: {canonical: '/blog'},
  openGraph: {title, description, url: '/blog', images: [guide.image]},
}

export default function Blog() {
  return <main id="main-content" className={styles.page}>
    <div className="eyebrow">SAM SAHOTRA</div>
    <h1>Music blog</h1>
    <Link className={styles.feature} href={guide.path}>
      <img src={guide.image} width={1334} height={774} alt="Sam Sahotra playing acoustic guitar" />
      <div>
        <time dateTime={guide.date}>{guide.label}</time>
        <h2>{guide.title}</h2>
        <p>{guide.description}</p>
        <span>Read the listening guide →</span>
      </div>
    </Link>
  </main>
}
