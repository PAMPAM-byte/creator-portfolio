/**
 * FEATURED WORK — each object is one project card + case-study page.
 *
 * How to edit:
 * 1. Replace `thumbnail` with a file in /public/images/projects/
 * 2. Set `videoUrl` to a Cloudinary .mp4, YouTube, or Vimeo link
 * 3. Fill in caseStudy: brief, challenge, approach, result. An empty one is
 *    hidden, so add `result` once you have real views, delivery time, or feedback
 * 4. Set `isPlaceholder: false` when the entry is real
 * 5. Delete any sample project you do not want to show
 *
 * Do not invent client names, view counts, or campaign results.
 */

// The labels here are also the tags printed on each card, so the filter counts
// and the cards always agree. To change either, edit a project's `categories`.
export const filters = [
  { id: "all", label: "All" },
  { id: "long-form", label: "Long-Form AI" },
  { id: "on-camera", label: "On Camera" },
  { id: "short-form", label: "Short-Form" },
  { id: "ai", label: "AI Videos" },
  { id: "public-awareness", label: "Public Awareness" },
  { id: "promotional", label: "Promotional" },
  { id: "motion", label: "Motion Graphics" },
  { id: "social", label: "Social Media" },
];

export const projects = [
  {
    slug: "vipera-hall",
    title: "Vipera Hall",
    categories: [
      "long-form",
      "ai",
    ],
    frame: "vertical",
    thumbnail: "/images/projects/vipera-hall.jpg",
    thumbnailAlt: "A student in a black blazer with glowing golden eyes, standing in front of a rain-covered greenhouse window",
    tools: [
      "Google Flow (Veo 3.1)",
      "Kokoro TTS",
      "ffmpeg",
    ],
    summary: "A 25-minute vertical AI drama told in 25 episodes of 60 seconds each, with AI narration, dialogue, an on-screen badge tracker, and a full edit.",
    caseStudy: {
      brief: "Produce a complete vertical drama series for a client: 25 episodes, 60 seconds each, with a recurring cast.",
      challenge: "Keeping the same faces and outfits across 300+ generated clips, keeping AI text artifacts out of the picture, and landing every episode on exactly 60 seconds.",
      approach: "I built reference pictures for the characters and the castle, then attached them to the prompts in Google Flow so each shot started from the same faces and outfits. Prompts also ruled out logos, lettering, and subtitles. Narration was voiced with Kokoro TTS, then the clips, dialogue, narration, and badge tracker were assembled with ffmpeg.",
      result: "A finished series of 25 episodes, 25 minutes in total, delivered to the client.",
    },
    facts: [
      {
        label: "Project Type",
        value: "AI Drama Series",
      },
      {
        label: "Format",
        value: "9:16 · Vertical",
      },
      {
        label: "Length",
        value: "25 minutes · 25 × 60-second episodes",
      },
      {
        label: "Tools",
        value: "Google Flow (Veo 3.1), Kokoro TTS, ffmpeg",
      },
      {
        label: "Shown Here",
        value: "45-second trailer",
      },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1798461868/Trailer_-_Vipera_Hall_lvdvzy.mp4",
    previewStart: 18,
    isPlaceholder: false,
  },
  {
    slug: "the-girl-who-could-smell-death",
    title: "The Girl Who Could Smell Death",
    categories: [
      "long-form",
      "ai",
    ],
    frame: "wide",
    thumbnail: "/images/projects/girl-who-could-smell-death.jpg",
    thumbnailAlt: "A woman with long braids and a leather jacket holding up a silver coin in a torch-lit stone chamber",
    tools: [
      "Google Flow (Veo 3.1)",
      "ffmpeg",
    ],
    summary: "A 14-minute AI story video, generated shot by shot and edited into one continuous film.",
    caseStudy: {
      brief: "Tell one complete story as a 14-minute AI-generated video.",
      challenge: "Keeping the characters' faces consistent from scene to scene and keeping AI text artifacts out of the picture.",
      approach: "I generated the scenes with Veo 3.1 in Google Flow, with the characters' dialogue generated in the same clips, and edited the film with ffmpeg.",
      result: "A finished 14-minute film.",
    },
    facts: [
      {
        label: "Project Type",
        value: "AI Story Video",
      },
      {
        label: "Format",
        value: "16:9 · Widescreen",
      },
      {
        label: "Length",
        value: "14 minutes",
      },
      {
        label: "Tools",
        value: "Google Flow (Veo 3.1), ffmpeg",
      },
      {
        label: "Shown Here",
        value: "44-second trailer",
      },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1798462068/Trailer_-_The_Girl_Who_Could_Smell_Death_hr7a8m.mp4",
    previewStart: 22,
    isPlaceholder: false,
  },
  {
    slug: "the-girl-whose-blood-controls-both-kingdoms",
    title: "The Girl Whose Blood Controls Both Kingdoms",
    categories: ["long-form", "ai"],
    frame: "wide",
    thumbnail: "/images/projects/girl-whose-blood-controls-both-kingdoms.jpg",
    thumbnailAlt:
      "A young woman with long dark hair, one eye glowing red and the other gold, above a glowing red circle",
    tools: ["Google Flow (Veo 3.1)", "ffmpeg"],
    summary:
      "The 2.5-minute opening sequence of a dark-fantasy AI story, set among ruined halls, candlelit rituals, and a blood-red moon, with speaking characters and a recurring cast.",
    caseStudy: {
      brief: "Produce the opening sequence of a dark-fantasy AI story for a client.",
      challenge:
        "Keeping the characters' faces consistent from scene to scene and keeping AI text artifacts out of the picture.",
      approach:
        "I generated the scenes with Veo 3.1 in Google Flow and edited the sequence with ffmpeg.",
      result: "A finished 2.5-minute opening sequence and a trailer.",
    },
    facts: [
      { label: "Project Type", value: "AI Story · Opening Sequence" },
      { label: "Format", value: "16:9 · Widescreen" },
      { label: "Length", value: "2.5 minutes" },
      { label: "Tools", value: "Google Flow (Veo 3.1), ffmpeg" },
      { label: "Shown Here", value: "46-second trailer" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1798462549/Trailer_-_The_Girl_Whose_Blood_Controls_Both_Kingdoms_ch6jeq.mp4",
    previewStart: 30,
    isPlaceholder: false,
  },
  {
    slug: "3-free-certificates-for-your-cv",
    title: "3 Free Certificates for Your CV",
    categories: ["on-camera", "short-form", "social"],
    frame: "wide",
    thumbnail: "/images/projects/free-certificates-cv.jpg",
    thumbnailAlt:
      "Favour speaking to camera, with the words Free Certificates curving in pink behind their head",
    tools: ["CapCut", "Claude"],
    summary:
      "A 39-second talking-head video reviewing three ways to earn a free certificate: Elements of AI, HP LIFE, and Coursera financial aid.",
    caseStudy: {
      brief:
        "Show viewers with an empty CV where to find free certificates that look good on LinkedIn.",
      challenge:
        "Cover three separate programmes, and how to get each one, in under 40 seconds without losing the viewer.",
      approach:
        "I presented to camera and opened on the viewer's problem: an empty CV. Each pick gets a number, then a look at the real website while I explain it. Large pink titles sit behind me, captions highlight the key words for sound-off viewing, and the video closes by asking viewers to save it and follow.",
      result: "",
    },
    facts: [
      { label: "My Role", value: "Content Creator, Presenter and Video Editor" },
      { label: "Project Type", value: "Talking-Head Review" },
      { label: "Created For", value: "My own channel, @pamilhereen" },
      { label: "Format", value: "16:9 · Widescreen" },
      { label: "Length", value: "39 seconds" },
      { label: "Tools", value: "CapCut, Claude" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1798556270/Certificates_video_pink_style_xlc86l.mp4",
    previewStart: 0,
    isPlaceholder: false,
  },
  {
    slug: "4-ways-to-learn-coding",
    title: "4 Ways to Learn Coding Without a ₦200k Bootcamp",
    categories: ["on-camera", "short-form", "social"],
    frame: "wide",
    thumbnail: "/images/projects/learn-coding.jpg",
    thumbnailAlt:
      "Favour speaking to camera beside a gold caption that reads 200,000 naira",
    tools: ["CapCut", "Claude"],
    summary:
      "A 47-second talking-head video for beginners, reviewing four places to start learning to code: Nannoy, CS50, freeCodeCamp, and roadmap.sh.",
    caseStudy: {
      brief:
        "Help people who want to learn coding but can't afford a 200,000 naira bootcamp.",
      challenge:
        "Introduce four platforms, and what each one is good for, in under 50 seconds.",
      approach:
        "I presented to camera and opened with the price that puts beginners off. Each pick is numbered, then shown on screen while I explain what it offers. Gold serif captions pull out the key words for sound-off viewing, and the video closes by asking viewers to save it and start today. Nannoy, the first pick, is a brand I work with.",
      result: "",
    },
    facts: [
      { label: "My Role", value: "Content Creator, Presenter and Video Editor" },
      { label: "Project Type", value: "Talking-Head Review" },
      { label: "Created For", value: "My own channel, @pamilhereen" },
      { label: "Format", value: "16:9 · Widescreen" },
      { label: "Length", value: "47 seconds" },
      { label: "Tools", value: "CapCut, Claude" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1798561807/Learn_coding_video_edited_v2_v8w99j.mp4",
    previewStart: 0,
    isPlaceholder: false,
  },
  {
    slug: "fully-funded-scholarships",
    title: "200+ Fully Funded Scholarships for Nigerian Students",
    categories: ["on-camera", "short-form", "social"],
    frame: "wide",
    thumbnail: "/images/projects/scholarships.jpg",
    thumbnailAlt:
      "Favour speaking to camera beside a gold caption about fully funded scholarships",
    tools: ["CapCut", "Claude"],
    summary:
      "A 44-second talking-head video for Nigerians planning to study abroad in 2027, covering Campus Hub's directory of over 200 fully funded scholarships and the websites worth bookmarking.",
    caseStudy: {
      brief:
        "Point Nigerian students who want to study abroad in 2027 to fully funded scholarships.",
      challenge:
        "Explain what fully funded means, where to look, and how to avoid scams, in under 45 seconds.",
      approach:
        "I presented to camera and showed the scholarship directory on screen while explaining who it is for. A designed list of 10 websites then highlights each name as I mention it. Gold serif captions carry the key words for sound-off viewing. The video ends with a safety reminder that real scholarships never ask you to pay, then asks viewers to save it and share it.",
      result: "",
    },
    facts: [
      { label: "My Role", value: "Content Creator, Presenter and Video Editor" },
      { label: "Project Type", value: "Talking-Head Explainer" },
      { label: "Created For", value: "My own channel, @pamilhereen" },
      { label: "Format", value: "16:9 · Widescreen" },
      { label: "Length", value: "44 seconds" },
      { label: "Tools", value: "CapCut, Claude" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1798562008/Scholarship_video_edited_fbebiu.mp4",
    previewStart: 0,
    isPlaceholder: false,
  },
  {
    slug: "ds-tech-ai-social-media-ad",
    title: "DS Tech — AI Social-Media Advertising Video",
    categories: ["ai", "promotional", "social", "short-form"],
    frame: "vertical",
    thumbnail: "/images/projects/dstech-ai-ad.jpg",
    thumbnailAlt:
      "An AI-generated presenter in a navy shirt speaking to camera in a bright office, with the caption Your business is good",
    tools: ["Google Flow", "Claude", "CapCut"],
    summary:
      "An AI-generated vertical advertisement for DS Tech and Digital Marketing Agency, promoting its Facebook and Instagram ads-management service to small-business owners who post consistently but struggle to turn that content into sales.",
    caseStudy: {
      brief:
        "Promote DS Tech's Facebook and Instagram ads-management service to small-business owners who post consistently but struggle to turn that content into sales.",
      challenge:
        "Keep one AI-generated spokesperson, their wardrobe, and the setting consistent from shot to shot, so the ad reads as one continuous campaign and still makes sense with the sound off.",
      approach:
        "I generated the presenter and every scene in Google Flow, used Claude to help structure the script and plan the edit, then cut the final piece in CapCut. The edit follows a direct-response arc: a relatable hook, the problem, a step-by-step breakdown of the service, the offer and bonus, the payoff, and a WhatsApp call to action. Animated captions, on-screen checklists, and UI overlays support sound-off viewing on Reels and TikTok.",
      result:
        "",
    },
    facts: [
      { label: "My Role", value: "AI Video Creator and Video Editor" },
      { label: "Created For", value: "DS Tech and Digital Marketing Agency" },
      { label: "Project Type", value: "AI Social-Media Advertisement" },
      { label: "Format", value: "9:16 · Short-Form Vertical Video" },
      { label: "Tools", value: "Google Flow, Claude, CapCut" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1794520145/DSTECH_AI_AD_gxjkxg.mp4",
    isPlaceholder: false,
  },
  {
    slug: "the-bridge-road-safety-awareness",
    title: "The Bridge Transport, RCCG — Road-Safety Awareness Film",
    categories: ["ai", "public-awareness"],
    frame: "wide",
    thumbnail: "/images/projects/road-safety-awareness.jpg",
    thumbnailAlt:
      "A man checking the tyre pressure of a silver vehicle, with The Bridge Transport logo in the corner",
    tools: ["Google Flow", "Google AI Studio", "CapCut"],
    summary:
      "I created this AI-generated road-safety awareness film for The Bridge Transport, RCCG. It communicates practical safety measures for drivers and passengers during the ember months through the journey of a Nigerian family.",
    caseStudy: {
      brief:
        "Communicate practical ember-months safety measures to drivers and passengers, in a film made for presentation on a church screen.",
      challenge:
        "Maintain consistency across the characters, clothing, vehicle, and environments while coordinating the visuals with an off-screen narration.",
      approach:
        "I handled the visual development, scene planning, AI generation, and final editing. The safety points are told through the journey of one Nigerian family, produced in 16:9 and edited into a clear public-awareness story.",
      result:
        "",
    },
    facts: [
      { label: "My Role", value: "AI Filmmaker & Video Editor" },
      { label: "Project Type", value: "AI Road-Safety Awareness Film" },
      { label: "Created For", value: "The Bridge Transport, RCCG" },
      { label: "Format", value: "16:9 · Church-Screen Presentation" },
      { label: "Tools", value: "Google Flow, Google AI Studio, CapCut" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1791254411/Road_Safety_Awareness_ir4drh.mp4",
    isPlaceholder: false,
  },
  {
    slug: "elora-medical-centre",
    title: "Elora Medical Centre — AI UGC Healthcare Video",
    categories: ["ai", "social", "promotional"],
    frame: "vertical",
    thumbnail: "/images/projects/elora-hospital.jpg",
    thumbnailAlt:
      "A clinician in teal Elora Medical Centre scrubs holding an automatic blood-pressure monitor, with the cuff in her lap",
    tools: ["Google Flow", "CapCut"],
    summary:
      "An AI-generated UGC-style concept video featuring a virtual healthcare creator demonstrating an automatic blood-pressure monitor. I developed the concept, created the consistent AI character, structured the scenes, and combined the generated clips into a natural social-media video designed to make health information engaging and easy to understand.",
    caseStudy: {
      brief:
        "An independent concept: demonstrate an automatic blood-pressure monitor in the style of a UGC healthcare video.",
      challenge:
        "Keep the AI character consistent across separate clips and make health information feel natural and easy to understand.",
      approach:
        "I developed the concept, created the virtual healthcare creator in Google Flow, structured the scenes, and combined the generated clips into one social-media video in CapCut.",
      result:
        "",
    },
    facts: [
      {
        label: "My Role",
        value: "AI Video Creator, Video Editor and Creative Director",
      },
      { label: "Project Type", value: "Independent Healthcare UGC Concept" },
      { label: "Tools", value: "Google Flow, CapCut" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1790290765/Elora-Hospital_Ai_Video_nc6ghh.mp4",
    isPlaceholder: false,
  },
  {
    slug: "junqo-motion-graphics",
    title: "Junqo — Product Motion Graphics",
    categories: ["motion", "promotional"],
    frame: "wide",
    thumbnail: "/images/projects/junqo-motiongraphics.jpg",
    thumbnailAlt:
      "Black title card reading First prototype reveal, September 20, 2:00 PM WAT, junqo.cc",
    tools: ["CapCut", "Canva"],
    summary:
      "A motion-graphics promotional video created for Junqo, a technology product designed to keep a physical SIM in one place while making calls, SMS, USSD, and cellular data available across supported devices.",
    caseStudy: {
      brief:
        "Introduce Junqo's concept and build anticipation for its upcoming prototype.",
      challenge:
        "Explain a technical product — one physical SIM, with calls, SMS, USSD, and data available across supported devices — in a simple way.",
      approach:
        "I used motion, typography, sound, and clean visual transitions to introduce the idea, working in CapCut and Canva.",
      result:
        "",
    },
    facts: [
      {
        label: "My Role",
        value: "Motion Graphics Designer and Video Editor",
      },
      { label: "Tools", value: "CapCut, Canva" },
      { label: "Project Type", value: "Promotional Product Video" },
      { label: "Website", value: "junqo.cc", href: "https://junqo.cc" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1790354376/junqo-motion_aew266.mp4",
    isPlaceholder: false,
  },
  {
    slug: "nannoy-announcement",
    title: "Nannoy — Cinematic Product Update Teaser",
    categories: ["promotional"],
    frame: "wide",
    thumbnail: "/images/projects/cinematic-announcement-nannoy.jpg",
    thumbnailAlt:
      "A dark corridor with the title Nannoy Happened in white type",
    tools: ["CapCut"],
    summary:
      "A cinematic promotional video created to build anticipation for an upcoming Nannoy product update. I combined dramatic pacing, typography, music, sound design, and visual storytelling to create suspense while introducing the announcement without revealing too much.",
    caseStudy: {
      brief:
        "Build anticipation for an upcoming Nannoy product update.",
      challenge:
        "Create suspense and introduce the announcement without revealing too much.",
      approach:
        "I combined dramatic pacing, typography, music, and sound design into a cinematic teaser.",
      result:
        "",
    },
    facts: [
      { label: "My Role", value: "Video Editor and Content Creator" },
      { label: "Project Type", value: "Product-Update Promotion" },
      { label: "Tools", value: "CapCut" },
      { label: "Website", value: "nannoy.com", href: "https://nannoy.com" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1790291695/Cinematic_Announcement-Nannoy_compressed_br5ksb.mp4",
    isPlaceholder: false,
  },
  {
    slug: "nannoy-product-explainer",
    title: "Nannoy — Product Explainer Video",
    categories: ["on-camera", "promotional", "social"],
    frame: "square",
    thumbnail: "/images/projects/nannoy-ads.jpg",
    thumbnailAlt:
      "A person beside a red Nannoy bottle, with the Nannoy logo in the corner",
    tools: ["CapCut"],
    summary:
      "A product-explainer video introducing Nannoy and how its AI-powered learning platform helps people learn technology through personalized learning paths, practical projects, and AI-guided support. I presented the product in a clear and engaging way to help viewers understand its purpose and encourage them to explore the platform.",
    caseStudy: {
      brief:
        "Introduce Nannoy and show how its AI-powered platform helps people learn technology.",
      challenge:
        "Cover personalized learning paths, practical projects, and AI-guided support while keeping the message clear and engaging.",
      approach:
        "I presented the product and edited the video in CapCut, focusing on what the platform is for and why a viewer should explore it.",
      result:
        "",
    },
    facts: [
      {
        label: "My Role",
        value: "Content Creator, Video Editor and Brand Ambassador",
      },
      {
        label: "Project Type",
        value: "Product Explainer and Promotional Video",
      },
      { label: "Website", value: "nannoy.com", href: "https://nannoy.com" },
      { label: "Tools", value: "CapCut" },
    ],
    videoUrl:
      "https://res.cloudinary.com/df0ftmvsr/video/upload/v1790289903/Nannoy_Ads_compressed_ctqwfv.mp4",
    isPlaceholder: false,
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

/** Long-form AI series: shown in their own homepage section. */
export const seriesProjects = projects.filter((project) =>
  project.categories.includes("long-form"),
);

/** Talking-head and on-camera videos: also their own homepage section. */
export const onCameraProjects = projects.filter((project) =>
  project.categories.includes("on-camera"),
);

/** Everything else, shown under Selected work. */
export const otherProjects = projects.filter(
  (project) =>
    !seriesProjects.includes(project) && !onCameraProjects.includes(project),
);

/** The tags printed on a card, e.g. "AI Videos · Promotional". */
export function categoryLabel(project) {
  return project.categories
    .map((id) => filters.find((filter) => filter.id === id)?.label)
    .filter(Boolean)
    .join(" · ");
}
