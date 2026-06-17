import styles from './page.module.css';

export default function AboutPage() {
  return (
    <main className="container">
      <div className={styles.header}>
        <h1 className={styles.massiveTitle}>ABOUT</h1>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.leftCol}>
          <div className={styles.imageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" 
              alt="Rahul" 
              className={styles.portrait} 
            />
          </div>
          <div className={styles.contactInfo}>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>LOCATION</span>
              <p className={styles.infoText}>San Francisco, CA</p>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>EMAIL</span>
              <a href="mailto:hello@example.com" className={styles.infoText}>hello@example.com</a>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>SOCIALS</span>
              <div className={styles.socialLinks}>
                <a href="#">TWITTER</a>
                <a href="#">LINKEDIN</a>
                <a href="#">GITHUB</a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.rightCol}>
          <h2 className={`${styles.headline} serif`}>
            I'm Rahul, a software engineer and designer passionate about crafting minimal, intuitive digital experiences.
          </h2>
          
          <div className={styles.bioText}>
            <p>
              I started this log as a place to document my journey through the tech industry. What began as a scattered collection of notes has evolved into a curated archive of my projects, career learnings, and opinions on software design.
            </p>
            <p>
              When I'm not writing code, I'm usually dissecting the UX of new applications, reading up on system architecture, or trying to perfect my espresso pull. 
            </p>
            <p>
              This site is built with Next.js, and heavily inspired by the brutalist, typography-first principles of print editorial design. Everything here is designed to get out of the way of the content.
            </p>
          </div>

          <div className={styles.experienceBox}>
            <h3 className={styles.experienceTitle}>Experience</h3>
            
            <div className={styles.jobRow}>
              <div className={styles.jobInfo}>
                <h4>Senior Frontend Engineer</h4>
                <span>TechCorp Inc.</span>
              </div>
              <div className={styles.jobDate}>2024 — Present</div>
            </div>

            <div className={styles.jobRow}>
              <div className={styles.jobInfo}>
                <h4>Software Developer</h4>
                <span>StartupX</span>
              </div>
              <div className={styles.jobDate}>2022 — 2024</div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
