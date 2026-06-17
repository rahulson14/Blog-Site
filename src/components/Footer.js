import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.tickLine}></div>

        <div className={styles.footerContainer}>
          <div className={styles.newsletterSection}>
            <div className={styles.logo}>RAHUL'S LOG</div>
            <h2 className={`${styles.newsletterText} serif`}>Never miss an update</h2>
            <form className={styles.form}>
              <input type="email" placeholder="Subscribe with your email" className={styles.input} />
              <button type="submit" className={styles.submitBtn}>SUBSCRIBE</button>
            </form>
            <p className={styles.privacy}>By subscribing to Rahul's newsletter, you agree to our <span className={styles.whiteText}>Privacy Policy</span>.</p>
          </div>
          
          <div className={styles.linksSection}>
            <div className={styles.column}>
              <h4 className="serif">Pages</h4>
              <ul>
                <li><Link href="/">HOME</Link></li>
                <li><Link href="/blogs">BLOG</Link></li>
                <li><Link href="/categories">CATEGORIES</Link></li>
                <li><Link href="/about">ABOUT/CONTACT</Link></li>
                <li><Link href="/subscribe">SUBSCRIBE</Link></li>
              </ul>
            </div>

            <div className={styles.verticalTickLine}></div>

            <div className={styles.column}>
              <h4 className="serif">Categories</h4>
              <ul>
                <li><Link href="/category/projects">PROJECTS</Link></li>
                <li><Link href="/category/notes">NOTES</Link></li>
                <li><Link href="/category/journal">JOURNAL</Link></li>
                <li><Link href="/category/career">CAREER</Link></li>
                <li><Link href="/category/opinions">OPINIONS</Link></li>
              </ul>
            </div>

            <div className={styles.verticalTickLine}></div>

            <div className={styles.column}>
              <h4 className="serif">Socials</h4>
              <ul>
                <li><Link href="#">GITHUB</Link></li>
                <li><Link href="#">LINKEDIN</Link></li>
                <li><Link href="#">TWITTER/X</Link></li>
                <li><Link href="#">INSTAGRAM</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.tickLine}></div>
        
        <div className={styles.bottomBar}>
          <p>Designed by <span className={styles.whiteText}>Rahul</span> with 🤍</p>
          <p>© 2026 Rahul's Log. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
