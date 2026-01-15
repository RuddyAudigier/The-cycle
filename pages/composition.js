import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Composition() {
    const products = [
        {
            title: 'Matin - Énergie',
            color: '#FFD700',
            ingredients: [
                { name: 'Ginseng Panax', amount: '200mg', desc: 'Activateur métabolique naturel.' },
                { name: 'Vitamine C', amount: '180mg', desc: 'Réduit la fatigue et soutient l\'immunité.' },
                { name: 'Guarana', amount: '50mg', desc: 'Caféine à libération lente sans crash.' },
                { name: 'Vitamine B12', amount: '2.5µg', desc: 'Essentielle pour le système nerveux.' }
            ]
        },
        {
            title: 'Midi - Focus',
            color: '#D473D4',
            ingredients: [
                { name: 'Rhodiola Rosea', amount: '150mg', desc: 'Adaptogène pour la résistance au stress.' },
                { name: 'L-Théanine', amount: '100mg', desc: 'Favorise la relaxation éveillée (ondes alpha).' },
                { name: 'Bacopa Monnieri', amount: '80mg', desc: 'Soutient la mémoire et la vitesse de traitement.' },
                { name: 'Zinc', amount: '10mg', desc: 'Fonction cognitive normale.' }
            ]
        },
        {
            title: 'Soir - Sommeil',
            color: '#1a1e2e',
            textColor: 'white',
            ingredients: [
                { name: 'Mélatonine', amount: '1.9mg', desc: 'Réduit le temps d\'endormissement.' },
                { name: 'Passiflore', amount: '120mg', desc: 'Calme l\'agitation et favorise le repos.' },
                { name: 'Magnésium Bisglycinate', amount: '200mg', desc: 'Détente musculaire profonde.' },
                { name: 'Mélisse', amount: '50mg', desc: 'Digestion et relaxation.' }
            ]
        }
    ];

    return (
        <>
            <Head>
                <title>Composition | The Cycle</title>
            </Head>
            <Navbar />

            <main style={{ paddingTop: '100px', background: '#F8F9FA' }}>
                <section className="container" style={{ padding: '4rem 2rem' }}>
                    <h1 style={{ textAlign: 'center', marginBottom: '4rem' }}>Transparence Totale</h1>

                    <div style={{ display: 'grid', gap: '3rem' }}>
                        {products.map((p, i) => (
                            <div key={i} style={{
                                background: 'white',
                                borderRadius: '20px',
                                overflow: 'hidden',
                                border: '1px solid #e0e0e0'
                            }}>
                                <div style={{
                                    background: p.color,
                                    color: p.textColor || '#1a1a1a',
                                    padding: '1.5rem 2rem',
                                    fontWeight: '800',
                                    fontSize: '1.5rem',
                                    textTransform: 'uppercase'
                                }}>
                                    {p.title}
                                </div>
                                <div style={{ padding: '2rem' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                                        {p.ingredients.map((ing, k) => (
                                            <div key={k}>
                                                <div style={{ fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.2rem' }}>
                                                    {ing.name} <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '400' }}>({ing.amount})</span>
                                                </div>
                                                <div style={{ fontSize: '0.95rem', color: '#555' }}>{ing.desc}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
