import { getPostBySlug, posts } from '@/data/mockPosts';
import styles from './page.module.css';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

const LinkIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>;
const FacebookIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const XIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path></svg>;
const LinkedInIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const WhatsAppIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>;

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <main className="container">
        <div className={styles.notFound}>
          <h2>Article not found</h2>
          <Link href="/blogs" className={styles.backLink}>← Back to all posts</Link>
        </div>
      </main>
    );
  }

  // Get a few recent posts excluding the current one
  const recentPosts = posts.filter(p => p.slug !== slug).slice(0, 2);
  const featuredPost = posts.find(p => p.slug !== slug) || posts[0];
  const nextPost = posts.find(p => p.slug !== slug) || posts[0];

  return (
    <main className={styles.articlePage}>
      <article className="container">
        <header className={styles.header}>
          <div className={`${styles.breadcrumb} ${styles.fadeIn} ${styles.delay1}`}>
            <Link href="/">Home</Link> <span className={styles.divider}>&gt;</span> <Link href="/blogs">All Blogs</Link>
          </div>
          <div className={`${styles.titleWrapper} ${styles.fadeIn} ${styles.delay2}`}>
            <h1 className={`${styles.title} serif`}>{post.title}</h1>
            <p className={styles.subtitle}>
              {post.subtitle || 'Discover how online shopping is reshaping the retail landscape and consumer behavior worldwide.'}
            </p>
          </div>
          <div className={`${styles.authorMeta} ${styles.fadeIn} ${styles.delay3}`}>
            <span>by <strong>{post.author}</strong></span> <span className={styles.divider}>|</span> <span>{post.readTime}</span>
          </div>
        </header>
        
        <div className={styles.contentWrapper}>
          <div className={styles.leftColumn}>
            <figure className={styles.heroImageWrapper}>
              <img src={post.imageUrl} alt={post.title} className={styles.heroImage} />
            </figure>

            <div className={styles.markdownContent}>
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
            
            <div className={styles.nextBlogBlock}>
              <div className={styles.tickLine}></div>
              <div className={styles.blogNavigationRow}>
                <Link href={`/blogs/${featuredPost.slug}`} className={styles.navBlogBtn}>
                  <img src={featuredPost.imageUrl} alt="Previous blog" />
                  <span>Previous blog</span>
                </Link>
                <Link href={`/blogs/${nextPost.slug}`} className={styles.navBlogBtn}>
                  <span>Next blog</span>
                  <img src={nextPost.imageUrl} alt="Next blog" />
                </Link>
              </div>
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.stickySidebar}>
              
              <div className={styles.sidebarWidget}>
                <div className={styles.widgetHeaderRow}>
                  <h3 className={`${styles.shareTitle} serif`}>Share post</h3>
                  <div className={styles.shareIcons}>
                    <button><LinkIcon /></button>
                    <button><FacebookIcon /></button>
                    <button><XIcon /></button>
                    <button><LinkedInIcon /></button>
                    <button><WhatsAppIcon /></button>
                  </div>
                </div>
              </div>
              <div className={styles.solidLine}></div>

              <div className={styles.sidebarWidget}>
                <h3 className="serif">Author info</h3>
                <div className={styles.authorCard}>
                  <img src={post.authorImage || 'https://framerusercontent.com/images/15vR5cWpA212r32Z1c2rXf8.jpg'} alt={post.author} className={styles.authorAvatar} />
                  <div className={styles.authorInfo}>
                    <strong>{post.author}</strong>
                    <span>Founder & Editor in Chief</span>
                    <div className={styles.authorSocials}>
                      <button><LinkedInIcon /></button>
                      <button><FacebookIcon /></button>
                      <button><XIcon /></button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.solidLine}></div>

              <div className={styles.sidebarWidget}>
                <h3 className="serif">Featured post</h3>
                <Link href={`/blogs/${featuredPost.slug}`} className={styles.featuredPostCard}>
                  <img src={featuredPost.imageUrl} alt={featuredPost.title} />
                  <div>
                    <h4>{featuredPost.title}</h4>
                    <span>{featuredPost.readTime}</span>
                  </div>
                </Link>
              </div>
              <div className={styles.solidLine}></div>

              <div className={styles.sidebarWidget}>
                <h3 className="serif">Recent posts</h3>
                <div className={styles.recentPostsList}>
                  {recentPosts.map((rp) => (
                    <Link href={`/blogs/${rp.slug}`} key={rp.slug} className={styles.recentPostItem}>
                      <h4 className="serif"><span>{rp.title}</span></h4>
                      <span>by {rp.author} | {rp.readTime}</span>
                    </Link>
                  ))}
                </div>
                <div className={styles.solidLine}></div>
              </div>

              <div className={styles.sidebarWidget}>
                <div className={styles.adBlock}>
                  <span className={styles.adBadge}>ADVERTISEMENT</span>
                  <h3 className="serif">Save on premium membership</h3>
                </div>
              </div>

            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
