/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Old per-repository pages are gone; the showcase lives on /projects.
  // Unprefixed /projects/:slug is handled by the middleware, which picks the
  // visitor's locale and redirects in a single hop.
  async redirects() {
    return [
      { source: "/:locale(en|ru|uz)/projects/:slug", destination: "/:locale/projects", permanent: true },
    ];
  },
  // Files in public/ keep their names when they change, so cache them for a
  // month and revalidate in the background rather than marking them immutable.
  async headers() {
    const cache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return ["/bronit/:path*", "/zukkolar/:path*", "/logos/:path*"].map((source) => ({ source, headers: cache }));
  },
}

export default nextConfig
