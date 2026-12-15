let API_URL = process.env.API_URL
if (!API_URL) {
  if ((process.env.NODE_ENV === 'production')) {
    throw new Error('API_URL is not set. On Vercel, add it under Settings > Environment Variables, then redeploy.');
  }
  API_URL='http://localhost:4000';
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  async rewrites() {
    return [
      {
        source:"/api/:path*",
        destination: `${process.env.API_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;