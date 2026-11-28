import { useEffect, useState } from 'react';

const STORAGE_KEY = 'cookie-notice-acknowledged';

/**
 * Tracks whether the visitor has acknowledged the cookie notice. Storage can be
 * blocked (private browsing), so every access is guarded and the notice just
 * shows again in that case.
 */
export function useCookieConsent(): {
    isAcknowledged: boolean;
    acknowledge: () => void;
} {
    const [isAcknowledged, setIsAcknowledged] = useState(true);

    useEffect(() => {
        try {
            setIsAcknowledged(window.localStorage.getItem(STORAGE_KEY) === '1');
        } catch {
            // Storage unavailable: treat the notice as not yet acknowledged.
            setIsAcknowledged(false);
        }
    }, []);

    const acknowledge = () => {
        setIsAcknowledged(true);

        try {
            window.localStorage.setItem(STORAGE_KEY, '1');
        } catch {
            // Storage unavailable: the notice will show again next visit.
        }
    };

    return { isAcknowledged, acknowledge };
}
