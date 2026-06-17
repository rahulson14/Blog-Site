"use client";

import { useState } from 'react';
import { posts } from '@/data/mockPosts';
import PostCard from '@/components/PostCard';
import styles from './page.module.css';

const categories = ['All', 'Projects', 'Notes', 'Journal', 'Career', 'Opinions'];

export default function AllBlogsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <main className="container">
      <div className={styles.header}>
        <h1 className={styles.massiveTitle}>ALL POSTS</h1>
        <div className={styles.headerMeta}>
          <p className={styles.subtitle}>
            Explore all our well-crafted stories, interviews, and guides designed to inform and inspire.
          </p>
          <div className={styles.countBadge}>
            [ {filteredPosts.length} ARTICLES ]
          </div>
        </div>
      </div>

      <div className={styles.filterBar}>
        <span className={styles.filterLabel}>Filter by:</span>
        <div className={styles.filterButtons}>
          {categories.map(cat => (
            <button 
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <PostCard key={post.slug} {...post} />
          ))
        ) : (
          <p className={styles.emptyState}>No articles found for this category.</p>
        )}
      </div>
    </main>
  );
}
