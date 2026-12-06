/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      { source: "/reservation", destination: "/book", permanent: true },
      { source: "/reservations", destination: "/book", permanent: true },
    ]
  },
}

export default nextConfig
