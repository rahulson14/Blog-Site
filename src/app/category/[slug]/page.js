import { getPostsByCategory } from '@/data/mockPosts';
import PostCard from '@/components/PostCard';
import styles from './page.module.css';

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  
  // Clean up the slug for display
  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);
  const posts = getPostsByCategory(slug);

  return (
    <main className="container">
      <div className={styles.header}>
        <h1 className={`${styles.title} serif`}>{categoryName}</h1>
        <p className={styles.subtitle}>
          Explore the latest articles, tutorials, and insights from the {categoryName} category.
        </p>
      </div>

      <div className={styles.grid}>
        {posts.length > 0 ? (
          posts.map(post => (
            <PostCard key={post.slug} {...post} />
          ))
        ) : (
          <p className={styles.empty}>No posts found in this category.</p>
        )}
      </div>
    </main>
  );
}
