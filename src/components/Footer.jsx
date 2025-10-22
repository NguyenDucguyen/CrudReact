import React from "react";
import styles from "../styles/Footer.module.scss";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>ECME</h3>
            <p>User Management System</p>
          </div>

          <div className={styles.footerSection}>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/users">Users</a>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Contact</h4>
            <p>Email: nguyenhaibatrung05@gmail.com</p>
            <p>Phone: +84 865772690</p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; 2024 ECME. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
