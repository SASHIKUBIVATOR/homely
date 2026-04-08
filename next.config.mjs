import withPWA from "next-pwa"
import createNextIntlPlugin from "next-intl/plugin"

const isProd = process.env.NODE_ENV === "production"
const withNextIntl = createNextIntlPlugin("./src/app/i18n.ts")
const withPWAConfig = withPWA({
  dest: "public",
  disable: !isProd,
  register: true,
  skipWaiting: true
})

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }]
  },
  experimental: {
    serverActions: { allowedOrigins: ["*"] }
  }
}

export default withNextIntl(withPWAConfig(nextConfig))
