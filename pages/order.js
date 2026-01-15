import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

export default function Order() {
    const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Success
    const [loading, setLoading] = useState(false);

    const handlePayment = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setStep(3);
        }, 2000);
    };

    return (
        <>
            <Head>
                <title>Commander votre Starter Pack | The Cycle</title>
            </Head>
            <Navbar />

            <main style={{ paddingTop: '120px', paddingBottom: '80px', background: '#F8F9FA', minHeight: '100vh' }}>
                <div className="container">

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' }}>

                        {/* Left: Product Summary */}
                        <div style={{ background: 'white', padding: '2rem', borderRadius: '20px', border: '1px solid #eee', position: 'sticky', top: '120px' }}>
                            <h3 style={{ marginBottom: '1.5rem' }}>Votre Panier</h3>

                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #FFD700, #D473D4)', borderRadius: '12px' }}></div>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem' }}>The Cycle Starter Pack</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>Matin, Midi, Soir (90 gummies)</p>
                                    <p style={{ fontWeight: '700' }}>49.00€</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', padding: '1rem', background: '#fffbef', borderRadius: '12px' }}>
                                <div style={{ width: '50px', height: '60px', background: '#333', borderRadius: '4px' }}></div>
                                <div>
                                    <h4 style={{ fontSize: '1rem' }}>Le Journal (Offert)</h4>
                                    <p style={{ fontSize: '0.85rem', color: '#666' }}>Guide de productivité</p>
                                    <p style={{ fontWeight: '700', color: '#27ae60' }}>0.00€ <s>19.90€</s></p>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>Sous-total</span>
                                    <span>49.00€</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span>Livraison</span>
                                    <span>Gratuite</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontWeight: '800', fontSize: '1.2rem' }}>
                                    <span>Total</span>
                                    <span>49.00€</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Checkout Form */}
                        <div>
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h2 style={{ marginBottom: '2rem' }}>Informations de livraison</h2>
                                        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} style={{ display: 'grid', gap: '1.5rem', background: 'white', padding: '2rem', borderRadius: '20px', border: '1px solid #eee' }}>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                <div>
                                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Prénom</label>
                                                    <input required type="text" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                                                </div>
                                                <div>
                                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Nom</label>
                                                    <input required type="text" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                                                </div>
                                            </div>

                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Adresse email</label>
                                                <input required type="email" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                                            </div>

                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Adresse postale</label>
                                                <input required type="text" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }} placeholder="123 rue de la Productivité" />
                                            </div>

                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                <div>
                                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Code Postal</label>
                                                    <input required type="text" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                                                </div>
                                                <div>
                                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Ville</label>
                                                    <input required type="text" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                                                </div>
                                            </div>

                                            <button type="submit" className="cta-button primary" style={{ width: '100%' }}>
                                                Vers le paiement &rarr;
                                            </button>
                                        </form>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h2 style={{ marginBottom: '2rem' }}>Paiement Sécurisé</h2>
                                        <form onSubmit={handlePayment} style={{ display: 'grid', gap: '1.5rem', background: 'white', padding: '2rem', borderRadius: '20px', border: '1px solid #eee' }}>

                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Numéro de carte</label>
                                                <input required type="text" maxLength="19" placeholder="0000 0000 0000 0000" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc', fontFamily: 'monospace', letterSpacing: '2px' }} />
                                            </div>

                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                <div>
                                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Expiration</label>
                                                    <input required type="text" placeholder="MM/YY" maxLength="5" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc', fontFamily: 'monospace' }} />
                                                </div>
                                                <div>
                                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>CVC</label>
                                                    <input required type="text" placeholder="123" maxLength="3" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc', fontFamily: 'monospace' }} />
                                                </div>
                                            </div>

                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Nom sur la carte</label>
                                                <input required type="text" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                                            </div>

                                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                                <button type="button" onClick={() => setStep(1)} className="cta-button secondary" style={{ flex: 1 }}>
                                                    &larr; Retour
                                                </button>
                                                <button type="submit" disabled={loading} className="cta-button primary" style={{ flex: 2, position: 'relative', overflow: 'hidden' }}>
                                                    {loading ? 'Traitement...' : 'Payer 49.00€'}
                                                    {loading && (
                                                        <div style={{
                                                            position: 'absolute', bottom: 0, left: 0, height: '4px', background: 'rgba(255,255,255,0.5)',
                                                            width: '100%', animation: 'loading 1s infinite linear'
                                                        }} />
                                                    )}
                                                </button>
                                            </div>
                                        </form>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        style={{ textAlign: 'center', background: 'white', padding: '3rem', borderRadius: '20px', border: '1px solid #eee' }}
                                    >
                                        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🎉</div>
                                        <h2 style={{ marginBottom: '1rem' }}>Commande Confirmée !</h2>
                                        <p style={{ marginBottom: '2rem' }}>Merci de rejoindre The Cycle. Vous recevrez un email de confirmation dans un instant.</p>
                                        <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
                                            <p style={{ fontWeight: '700' }}>Commande #CYCLE-{Math.floor(Math.random() * 10000)}</p>
                                            <p>Livraison estimée : {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                                        </div>
                                        <a href="/" className="cta-button primary">Retour à l'accueil</a>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
                <style jsx>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
            </main>

            <Footer />
        </>
    );
}
