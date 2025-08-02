import { Outlet } from 'react-router';
import logo from '@/assets/images/logo.svg'

const AuthLayout = () => {
  return (
    <div className="flex min-h-screen gap-8 p-5">
      <div className="hidden lg:block flex-1 rounded-lg bg-gray"></div>
      <div className='flex flex-1 flex-col gap-5'>
        <div className='flex flex-col items-center justify-center'>
          <img src={logo} alt="Logo icon" width={40} height={40} />
          <span className='font-bold uppercase'>Octom.</span>
        </div>
        {/*  Logo */}
        <Outlet />
      </div>
    </div>
  );
};
export default AuthLayout;
