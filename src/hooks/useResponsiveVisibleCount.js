import { useState, useEffect } from 'react';

const useResponsiveVisibleCount = () => {
    const [visibleCount, setVisibleCount] = useState(3); // Default for desktop

    useEffect(() => {
        const updateVisibleCount = () => {
            const width = window.innerWidth;

            if (width < 768) {
                // Mobile: show 1 card
                setVisibleCount(1);
            } else if (width < 992) {
                // Tablet: show 2 cards
                setVisibleCount(2);
            } else {
                // Desktop: show 3 cards
                setVisibleCount(3);
            }
        };

        // Set initial value
        updateVisibleCount();

        // Add event listener for window resize
        window.addEventListener('resize', updateVisibleCount);

        // Cleanup
        return () => {
            window.removeEventListener('resize', updateVisibleCount);
        };
    }, []);

    return visibleCount;
};

export default useResponsiveVisibleCount;