import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-blue-50/40">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_0.8fr]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-block text-lg font-bold text-blue-600 transition hover:text-blue-700"
            >
              ConvertImageFreely
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
              Free image and PDF tools that run in your browser, with measured
              guides and official size specs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Quick Links
            </h3>

            <nav className="mt-4 flex flex-col gap-2.5 text-sm text-gray-500">
              <Link
                href="/"
                className="transition hover:text-blue-600"
              >
                Home
              </Link>

              <Link
                href="/#tools"
                className="transition hover:text-blue-600"
              >
                Tools
              </Link>

              <Link
                href="/guides"
                className="transition hover:text-blue-600"
              >
                Guides
              </Link>

              <Link
                href="/about"
                className="transition hover:text-blue-600"
              >
                About
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Legal
            </h3>

            <nav className="mt-4 flex flex-col gap-2.5 text-sm text-gray-500">
              <Link
                href="/privacy"
                className="transition hover:text-blue-600"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="transition hover:text-blue-600"
              >
                Terms
              </Link>

              <Link
                href="/contact"
                className="transition hover:text-blue-600"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Size guides */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Size Guides
            </h3>

            <nav className="mt-4 flex flex-col gap-2.5 text-sm text-gray-500">
              <Link
                href="/compress-image"
                className="transition hover:text-blue-600"
              >
                Compress to a file size
              </Link>

              <Link
                href="/youtube-thumbnail-size"
                className="transition hover:text-blue-600"
              >
                YouTube thumbnail size
              </Link>

              <Link
                href="/youtube-banner-size"
                className="transition hover:text-blue-600"
              >
                YouTube banner size
              </Link>

              <Link
                href="/favicon-size"
                className="transition hover:text-blue-600"
              >
                Favicon size
              </Link>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-blue-100 pt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} ConvertImageFreely. All rights reserved.
        </div>
      </div>
    </footer>
  );
}