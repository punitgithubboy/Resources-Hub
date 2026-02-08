import { useEffect } from 'react';

const ATTRIBUTION_KEYS = [
    // Standard UTMs
    'utm_source',
    'utm_medium',
    'utm_campaign',

    // Click IDs
    'gclid',

    // New Context Fields
    'internal_page',
    'cta'
];

const STORAGE_KEY = 'orbit_attribution';

export function useAttribution() {

    // Capture logic
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        let captured = {};
        let hasNewData = false;

        // Capture URL params
        ATTRIBUTION_KEYS.forEach(key => {
            if (params.has(key)) {
                captured[key] = params.get(key);
                hasNewData = true;
            }
        });

        // Always capture current page as internal_page if not present (or overwrite?)
        // Let's capture the page where they landed or currrent page
        // If we want to track where the form was submitted, we might pass it at submission time instead of storage.
        // But the requirement says "internal page from which the CTA was called".
        // This is best handled at the call site (button click), but we can store "entry page" here.
        // Actually, the user wants "internal page from which the CTA was called". 
        // So we should add a helper to get data + current context.

        if (hasNewData) {
            try {
                const existing = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
                const updated = { ...existing, ...captured, timestamp: new Date().toISOString() };
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            } catch (e) {
                console.error('Failed to save attribution data', e);
            }
        }
    }, []);

    // Retrieval helper with dynamic context
    const getAttributionData = () => {
        try {
            const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');

            // Add current context
            return {
                ...data,
                // These might overwrite stored values if we want fresh context on click
                internal_page: window.location.pathname,
                cta: 'Get My Free Prompts' // Default or passed in? 
                // We should probably just return the stored data + allow caller to override
            };
        } catch (e) {
            return {};
        }
    };

    return { getAttributionData };
}
