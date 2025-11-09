
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed `output: 'export'` because the project uses server-side API routes
  // (e.g. /api/contact) which cannot be exported as static HTML. Leaving
  // this unset enables Next.js server/runtime behavior required for nodemailer
  images: { unoptimized: true },
};

module.exports = nextConfig;
