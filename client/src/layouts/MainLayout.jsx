import { Outlet } from 'react-router';
import Footer from '../components/shared/Footer';
import Navbar from '../components/shared/Navbar';

// Renders public pages wrapped with the global Navbar and Footer
const MainLayout = () => {
    return (
        <div className='min-h-screen flex flex-col'>
            <Navbar />

            <main className='flex-1'>
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default MainLayout;
