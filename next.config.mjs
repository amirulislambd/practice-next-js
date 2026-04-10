/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {

        //https://phi-lab-server.vercel.app/api/v1/lab/foods
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
        
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
