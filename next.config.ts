import type { NextConfig } from 'next';

import path from 'path';

const nextConfig: NextConfig = {
	turbopack: {
		// use absolute project root to avoid incorrect resolution
		root: path.resolve(__dirname),
	},
};

export default nextConfig;
