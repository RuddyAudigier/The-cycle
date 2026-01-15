import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
    return (
        <>
            <Head>
                <title>Contact | The Cycle</title>
            </Head>
            <Navbar />

            <main style={{ paddingTop: '100px', minHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
                <section className="container" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '100%', maxWidth: '600px' }}>
                        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Contactez-nous</h1>
                        <p style={{ textAlign: 'center', marginBottom: '3rem' }}>Une question sur votre cycle ? Notre équipe vous répond en 24h.</p>

                        <form style={{ display: 'grid', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Nom</label>
                                <input
                                    type="text"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}
                                    placeholder="Votre nom"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Email</label>
                                <input
                                    type="email"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}
                                    placeholder="hello@exemple.com"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Message</label>
                                <textarea
                                    rows="5"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ccc', fontFamily: 'inherit' }}
                                    placeholder="Comment pouvons-nous vous aider ?"
                                />
                            </div>

                            <button
                                type="submit"
                                className="cta-button primary"
                                style={{ width: '100%', marginTop: '1rem' }}
                            >
                                Envoyer le message
                            </button>
                        </form>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
