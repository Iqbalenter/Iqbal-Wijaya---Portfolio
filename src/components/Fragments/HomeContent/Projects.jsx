import Image from "../../Elements/Image/Index";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import useResponsiveVisibleCount from "../../../hooks/useResponsiveVisibleCount";
import { workExperiences } from "../../../data/workExperiences";

const Experience = () => {
  // Konfigurasi tampilan - responsive
  const visibleCount = useResponsiveVisibleCount(); // jumlah kartu terlihat sekaligus berdasarkan device

  // Navigation hook
  const navigate = useNavigate();

  // State untuk mencegah konflik antara drag dan click
  const [clickStartTime, setClickStartTime] = useState(0);
  const [clickStartPosition, setClickStartPosition] = useState({ x: 0, y: 0 });

  // State utama
  // Index awal akan diset menyesuaikan cloning (jika loopable maka offset = visibleCount)
  const experiences = [
    {
      id: 1,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%201.png",
      title: "Fat Track",
      description: "Track calorie with real-time AI Camera",
      alt: "Fat Track",
      fullDescription:
        "Fat Track is an innovative app that allows users to track food calories using AI technology and a real-time camera. The app can automatically recognize various types of food and provide accurate calorie estimates.",
      technologies: [
        "React Native",
        "TensorFlow",
        "Computer Vision",
        "Firebase",
        "Node.js",
      ],
      features: [
        "Automatic food detection using AI",
        "Real-time calorie calculation",
        "Daily nutrition tracking",
        "Comprehensive food database",
        "Progress tracking and analytics",
      ],
      duration: "6 Months",
      role: "Cloud Computing",
      liveUrl: "https://fattrack-demo.com",
      githubUrl: "https://github.com/yourusername/fattrack",
    },
    {
      id: 2,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%202.png",
      title: "Bakatku",
      description: "AI CV Skill Scanner",
      alt: "Bakatku",
      fullDescription:
        "Bakatku is an AI platform that can analyze CVs/resumes and provide in-depth insights into skills, experience, and career recommendations. It uses Gemini API to understand context and provide valuable feedback.",
      technologies: [
        "React.js",
        "Python",
        "Natural Language Processing",
        "OpenAI API",
        "PostgreSQL",
      ],
      features: [
        "AI-powered CV analysis",
        "Skill gap identification",
        "Career recommendations",
        "ATS compatibility checker",
        "Interview preparation tips",
      ],
      duration: "4 Months",
      role: "Full Stack Developer",
      liveUrl: "https://bakatku-ai.com",
      githubUrl: "https://github.com/yourusername/bakatku",
    },
    {
      id: 3,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%203.png",
      title: "WellGrit",
      description: "Build With Dev",
      alt: "WellGrit",
      fullDescription:
        "WellGrit is a collaboration platform for developers that allows teams to work together on development projects with powerful tools and streamlined workflows.",
      technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
      features: [
        "Real-time code collaboration",
        "Project management tools",
        "Automated deployment pipeline",
        "Code review system",
        "Team communication hub",
      ],
      duration: "2 Months",
      role: "Frontend Developer",
      liveUrl: "https://wellgrit.dev",
      githubUrl: "https://github.com/yourusername/wellgrit",
    },
    {
      id: 4,
      image:
        "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Instagram%20post%20-%204.png",
      title: "Rezeki Potret",
      description: "Portfolio Website",
      alt: "Rezeki Potret",
      fullDescription:
        "Rezeki Potret is a professional portfolio website for photographers that displays their best work with an interactive gallery and integrated booking system.",
      technologies: ["HTML", "CSS", "Javascript", "Bootstrap"],
      features: [
        "Interactive photo gallery",
        "Online booking system",
        "Client management dashboard",
        "SEO optimized",
        "Mobile responsive design",
      ],
      duration: "1 Month",
      role: "Frontend Developer & UI/UX Designer",
      liveUrl: "https://rezekipotret.com",
      githubUrl: "https://github.com/yourusername/rezeki-potret",
    },
    ...workExperiences,
  ];

  const isLoopable = experiences.length > visibleCount;
  const clonesBefore = isLoopable ? experiences.slice(-visibleCount) : [];
  const clonesAfter = isLoopable ? experiences.slice(0, visibleCount) : [];
  const dataTrack = [...clonesBefore, ...experiences, ...clonesAfter];

  const [currentIndex, setCurrentIndex] = useState(
    isLoopable ? visibleCount : 0
  ); // index relatif terhadap dataTrack
  const [isAnimating, setIsAnimating] = useState(false); // Mulai tanpa animasi
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [startX, setStartX] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false); // Mulai tanpa autoplay
  const [isResetting, setIsResetting] = useState(false); // Track loop reset state

  // velocity refs
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const debounceTimerRef = useRef(null);

  // Track previous visibleCount untuk mendeteksi perubahan
  const prevVisibleCountRef = useRef(visibleCount);

  // Refs DOM
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cardRef = useRef(null); // referensi satu kartu untuk lebar
  const baseLength = experiences.length; // panjang asli (tanpa clone)

  // Handler functions untuk navigation ke detail page
  const handleCardClick = (project, event) => {
    // Jika sedang dragging, jangan navigate
    if (isDragging) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // Deteksi apakah ini adalah tap singkat (bukan drag)
    const currentTime = Date.now();
    const timeDiff = currentTime - clickStartTime;
    const currentPos = {
      x:
        event.clientX ||
        (event.touches && event.touches[0] ? event.touches[0].clientX : 0),
      y:
        event.clientY ||
        (event.touches && event.touches[0] ? event.touches[0].clientY : 0),
    };

    const distance = Math.sqrt(
      Math.pow(currentPos.x - clickStartPosition.x, 2) +
        Math.pow(currentPos.y - clickStartPosition.y, 2)
    );

    // Hanya navigate jika ini adalah tap singkat dengan movement minimal
    if (timeDiff < 500 && distance < 10) {
      navigate(project.isWork ? `/work/${project.id}` : `/projects/${project.id}`);
    }
  };

  const getCardWidth = useCallback(() => {
    if (!cardRef.current) {
      return 0;
    }
    const el = cardRef.current;
    const style = window.getComputedStyle(el);
    const width = el.offsetWidth;
    const marginRight = parseFloat(style.marginRight) || 0;
    const totalWidth = width + marginRight;
    return totalWidth; // total lebar termasuk gap horizontal (jika memakai margin-right)
  }, []);

  const goToIndex = useCallback(
    (idx) => {
      setIsAnimating(true);
      setCurrentIndex(idx);
    },
    [currentIndex]
  );

  const nextSlide = useCallback(() => {
    if (!isLoopable) {
      return;
    }
    if (isAnimating || isResetting) {
      return;
    }

    // Clear any existing debounce timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    setCurrentIndex((prev) => prev + 1);
    setIsAnimating(true);
    setAutoPlay(false);

    // Set debounce timer to prevent spam
    debounceTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, 650); // Slightly longer than CSS transition
  }, [isLoopable, currentIndex, isAnimating, isResetting]);

  const prevSlide = useCallback(() => {
    if (!isLoopable) {
      return;
    }
    if (isAnimating || isResetting) {
      return;
    }

    // Clear any existing debounce timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    setCurrentIndex((prev) => prev - 1);
    setIsAnimating(true);
    setAutoPlay(false);

    // Set debounce timer to prevent spam
    debounceTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, 650); // Slightly longer than CSS transition
  }, [isLoopable, currentIndex, isAnimating, isResetting]);

  // Smooth drag handlers
  const handleDragStart = useCallback(
    (clientX) => {
      if (!isLoopable) return;
      setIsDragging(true);
      setStartX(clientX);
      setDragOffset(0);
      setAutoPlay(false);
      setIsAnimating(false); // nonaktifkan transition saat drag
      lastXRef.current = clientX;
      lastTimeRef.current = performance.now();
      velocityRef.current = 0;
    },
    [isLoopable]
  );

  const handleDragMove = useCallback(
    (clientX) => {
      if (!isDragging) return;
      const currentOffset = clientX - startX;
      setDragOffset(currentOffset);
      // hitung velocity (px per ms)
      const now = performance.now();
      const dx = clientX - lastXRef.current;
      const dt = now - lastTimeRef.current || 1;
      velocityRef.current = dx / dt; // px/ms
      lastXRef.current = clientX;
      lastTimeRef.current = now;
    },
    [isDragging, startX]
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    const width = getCardWidth();
    const threshold = width * 0.25; // ambang pergeseran
    const velocity = velocityRef.current; // px/ms
    const velocityThreshold = 0.55; // tweaking

    setCurrentIndex((prev) => {
      let targetIndex = prev;
      if (
        dragOffset < 0 &&
        (Math.abs(dragOffset) > threshold || velocity < -velocityThreshold)
      ) {
        targetIndex = prev + 1;
      } else if (
        dragOffset > 0 &&
        (Math.abs(dragOffset) > threshold || velocity > velocityThreshold)
      ) {
        targetIndex = prev - 1;
      }
      return targetIndex;
    });

    setIsAnimating(true); // aktifkan transition untuk animasi akhir
    setIsDragging(false);
    setDragOffset(0);
    setStartX(0);
  }, [isDragging, dragOffset, getCardWidth]);

  // Mouse events - simplified
  const handleMouseDown = (e) => {
    if (!isLoopable) return;

    // Track mouse start untuk navigation detection
    setClickStartTime(Date.now());
    setClickStartPosition({
      x: e.clientX,
      y: e.clientY,
    });

    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (isDragging && isLoopable) {
      e.preventDefault();
      handleDragMove(e.clientX);
    }
  };

  const handleMouseUp = (e) => {
    if (isDragging && isLoopable) {
      e.preventDefault();
      handleDragEnd();
    }
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleDragEnd();
    }
  };

  // Auto slide
  useEffect(() => {
    if (!autoPlay || !isLoopable || isDragging || isAnimating || isResetting) {
      return;
    }
    const id = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
      setIsAnimating(true);

      // Set debounce timer for auto slide too
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 650);
    }, 2500);
    return () => {
      clearInterval(id);
    };
  }, [autoPlay, isLoopable, isDragging, isAnimating, isResetting]);

  // Aktifkan autoplay setelah component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAutoPlay(true);
    }, 1000); // Delay 1 detik setelah mount
    return () => clearTimeout(timer);
  }, []);

  // Handle perubahan visibleCount (resize window)
  useEffect(() => {
    if (prevVisibleCountRef.current !== visibleCount) {
      // Reset slider position ketika visibleCount berubah
      const newIsLoopable = experiences.length > visibleCount;
      const newIndex = newIsLoopable ? visibleCount : 0;

      setCurrentIndex(newIndex);
      setIsAnimating(false);
      setIsDragging(false);
      setDragOffset(0);
      setAutoPlay(false);

      // Restart autoplay setelah resize
      setTimeout(() => {
        setAutoPlay(true);
      }, 500);

      prevVisibleCountRef.current = visibleCount;
    }
  }, [visibleCount, experiences.length]);

  // Add touch event listeners with proper options untuk mobile
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !isLoopable) return;

    const touchStartHandler = (e) => {
      // Track touch start untuk navigation detection
      setClickStartTime(Date.now());
      setClickStartPosition({
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      });

      if (e.touches.length === 1) {
        handleDragStart(e.touches[0].clientX);
      }
    };

    const touchMoveHandler = (e) => {
      if (!isDragging) return;
      handleDragMove(e.touches[0].clientX);
    };

    const touchEndHandler = (e) => {
      handleDragEnd();
    };

    // Add touch event listeners with passive: false
    viewport.addEventListener("touchstart", touchStartHandler, {
      passive: false,
    });
    viewport.addEventListener("touchmove", touchMoveHandler, {
      passive: false,
    });
    viewport.addEventListener("touchend", touchEndHandler, { passive: false });

    return () => {
      viewport.removeEventListener("touchstart", touchStartHandler);
      viewport.removeEventListener("touchmove", touchMoveHandler);
      viewport.removeEventListener("touchend", touchEndHandler);
    };
  }, [isLoopable, isDragging, handleDragStart, handleDragMove, handleDragEnd]);

  // Penyesuaian index setelah animasi selesai (loop tanpa flicker) memakai clone di ujung
  useEffect(() => {
    if (!isLoopable) return;
    const track = trackRef.current;
    if (!track) return;

    const handleTransitionEnd = (e) => {
      // Pastikan event berasal dari track yang benar
      if (e.target !== track) return;

      // Clear debounce timer if exists
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }

      // Jika keluar ke kanan (melewati data asli + cloneBefore + data asli)
      if (currentIndex >= baseLength + visibleCount) {
        setIsResetting(true);
        setIsAnimating(false);
        setCurrentIndex(visibleCount); // lompat balik ke index asli pertama
        // Gunakan timeout yang lebih pendek untuk transisi yang lebih smooth
        setTimeout(() => {
          setIsResetting(false);
        }, 50);
      }
      // Jika keluar ke kiri (sebelum cloneBefore selesai)
      else if (currentIndex < visibleCount) {
        setIsResetting(true);
        setIsAnimating(false);
        setCurrentIndex(baseLength + currentIndex); // mirror ke bagian akhir asli
        setTimeout(() => {
          setIsResetting(false);
        }, 50);
      } else {
        // Normal transition end - pastikan animation state direset
        setIsAnimating(false);
      }
    };

    track.addEventListener("transitionend", handleTransitionEnd);
    return () => {
      track.removeEventListener("transitionend", handleTransitionEnd);
      // Clean up debounce timer on unmount
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [currentIndex, baseLength, isLoopable, visibleCount]);

  // Hitung transform
  const computeTranslate = () => {
    if (!cardRef.current) {
      return 0;
    }
    const w = getCardWidth();
    const translate = -(currentIndex * w) + (isDragging ? dragOffset : 0);
    return translate;
  };

  const translateX = computeTranslate();
  return (
    <div className="experience">
      <div className="experience-header">
        <div className="experience-title">
          <h1>Work &amp; Project</h1>
        </div>
        {isLoopable && (
          <div className="carousel-controls">
            <button
              onClick={prevSlide}
              className="carousel-btn prev-btn"
              aria-label="Previous experience"
              disabled={isAnimating || isResetting}
              style={{
                opacity: isAnimating || isResetting ? 0.5 : 1,
                cursor: isAnimating || isResetting ? "not-allowed" : "pointer",
              }}
            >
              &#8249;
            </button>
            <button
              onClick={nextSlide}
              className="carousel-btn next-btn"
              aria-label="Next experience"
              disabled={isAnimating || isResetting}
              style={{
                opacity: isAnimating || isResetting ? 0.5 : 1,
                cursor: isAnimating || isResetting ? "not-allowed" : "pointer",
              }}
            >
              &#8250;
            </button>
          </div>
        )}
      </div>

      <div
        ref={viewportRef}
        className="experience-carousel"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        style={{
          cursor: isLoopable ? (isDragging ? "grabbing" : "grab") : "default",
          overflow: "hidden",
          touchAction: "pan-y", // Allow vertical scroll but prevent horizontal
        }}
      >
        <div
          ref={trackRef}
          className="carousel-track"
          style={{
            display: "flex",
            willChange: "transform",
            transform: `translate3d(${translateX}px, 0, 0)`,
            transition:
              isAnimating && !isDragging ? "transform 0.6s ease" : "none",
          }}
        >
          {dataTrack.map((exp, i) => (
            <div
              key={i}
              ref={i === 0 ? cardRef : null}
              className="experience-card-multi project-card-clickable"
              style={{
                flex: `0 0 ${100 / visibleCount}%`,
                maxWidth: `${100 / visibleCount}%`,
                width: `${100 / visibleCount}%`,
                paddingRight: visibleCount > 1 ? "0.75rem" : "0rem",
                cursor: "pointer",
                boxSizing: "border-box",
              }}
              onClick={(e) => handleCardClick(exp, e)}
            >
              <Image src={exp.image} alt={exp.alt} />
              <div className="card-content">
                <h2>{exp.title}</h2>
                <p>{exp.description}</p>
                <span className="click-hint">Click For Detail</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="line">
        <hr />
      </div>
    </div>
  );
};

export default Experience;
