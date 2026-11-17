import type { NextConfig } from 'next';

const config: NextConfig = {
    turbopack: { root: import.meta.dirname },
    // History was renamed Changes in F4; old links still arrive.
    redirects() {
        return Promise.resolve([{ source: '/history', destination: '/changes', permanent: true }]);
    },
};

export default config;
