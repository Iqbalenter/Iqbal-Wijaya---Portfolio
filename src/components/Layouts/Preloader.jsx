// src/components/Preloader.jsx
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import '../../css/Preloader.css';

const Preloader = ({ onAnimationComplete }) => {
  const preloaderRef = useRef();
  const textRef = useRef();
  const boxRef = useRef();

  // ref khusus untuk lapisan teks berwarna (yang akan di-reveal)
  const fillRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: onAnimationComplete,
    });

    // 0. State awal lapisan warna: tertutup (clip dari bawah 100%)
    gsap.set(fillRef.current, {
      clipPath: 'inset(100% 0% 0% 0%)', // tertutup penuh dari bawah
      willChange: 'clip-path',
    });

    // 1. Teks muncul (slide + fade)
    tl.from(textRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    // 2. Isi warna naik dari bawah ke atas
    tl.to(
      fillRef.current,
      {
        clipPath: 'inset(0% 0% 0% 0%)', // terbuka penuh
        duration: 1.2,
        ease: 'power2.out',
      },
      '>-0.2' // mulai 0.2s setelah teks mulai terlihat (feel bebas diatur)
    );

    // (opsional) beri jeda agar user sempat melihat efek fill selesai
    tl.to({}, { duration: 0.6 });

    // 3. Teks + kotak mask naik dan menghilang
    tl.to([textRef.current, boxRef.current], {
      y: '-110%',
      duration: 1.2,
      ease: 'power4.inOut',
    });

    // 4. Layar preloader ditarik ke atas
    tl.to(
      preloaderRef.current,
      {
        y: '-100%',
        duration: 1,
        ease: 'power4.inOut',
      },
      '-=0.5'
    );
  }, { scope: preloaderRef });

  return (
    <div className="preloader" ref={preloaderRef}>
      <div className="text-container">
        <div className="text-box" ref={boxRef}></div>

        {/* Dua lapis teks bertumpuk: base + fill */}
        <h1 className="preloader-title" ref={textRef} aria-label="Displaying creativity...">
          <span className="text-base">Iqbal</span>
          <span className="text-fill" ref={fillRef}>Iqbal Wijaya</span>
        </h1>
      </div>
    </div>
  );
};

export default Preloader;
