import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
    const { pathname, search } = useLocation();

    useEffect(() => {
        // Har route change par page ko top se start karein
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant', // turant top par le jao (smooth nahi)
        });
    }, [pathname, search]);

    return null;
}