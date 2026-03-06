import { useEffect, useRef, useState } from 'react';

const useTranslateXImage = () => {
    const [scrollDriction, setscrollDriction] = useState(null);
    const prvScrollPosition = useRef(0);
    const [translateXPosition, settranslateXPosition] = useState(80);
    const [scrollPosition, setscrollPosition] = useState(0);

    const scrollTracking = () => {
        const currentScrollPosition = window.pageYOffset;

        if (currentScrollPosition > prvScrollPosition.current) {
            setscrollDriction('down');
        } else if (currentScrollPosition < prvScrollPosition.current) {
            setscrollDriction('up');
        }

        prvScrollPosition.current = currentScrollPosition <= 0 ? 0 : currentScrollPosition;

        setscrollPosition(currentScrollPosition);
    };

    const handleTranslateX = () => {
        if (scrollDriction === 'down' && scrollPosition >= 1500) {
            settranslateXPosition(translateXPosition <= 0 ? 0 : translateXPosition - 1);
        } else if (scrollDriction === 'up') {
            settranslateXPosition(translateXPosition >= 80 ? 80 : translateXPosition + 1);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', scrollTracking);

        return () => window.removeEventListener('scroll', scrollTracking);
    }, []);
    return { translateXPosition, handleTranslateX, scrollPosition };
};

export default useTranslateXImage;
