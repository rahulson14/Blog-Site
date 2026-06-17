import PostCard from '@/components/PostCard';
import styles from './page.module.css';
import Link from 'next/link';
import { posts } from '@/data/mockPosts';

export default function Home() {
  const featuredPost = posts.find(p => p.slug === 'productivity-hacks');
  const recentPosts = posts.filter(p => p.slug !== 'productivity-hacks').slice(0, 6);

  return (
    <main>
      <div className="container">
        {/* Massive Hero Text */}
        <div className={styles.heroText}>
          RAHUL'S LOG
        </div>

        {/* Category Bar Marquee */}
        <div className={styles.categoryBarContainer}>
          <div className={styles.marqueeTrack}>
            {[...Array(8)].map((_, index) => (
              <div key={index} className={styles.marqueeContent} aria-hidden={index !== 0}>
                <Link href="/category/projects">PROJECTS</Link>
                <span className={styles.divider}>|</span>
                <Link href="/category/notes">NOTES</Link>
                <span className={styles.divider}>|</span>
                <Link href="/category/journal">JOURNAL</Link>
                <span className={styles.divider}>|</span>
                <Link href="/category/career">CAREER</Link>
                <span className={styles.divider}>|</span>
                <Link href="/category/opinions">OPINIONS</Link>
                <span className={styles.divider}>|</span>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Section */}
        <section className={styles.featuredSection}>
          <div className={styles.featuredLeft}>
            <h1 className={`${styles.featuredHeading} serif`}>
              A modern magazine<br />for curious minds
            </h1>
            <p className={styles.featuredSubheading}>
              Dive into well-crafted stories, interviews, and guides designed to inform, inspire, and keep you updated with the latest in tech, and creativity.
            </p>

            <div className={styles.newsletterBox}>
              <h3 className="serif">Don't miss a thing</h3>
              <p>Subscribe to get updates straight to your inbox.</p>
              <form className={styles.subscribeForm}>
                <input type="email" placeholder="Enter your email" />
                <button type="submit">SUBSCRIBE</button>
              </form>
            </div>
          </div>
          <div className={styles.featuredRight}>
            <PostCard {...featuredPost} isFeatured={true} />
          </div>
        </section>

        {/* Recent Posts Section */}
        <section className={styles.recentSection}>
          <div className={styles.recentHeader}>
            <h2 className={`${styles.recentTitle} serif`}>Recent posts</h2>
            <Link href="/blogs" className={styles.viewAllBtn}>VIEW ALL POSTS</Link>
          </div>
          <div className={styles.tickLine}></div>
          <div className={styles.recentGrid}>
            {recentPosts.map((post) => (
              <PostCard key={post.slug} {...post} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
