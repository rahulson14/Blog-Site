import Link from 'next/link';
import { posts } from '@/data/mockPosts';
import styles from './page.module.css';

export default function CategoriesDirectoryPage() {
  const categories = ['Projects', 'Notes', 'Journal', 'Career', 'Opinions'];

  return (
    <main className="container">
      <div className={styles.header}>
        <h1 className={styles.massiveTitle}>TOPICS</h1>
        <p className={styles.subtitle}>
          Browse articles by category and explore specific areas of interest.
        </p>
      </div>

      <div className={styles.directory}>
        {categories.map((cat, index) => {
          const count = posts.filter(p => p.category.toLowerCase() === cat.toLowerCase()).length;
          
          return (
            <Link href={`/category/${cat.toLowerCase()}`} key={cat} className={styles.categoryRow}>
              <div className={styles.rowLeft}>
                <span className={styles.index}>0{index + 1}</span>
                <h2 className={styles.categoryName}>{cat}</h2>
              </div>
              <div className={styles.rowRight}>
                <span className={styles.count}>[ {count} ARTICLES ]</span>
                <div className={styles.arrow}>→</div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
