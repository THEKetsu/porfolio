'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";
import { FiHome, FiBriefcase, FiLayers, FiMail } from "react-icons/fi";
import { useLanguage } from "../../../contexts/LanguageContext";
import LanguageToggle from "../LanguageToggle/LanguageToggle";

const Navbar = () => {
  const pathname = usePathname();
  const { t } = useLanguage();

  const items = [
    { href: "/", icon: <FiHome />, label: t('nav.home') },
    { href: "/career", icon: <FiBriefcase />, label: t('nav.career') },
    { href: "/projects", icon: <FiLayers />, label: t('nav.projects') },
    { href: "/contact", icon: <FiMail />, label: t('nav.contact') },
  ];

  const isActive = (href: string) => {
    const current = (pathname || '/').replace(/\/$/, '') || '/';
    return href === '/' ? current === '/' : current.startsWith(href);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} aria-label="Quentin BENDER">
            <span className={styles.brandMark}>QB</span>
            <span className={styles.brandName}>Quentin Bender</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Main">
            <ul className={styles.navList}>
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${isActive(item.href) ? styles.active : ""}`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageToggle />
        </div>
      </header>

      <nav className={styles.mobileNav} aria-label="Mobile">
        <ul className={styles.mobileList}>
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${styles.mobileLink} ${isActive(item.href) ? styles.active : ""}`}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                <span className={styles.mobileIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
