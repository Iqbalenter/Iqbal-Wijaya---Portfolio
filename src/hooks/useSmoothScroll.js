// src/hooks/useSmoothScroll.js

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

const useSmoothScroll = () => {
  useEffect(() => {
    // Inisialisasi Lenis
    const lenis = new Lenis({
      duration: 1.2, // Kecepatan scroll (semakin tinggi semakin lambat)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Fungsi easing
      smoothTouch: true, // Mengaktifkan smooth scroll di perangkat sentuh
    });

    // Fungsi ini akan dipanggil pada setiap frame animasi
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    // Mulai loop animasi
    requestAnimationFrame(raf);

    // Fungsi cleanup: Ini akan dijalankan saat komponen di-unmount
    return () => {
      lenis.destroy();
    };
  }, []); // Array dependensi kosong berarti efek ini hanya berjalan sekali saat komponen mount
};

export default useSmoothScroll;