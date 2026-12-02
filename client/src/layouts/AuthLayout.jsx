import { Outlet } from 'react-router';

// Renders authentication pages without global Navbar and Footer
const AuthLayout = () => {
    return (
        <div className='min-h-screen flex flex-col items-center justify-center'>
            <div className='w-full '>
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
