'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import styles from './Header.module.css';
import { posts } from '@/data/mockPosts';

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      const results = posts.filter(post => 
        post.title.toLowerCase().includes(query) || 
        post.category.toLowerCase().includes(query) ||
        (post.author && post.author.toLowerCase().includes(query)) ||
        (post.content && post.content.toLowerCase().includes(query))
      );
      setSearchResults(results.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const handleResultClick = (slug) => {
    closeSearch();
    router.push(`/blogs/${slug}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && searchQuery.trim().length > 0) {
      const query = searchQuery.trim().toLowerCase();
      const categories = ['projects', 'notes', 'journal', 'career', 'opinions'];
      
      if (categories.includes(query)) {
        closeSearch();
        router.push(`/category/${query}`);
      } else if (searchResults.length > 0) {
        handleResultClick(searchResults[0].slug);
      }
    }
  };

  const isActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <div className={styles.navContainer}>
            <div className={styles.logo}>
              <Link href="/">RAHUL'S LOG</Link>
            </div>
            <nav className={styles.nav}>
              <Link href="/" className={styles.navLink}>
                {isActive('/') ? '■ ' : ''}HOME
              </Link>
              <Link href="/blogs" className={styles.navLink}>
                {isActive('/blogs') ? '■ ' : ''}BLOG
              </Link>
              <Link href="/categories" className={styles.navLink}>
                {isActive('/categories') ? '■ ' : ''}CATEGORIES
              </Link>
              <Link href="/about" className={styles.navLink}>
                {isActive('/about') ? '■ ' : ''}ABOUT
              </Link>
              <div className={styles.search} onClick={() => setIsSearchOpen(true)}>
                <span className={styles.searchIcon}>Q</span> Search all
              </div>
              <Link href="/subscribe" className={styles.subscribeBtn}>SUBSCRIBE ✉</Link>
            </nav>
          </div>
          <div className={styles.tickLine}></div>
        </div>
      </header>

      {isSearchOpen && (
        <div className={styles.searchOverlay} onClick={closeSearch}>
          <div className={styles.searchModalWrapper} onClick={(e) => e.stopPropagation()}>
            <div className={styles.searchModal}>
              <span className={styles.modalSearchIcon}>Q</span>
              <input 
                type="text" 
                placeholder="Search articles, topics, etc." 
                className={styles.searchInput} 
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            {searchResults.length > 0 && (
              <div className={styles.searchResultsContainer}>
                {searchResults.map(post => (
                  <div key={post.slug} className={styles.searchResultItem} onClick={() => handleResultClick(post.slug)}>
                    <div className={styles.resultCategory}>{post.category}</div>
                    <div className={styles.resultTitle}>{post.title}</div>
                  </div>
                ))}
              </div>
            )}
            {searchQuery.trim().length > 0 && searchResults.length === 0 && (
              <div className={styles.searchResultsContainer}>
                <div className={styles.noResults}>No articles found.</div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
