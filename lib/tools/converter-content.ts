import { CONV } from "@/lib/tools/converter-measurements";

export type Row = { label: string; from: string; to: string; change: string };

export type ConverterContent = {
  slug: string;
  from: string;
  to: string;
  facts: { title: string; body: string }[];
  rows: Row[];
  useWhen: string[];
  skipWhen: string[];
  problems: { problem: string; fix: string }[];
  faq: { q: string; a: string }[];
};

function size(bytes: number) {
  return bytes >= 1_000_000
    ? `${(bytes / 1_000_000).toFixed(2)} MB`
    : `${(bytes / 1000).toFixed(1)} kB`;
}

function change(fromBytes: number, toBytes: number) {
  const ratio = toBytes / fromBytes;
  if (ratio >= 1.05) return `${ratio.toFixed(1)}× larger`;
  if (ratio <= 0.95) return `${Math.round((1 - ratio) * 100)}% smaller`;
  return "about the same";
}

function row(
  label: string,
  fromBytes: number,
  fromFmt: string,
  toBytes: number,
  toFmt: string
): Row {
  return {
    label,
    from: `${size(fromBytes)} ${fromFmt}`,
    to: `${size(toBytes)} ${toFmt}`,
    change: change(fromBytes, toBytes),
  };
}

const P = CONV.photo;
const S = CONV.screenshot;
const photo = `Photo ${P.dims}`;
const shot = `UI screenshot ${S.dims}`;

/**
 * Written per converter. Every number quoted in the text comes from
 * converter-measurements.ts or from the tool's code (default quality 92 for JPG output and 80 for WebP output,
 * white background for JPG output, no EXIF in the output).
 */
export const converterContent: ConverterContent[] = [
  {
    slug: "jpg-to-png",
    from: "JPG",
    to: "PNG",
    facts: [
      {
        title: "The pixels are copied, not improved",
        body: "PNG stores every pixel exactly, but it can only store what the JPG still contains. Detail lost when the JPG was first saved stays lost, so the PNG looks the same as the JPG, just bigger.",
      },
      {
        title: "No transparency appears",
        body: "A JPG has no transparent areas, so the PNG keeps the same solid background. To get transparency you need an editor to cut the background out after converting.",
      },
      {
        title: "Camera metadata is not carried over",
        body: "The tool redraws the image in your browser, so EXIF data such as camera model, date and GPS position is not in the PNG.",
      },
    ],
    rows: [
      row(photo, P.jpg, "JPG", P.jpg_to_png, "PNG"),
      row(shot, S.jpg, "JPG", S.jpg_to_png, "PNG"),
    ],
    useWhen: [
      "An app or upload form insists on PNG.",
      "You plan several rounds of editing and want to stop adding JPG compression each time you save.",
      "You want to cut out the background later and need a format that can hold transparency.",
    ],
    skipWhen: [
      "You only want to send or upload a photo: the PNG will be many times larger.",
      "You expect the image to look better. It will not.",
    ],
    problems: [
      {
        problem: "The PNG is much bigger than my JPG.",
        fix: "That is expected, because PNG is lossless. Our sample photo grew about six times. If size matters, keep the JPG, or use JPG to WebP for a smaller file.",
      },
      {
        problem: "I expected a transparent background.",
        fix: "Converting cannot create transparency. Remove the background in an image editor and save as PNG from there.",
      },
      {
        problem: "The image still looks blocky.",
        fix: "JPG artefacts already in the file stay in the PNG. If you have the original, convert or export from that instead.",
      },
    ],
    faq: [
      {
        q: "Does converting JPG to PNG make the image sharper?",
        a: "No. PNG keeps the image exactly as the JPG currently is. It cannot restore detail the JPG threw away.",
      },
      {
        q: "Is it safer to edit the PNG than the JPG?",
        a: "Yes for further edits: re-saving a PNG adds no new compression loss, while every JPG save adds some. The loss that already happened remains.",
      },
      {
        q: "Why did the photo grow six times but the screenshot only 1.8 times?",
        a: "Photos contain a lot of tiny colour variation, which PNG's lossless compression handles poorly. Screenshots have large flat areas that compress well even without loss.",
      },
    ],
  },
  {
    slug: "png-to-jpg",
    from: "PNG",
    to: "JPG",
    facts: [
      {
        title: "Transparent areas become white",
        body: "JPG cannot be transparent, so the tool fills the canvas with white before drawing your PNG. The white is permanent; keep the PNG if you may need transparency again.",
      },
      {
        title: "The result is lossy",
        body: "JPG discards detail to save space. The tool's default quality is 92, near the top of the scale. Lower values give smaller files with more visible artefacts, and even 100 is not lossless.",
      },
      {
        title: "Photos shrink a lot; screenshots may not",
        body: "Our sample photo shrank by about three quarters, but the sample screenshot got several times larger. What you convert decides whether JPG helps.",
      },
    ],
    rows: [
      row(`${photo}, quality 92`, P.png, "PNG", P.png_to_jpg[92], "JPG"),
      row(`${photo}, quality 80`, P.png, "PNG", P.png_to_jpg[80], "JPG"),
      row(`${photo}, quality 70`, P.png, "PNG", P.png_to_jpg[70], "JPG"),
      row(`${shot}, quality 92`, S.png, "PNG", S.png_to_jpg[92], "JPG"),
      row(`${shot}, quality 80`, S.png, "PNG", S.png_to_jpg[80], "JPG"),
    ],
    useWhen: [
      "You are converting photos for email, websites or upload forms.",
      "Your PNG photo is several megabytes and you need it much smaller.",
    ],
    skipWhen: [
      "The image is a screenshot, logo, diagram or text-heavy graphic. These are small as PNG and JPG makes them fuzzier and, in our sample, larger.",
      "The image has transparency you still need.",
    ],
    problems: [
      {
        problem: "The background turned white.",
        fix: "Expected: JPG has no transparency. Keep the PNG, or place the image on the colour you want before converting.",
      },
      {
        problem: "Text and sharp edges look fuzzy.",
        fix: "Raise the quality slider, or keep PNG for this kind of image. JPG is designed for photos, not for crisp lines.",
      },
      {
        problem: "The JPG is bigger than my PNG.",
        fix: "Your PNG was already compact, as with our 17 kB screenshot that became 114.6 kB. Leave it as a PNG.",
      },
    ],
    faq: [
      {
        q: "What quality should I choose for a photo?",
        a: "On our sample photo, going from quality 92 to 80 cut the file by about 54% (649.2 to 295.7 kB), while going from 80 to 70 saved only about 29% more. Around 80 is a reasonable starting point; check the preview for artefacts.",
      },
      {
        q: "Will 100% quality make it lossless?",
        a: "No. JPG is always lossy; the highest setting only reduces the loss.",
      },
      {
        q: "Can I get the transparency back after converting?",
        a: "No. The transparent areas were replaced with white when the JPG was created. Convert again from the original PNG if you need them.",
      },
    ],
  },
  {
    slug: "jpg-to-webp",
    from: "JPG",
    to: "WebP",
    facts: [
      {
        title: "It is a second lossy step",
        body: "Both formats are lossy, so converting a JPG compresses again what the JPG already compressed. At high quality the extra loss is small, but it is real. When you still have the original, convert from that.",
      },
      {
        title: "The quality setting decides whether you save space",
        body: "At quality 92, our sample photo became larger as WebP than as the JPG it came from. At quality 80, which is where this tool starts for WebP output, it shrank by more than half.",
      },
      {
        title: "Not every program accepts WebP",
        body: "Current browsers show WebP, but some upload forms, older apps and email programs do not. Check where the file will be used before replacing your JPGs.",
      },
    ],
    rows: [
      row(`${photo}, quality 92`, P.jpg, "JPG", P.jpg_to_webp[92], "WebP"),
      row(`${photo}, quality 80`, P.jpg, "JPG", P.jpg_to_webp[80], "WebP"),
      row(`${shot}, quality 92`, S.jpg, "JPG", S.jpg_to_webp[92], "WebP"),
      row(`${shot}, quality 80`, S.jpg, "JPG", S.jpg_to_webp[80], "WebP"),
    ],
    useWhen: [
      "You publish images on a website you control and want faster pages.",
      "The destination is known to accept WebP.",
    ],
    skipWhen: [
      "The file is going to a form, a printer or another person whose software you do not know.",
      "You can still reach the original image: convert it directly instead.",
    ],
    problems: [
      {
        problem: "The WebP is bigger than my JPG.",
        fix: "The JPG was saved at a lower quality than WebP's setting. Lower the quality slider; our photo only got smaller once we went below 92. The tool starts WebP output at 80.",
      },
      {
        problem: "A form rejects the WebP.",
        fix: "Use WebP to JPG to go back, accepting a little more quality loss, or start again from the original file.",
      },
      {
        problem: "I see small colour or detail differences.",
        fix: "That is the second round of lossy compression. Raise the quality, or convert from the original.",
      },
    ],
    faq: [
      {
        q: "What quality should I use for JPG to WebP?",
        a: "Our sample photo only got smaller below 92. At 80, the tool's starting point for WebP, it went from 380.9 to 164.9 kB. Check the preview and adjust.",
      },
      {
        q: "Should I convert from the JPG or from the original?",
        a: "From the original whenever you have it. Converting a JPG stacks one lossy step on another.",
      },
      {
        q: "Does WebP support transparency?",
        a: "Yes, but a JPG has none to carry over, so a converted JPG has no transparent areas.",
      },
    ],
  },
  {
    slug: "png-to-webp",
    from: "PNG",
    to: "WebP",
    facts: [
      {
        title: "Transparency is kept",
        body: "The tool does not fill the background for WebP output, so transparent areas in your PNG stay transparent. That makes WebP a way to keep transparency in a smaller file.",
      },
      {
        title: "The result is lossy",
        body: "At the settings we measured (80 and 92) the WebP is a lossy copy. If you need pixel-exact output, keep the PNG.",
      },
      {
        title: "Big photos win, small graphics may not",
        body: "Our sample photo shrank by about three quarters, but the sample screenshot got larger. PNG handles flat colours and sharp lines very efficiently.",
      },
    ],
    rows: [
      row(`${photo}, quality 92`, P.png, "PNG", P.png_to_webp[92], "WebP"),
      row(`${photo}, quality 80`, P.png, "PNG", P.png_to_webp[80], "WebP"),
      row(`${shot}, quality 92`, S.png, "PNG", S.png_to_webp[92], "WebP"),
      row(`${shot}, quality 80`, S.png, "PNG", S.png_to_webp[80], "WebP"),
    ],
    useWhen: [
      "A PNG photo or large illustration is slowing down your page.",
      "You need smaller files and still want transparency.",
    ],
    skipWhen: [
      "The PNG is a small screenshot, icon or line drawing: in our sample, WebP was bigger than the PNG even at quality 80.",
      "The destination does not list WebP among its accepted formats.",
    ],
    problems: [
      {
        problem: "The WebP is bigger than my PNG.",
        fix: "Your PNG is already compact (flat colours, few details). Keep it as a PNG.",
      },
      {
        problem: "Fine edges look slightly soft.",
        fix: "Raise the quality slider, or stay with PNG for pixel-exact graphics.",
      },
      {
        problem: "I need transparency and the site rejects WebP.",
        fix: "Keep the PNG for that destination; JPG cannot be transparent.",
      },
    ],
    faq: [
      {
        q: "Is PNG to WebP lossless?",
        a: "Not with this tool's quality setting. The WebP is a lossy copy, so use PNG when you need exact pixels.",
      },
      {
        q: "How much smaller will my PNG get?",
        a: "It depends on the image. Our sample photo went from 2.39 MB to 600.3 kB at quality 92 and to 196.4 kB at quality 80. A flat-colour screenshot did not shrink at all.",
      },
      {
        q: "Does WebP keep the transparent background?",
        a: "Yes. Transparent areas stay transparent in the WebP.",
      },
    ],
  },
  {
    slug: "webp-to-jpg",
    from: "WebP",
    to: "JPG",
    facts: [
      {
        title: "Compatibility is the reason to convert",
        body: "JPG opens almost everywhere, including older software and upload forms that reject WebP. That is the main benefit; the file itself will not improve.",
      },
      {
        title: "Expect a bigger file",
        body: "WebP is usually more efficient than JPG. At the default quality of 92, our sample photo roughly doubled in size and the sample screenshot grew nearly five times. Lowering the quality brings the size back down.",
      },
      {
        title: "Transparency and animation are flattened",
        body: "Transparent areas become white, and an animated WebP is converted as a single still image.",
      },
    ],
    rows: [
      row(`${photo}, quality 92`, P.webp, "WebP", P.webp_to_jpg[92], "JPG"),
      row(`${photo}, quality 80`, P.webp, "WebP", P.webp_to_jpg[80], "JPG"),
      row(`${shot}, quality 92`, S.webp, "WebP", S.webp_to_jpg[92], "JPG"),
      row(`${shot}, quality 80`, S.webp, "WebP", S.webp_to_jpg[80], "JPG"),
    ],
    useWhen: [
      "A form, app or colleague cannot open WebP.",
      "You saved an image from a website and it will not open in your editor.",
    ],
    skipWhen: [
      "The image has a transparent background you need.",
      "The destination accepts WebP: keep the smaller file.",
    ],
    problems: [
      {
        problem: "The JPG is much bigger than the WebP.",
        fix: "Expected. Move the quality slider down: at 80 our sample photo was 286.1 kB, close to the WebP's 283.6 kB.",
      },
      {
        problem: "My animated WebP stopped moving.",
        fix: "JPG cannot animate and this tool converts a single frame. Use a tool that exports GIF or video for animations.",
      },
      {
        problem: "The background is white instead of transparent.",
        fix: "Use WebP to PNG to keep transparency.",
      },
    ],
    faq: [
      {
        q: "Why is my JPG bigger than the WebP I started with?",
        a: "WebP packs the same picture into fewer bytes. At quality 92 the sample photo went from 283.6 to 578.2 kB; at quality 80 it was 286.1 kB.",
      },
      {
        q: "What quality keeps the file size similar?",
        a: "On our sample photo, about 80. The sample screenshot stayed much larger even at 70 (76.5 kB versus 23.8 kB), since JPG is inefficient on flat colours and sharp text.",
      },
      {
        q: "Will the conversion lose quality?",
        a: "Yes, a little: both formats are lossy and the JPG is a new compression of the decoded image.",
      },
    ],
  },
  {
    slug: "webp-to-png",
    from: "WebP",
    to: "PNG",
    facts: [
      {
        title: "A lossless copy of the decoded image",
        body: "PNG stores the pixels exactly as they appear. Any loss already in the WebP stays; the PNG simply stops further loss.",
      },
      {
        title: "Transparency is kept",
        body: "If your WebP has a transparent background, the PNG keeps it. This is why PNG, not JPG, is the safer target for logos and cut-outs.",
      },
      {
        title: "Animation becomes a still image",
        body: "An animated WebP is converted as a single frame.",
      },
    ],
    rows: [
      row(photo, P.webp, "WebP", P.webp_to_png, "PNG"),
      row(shot, S.webp, "WebP", S.webp_to_png, "PNG"),
    ],
    useWhen: [
      "You need PNG for an editor or form and the image has transparency.",
      "You want to stop adding compression loss in a multi-step edit.",
    ],
    skipWhen: [
      "The image is a photo without transparency: our sample became 2.75 MB as PNG but 578.2 kB as JPG at quality 92.",
      "You only need a smaller or more widely supported file.",
    ],
    problems: [
      {
        problem: "The PNG is huge.",
        fix: "PNG is lossless, and for photos that costs a lot of space (our photo grew almost ten times). If you do not need transparency, use WebP to JPG instead.",
      },
      {
        problem: "I converted an animation and it is frozen.",
        fix: "Only one frame is converted. PNG cannot hold the full animation here.",
      },
      {
        problem: "The image still has compression artefacts.",
        fix: "They came from the WebP. A PNG cannot remove them; export from the original source if you have it.",
      },
    ],
    faq: [
      {
        q: "Does WebP to PNG keep transparency?",
        a: "Yes. Transparent areas remain transparent in the PNG.",
      },
      {
        q: "How much bigger will the PNG be?",
        a: "On our samples, about ten times for the photo (283.6 kB to 2.75 MB) and about five times for the screenshot (23.8 to 128.3 kB). Your result depends on the image.",
      },
      {
        q: "Is it better to convert to PNG or JPG?",
        a: "PNG if you need transparency or lossless editing; JPG for opaque photos where file size matters.",
      },
    ],
  },
];

export function getConverterContent(
  slug: string
): ConverterContent | undefined {
  return converterContent.find((c) => c.slug === slug);
}
