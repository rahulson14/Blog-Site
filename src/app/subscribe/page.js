"use client";

import styles from './page.module.css';

export default function SubscribePage() {
  return (
    <main className="container">
      <div className={styles.wrapper}>
        
        <div className={styles.newsletterBox}>
          <h1 className={`${styles.title} serif`}>Stay in the loop</h1>
          <p className={styles.subtitle}>
            Get the latest stories, insights, and updates delivered straight to your inbox.
          </p>
          
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.inputWrapper}>
              <input 
                type="email" 
                placeholder="Add your email to subscribe" 
                className={styles.input}
                required
              />
              <button type="submit" className={styles.submitBtn}>
                SUBSCRIBE
              </button>
            </div>
          </form>
        </div>

        <div className={styles.socialsContainer}>
          <span className={styles.stayConnected}>Stay connected:</span>
          <div className={styles.socialIcons}>
            <a href="#" className={styles.iconBox}><span>in</span></a>
            <a href="#" className={styles.iconBox}><span>f</span></a>
            <a href="#" className={styles.iconBox}><span>X</span></a>
          </div>
        </div>

      </div>
    </main>
  );
}
