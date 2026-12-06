import type { Metadata } from "next";

export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.convertimagefreely.com";

export type SpecPage = {
  slug: string;
  title: string; // <title>
  h1: string;
  description: string;
  verifiedAt: string; // shown on the page
  officialSources: { name: string; url: string }[];
  intro: string[];
  specGroups: { heading: string; rows: { label: string; value: string }[] }[];
  gotchas: { title: string; body: string }[];
  toolLinks: { href: string; label: string; why: string }[];
  faq: { q: string; a: string }[];
};

/**
 * RULES for this file
 * - Every spec in `specGroups` must come from the linked official source on the
 *   verification date. Do not fill specs from memory.
 * - Statements that are our own arithmetic or measurements must say so in the text.
 * - When a platform changes its page, update the specs AND verifiedAt.
 */
export const specPages: SpecPage[] = [
  {
    slug: "youtube-thumbnail-size",
    title: "YouTube Thumbnail Size: Official Specs (Checked December 2026)",
    h1: "YouTube thumbnail size",
    description:
      "What YouTube's own help page currently says about custom thumbnail size, format and file size, with the source link and the date we checked. Plus how to get your image there.",
    verifiedAt: "December 6, 2026",
    officialSources: [
      {
        name: "YouTube Help: Add custom thumbnails on YouTube",
        url: "https://support.google.com/youtube/answer/72431",
      },
    ],
    intro: [
      "Many articles still say a YouTube thumbnail should be 1280×720 pixels and under 2 MB. The YouTube Help page we checked on December 6, 2026 says something different: it asks for the image to be as large as possible, recommends 3840×2160 pixels for videos, and lists 50 MB as the file-size limit on desktop.",
      "The table below is copied from that page, grouped by content type. Because platforms change their rules, check the source link before you rely on a number for something important.",
    ],
    specGroups: [
      {
        heading: "Standard videos",
        rows: [
          { label: "Recommended resolution", value: "3840 × 2160 px" },
          { label: "Minimum width", value: "640 px" },
          { label: "Aspect ratio", value: "16:9" },
        ],
      },
      {
        heading: "Shorts",
        rows: [
          { label: "Recommended resolution", value: "2160 × 3840 px" },
          { label: "Minimum height", value: "640 px" },
          { label: "Aspect ratio", value: "9:16" },
        ],
      },
      {
        heading: "Podcast playlists",
        rows: [{ label: "Aspect ratio", value: "1:1 (instead of 16:9)" }],
      },
      {
        heading: "Format and file size",
        rows: [
          { label: "Image formats", value: "JPG or PNG (\"image formats such as\")" },
          {
            label: "Uploading from desktop",
            value: "Under 50 MB for video, Shorts and podcast thumbnails",
          },
          {
            label: "Uploading from mobile",
            value: "50 MB for video thumbnails, 10 MB for podcasts",
          },
        ],
      },
    ],
    gotchas: [
      {
        title: "The old 1280×720 and 2 MB figures are still everywhere",
        body: "They were the standard advice for years and many blogs repeat them. The help page we checked lists the 3840×2160 recommendation and a 50 MB limit instead. A 1280×720 image still clears the stated minimum width of 640 px and keeps the 16:9 shape, but the page asks for the image to be as large as possible.",
      },
      {
        title: "A full-size thumbnail will often be bigger than 2 MB",
        body: "This is our own estimate, not YouTube's: a 3840×2160 image has about 8.3 million pixels. On our test photo, JPG at quality 92 used about 0.26 bytes per pixel, which would put a similar full-size thumbnail near 2.2 MB. Detail and noise change that a lot, but it shows why the old 2 MB figure and the 3840×2160 recommendation do not fit together.",
      },
      {
        title: "Vertical videos with a 16:9 thumbnail",
        body: "YouTube states that vertical videos with 16:9 custom thumbnails are replaced by an auto-generated 4:5 thumbnail on the home, explore and subscription pages. The custom thumbnail still appears on the watch feed, watch history and non-mobile platforms.",
      },
      {
        title: "Account and daily limits",
        body: "The page says you can upload your own thumbnail if your account is verified, that thumbnails must follow the Community Guidelines (violations can lead to a strike), and that a channel can only upload a limited number of custom thumbnails per day. Limits can vary by country or channel history.",
      },
    ],
    toolLinks: [
      {
        href: "/resize-image",
        label: "Resize Image",
        why: "Set exact pixel dimensions such as 3840×2160 or 1280×720.",
      },
      {
        href: "/compress-image",
        label: "Compress Image",
        why: "Use the target-size mode if you are over a size limit (for example 10 MB for a podcast thumbnail from mobile; enter 10000 KB).",
      },
      {
        href: "/png-to-jpg",
        label: "PNG to JPG",
        why: "Photo-heavy PNG exports are much larger than JPG: our 2.39 MB sample photo became 649 kB as a JPG at quality 92.",
      },
      {
        href: "/crop-image",
        label: "Crop Image",
        why: "Cut to 16:9 (or 9:16 for Shorts) before uploading.",
      },
    ],
    faq: [
      {
        q: "Is 1280×720 still a good size for a YouTube thumbnail?",
        a: "It meets the stated minimum width of 640 px and the 16:9 shape. Because YouTube asks for the image to be as large as possible, a larger image gives you more room to look sharp on big screens.",
      },
      {
        q: "Should I use JPG or PNG?",
        a: "YouTube lists both. In our tests a photo was 2.39 MB as a PNG and 649 kB as a JPG at quality 92, while a flat-colour screenshot was 17 kB as a PNG and 114.6 kB as a JPG. Photos suit JPG; text-heavy flat graphics often suit PNG.",
      },
      {
        q: "Why was my thumbnail rejected or not accepted?",
        a: "Check the saved file's dimensions, format and size against the table, whether your account is verified, and whether the image breaks the Community Guidelines. The help page also mentions a daily upload limit.",
      },
    ],
  },
  {
    slug: "youtube-banner-size",
    title: "YouTube Banner Size: Official Specs and Safe Area (Checked December 2026)",
    h1: "YouTube banner size",
    description:
      "YouTube's current banner image guidelines: minimum and recommended size, the text safe area, the 6 MB limit, plus profile picture and watermark requirements. Source and check date included.",
    verifiedAt: "December 6, 2026",
    officialSources: [
      {
        name: "YouTube Help: Manage your channel branding",
        url: "https://support.google.com/youtube/answer/10456525",
      },
    ],
    intro: [
      "YouTube uses one banner image for computers, phones and TVs, and crops it differently on each. The figures below come from YouTube's \"Manage your channel branding\" help page, which we checked on December 6, 2026.",
    ],
    specGroups: [
      {
        heading: "Banner image",
        rows: [
          {
            label: "Minimum size for upload",
            value: "2048 × 1152 px, aspect ratio 16:9",
          },
          {
            label: "Recommended size (especially for TV)",
            value: "2560 × 1440 px",
          },
          {
            label: "Safe area for text and logos",
            value: "1235 × 338 px, at the minimum 2048 × 1152 size",
          },
          { label: "File size", value: "6 MB or smaller" },
          {
            label: "Do not add",
            value: "Shadows, borders, frames or similar embellishments",
          },
        ],
      },
      {
        heading: "Profile picture",
        rows: [
          {
            label: "Formats",
            value: "JPG, GIF, BMP or PNG (no animated GIFs)",
          },
          { label: "File size", value: "Must not exceed 15 MB" },
          { label: "Renders at", value: "98 × 98 px" },
        ],
      },
      {
        heading: "Video watermark",
        rows: [
          { label: "Minimum size", value: "150 × 150 px" },
          { label: "Shape and size", value: "Square image under 1 MB" },
        ],
      },
    ],
    gotchas: [
      {
        title: "The safe area depends on the canvas size",
        body: "YouTube gives the 1235 × 338 px safe area for the minimum 2048 × 1152 canvas. If you design at the recommended 2560 × 1440, scale it by 1.25: that is our arithmetic, about 1544 × 423 px, kept in the centre. Put the channel name and logo inside it.",
      },
      {
        title: "One image, many crops",
        body: "The help page notes that the same banner image is used on computer, mobile and TV, and that it is cropped in certain views and on certain devices. Test the preview in YouTube Studio before publishing.",
      },
      {
        title: "Official Artist Channels have a separate TV banner",
        body: "For Official Artist Channels the banner above is used only on computers and mobile; the TV and YouTube Music banner is changed separately, from the Profile page in YouTube Studio.",
      },
      {
        title: "Staying under 6 MB",
        body: "A detailed banner saved as a PNG can be far larger than the same image as a JPG. If you are over 6 MB, export as a JPG or use the Compress Image tool with a target size of 6000 KB.",
      },
    ],
    toolLinks: [
      {
        href: "/resize-image",
        label: "Resize Image",
        why: "Set 2560 × 1440 or 2048 × 1152 exactly.",
      },
      {
        href: "/compress-image",
        label: "Compress Image",
        why: "Use the target-size mode with 6000 KB if your banner is over 6 MB.",
      },
      {
        href: "/crop-image",
        label: "Crop Image",
        why: "Cut a 16:9 area from a larger picture before resizing.",
      },
    ],
    faq: [
      {
        q: "What is the best YouTube banner size?",
        a: "YouTube lists 2560 × 1440 px as the recommended size, especially for TV, and 2048 × 1152 px (16:9) as the minimum for upload.",
      },
      {
        q: "Where should I put text and logos?",
        a: "Inside the safe area: 1235 × 338 px at the minimum size, or roughly 1544 × 423 px if you work at 2560 × 1440 (our calculation, scaling the official figure).",
      },
      {
        q: "Do I need a different banner for phone, computer and TV?",
        a: "No. YouTube says the same image is used across devices, but it shows differently depending on the device.",
      },
    ],
  },
  {
    slug: "favicon-size",
    title: "Favicon Size for Google Search: What Google Requires (Checked December 2026)",
    h1: "Favicon size for Google Search",
    description:
      "Google Search Central's current favicon guidelines: square, at least 8×8 px, larger than 48×48 recommended, supported formats, the one-favicon-per-hostname rule and crawl requirements. Source and check date included.",
    verifiedAt: "December 6, 2026",
    officialSources: [
      {
        name: "Google Search Central: Define a favicon to show in search results",
        url: "https://developers.google.com/search/docs/appearance/favicon-in-search",
      },
    ],
    intro: [
      "A frequent claim is that a favicon must be a multiple of 48 pixels. Older versions of Google's documentation did say that, as Search Engine Journal reported when the page was changed. The version we checked on December 6, 2026 asks for something simpler: a square image of at least 8×8 pixels, with a recommendation to go larger than 48×48.",
      "This page covers what Google says about favicons in Google Search results. Browsers have their own favicon behaviour.",
    ],
    specGroups: [
      {
        heading: "The image",
        rows: [
          { label: "Shape", value: "Square (1:1 aspect ratio)" },
          { label: "Minimum size", value: "8 × 8 px" },
          {
            label: "Recommended size",
            value: "Larger than 48 × 48 px, so it looks good on various surfaces",
          },
          {
            label: "File formats Google Search supports",
            value: "BMP, GIF, ICO, PNG, JPEG, PPM and TIFF",
          },
          {
            label: "URL",
            value: "Must be stable (do not change it frequently)",
          },
        ],
      },
      {
        heading: "The page markup",
        rows: [
          {
            label: "Link tag on the home page",
            value: "<link rel=\"icon\" href=\"/path/to/favicon.ico\">",
          },
          {
            label: "Other rel values Google supports",
            value: "shortcut icon (historical), apple-touch-icon, apple-touch-icon-precomposed",
          },
          {
            label: "Where the file can live",
            value: "Not necessarily on your site; a CDN is fine",
          },
        ],
      },
      {
        heading: "Crawling and eligibility",
        rows: [
          {
            label: "One favicon per",
            value: "Hostname. A domain or subdomain home page is supported; a subdirectory home page is not",
          },
          {
            label: "Googlebot",
            value: "Must be able to crawl the home page and follow any redirects from it to the page that specifies the favicon",
          },
          {
            label: "Googlebot-Image",
            value: "Must be able to crawl the favicon file",
          },
          {
            label: "Blocking",
            value: "Neither may be blocked by robots.txt or other means",
          },
          {
            label: "Guarantee",
            value: "A favicon is not guaranteed to appear, even if all guidelines are met",
          },
        ],
      },
    ],
    gotchas: [
      {
        title: "The \"multiple of 48\" rule is no longer on the page",
        body: "If an old SEO checklist tells you to produce exactly 48×48, 96×96 or 144×144, those sizes still work well, but the current page only requires a square image of at least 8×8 pixels and recommends going larger than 48×48.",
      },
      {
        title: "Redirects matter",
        body: "Google says Googlebot must follow any redirects from the home page to the page that specifies the favicon. If your site answers on both a www and a non-www address, make sure the address Google ends up on contains the icon link.",
      },
      {
        title: "Changes take time",
        body: "Google says crawling can take anywhere from several days to several weeks. After changing your favicon you can request indexing of the home page with the URL Inspection tool in Search Console.",
      },
      {
        title: "SVG is not in the format list",
        body: "The page we checked lists BMP, GIF, ICO, PNG, JPEG, PPM and TIFF. SVG is not named, so if appearing in Google results matters, provide a PNG or ICO as well.",
      },
    ],
    toolLinks: [
      {
        href: "/resize-image",
        label: "Resize Image",
        why: "Make a square version, for example 96 × 96 or 192 × 192 px.",
      },
      {
        href: "/crop-image",
        label: "Crop Image",
        why: "Crop your logo to a 1:1 square first.",
      },
      {
        href: "/jpg-to-png",
        label: "JPG to PNG",
        why: "PNG is on Google's supported list. This site does not create ICO files, but most image editors can export them.",
      },
    ],
    faq: [
      {
        q: "Does my favicon have to be 48×48?",
        a: "No. Google's current page requires a square image of at least 8×8 px and recommends larger than 48×48 px.",
      },
      {
        q: "Is a 16×16 favicon enough?",
        a: "It meets the 8×8 minimum, but Google recommends something larger than 48×48 so the icon looks good on various surfaces.",
      },
      {
        q: "Why is my favicon not showing in Google Search?",
        a: "Check that Googlebot can crawl your home page and Googlebot-Image can crawl the icon, that the URL is stable, that the icon is square and a supported format, and give Google time to recrawl. Google also says a favicon is never guaranteed to appear.",
      },
    ],
  },
];

export function getSpecPage(slug: string): SpecPage | undefined {
  return specPages.find((p) => p.slug === slug);
}

export function specPageMetadata(slug: string): Metadata {
  const p = getSpecPage(slug);
  if (!p) return {};
  const url = `${BASE_URL}/${p.slug}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, type: "article", url },
    robots: { index: true, follow: true },
  };
}
