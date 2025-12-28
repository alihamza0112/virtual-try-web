/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ['en',], // Add the supported languages here (English, French, Spanish)
    defaultLocale: 'en', // Default language
    localeDetection: true, // Enable automatic language detection based on browser preferences
  },
}

module.exports = nextConfig
