import { Link, Outlet } from 'react-router';
import { ModeToggle } from '../components/mode-toggle';

const MainLayout = () => {
    return (
        <div>
            <nav className='flex gap-5 bg-gray-900 text-white'>
                <Link to='/'>Home</Link>
                <Link to='/about'>About</Link>
                <ModeToggle />
            </nav>

            <main className=''>
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
