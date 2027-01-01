import { DATA } from "@/data/resume";

type Item = {
  title: string;
  description: string;
  technologies: readonly string[];
  links: readonly { type: string; href: string }[];
  video: string;
};

type Details = {
  slug: string;
  /** `title` of the matching entry in DATA.projects or DATA.apps. */
  item: string;
  app?: boolean;
  title: string;
  description: string;
  /** When the file was uploaded to its host. */
  uploadDate: string;
  /** Seconds. */
  duration: number;
  width: number;
  height: number;
};

/**
 * Demo videos that get their own page and a place in the video sitemap.
 * Each needs a thumbnail at public/videos/<slug>.jpg.
 */
const DETAILS: Details[] = [
  {
    slug: "moonroom",
    item: "MoonRoom.tv",
    title: "MoonRoom.tv demo: watch any video in sync with friends",
    description:
      "A tour of the MoonRoom.tv site, home of a Chrome extension that keeps any video or song in sync with friends. It shows the same video on a laptop and a phone at the same second with chat on top, then the three steps to start a room.",
    uploadDate: "2027-01-01T11:00:00Z",
    duration: 30.83,
    width: 1280,
    height: 720,
  },
  {
    slug: "kernel",
    item: "Kernel",
    title: "Kernel demo: boot Linux and Doom in a browser tab",
    description:
      "Kernel boots a whole PC inside a browser tab. The demo starts Linux and runs uname and ls in a real shell, then switches the machine off, picks Doom from the list and boots it from a floppy image into the game.",
    uploadDate: "2027-01-01T11:00:00Z",
    duration: 38.27,
    width: 1280,
    height: 860,
  },
  {
    slug: "distribution-studio",
    item: "Distribution Studio",
    title: "Distribution Studio demo: an AI CMO for SEO, AEO and GEO",
    description:
      "A walkthrough of Distribution Studio, an AI CMO that helps products get found in search engines and AI answers. It starts at the site analysis, where you enter a URL to get a report, then shows how gaps are mapped, how campaigns launch, and how AI citations are tracked.",
    uploadDate: "2026-06-13T22:10:10Z",
    duration: 29.5,
    width: 1900,
    height: 1080,
  },
  {
    slug: "bucket0-web",
    item: "Bucket0",
    title: "Bucket0 web demo: cloud storage that connects to your S3 buckets",
    description:
      "A tour of the Bucket0 web app, a cloud storage and file manager. The demo browses and filters files by type in My Drive, then opens the form for connecting an external bucket such as AWS S3.",
    uploadDate: "2026-03-04T07:23:06Z",
    duration: 27.8,
    width: 1148,
    height: 720,
  },
  {
    slug: "nimu",
    item: "Nimu App",
    title: "Nimu demo: an AI agent for email, prospects and social",
    description:
      "A full tour of Nimu, a marketing platform with an AI agent built in. It goes through the agent chat, email lists and campaigns, prospect search, and workspaces for running several products from one account.",
    uploadDate: "2026-06-13T22:09:54Z",
    duration: 86.47,
    width: 1920,
    height: 1080,
  },
  {
    slug: "uri-to-native-app",
    item: "URI to Native app",
    title: "Turn any website into a native desktop app",
    description:
      "Type a name and a URL, pick an operating system, and get a desktop app for that website. The demo builds a macOS app from this portfolio, opens the generated installer files, and runs the finished app.",
    uploadDate: "2025-09-25T17:55:41Z",
    duration: 50.6,
    width: 1660,
    height: 1080,
  },
  {
    slug: "virtual-background",
    item: "Virtual Background",
    title: "Real-time virtual background in Python with MediaPipe",
    description:
      "A short clip of a virtual background app replacing a real room with anime skies, live from a webcam. The original feed and the result sit side by side while the backgrounds change. Built with Python, OpenCV and MediaPipe.",
    uploadDate: "2025-08-26T17:04:39Z",
    duration: 1.88,
    width: 2940,
    height: 1798,
  },
  {
    slug: "mac-reactions",
    item: "Reactions - Mac Reactions ",
    title: "macOS-style video reactions on any desktop, in Python",
    description:
      "Hand gestures in front of a webcam trigger on-screen animations, like the video reactions built into macOS but on any desktop. In the demo, a thumbs up brings up a big thumbs-up emoji. Built with OpenCV and MediaPipe.",
    uploadDate: "2025-07-31T11:19:55Z",
    duration: 6.72,
    width: 1890,
    height: 1124,
  },
  {
    slug: "active-noise-cancellation",
    item: "ANC - Active Noise cancellation",
    title: "How active noise cancellation works: phase inversion demo",
    description:
      "An audio file goes in, and the app generates its anti-sound by shifting the phase 180 degrees. The demo plots the original waveform, the inverted one and the flat line left when they are added together, then offers both results to download.",
    uploadDate: "2025-07-31T11:10:43Z",
    duration: 19.67,
    width: 2940,
    height: 1688,
  },
  {
    slug: "ai-browser",
    item: "AI Browser",
    title: "AI Browser demo: a browser that runs itself from one prompt",
    description:
      "One instruction typed into a terminal, \"search for cat images\", and the browser does the rest. Gemini breaks the request into steps, then Chrome opens Google, fills in the search and lands on the results without anyone touching it.",
    uploadDate: "2025-07-08T08:15:00Z",
    duration: 25.33,
    width: 1108,
    height: 720,
  },
  {
    slug: "serpents-tongue",
    item: "Serpent's tongue",
    title: "Serpent's tongue demo: an experimental Gemini chat app",
    description:
      "A walkthrough of Serpent's tongue, an experimental AI chat app exploring how Gemini responds when its usual safeguards are bypassed.",
    uploadDate: "2025-07-08T06:36:23Z",
    duration: 10.13,
    width: 1150,
    height: 720,
  },
  {
    slug: "terminal-graph",
    item: "Terminal Graph",
    title: "Show your GitHub contribution graph in the terminal",
    description:
      "The cgraph command draws any GitHub user's contribution graph right in the terminal. The demo runs it for two usernames, and each green grid appears below the command.",
    uploadDate: "2025-02-17T09:36:10Z",
    duration: 20.73,
    width: 854,
    height: 682,
  },
  {
    slug: "git-a-life",
    item: "Git a life",
    title: "Git a life demo: find .env files exposed on GitHub",
    description:
      "Enter a GitHub username and Git a life lists the .env files sitting in that account's public repositories, so they can be cleaned up. It also writes a roast based on how many it finds.",
    uploadDate: "2024-11-28T11:55:03Z",
    duration: 23.5,
    width: 854,
    height: 556,
  },
  {
    slug: "webrtc-screen-sharing",
    item: "WebRTC Screensharing",
    title: "WebRTC screen sharing between two browser windows",
    description:
      "Two browser windows share their screens with each other over WebRTC. The demo picks a window to share on each side, and the log shows the offer, the ICE candidates and the connection as they happen.",
    uploadDate: "2024-11-28T16:33:20Z",
    duration: 13.28,
    width: 854,
    height: 480,
  },
  {
    slug: "floodrust",
    item: "Floodrust",
    title: "Floodrust demo: a Rust DDoS utility using a flood ping technique",
    description:
      "Floodrust is a DDoS utility written in Rust that uses a flood ping technique. The demo runs the multithreaded utility from the terminal and shows its packet, loss and bandwidth statistics. Intended for educational use on systems you have permission to test.",
    uploadDate: "2024-11-28T16:18:07Z",
    duration: 20.78,
    width: 854,
    height: 480,
  },
  {
    slug: "imagik",
    item: "Imagik",
    title: "Imagik demo: free image tools in one place",
    description:
      "A look around Imagik, a website that collects everyday image tools: a background remover, a resizer, an EXIF viewer, text extraction, text to image and QR codes. All of it works without paid storage or APIs.",
    uploadDate: "2024-10-29T20:26:39Z",
    duration: 7.73,
    width: 854,
    height: 556,
  },
  {
    slug: "npkill",
    item: "npKill",
    title: "npKill demo: delete every node_modules folder at once",
    description:
      "npKill finds every node_modules folder under a path, nested ones included. The demo points it at a folder of projects, reviews the list of matches in an editor, and then gets asked whether to delete them.",
    uploadDate: "2024-10-29T09:08:23Z",
    duration: 10.3,
    width: 854,
    height: 480,
  },
  {
    slug: "mediasnip",
    item: "MediaSnip",
    title: "MediaSnip demo: trim and download video from the terminal",
    description:
      "MediaSnip is a command-line tool written in Go that downloads a video or its audio, in full or trimmed. The demo enters a link with start and end times, waits for the clip, and opens the result in VLC.",
    uploadDate: "2024-10-31T20:24:07Z",
    duration: 56.25,
    width: 854,
    height: 480,
  },
  {
    slug: "speech-to-text",
    item: "Speech to text",
    title: "Live speech to text in the browser with Deepgram",
    description:
      "Press start, talk, and the words show up on the page as you say them. A one-day project that turns live microphone audio into text with the Deepgram SDK.",
    uploadDate: "2024-10-31T21:03:58Z",
    duration: 15.51,
    width: 854,
    height: 456,
  },
  {
    slug: "bucket0-app",
    item: "Bucket0",
    app: true,
    title: "Bucket0 mobile app demo: your cloud files on your phone",
    description:
      "The Bucket0 mobile app running on an iPhone simulator. The demo browses files in a bucket, opens the upload picker, filters by type and visits the profile screen. The app is built for iOS and Android.",
    uploadDate: "2026-02-28T10:11:25Z",
    duration: 31.65,
    width: 1068,
    height: 2030,
  },
  {
    slug: "skanaus",
    item: "Skanaus",
    app: true,
    title: "Skanaus app demo: restaurant discounts across Lithuania",
    description:
      "Skanaus is an iOS app for finding discounts at restaurants and cafes across Lithuania, built as a freelance project and released on the App Store. The demo covers nearby places, category filters, search and the membership sign-up.",
    uploadDate: "2026-04-10T23:00:18Z",
    duration: 45.25,
    width: 1068,
    height: 2030,
  },
  {
    slug: "bebe-app",
    item: "Bebe App",
    app: true,
    title: "Bebe App demo: a drawing widget for couples",
    description:
      "Bebe App is a hobby project where you draw something and send it to your partner as a widget. The demo sketches on the canvas, adds a sticker and some text, and moves everything into place.",
    uploadDate: "2026-04-10T22:48:21Z",
    duration: 26.28,
    width: 1068,
    height: 2030,
  },
];

export const VIDEOS = DETAILS.map(({ item: name, app, ...details }) => {
  const items: readonly Item[] = app ? DATA.apps : DATA.projects;
  const item = items.find((i) => i.title === name);
  if (!item?.video) {
    throw new Error(`src/data/videos.ts: no video for "${name}" in resume.tsx`);
  }
  return {
    ...details,
    path: `/videos/${details.slug}`,
    src: item.video,
    thumbnail: `/videos/${details.slug}.jpg`,
    technologies: item.technologies,
    // Some entries link to the video file itself, which this page already plays.
    links: item.links.filter((l) => l.href !== item.video),
  };
});

export const getVideo = (slug: string) => VIDEOS.find((v) => v.slug === slug);

/** The watch page for a card's video, if it has one. */
export const getWatchPath = (src?: string) =>
  VIDEOS.find((v) => v.src === src)?.path;
