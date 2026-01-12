import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CycleBar from '../components/CycleBar';
import ProductSection from '../components/ProductSection';
import SocialProof from '../components/SocialProof';
import Footer from '../components/Footer';
import '../styles/globals.css';

export default function Home() {
  return (
    <>
      <Head>
        <title>The Cycle | Optimisez votre rythme</title>
        <meta name="description" content="Le système nutritionnel complet pour vos 24 heures." />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <CycleBar />
        <ProductSection id="product" />
        <SocialProof id="social-proof" />
      </main>
      <Footer />
    </>
  );
}

