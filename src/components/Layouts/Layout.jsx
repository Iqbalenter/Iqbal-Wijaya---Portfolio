// src/layouts/Layout.jsx

import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Preloader from './Preloader';
import useSmoothScroll from '../../hooks/useSmoothScroll'; // <-- 1. Import hook

const Layout = () => {
  const [isLoading, setIsLoading] = useState(true);

  // 2. Panggil hook di sini. Logika smooth scroll akan aktif untuk semua halaman
  useSmoothScroll();

  const handleAnimationComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <Preloader onAnimationComplete={handleAnimationComplete} />}
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;