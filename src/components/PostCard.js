import Link from 'next/link';
import styles from './PostCard.module.css';

export default function PostCard({ no, title, category, author, readTime, imageUrl, slug, isFeatured = false }) {
  return (
    <div className={`${styles.card} ${isFeatured ? styles.featured : ''}`}>
      <div className={styles.topBar}>
        <div className={styles.circles}>
          <span className={styles.circle}></span>
          <span className={styles.circle}></span>
          <span className={styles.circle}></span>
        </div>
        <span className={styles.dashedLine}></span>
        {isFeatured && (
          <>
            <span className={styles.featuredTag}>FEATURED</span>
            <span className={styles.dashedLine}></span>
          </>
        )}
        <span className={styles.noText}>[NO. {no}]</span>
      </div>
      <Link href={`/blogs/${slug}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <img src={imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'} alt={title} className={styles.image} />
        </div>
      </Link>
      <div className={styles.content}>
        {isFeatured ? (
          <>
            <div className={styles.meta}>
              <span className={styles.category}>{category}</span>
              <span className={styles.authorInfo}>
                by {author} <span className={styles.divider}>|</span> {readTime}
              </span>
            </div>
            <Link href={`/blogs/${slug}`}>
              <h3 className={`${styles.title} serif`}>{title}</h3>
            </Link>
          </>
        ) : (
          <>
            <div className={styles.meta}>
              <span className={styles.category}>{category}</span>
              <span className={styles.authorInfo}>
                by {author} <span className={styles.divider}>|</span> {readTime}
              </span>
            </div>
            <Link href={`/blogs/${slug}`}>
              <h3 className={`${styles.title} serif`}>{title}</h3>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
