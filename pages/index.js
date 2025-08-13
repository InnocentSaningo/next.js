import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>Hi, I'm Ahmed 👋</h1>
      <Image src="/profile.jpg" alt="Profile" width={200} height={200} />
      <p className={styles.subheading}>Frontend Developer specialized in React & Next.js</p>
      <nav className={styles.nav}>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </main>
  );
}
