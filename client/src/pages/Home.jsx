import Approach from '../components/components/Approach';
import Faq from '../components/components/Faq';
import Hero from '../components/components/Hero';
import Services from '../components/components/Services';

const Home = () => {
    return (
        <div>
            <section className='mt-10'>
                <Hero />
            </section>

            <Services />

            <Approach />

            <section className='mt-10'>
                <Faq />
            </section>
        </div>
    );
};

export default Home;
