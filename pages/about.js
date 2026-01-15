import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function About() {
    return (
        <>
            <Head>
                <title>Notre Mission | The Cycle</title>
            </Head>
            <Navbar />

            <main style={{ paddingTop: '100px' }}>
                <section style={{ padding: '6rem 0', background: '#fff' }}>
                    <div className="container">
                        <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Notre Mission</h1>

                        <div style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem', lineHeight: '1.8' }}>
                            <p style={{ marginBottom: '2rem' }}>
                                Chez <strong>THE CYCLE</strong>, nous pensons que la productivité ne devrait pas se faire au détriment de la santé.
                            </p>

                            <p style={{ marginBottom: '2rem' }}>
                                Notre mission est simple : synchroniser votre biologie avec vos ambitions.
                                Nous avons créé le premier système de nutrition circadienne qui s'adapte à chaque phase de votre journée.
                            </p>

                            <h3 style={{ margin: '3rem 0 1.5rem' }}>Pourquoi The Cycle ?</h3>
                            <p style={{ marginBottom: '2rem' }}>
                                La plupart des solutions énergétiques (café, boissons énergisantes) sont des "emprunts" faits à votre futur.
                                Elles vous donnent de l'énergie maintenant pour vous la reprendre avec intérêts plus tard (crash, insomnie).
                                The Cycle travaille <em>avec</em> votre corps, pas contre lui.
                            </p>

                            <div style={{
                                background: '#f8f9fa',
                                padding: '2rem',
                                borderRadius: '20px',
                                marginTop: '4rem',
                                border: '1px solid #eee'
                            }}>
                                <h3 style={{ marginBottom: '1rem' }}>L'équipe</h3>
                                <p>
                                    Une équipe de passionnés de biohacking, de nutritionnistes et de développeurs obsédés par une chose :
                                    l'optimisation humaine durable.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
