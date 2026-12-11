import { raindancingWorks } from './raindancingWorks'

export type Discipline = 'art' | 'technology' | 'media'

export const DISCIPLINE_LABELS: Record<Discipline, string> = {
  art: 'Art',
  technology: 'Technology',
  media: 'Media',
}

export const ALL_DISCIPLINES: Discipline[] = ['art', 'technology', 'media']

export function formatDisciplines(disciplines: Discipline[]): string {
  return disciplines.map((d) => DISCIPLINE_LABELS[d]).join(' · ')
}

export interface ProjectExternalLink {
  label: string
  href: string
}

export interface ProjectDetailFigure {
  src: string
  caption: string
  /** Inline video instead of a still. */
  media?: 'image' | 'video'
}

export interface ProjectDetailGallery {
  heading?: string
  buttonLabel?: string
  expandable?: boolean
  layout?: 'mosaic' | 'stack' | 'preview'
  /** When true, show figure captions under images / in lightbox. */
  showCaptions?: boolean
  images: ProjectDetailFigure[]
}

export interface ProjectDetailSection {
  heading?: string
  paragraphs: string[]
  /** When true, newlanes in each paragraph are preserved (e.g. poetry, stanzas). */
  preserveParagraphLineBreaks?: boolean
  /** Inline images with captions, rendered after this section’s paragraphs. */
  figures?: ProjectDetailFigure[]
  /** Optional grouped galleries for section-specific image sets. */
  galleries?: ProjectDetailGallery[]
}

export interface ProjectEntry {
  slug: string
  title: string
  navCategory?: 'work' | 'in-progress'
  /** Primary lens(es) for filtering: Art, Technology, Media. */
  disciplines: Discipline[]
  summary: string
  year: string
  /** Tools, stacks, formats — secondary to disciplines in the UI. */
  tags: string[]
  artwork: string
  /** Rich thumbnail / video hero layout (former “technology” section presentation). */
  useTechnologyPresentation?: boolean
  youtubeVideoId?: string
  /** Direct video URL (e.g. Cloudinary mp4) for thumbnail+play hero when not using YouTube. */
  videoSrc?: string
  externalLinks?: ProjectExternalLink[]
  detailSections?: ProjectDetailSection[]
  /** Public URL (from site root) for cover / card image — used heavily in Technology. */
  thumbnailSrc?: string
  /** Optional shell background override for the detail page. */
  shellBackgroundColor?: string
  /** When true, skip dominant-color shell theming (keep default white/black UI) while still using `thumbnailSrc` for the hero/card. */
  disableThumbnailShellTheme?: boolean
  /** Site-root path or absolute URL to an inline PDF viewer on the detail page (e.g. artist books, slides). */
  pdfSrc?: string
  /** Heading above the PDF embed. Defaults to "Artist book". */
  pdfHeading?: string
}

/** Resolve a YouTube video id from common URL shapes (youtu.be, watch?v=). */
export function youtubeVideoIdFromUrl(url: string): string | null {
  try {
    const u = new URL(url.trim())
    const host = u.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') {
      const id = u.pathname.replace(/^\//, '').split('/')[0]
      return id || null
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = u.searchParams.get('v')
      if (v) return v
    }
  } catch {
    return null
  }
  return null
}

export function youtubeEmbedSrc(videoId: string): string {
  const q = new URLSearchParams({ rel: '0', modestbranding: '1' })
  return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?${q}`
}

export interface InformationLink {
  label: string
  href: string
}

export interface InformationSection {
  label: string
  headingSize?: 'caption' | 'body'
  paragraphs: string[]
  links?: InformationLink[]
}

export const portfolioOwner = {
  name: 'Prabhas Gade',
  email: 'PrabhasGade333@gmail.com',
}

export const portfolioProjects: ProjectEntry[] = [
      {
        slug: 'sunyata',
        title: 'शून्यता (Śūnyatā)',
        disciplines: ['art'],
        useTechnologyPresentation: true,
        disableThumbnailShellTheme: true,
        summary:
          'Nothingness, held in place. An attempt at cyber primitive art: three paintings and a ring of charged objects make an ego, while a television loops a window into the void.',
        year: '2026',
        tags: ['Acrylic', 'TouchDesigner', 'DaVinci Resolve', 'Installation'],
        thumbnailSrc:
          'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791333963/IMG_9996_xiyrm4.jpg',
        artwork:
          'linear-gradient(160deg, #111 0%, #1a1a1a 46%, #0a0a0a 100%), radial-gradient(circle at 70% 30%, rgba(255,255,255,0.08), transparent 28%)',
        detailSections: [
          {
            heading: 'Void',
            paragraphs: [
              'शून्यता (Śūnyatā) means nothingness, void. The piece is acrylic on canvas panels, with plastic wrap, wallet leather, fabric, stones, a plant, and a rakhi gathered around a television. Nothing in that ring is glued. The objects stay by gravity and friction.',
              'Each object has its own charge. Together they make an ego. The television is the connection to void—a window to awareness. A USB stick loops the image endlessly.',
            ],
          },
          {
            heading: 'மூன்று மகள்கள்',
            paragraphs: [
              'மூன்று மகள்கள் (Mūnṟu Makaḷkaḷ) is the three-canvas collection. The paintings are the three nāḍīs, the three bloodstreams of the goddess Chinnamasta. Each is an energy layer, from lowest to highest.',
              'இடைகலை (Idaikalai) is mostly red, with hints of dark gray. பிங்கலை (Pingalai) is mostly dark gray, with a rectangular pink accent. சுழுமுனை (Suzhumunai) is silver, marked with blood pink.',
            ],
          },
          {
            heading: 'The piece',
            paragraphs: [
              'The image on the screen was made in DaVinci Resolve and TouchDesigner.',
            ],
            galleries: [
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/video/upload/q_auto/v1791334065/IMG_0026_a1a3h4.mp4',
                    caption: 'Final piece',
                    media: 'video',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791334058/IMG_0027_ff1h4z.jpg',
                    caption: 'Wood table',
                    media: 'image',
                  },
                ],
              },
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/video/upload/q_auto/v1791336036/Finalvisualizer_1_mge6p2.mp4',
                    caption: 'White circles',
                    media: 'video',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/video/upload/q_auto/v1791335883/Sunyatamovfinal_sleksr.mp4',
                    caption: 'Textured ring',
                    media: 'video',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Process',
            paragraphs: [],
            galleries: [
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791333963/9662951A-08C8-44B4-A745-857CF7BF2AAC_i7j6tb.jpg',
                    caption: 'மூன்று மகள்கள் (Mūnṟu Makaḷkaḷ)',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791333961/IMG_9979_ae7iwe.jpg',
                    caption: 'இடைகலை (Idaikalai)',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791333961/IMG_9980_vmfjuz.jpg',
                    caption: 'பிங்கலை (Pingalai)',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791333962/IMG_9981_r137y1.jpg',
                    caption: 'சுழுமுனை (Suzhumunai)',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791333962/IMG_9996_wulmty.jpg',
                    caption: 'On the floor',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1791333962/IMG_0010_bpzhrq.jpg',
                    caption: 'Setting the screen',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        slug: 'tactile',
        title: 'Tactile',
        disciplines: ['technology'],
        useTechnologyPresentation: true,
        summary:
          'Tactile closes the gap between “accessible” tools that feel dumbed down and pro tools that freeze people out: hand movement becomes direct design control, synced with Figma in real time so instinct can turn into a real layout without years of training.',
        year: '2026',
        tags: ['Figma', 'FastAPI', 'MongoDB', 'WebSockets'],
        youtubeVideoId: 'ZS_jWvac8cY',
        externalLinks: [
          {
            label: 'See our pitchdeck',
            href: '/PortfolioFiles/technology/Tactile/tactile-slides.pdf',
          },
          {
            label: 'See our dev post',
            href: 'https://devpost.com/software/tactile-tyoilq',
          },
        ],
        thumbnailSrc: '/PortfolioFiles/technology/Tactile/thumbnail.webp',
        artwork:
          'linear-gradient(135deg, #d5d5d5 0%, #c7ced6 32%, #ececec 100%), radial-gradient(circle at 18% 22%, rgba(255,255,255,0.76), transparent 40%), radial-gradient(circle at 78% 80%, rgba(40,56,80,0.18), transparent 28%)',
        detailSections: [
          {
            heading: 'Inspiration',
            paragraphs: [
              'The tools that shape how a product feels have usually required years of design training to use well. We wanted anyone with a clear vision to translate instinct into a real design system—not a toy mock, but something a serious designer would still respect.',
            ],
          },
          {
            heading: 'Research',
            paragraphs: [
              'We dug into Figma Makeathon submissions to see what had already been built and where the ceiling was, then listened on X for how designers actually talk: what frustrates them, what they repost, what makes them stop scrolling.',
              'The bar was usefulness, not novelty. The same tension kept appearing: approachable tools feel dumbed down; powerful tools shut non-designers out. That gap became the target—pick-up in about a minute, still credible to a pro.',
            ],
          },
          {
            heading: 'Ideation',
            paragraphs: [
              'We did not start from a feature list. In FigJam we mapped Makeathon work we genuinely admired and asked what made it stick across audiences. The strongest ideas had a point of view, not only clever tech.',
              'That became the filter: soul before features. Brand, gestures, and feeling-first language all followed from chasing the same quality we saw in the work we looked up to.',
              'The board below is from that ideation pass—clusters of references, gesture concepts, and “what if” flows before anything was committed in code.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/Tactile/ideationprocess.webp',
                caption:
                  'FigJam ideation map: grouping Makeathon references and early gesture language before locking a feature list.',
              },
            ],
          },
          {
            heading: 'Rapid prototyping & iteration',
            paragraphs: [
              'Lo-fi Figma frames were just enough to test an idea, then fed straight into Claude and Cursor as build context so decisions in Figma showed up in code within hours. The loop was sketch → build → break → return to Figma, so we could kill wrong directions before they hardened.',
              'The gesture map alone went through four full rewrites (open palm, finger counting, then clearer distinct shapes). Every version asked: does this feel like Tactile, or like a generic tool?',
            ],
          },
          {
            heading: 'What it does',
            paragraphs: [
              'Pull: read the current Figma page snapshot and generate an editable frame aligned with existing typography, color, and structure.',
              'Manipulate: camera tracks hands at ~60fps—move, resize, and style live. Push: treat the in-browser state as source of truth, reconcile to context, and send a new derived frame back to Figma.',
              'The stills here show live sync in the product UI: the same frame you manipulate in the browser stays tied to Figma context, and “using” captures the in-session layout while hands are driving the frame.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/Tactile/livesync.webp',
                caption:
                  'Realtime sync view: web surface and Figma-derived state staying aligned while the session is active.',
              },
              {
                src: '/PortfolioFiles/technology/Tactile/using.webp',
                caption:
                  'Hands-on control of the generated frame—resize, move, and style without leaving the tactile surface.',
              },
            ],
          },
          {
            heading: 'Gestures & breakpoints',
            paragraphs: [
              'Point: cursor / hover-select. Pinch: click-select. Peace: scroll in the style editor. Thumbs up (short hold): toggle style editor. Open palm: drag the frame when the hand is over it. Rock / horns (hold): delete frame. Two palms: create or pull a frame. Two peace signs: resize by hand spread across breakpoints—375 / 768 / 1024 / 1440px.',
              'Keyboard and mouse stay first-class: F create frame, 1–4 breakpoints, E editor, Esc close, Delete/Backspace remove, plus click, wheel, and drag for anyone without a camera.',
            ],
          },
          {
            heading: 'Challenges',
            paragraphs: [
              'At this fidelity, gesture recognition has to separate intentional input from ambient motion with very low latency. Tuning thresholds to feel responsive without constant false triggers was one of the hardest parts of the build.',
            ],
          },
          {
            heading: 'What we learned',
            paragraphs: [
              'A good interface is measured by how fast it disappears—when the tool stops demanding attention, the work gets the focus. That took more passes on feel than on raw functionality.',
            ],
          },
          {
            heading: 'What’s next',
            paragraphs: [
              'Natural language: describe an aesthetic in plain language and have Tactile propose a full design language. Gestures handle space; language handles the rest.',
            ],
          },
          {
            heading: 'Tech stack',
            paragraphs: [
              'FastAPI + MongoDB for frame state, gesture events, plugin sessions, snapshots, and patch history. WebSockets for realtime Figma sync. Deterministic style extraction from snapshots for reliable defaults; LangChain / Groq to generate and reconcile content and structure where AI helps.',
            ],
          },
        ],
      },
      {
        slug: 'mudra-detection',
        title: 'MudraDetection',
        disciplines: ['art', 'technology'],
        useTechnologyPresentation: true,
        summary:
          'Real-time recognition of Bharatanatyam hasta mudras on the edge: a ResNet-18 classifier running fully on-device on an NVIDIA Jetson Orin Nano with a Logitech C270 webcam—built for dance training, cultural preservation, and interactive installation work where gesture becomes a live interface.',
        year: '2025',
        tags: ['PyTorch', 'ResNet-18', 'ONNX', 'TensorRT', 'Jetson', 'Computer Vision'],
        thumbnailSrc:
          'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1787246543/mudrathumbnail_h9ufi2.png',
        videoSrc:
          'https://res.cloudinary.com/ddcf7lxh1/video/upload/f_mp4,q_auto/v1787246291/linkedin-video_lyt0yn.mp4',
        artwork:
          'linear-gradient(145deg, #d7d9d8 0%, #cfd6d4 36%, #f1f3f2 100%), radial-gradient(circle at 74% 20%, rgba(255,255,255,0.72), transparent 30%), radial-gradient(circle at 22% 78%, rgba(20,80,70,0.12), transparent 34%)',
        detailSections: [
          {
            heading: 'Idea & purpose',
            paragraphs: [
              'Hastas (mudras) are the hand language of Bharatanatyam—precise finger shapes that carry objects, actions, emotion, and story. Beginners struggle with near-identical forms, and audiences often miss the meaning mid-performance.',
              'MudraDetection is a real-time computer-vision system that classifies single-hand (asamyuta) mudras from live camera input and returns a label with confidence—feedback for training, a reading aid for education, and a gesture layer artists can wire into installation shows.',
            ],
          },
          {
            heading: 'Edge hardware',
            paragraphs: [
              'The full pipeline runs on-device on an NVIDIA Jetson Orin Nano—no cloud round-trip for inference. Live frames come from a Logitech C270 webcam. The model is converted to ONNX and accelerated with TensorRT so the Jetson can keep low-latency labels usable in a gallery, studio, or stage setting.',
              'That stack matters for installations as much as for employers: edge inference keeps privacy local, survives weak Wi‑Fi, and stays responsive when a dancer’s hand is the controller.',
            ],
          },
          {
            heading: 'Data & labeling',
            paragraphs: [
              'Training data is webcam-captured mudra imagery with class labels and gesture type metadata. The focus is asamyuta hastas—single-hand forms—filtered into a supervised classification set with numerical class IDs.',
              'Collection emphasized different camera angles, orientations, and lighting so the system generalizes beyond a single studio setup—important when the same model has to work across dancers and rooms.',
            ],
          },
          {
            heading: 'Model & pipeline',
            paragraphs: [
              'We originally explored a YOLO-Pose → keypoints → MLP path, then shipped an image-trained ResNet-18 CNN instead: camera → ResNet-18 → features → softmax class output. Supervised training with learning-rate and augmentation tuning kept the stack lean enough for Jetson deployment.',
              'Validation used an 80/20 split with accuracy, precision/recall, and F1 so we could catch overfitting and map which visually similar mudras still confuse the model.',
            ],
          },
          {
            heading: 'Evaluation',
            paragraphs: [
              'Testing covered held-out samples and live webcam input, watching both classification accuracy and prediction stability. Hard cases match the domain: occlusion, near-twin gestures, and limited timeline for polish.',
              'Reported test accuracy sits around 46% macro F1 ~0.43 across evaluated classes—honest numbers for a fine-grained gesture set, with stronger classes (e.g. Shikhara, Alapadma, Pataka) and clear failure modes (e.g. Ardhapataka) documented in the slides below.',
            ],
          },
          {
            heading: 'Who it’s for',
            paragraphs: [
              'Artists & installers: a culturally specific gesture vocabulary as a live sensor—trigger light, sound, or projection from authentic hasta forms without forcing dancers onto generic “hand tracking” UX.',
              'Engineers & employers: end-to-end CV on constrained hardware—dataset discipline, ResNet training, ONNX/TensorRT optimization, and a webcam→Jetson→label loop you can demo in person.',
            ],
          },
          {
            heading: 'Slides',
            paragraphs: [],
            galleries: [
              {
                layout: 'preview',
                images: Array.from({ length: 13 }, (_, i) => ({
                  src: `https://res.cloudinary.com/ddcf7lxh1/image/upload/pg_${i + 1},f_jpg,q_auto,w_1400/v1787245956/Hasta_Detection_Program_-_Final_Presentation_1_ma7btm.jpg`,
                  caption: `Slide ${i + 1}`,
                })),
              },
            ],
          },
        ],
      },
      {
        slug: '3rdspacedigital-site',
        title: '3rdSpaceDigital Site',
        disciplines: ['art', 'technology', 'media'],
        useTechnologyPresentation: true,
        summary:
          'ThirdSpaceDigital is a Dallas “third place” on the web: part archive, part living collective—built to connect people through media and real-world events, with editorial typography and a mood drawn from magazine culture and analog Y2K.',
        year: '2026',
        tags: ['React', 'Supabase', 'Figma'],
        externalLinks: [{ label: '3rdspacedigital.org', href: 'https://3rdspacedigital.org/' }],
        thumbnailSrc: '/PortfolioFiles/technology/ThirdSpaceDigital/thumbnail.webp',
        disableThumbnailShellTheme: true,
        artwork:
          'linear-gradient(145deg, #d6d6d6 0%, #cbccd0 38%, #f2f2f2 100%), radial-gradient(circle at 72% 18%, rgba(255,255,255,0.72), transparent 32%), radial-gradient(circle at 26% 78%, rgba(0,0,0,0.09), transparent 34%)',
        detailSections: [
          {
            heading: 'Why this exists',
            paragraphs: [
              'The site was built to connect people through media and in-person gatherings. Dallas felt like it needed another third space—somewhere that is not just home or work—so the collective could operate as both an archive and a living group of people choosing community on purpose.',
            ],
          },
          {
            heading: 'Visual & editorial choices',
            paragraphs: [
              'I studied a lot of magazine-driven editorial sites—032c.com was a major reference for pacing, type, and how photography and text share the stage. Ubisoft’s bold UI language and analog Y2K textures fed the personality: confident, slightly playful, not a sterile corporate brochure.',
              'Layouts and components were designed in Figma before touching code so the system stayed coherent from mockup to production.',
              'The Figma mock shows the component language and grid before React; the landing capture is how that system reads at full width in the browser.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/ThirdSpaceDigital/figmamockup.webp',
                caption: 'Figma page structure: typography, spacing, and editorial blocks before implementation.',
              },
              {
                src: '/PortfolioFiles/technology/ThirdSpaceDigital/landingpage.webp',
                caption: 'Live landing: magazine-style hierarchy and photography-forward layout in production.',
              },
            ],
          },
          {
            heading: 'Build',
            paragraphs: [
              'The front end is React. Supabase backs the product: auth-ish patterns aside, it is where the photo archive lives so the site can stay a browsable record as well as a calendar for what is happening next.',
              'These screens tie that story together: the archive grid is the long-lived media record; the issues index is how editorial drops stay browsable; events and long-form article layouts are how the collective announces and reflects on work in public.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/ThirdSpaceDigital/photoarchives.webp',
                caption: 'Photo archive surface backed by Supabase—browsable history of the collective’s media.',
              },
              {
                src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1787363315/1morephoto3sd_aqrtru.png',
                caption: 'All Issues index: masonry editorial grid for the collective’s latest drops and features.',
              },
              {
                src: '/PortfolioFiles/technology/ThirdSpaceDigital/event.webp',
                caption: 'Events presentation: bridging IRL gatherings with the site’s editorial voice.',
              },
              {
                src: '/PortfolioFiles/technology/ThirdSpaceDigital/article.webp',
                caption: 'Article template: long-form typography and imagery in the same system as the rest of the site.',
              },
            ],
          },
        ],
      },
      {
        slug: 'glairsite',
        title: 'Glair Artist Site',
        disciplines: ['art', 'technology', 'media'],
        useTechnologyPresentation: true,
        disableThumbnailShellTheme: true,
        summary:
          'Artist site for GLAIR: a black-and-white catalog of releases and videos with an Om-masked intro, cover-flash navigation, and a click-to-play bar that runs Spotify previews through a live frequency visualizer.',
        year: '2026',
        tags: ['React', 'Vite', 'Web Audio', 'SoundCloud', 'YouTube'],
        externalLinks: [
          { label: 'See Site Here', href: 'https://glairsite.vercel.app/' },
        ],
        thumbnailSrc:
          'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1793171355/portfolio/GLAIR/thumbnail.png',
        videoSrc:
          'https://res.cloudinary.com/ddcf7lxh1/video/upload/q_auto/v1793171351/portfolio/GLAIR/glair-intro.mp4',
        artwork:
          'linear-gradient(145deg, #f4f4f4 0%, #e8e8e8 42%, #ffffff 100%), radial-gradient(circle at 18% 22%, rgba(0,0,0,0.06), transparent 34%), radial-gradient(circle at 78% 70%, rgba(0,0,0,0.05), transparent 30%)',
        detailSections: [
          {
            heading: 'Initial planning',
            paragraphs: [
              'The notebook sketch is by the artist Glair himself. The needs list and early wireframes came after talking with him about how a site could fit his work—bookings and production inquiries through contact, video drops, socials, and room later for merch—while keeping the Om and world-building language he’d already drawn.',
            ],
            galleries: [
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1793171639/portfolio/GLAIR/planning.png',
                    caption:
                      'Planning board: Glair’s sketch, needs from our conversation, and early desktop/mobile wireframes',
                    media: 'image',
                  },
                ],
              },
            ],
          },
          {
            heading: 'What it is',
            paragraphs: [
              'The Glair Artist Site is the official web surface for GLAIR—music catalog, video archive, contact, and stubs for tickets and shop. The design stays almost entirely black type on white paper (Ubuntu Mono), so motion and cover art carry the personality instead of chrome.',
              'The home route opens on music. Releases are listed with tracklists and deep links out to SoundCloud, Apple Music, Spotify, and Untitled where they exist. Video embeds the latest YouTube drop and expands older clips in place; contact is a booking-forward form with Instagram as a secondary path.',
            ],
            galleries: [
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1793171640/portfolio/GLAIR/video-page.png',
                    caption: 'Video tab: latest embed plus expandable archive list',
                    media: 'image',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1793171641/portfolio/GLAIR/contact-page.png',
                    caption: 'Contact tab: from / subject / message form for bookings and production',
                    media: 'image',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Intro',
            paragraphs: [
              'First visit opens on tempered glass: the Om fades in with blur and a frosted pane, then release covers flash inside the mask before the glyph shrinks into the sticky bar mark. Session storage keeps the animation from repeating on every navigation.',
            ],
            galleries: [
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/video/upload/q_auto/v1793171351/portfolio/GLAIR/glair-intro.mp4',
                    caption: 'Tempered-glass Om intro, settle into the bar, then nav cover-flash on hover',
                    media: 'video',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Bar & playback',
            paragraphs: [
              'Hovering the Om cycles album covers through the same mask; clicking it starts a random Spotify preview, fades the track title in, and drives a canvas frequency visualizer across the bar. Nav links get the same cover-flash treatment under the cursor.',
              'Web Audio API (AnalyserNode + GainNode) handles the viz and soft stop. Tickets and shop stay “in progress” placeholders until those surfaces are ready.',
            ],
            galleries: [
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/video/upload/q_auto/v1793169791/portfolio/GLAIR/glair-music.mp4',
                    caption: 'Cover cycle, track title, and bar visualizer while a preview plays',
                    media: 'video',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/f_auto,q_auto/v1793169816/portfolio/GLAIR/music-still.png',
                    caption: 'Music catalog with GOWTHAMA and singles',
                    media: 'image',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Build',
            paragraphs: [
              'React + Vite + React Router. Release and video data live as typed JS modules; covers pull from Apple Music artwork where available. Contact posts through FormSubmit to glairmgmt@gmail.com with a honeypot field.',
            ],
          },
        ],
      },
      {
        slug: 'tmoodbile',
        title: 'T-Moodbile',
        navCategory: 'in-progress',
        disciplines: ['technology'],
        useTechnologyPresentation: true,
        summary:
          'A hackathon build for T-Mobile-shaped sentiment: an AI agent that actually calls customers (Twilio + ElevenLabs), scrapes Reddit and Google Trends, runs everything through Gemini for sentiment and concrete “fix this” insights, and emails staff when the mood score slips—plus a dashboard queue to close the loop.',
        year: '2025',
        tags: ['Next.js', 'Twilio', 'Gemini', 'Neon', 'ElevenLabs'],
        youtubeVideoId: 'NIEeKt1iJII',
        thumbnailSrc: '/PortfolioFiles/technology/TMoodBile/dashboard.webp',
        externalLinks: [
          { label: 'Devpost', href: 'https://devpost.com/software/t-mood-bile' },
        ],
        artwork:
          'linear-gradient(150deg, #d9d9d9 0%, #d2d5db 40%, #f3f4f6 100%), radial-gradient(circle at 78% 28%, rgba(255,255,255,0.65), transparent 28%), radial-gradient(circle at 20% 88%, rgba(60,76,92,0.16), transparent 35%)',
        detailSections: [
          {
            heading: 'Inspiration',
            paragraphs: [
              'Customer sentiment is easy to collect and hard to use. We wanted a system that does not only listen—it asks—and helps T-Mobile both understand how people feel and see what to change next.',
            ],
          },
          {
            heading: 'What it does (end to end)',
            paragraphs: [
              'AI-powered voice surveys: Twilio places the call; ElevenLabs supplies a believable voice; the flow is driven from our API (including TwiML served through an ngrok tunnel during development).',
              'Multi-channel analysis: hourly Reddit pulls (e.g. r/tmobile) and daily Google Trends pulls via SerpApi, comparing negative-intent queries (“how to cancel T-Mobile”) against positive ones (“T-Mobile deals”) for indirect signal.',
              'Gemini + Google Cloud: recordings become transcripts (Speech-to-Text), then sentiment (“good” / “neutral” / “bad”). For non-good outcomes, a second Gemini pass turns the transcript into an actionable insight.',
              'Alerting: every five minutes a cron job recomputes aggregate sentiment; if “good” falls below 70%, Resend emails a staff list, with an isAlertActive flag so we do not spam the same alert.',
              'Operations: a to-do queue of unresolved insights; “Mark as Resolved” hits our API and updates Neon Postgres so the dashboard reflects reality.',
              'The dashboard captures aggregate mood, channel mix, and queue health—the screenshots below mirror how an operator would scan the system during a live incident.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/TMoodBile/dashboard2.webp',
                caption: 'High-level sentiment overview and trend readout for the dashboard home.',
              },
              {
                src: '/PortfolioFiles/technology/TMoodBile/dashboard3.webp',
                caption: 'Drill-down into sources and time windows so “good” vs “bad” is not a single opaque number.',
              },
            ],
          },
          {
            heading: 'How we built it',
            paragraphs: [
              'Frontend: Next.js on Vercel behind a custom GoDaddy domain (tmoodbile.biz). Backend: Node/Express as the hub for routes, Twilio webhooks, and scraping jobs. Database: Neon serverless Postgres for customers, survey payloads, Reddit rows, and trends time series.',
              'This view shows how we surfaced stack-specific status (jobs, webhooks, DB) next to product metrics so hackathon judges—and future us—could see the whole system at once.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/TMoodBile/dashboard4.webp',
                caption: 'Implementation-facing dashboard slice: tying Vercel/Neon/Twilio concerns to user-visible outcomes.',
              },
            ],
          },
          {
            heading: 'Pipelines in plain language',
            paragraphs: [
              'Call flow: Swagger-triggered callCustomer → Twilio → TwiML with audio from ElevenLabs → user response recorded → hang-up webhook with recording URL → download WAV → transcribe → Gemini sentiment → optional insight → persist.',
              'Scraping flow: cron + axios on Reddit; separate daily SerpApi job for Trends; same analysis path into the DB.',
              'Alert flow: cron reads aggregate sentiment, threshold check, Resend batch, stateful guard against duplicate emails.',
              'The UI here emphasizes pipeline stages—what ran, what failed, and what is waiting on a webhook—so async failures are visible instead of silent.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/TMoodBile/dashboard5.webp',
                caption: 'Pipeline-oriented view: call → transcribe → sentiment → insight, aligned with the backend flow.',
              },
            ],
          },
          {
            heading: 'Challenges & what we’re proud of',
            paragraphs: [
              'Timeboxing plus free-tier limits across many vendors made integration work the real game—especially wiring a serious backend to a polished dashboard.',
              'The pieces we care about most are not the charts alone: the autonomous caller, the proactive email path, and the insight queue that makes the data operational.',
              'The last capture highlights the insight queue and alert context—the part that turns raw sentiment into “someone should do X today.”',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/TMoodBile/dashboard6.webp',
                caption: 'Insights queue and alerting context: actionable items and threshold-driven notifications.',
              },
            ],
          },
          {
            heading: 'What we learned',
            paragraphs: [
              'AI has to earn its place in the architecture. We spent real time deciding where models add judgment versus where deterministic code should own the contract, so the product feels intentional instead of “AI slapped on top.”',
            ],
          },
          {
            heading: 'What’s next',
            paragraphs: [
              'With real carrier data, random-sample calling at a button press, PDF export for exec-ready reports, and more in-dashboard controls for triage and ownership.',
            ],
          },
        ],
      },
      {
        slug: 'codon-dnds-analyzer',
        title: 'Codon DNDS Analyzer',
        disciplines: ['technology'],
        useTechnologyPresentation: true,
        summary:
          'A codon-focused dN/dS-style workflow for sequence data—built to summarize substitution patterns and evolutionary signal, with figures for comparative runs (including photosynthesis-related coding regions) and a Zenodo deposit so methods and outputs stay citable.',
        year: '2023',
        tags: ['Python', 'Zenodo'],
        externalLinks: [{ label: 'Zenodo record', href: 'https://zenodo.org/records/7577822' }],
        thumbnailSrc: '/PortfolioFiles/technology/dndscalculator/thumbnail.webp',
        artwork:
          'linear-gradient(155deg, #d9d9d9 0%, #d2d4d8 38%, #f4f4f4 100%), radial-gradient(circle at 76% 24%, rgba(255,255,255,0.74), transparent 28%), radial-gradient(circle at 20% 82%, rgba(44,54,70,0.13), transparent 35%)',
        detailSections: [
          {
            heading: 'Publication & reproducibility',
            paragraphs: [
              'The full methods, datasets, and reference outputs live on Zenodo (see link). That keeps the analysis auditable: someone else can re-run or extend the same codon-level comparisons without hunting through scattered files.',
            ],
          },
          {
            heading: 'What the tool is doing',
            paragraphs: [
              'The analyzer works at the codon level to compare substitution patterns and extract evolutionary signal—similar in spirit to dN/dS thinking, but oriented toward codon-resolution summaries that are easier to relate back to functional regions.',
              'One motivating use case in the project notes is photosynthesis-related sequence context: comparing selective pressure signals across coding regions where biological interpretation matters as much as the raw statistics.',
              'The first pair of plots shows baseline comparative output: how codon-level summaries change when you hold the alignment fixed and vary the comparison window or subset.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/dndscalculator/graph.webp',
                caption: 'Primary comparison graph: codon-level signal across the chosen alignment slice.',
              },
              {
                src: '/PortfolioFiles/technology/dndscalculator/graph3.webp',
                caption: 'Alternate parameterization of the same workflow—sanity-checking stability under a different cut of the data.',
              },
            ],
          },
          {
            heading: 'Figures',
            paragraphs: [
              'Additional exports stress-test the readout: different layouts emphasize rate heterogeneity, tail behavior, or region-specific spikes. Together they are meant for a reviewer who wants to see the same conclusion from more than one visual angle.',
            ],
            figures: [
              {
                src: '/PortfolioFiles/technology/dndscalculator/graph4.webp',
                caption: 'Extended run: highlighting contrast between conditions or regions within the same analysis pipeline.',
              },
              {
                src: '/PortfolioFiles/technology/dndscalculator/graphh2.webp',
                caption: 'Supplementary layout (H2 / alternate view): useful when presenting alongside text or slides from the Zenodo bundle.',
              },
            ],
          },
        ],
      },
      {
        slug: 'indigo-cntrl-c-cntrl-v-cntrl-p',
        title: 'Indigo Magazine: Cntrl + C, Cntrl + V, Cntrl + P',
        disciplines: ['art', 'technology', 'media'],
        useTechnologyPresentation: true,
        summary:
          'Poetry by Zenah I., shot and styled on set, with site and article design for Indigo’s serial issue—print sensibility translated into a React article on indigomagazinetx.com.',
        year: '2025',
        tags: ['Creative Direction', 'Styling', 'Photography', 'Graphics', 'Web design'],
        externalLinks: [
          {
            label: 'Read the piece (Indigo OS serial)',
            href: 'https://indigomagazinetx.com/issues/serial/indigoos',
          },
          {
            label: 'Indigo Magazine TX',
            href: 'https://indigomagazinetx.com/',
          },
        ],
        thumbnailSrc: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775669782/starflyer67_wba9o3.webp',
        shellBackgroundColor: '#d7e3e4',
        artwork:
          'linear-gradient(150deg, #dbdbdb 0%, #d4d4d4 42%, #f1f1f1 100%), radial-gradient(circle at 18% 25%, rgba(255,255,255,0.7), transparent 32%), radial-gradient(circle at 84% 70%, rgba(66,76,96,0.16), transparent 34%)',
        detailSections: [
          {
            heading: 'Editorial & build',
            paragraphs: [
              'This feature lives in Indigo’s online serial “Indigo OS.” I directed, styled, and photographed the models on set, and directed the article experience on the site—layout and design tuned to the piece, not a one-size layout.',
              'The article is built with React and other front-end tooling so typography, pacing, and imagery read as a single editorial object on the web.',
            ],
            galleries: [
              {
                layout: 'stack',
                showCaptions: true,
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/video/upload/f_mp4,q_auto/v1775709545/indigovideocompressed_y7smgj.mp4',
                    caption: 'Title sequence',
                    media: 'video',
                  },
                ],
              },
              {
                heading: 'Issue gallery',
                layout: 'stack',
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775669781/indigoos2_bxsb6a.webp',
                    caption: 'Additional Indigo OS spread.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775669781/indigoos_y8cb6s.webp',
                    caption: 'Indigo OS editorial spread.',
                  },
                ],
              },
              {
                heading: 'ShootFolder',
                buttonLabel: 'Open Shoot Gallery',
                expandable: true,
                layout: 'mosaic',
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708783/WIP_qp8lih.webp',
                    caption: 'WIP frame from shoot sequence.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708780/IMG_3565-Edit_1_zu6zez.webp',
                    caption: 'Edited portrait still from the set.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708786/barcodetie_b7aell.webp',
                    caption: 'Barcode tie concept frame.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708781/blurexposure-2_i7srmv.webp',
                    caption: 'Blur exposure experiment.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708781/blurredo_vzmzfr.webp',
                    caption: 'Blurred motion red variation.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708785/facestretch_f4nvgh.webp',
                    caption: 'Face stretch treatment.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708779/facetrack2.2_xixe88.webp',
                    caption: 'Face track pass 2.2.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708782/glitch_qzurbc.webp',
                    caption: 'Glitch composition frame.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708787/keyboardgirl_hiy5sw.webp',
                    caption: 'Keyboard portrait setup.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708784/serialword_ekglon.webp',
                    caption: 'Serial word graphic frame.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708778/text2_bld5wl.webp',
                    caption: 'Text treatment variant two.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775708779/typewrite_wrvt4u.webp',
                    caption: 'Typewriter motif frame.',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Ctrl + C, Ctrl + V, Ctrl + P',
            preserveParagraphLineBreaks: true,
            paragraphs: [
              [
                'There is a ladder that I climb, but it gets narrower with each step',
                "I'm ruled by minutes of the hour",
                'Reserved to nothing but the arms on the wall',
                'And my seat at the oval table',
                'Attuned to the drumbeat of the ticking clock',
                'Careful to not twist my spine or crane my neck',
                'And spiral out of orbit',
                '',
                'Pinstripes stapled to my skin',
                'But if you ripped at the metal seams and tore the two apart',
                'Would you be harrowed by my decrepit entity',
                'Vacant of warm showers and thick stew,',
                'But embalmed with the sweetest vanilla paste?',
                'Would you, too, look away?',
                '',
                'Just as a passing stranger could only catch a glimpse',
                'Of these tailored pants and a gouging gaze',
                'But not my frosted fingertips of malaise',
                "On the ladder you say that I'm hard to reach,",
                'With yourself and the clouds below me',
                'But am I hard to reach, or are you too far away?',
              ].join('\n'),
            ],
          },
          {
            heading: 'Credits',
            paragraphs: [
              'Written by Zenah I.',
              'Shot and styled by Zenah I. and Prabhas Gade.',
              'Web design by Prabhas Gade and Aaron C.',
              'Graphics by Prabhas Gade and Tanishka Y.',
              'Modeled by Ethan, Zenah, Prabhas, Sachhyam, Daniel, Noor, and Alexandria.',
            ],
          },
        ],
      },
      {
        slug: 'indigo-how-to-ruin-a-first-date',
        title: 'Indigo Magazine: How to Ruin a First Date',
        disciplines: ['art', 'technology', 'media'],
        useTechnologyPresentation: true,
        summary:
          'A narrative editorial produced for Indigo: creative direction and a photo-driven article experience on the web, built to read with magazine pacing rather than a generic template.',
        year: '2026',
        tags: ['Creative direction', 'Styling', 'Photography', 'Graphics', 'Web design'],
        externalLinks: [
          {
            label: 'Read the piece',
            href: 'https://indigomagazinetx.com/articles/how-to-ruin-a-first-date',
          },
          {
            label: 'Indigo Magazine TX',
            href: 'https://indigomagazinetx.com/',
          },
        ],
        thumbnailSrc: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717374/thumbnail_cy16pq.png',
        shellBackgroundColor: '#e7e3df',
        artwork:
          'linear-gradient(145deg, #d8d8d8 0%, #cfd2d8 44%, #f4f4f4 100%), radial-gradient(circle at 78% 22%, rgba(255,255,255,0.72), transparent 30%), radial-gradient(circle at 24% 82%, rgba(34,42,56,0.13), transparent 36%)',
        detailSections: [
          {
            heading: 'Editorial & build',
            paragraphs: [
              'I coded the article site and contributed photography. With Luis Alarcon, I built an architecture that makes later Indigo articles faster to ship: custom reusable components designed for editorial pacing, not one-off pages.',
              'For this first article, I built a `PhotoGallery` component that could be reused on later articles whenever the story called for a photo set—keeping layout and behavior consistent across pieces.',
            ],
            galleries: [
              {
                heading: 'Issue gallery',
                layout: 'stack',
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717403/IssueGallery1_egmg8n.png',
                    caption: 'Article / website screen capture.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717489/issuegallery2_xwcpg3.png',
                    caption: 'Article / website screen capture.',
                  },
                ],
              },
              {
                heading: 'My photos',
                layout: 'mosaic',
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717237/1-IMG_0131_tjynls.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717238/2-IMG_0144_vsmc1g.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717216/3-IMG_0127_yo66z2.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717231/4-IMG_0142_ftroi0.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717219/5-IMG_0126_pctsxq.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717221/6-IMG_0109_k7lsiy.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717217/7-IMG_0140_m2hfgk.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717226/8-IMG_0139_rxdvpa.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717223/9-IMG_0166_muzzno.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717228/10-IMG_0163_efzlxn.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717230/11-IMG_0150_qusc4h.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717224/12-IMG_0112_wvmrtc.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717233/13-IMG_0159_hnal5u.jpg',
                    caption: 'Shoot still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775717235/14-IMG_0111_sclbhk.jpg',
                    caption: 'Shoot still.',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Writing',
            paragraphs: [
              'Full article writing lives on Indigo (see link above). This entry focuses on the editorial build and the visual system that made later articles reusable.',
            ],
          },
          {
            heading: 'Credits',
            paragraphs: [
              'Designed by Luis Alarcon and Prabhas Gade.',
              'Photographed by Sruja Peruka, Luis Alarcon, and Prabhas Gade.',
              'Graphics and creative direction by Sreya Iyer.',
              'Styling by Troy Tran and Faatma Javed.',
              'Quiz by Zenah Itani.',
              'Socials and events by Alaynna Nsengiyumva, Anna Smith, and Troy Tran.',
              'Models: Lily, Kat, Alyssa, and Aarya.',
            ],
          },
        ],
      },
      {
        slug: 'indigo-alpha-centauri',
        title: 'Indigo Magazine: Alpha Centauri',
        disciplines: ['art', 'technology', 'media'],
        useTechnologyPresentation: true,
        summary:
          'Article design and visuals for Indigo’s andscene issue—Alpha Centauri on the web, built with the same editorial pacing as other Indigo pieces on indigomagazinetx.com.',
        year: '2026',
        tags: ['Creative direction', 'Styling', 'Photography', 'Graphics', 'Web design'],
        externalLinks: [
          {
            label: 'Read the piece',
            href: 'https://indigomagazinetx.com/Issues/andscene/post-office',
          },
          {
            label: 'Indigo Magazine TX',
            href: 'https://indigomagazinetx.com/',
          },
        ],
        thumbnailSrc:
          'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779215603/titlecard_jxhnym.webp',
        shellBackgroundColor: '#e8e6e2',
        artwork:
          'linear-gradient(145deg, #d8d8d8 0%, #cfd2d8 44%, #f4f4f4 100%), radial-gradient(circle at 78% 22%, rgba(255,255,255,0.72), transparent 30%), radial-gradient(circle at 24% 82%, rgba(34,42,56,0.13), transparent 36%)',
        detailSections: [
          {
            heading: 'Editorial & build',
            paragraphs: [
              'This piece lives in Indigo’s andscene issue. I contributed to the article experience on the site—layout and design tuned to the story, using the same reusable Indigo article components as earlier features.',
              'The spreads below are captures from the live article; full writing and credits live on Indigo (see link above).',
            ],
            galleries: [
              {
                heading: 'Issue gallery',
                layout: 'stack',
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779215398/andscene_p1_5_i1cad1.png',
                    caption: 'Article spread.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779215398/andscene_p2_1_tshpps.png',
                    caption: 'Article spread.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779215395/andscene_p3_ewvt8s.png',
                    caption: 'Article spread.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779215398/andscene_p4_a2z3qz.png',
                    caption: 'Article spread.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779215397/andscene_p5_vvfk5b.png',
                    caption: 'Article spread.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779215390/andscene_p6_eqfiij.png',
                    caption: 'Article spread.',
                  },
                ],
              },
            ],
          },
          {
            heading: 'Credits',
            paragraphs: [
              'Full credits and writing on Indigo Magazine TX (see link above).',
            ],
          },
        ],
      },
      {
        slug: 'thirdspacedigital-wings4gold',
        title: 'Kindred Shortfilm',
        disciplines: ['art', 'media'],
        useTechnologyPresentation: true,
        summary: 'A short film—cinematography and visual storytelling for Kindred.',
        year: '2026',
        tags: ['Film', 'Cinematography'],
        youtubeVideoId: 'fNMkwk0Ei9E',
        thumbnailSrc: '/PortfolioFiles/KindredShortFilm/thumbnail.png',
        externalLinks: [
          {
            label: 'Read the writing',
            href: 'https://3rdspacedigital.org/issues/7',
          },
          {
            label: 'Watch on YouTube',
            href: 'https://youtu.be/fNMkwk0Ei9E?si=e93RunJ7NtX8-Frv',
          },
        ],
        artwork:
          'linear-gradient(155deg, #d9d9d9 0%, #d2d4d8 38%, #f4f4f4 100%), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.75), transparent 30%), radial-gradient(circle at 20% 80%, rgba(54,64,78,0.15), transparent 34%)',
        detailSections: [
          {
            heading: 'Stills',
            paragraphs: [],
            galleries: [
              {
                layout: 'mosaic',
                images: [
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216746/IMG_0883_1_lrytq7.webp',
                    caption: 'Production still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216624/IMG_8139_1_ridkkp.webp',
                    caption: 'Production still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216621/DSC02517_1_mhff0g.webp',
                    caption: 'Production still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216618/DSC03982_2_n0mazj.webp',
                    caption: 'Production still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216616/thisone_4_dgilsg.webp',
                    caption: 'Production still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216613/DSC02549_1_1_rjvlk0.webp',
                    caption: 'Production still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216609/IMG_7449_x36ozn.webp',
                    caption: 'Production still.',
                  },
                  {
                    src: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779216606/IMG_2961_m3sfso.webp',
                    caption: 'Production still.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        slug: 'seven-hills',
        title: 'Seven Hills',
        disciplines: ['art', 'media'],
        useTechnologyPresentation: true,
        summary: 'Music and visual work for the Seven Hills project—releases, direction, and linked media.',
        year: '2026',
        tags: ['Music', 'Music video'],
        youtubeVideoId: 'qipmjdrbog8',
        thumbnailSrc: 'https://img.youtube.com/vi/qipmjdrbog8/maxresdefault.jpg',
        externalLinks: [
          {
            label: 'Instagram',
            href: 'https://www.instagram.com/userjsjsjsjsjsjs700/',
          },
          {
            label: 'YouTube',
            href: 'https://youtu.be/qipmjdrbog8?si=Fp2hC2GVaQBNgy4T',
          },
          {
            label: 'Spotify',
            href: 'https://open.spotify.com/artist/1yobBFOIBEii8D5j3Dju3m',
          },
        ],
        artwork:
          'linear-gradient(145deg, #d8d8d8 0%, #d3d5d7 34%, #efefef 100%), radial-gradient(circle at 72% 22%, rgba(255,255,255,0.76), transparent 32%), radial-gradient(circle at 26% 74%, rgba(52,60,68,0.13), transparent 34%)',
        detailSections: [
          {
            heading: 'About',
            paragraphs: [
              'Seven Hills is a music project spanning releases and visual work. Listen on Spotify, follow on Instagram, or watch the featured video above.',
            ],
          },
        ],
      },
      {
        slug: 'we-drove-north-to-the-farm',
        title: 'We Drove North to the Farm: Artist Book',
        disciplines: ['art', 'media'],
        useTechnologyPresentation: true,
        summary:
          'An artist book created for the Throughlines Gallery at UT Dallas, paired with Jennifer Shaw’s photowork of the same title—grief, impermanence, and hope told through human and angel.',
        year: '2026',
        tags: ['Artist book', 'Photography', 'Gallery'],
        thumbnailSrc:
          'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1779217955/wedrovenorthcoverphoto_pfy8za.jpg',
        pdfSrc: '/LargerFiles/WeDroveNorthToTheFarm/wedrovenorth.pdf',
        externalLinks: [
          {
            label: 'Download PDF',
            href: '/LargerFiles/WeDroveNorthToTheFarm/wedrovenorth.pdf',
          },
        ],
        artwork:
          'linear-gradient(150deg, #d9d9d9 0%, #d2d5db 40%, #f3f4f6 100%), radial-gradient(circle at 78% 28%, rgba(255,255,255,0.65), transparent 28%), radial-gradient(circle at 20% 88%, rgba(60,76,92,0.16), transparent 35%)',
        detailSections: [
          {
            heading: 'About the project',
            paragraphs: [
              'This project was for the Throughlines Gallery at University of Texas at Dallas. I was tasked to create an artist book with the same title as a photowork, and I chose We Drove North to the Farm by Jennifer Shaw. Below is my wall label.',
            ],
          },
          {
            heading: 'Wall label',
            paragraphs: [
              'Shaw, Jennifer, We Drove North to the Farm, 2011',
              'My book follows an experience of a human and an angel who go to a farm together. The human seemingly grieves for a lost friend, and the angel who accompanies him is observing. The angel is an immortal being, and to him, the human is a symbol of fleeting life and beauty. As the book closes, we see the angel contemplating a human body, thinking to himself that there is something else out there to experience. To him, the human represents to us what would be a flower.',
              'The artwork by Jennifer Shaw spoke to me in a very similar way when I saw it after making this book. The photograph shows a toy horse after hurricane Katrina left in the floods of the storm. I felt as though this work spoke volumes of grief, anxiety, and hope that we go through during bleak periods. There are so many things out of our control, yet this is precisely what makes human experience what it is. The times we’ve spent in desperation, grief, and anxiety give our existence depth. To me the toy horse represents the ephemeral nature of humans, and how it can empower us to make an impact on ourselves and others.',
            ],
          },
        ],
      },
      {
        slug: 'rain-dancing',
        title: 'RainDancing',
        disciplines: ['art', 'media'],
        useTechnologyPresentation: true,
        summary:
          'RainDancing turns strong emotions into mini experiences on canvas, with each piece paired to music and process experiments like gravity painting.',
        year: '2024',
        tags: ['Painting', 'Music', 'Mixed media'],
        externalLinks: [
          {
            label: 'RainDancing Instagram',
            href: 'https://www.instagram.com/userjsjsjsjsjsjs333/?hl=en',
          },
        ],
        thumbnailSrc: 'https://res.cloudinary.com/ddcf7lxh1/image/upload/v1775719783/thumbnail_f6ajoq.jpg',
        shellBackgroundColor: '#d3dbde',
        artwork:
          'linear-gradient(135deg, #d6d6d6 0%, #d0d2d8 40%, #f4f4f4 100%), radial-gradient(circle at 18% 24%, rgba(255,255,255,0.76), transparent 32%), radial-gradient(circle at 82% 76%, rgba(36,46,60,0.14), transparent 32%)',
        detailSections: [
          {
            heading: 'Concept',
            paragraphs: [
              'RainDancing revolves around translating strong emotions into compact, immersive painting experiences. The posted works are artifacts of that process rather than isolated images.',
              'मेला - mela was shown in the UTD SP/N Gallery.',
              'RainDancing work was shown in LURK at the Dallas Cheerleader Gallery from November 21, 2026 to December 19, 2026.',
            ],
            galleries: [
              {
                heading: 'Works',
                layout: 'mosaic',
                showCaptions: true,
                images: raindancingWorks.map((work) => ({
                  src: work.src,
                  caption: work.caption,
                })),
              },
            ],
          },
        ],
      },
]

export const portfolioInfoSections: InformationSection[] = [
  {
    label: 'Information',
    headingSize: 'caption',
    paragraphs: [
      'Prabhas Gade is a Computer Science student at the University of Texas at Dallas whose passions lie in finding ways to better the world through technology and applying interdisciplinary skills across Human Computer Interaction, media, medicine, art, and marketing.',
      'Get in contact:',
    ],
    links: [
      { label: portfolioOwner.email, href: `mailto:${portfolioOwner.email}` },
      { label: 'GitHub', href: 'https://github.com/PrabhasG550' },
      { label: 'Devpost', href: 'https://devpost.com/prabhasgade777' },
      { label: 'Instagram', href: 'https://www.instagram.com/prabhasgade/' },
      { label: 'X', href: 'https://x.com/prabhasgade333' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prabhasgade/' },
      { label: 'View Resume', href: '/PrabhasGadeResume2026CS.pdf' },

    ],
  },
  {
    label: 'Experience',
    headingSize: 'caption',
    paragraphs: [
      'Software Engineering Intern\nVinson Process Controls, Richardson, TX\nMay 2025 → Aug 2025; May 2026 → Aug 2026',
      'Software Intern\nAdventurefy, Richardson, TX\nJan 2025 → Mar 2025',
      'Frontend Developer\nNextCreator, Dallas, TX\nJun 2024 → Sep 2024',
      'Software Engineering Intern\nCodeaify, Dallas, TX\nJun 2024 → Aug 2024',
      'Developer\nUTD EPICS Comet Cupboard, Richardson, TX\nJan 2024 → May 2024',
      'Software Engineering Intern\nJP Morgan Chase, Houston, TX\nJun 2023 → Aug 2023',
      'Co-Founder + Vice President\nCoding For Medicine, Sugar Land, TX\nAug 2020 → Mar 2023',
      'Co-Founder + Lead Teacher\nCSHaven Non-Profit Organization, Sugar Land, TX\nOct 2021 → Oct 2022',
    ],
  },
  {
    label: 'Education',
    headingSize: 'caption',
    paragraphs: [
      'University of Texas at Dallas — Bachelor of Science in Computer Science, graduating May 2027.\nAcademic Excellence Scholarship Recipient.\nGPA: 3.5.',
      'Coursework: Data Structures & Algorithms, Advanced Algorithms & Analysis, Digital Logic, Computer Architecture, Linux/Unix, Discrete Math, Linear Algebra, Databases, Computer Graphics, Computer Networks, Computer Vision.',
    ],
  },
]

const projectSlugAliases: Record<string, string> = {
  seven00hills: 'seven-hills',
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  const resolved = projectSlugAliases[slug] ?? slug
  return portfolioProjects.find((p) => p.slug === resolved)
}
