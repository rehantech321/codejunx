/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    /**
     * Vercel's image optimizer is OFF.
     *
     * The Hobby plan allows 5,000 image "transformations" a month, where a
     * transformation is one unique source image at one unique width. This site
     * serves a few hundred Firebase Storage images across ~290 pages, and each
     * one is requested at several widths, so the quota ran out mid-cycle. Once
     * it does, `/_next/image` stops producing new variants and those images
     * fail to render — while already-cached ones keep working, which is why
     * only *some* images went missing.
     *
     * With `unoptimized`, `next/image` emits a plain <img> pointing at the
     * original URL. The browser fetches Firebase Storage directly, so there
     * are no transformations to run out of, and Vercel is no longer in the
     * path for image bytes (this also lowers Fast Origin Transfer).
     *
     * Trade-off: images are served at their original size and format, with no
     * automatic WebP/AVIF or per-device resizing, so pages weigh more. Upload
     * reasonably sized images to keep that in check.
     *
     * To re-enable optimization (on a paid plan, or after the monthly reset),
     * delete this line. The settings below only apply when it is removed.
     */
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/**",
      },
      {
        // Google-account profile photos (user.photoURL for Google sign-in),
        // e.g. shown as a reviewer's avatar.
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
