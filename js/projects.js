/* ==========================================================================
   Wikar Edits – Portfolio Data Layer
   Edit this file to swap in your real thumbnails, video URLs, client quotes,
   and contact links. Supports YouTube, Vimeo, or local .mp4 files.
   ========================================================================== */
window.WIKAR_DATA = {
  /* Optional: path to your own soft ambient track (e.g. 'assets/ambient.mp3'). Leave empty to use the built-in Web Audio synth pad. */
  ambientAudioUrl: '',

  showreel: {
    id: 'showreel-2026',
    title: 'Wikar Edits — 2026 Showreel',
    category: 'Brand',
    duration: '00:30',
    client: 'Selected Commercial & Creator Cuts',
    role: 'Lead Video Editor & Colorist',
    tools: ['DaVinci Resolve', 'Premiere Pro', 'After Effects'],
    outcome: 'A fast-paced montage of brand films, high-retention Reels, and narrative cuts.',
    thumbnail: '',
    aspect: '16/9',
    videoUrl: 'assets/Wikar_Portfolio_Reel (1).mp4'
  },

  /* 9 orbiting glass cards in the hero sphere */
  heroCards: [
    { angle: 205, w: 0.46, h: 0.30, label: '00:20', aspect: '16/9', thumbnail: '', videoUrl: 'assets/Video Project 3.mp4', g: 'linear-gradient(160deg,#3f7ea3,#123349 60%,#0a1822)' },
    { angle: 255, w: 0.20, h: 0.37, label: 'Reels', aspect: '9/16', thumbnail: '', videoUrl: 'assets/0fedc72b9f5396c48e62409c21db849f_720w.mp4', g: 'linear-gradient(200deg,#1c4f6e,#050f1a 75%)' },
    { angle: 165, w: 0.44, h: 0.28, label: '00:30', aspect: '16/9', thumbnail: '', videoUrl: 'assets/Wikar_Portfolio_Reel (1).mp4', g: 'linear-gradient(150deg,#27415c,#070f1a 70%)' },
    { angle: 125, w: 0.44, h: 0.30, label: '00:11', aspect: '16/9', thumbnail: '', videoUrl: 'assets/2afc51b8e44850f9189026fc5f26aec0.mp4', g: 'linear-gradient(140deg,#4a5764,#0b1118 65%)' },
    { angle: 85,  w: 0.20, h: 0.37, label: 'Reels', aspect: '9/16', thumbnail: '', videoUrl: 'assets/aa20c80af2c9c56317b7175618e08e71_720w.mp4', g: 'linear-gradient(170deg,#c9783a,#40285a 55%,#0a0d1c)' },
    { angle: -52, w: 0.46, h: 0.28, label: '00:25', aspect: '9/16', thumbnail: '', videoUrl: 'assets/beryl 14 oct video 1.mov', g: 'linear-gradient(130deg,#3d6f88,#0b2230 60%,#05090f)' },
    { angle: -8,  w: 0.46, h: 0.31, label: '00:57', aspect: '16/9', thumbnail: '', videoUrl: 'assets/documentry style video 1 (1).mov', g: 'linear-gradient(120deg,#0f7a7a,#0b2c3c 55%,#b8621f)' },
    { angle: 32,  w: 0.44, h: 0.28, label: '00:16', aspect: '9/16', thumbnail: '', videoUrl: 'assets/beryl 14 oct video 2.mov', g: 'radial-gradient(circle at 60% 40%,#3a74ff,#0b1d52 55%,#04080f)' },
    { angle: 68,  w: 0.20, h: 0.37, label: 'Reels', aspect: '9/16', thumbnail: '', videoUrl: 'assets/cambridge scripted.mp4', g: 'linear-gradient(190deg,#1a5a44,#06150f 75%)' },
    { angle: -80, w: 0.20, h: 0.37, label: 'Reels', aspect: '9/16', thumbnail: '', videoUrl: 'assets/DETAILING sun set.mov', g: 'linear-gradient(175deg,#ff7b39,#2b1b4a 58%,#050609)' }
  ],

  /* Selected work grid (categories: 'reels' | 'longform' | 'brand') */
  projects: [
    {
      id: 'mountain-stillness',
      tileClass: 't1',
      speed: 0.06,
      category: 'brand',
      categoryLabel: 'Brand',
      title: 'Wikar Portfolio Reel',
      duration: '00:30',
      client: 'Wikar Edits',
      role: 'Offline/Online Edit & Sound Design',
      tools: ['DaVinci Resolve', 'Fairlight'],
      outcome: 'Atmospheric launch cut built around natural foley and rhythmic breath.',
      thumbnail: '',
      aspect: '16/9',
      g: 'linear-gradient(160deg,#2b5a78,#0a2233 60%,#071018)',
      videoUrl: 'assets/Wikar_Portfolio_Reel (1).mp4'
    },
    {
      id: 'night-drive',
      tileClass: 't2',
      speed: -0.05,
      category: 'reels',
      categoryLabel: 'Reels',
      title: 'Night drive',
      duration: '00:30',
      client: 'Apex Motors',
      role: 'Short-Form Edit & Speed Ramps',
      tools: ['Premiere Pro', 'After Effects'],
      outcome: '3.2x average watch-through with beat-synced whip transitions.',
      thumbnail: '',
      aspect: '9/16',
      g: 'linear-gradient(200deg,#0e3a55,#030d16 70%)',
      videoUrl: 'assets/0fedc72b9f5396c48e62409c21db849f_720w.mp4'
    },
    {
      id: 'timepiece',
      tileClass: 't3',
      speed: 0.09,
      category: 'reels',
      categoryLabel: 'Reels',
      title: 'Timepiece',
      duration: '00:46',
      client: 'Vesper Horology',
      role: 'Product Cut & Macro Color Grade',
      tools: ['DaVinci Resolve', 'After Effects'],
      outcome: 'High-contrast metallic grade and tactile tick-driven sound design.',
      thumbnail: '',
      aspect: '9/16',
      g: 'linear-gradient(140deg,#3b4652,#0b1118 65%)',
      videoUrl: 'assets/cambridge scripted.mp4'
    },
    {
      id: 'behind-the-lens',
      tileClass: 't4',
      speed: -0.04,
      category: 'longform',
      categoryLabel: 'Long-Form',
      title: 'Behind the lens',
      duration: '00:57',
      client: 'Creator Documentary Series',
      role: 'Story Structure, Pacing & Grade',
      tools: ['Premiere Pro', 'DaVinci Resolve'],
      outcome: '68% average retention across an 8-minute YouTube documentary cut.',
      thumbnail: '',
      aspect: '16/9',
      g: 'linear-gradient(150deg,#d98a3a,#7a3a5a 45%,#1a1440)',
      videoUrl: 'assets/documentry style video 1 (1).mov'
    },
    {
      id: 'the-grade',
      tileClass: 't5',
      speed: 0.05,
      category: 'longform',
      categoryLabel: 'Long-Form',
      title: 'The grade',
      duration: '00:36',
      client: 'Studio Breakdown',
      role: 'Colorist & Motion Graphics',
      tools: ['DaVinci Resolve', 'Fusion'],
      outcome: 'Film-emulation node tree with clean halation and skin-tone isolation.',
      thumbnail: '',
      aspect: '16/9',
      g: 'linear-gradient(120deg,#0f6a6a,#0a2a3a 55%,#a8561f)',
      videoUrl: 'assets/looking for edit .mov'
    },
    {
      id: 'orbit',
      tileClass: 't6',
      speed: -0.07,
      category: 'brand',
      categoryLabel: 'Brand',
      title: 'Detailing Check',
      duration: '00:38',
      client: 'Wikar Edits',
      role: 'Commercial Edit & Color Grade',
      tools: ['After Effects', 'Premiere Pro'],
      outcome: 'Kinetic product spot tuned for 9:16 social and clean visual pacing.',
      thumbnail: '',
      aspect: '9/16',
      g: 'radial-gradient(circle at 60% 40%,#2f6bff,#0a1a4a 55%,#04080f)',
      videoUrl: 'assets/detailing check.mov'
    },
    {
      id: 'detailing-sunset',
      tileClass: 't7',
      speed: 0.06,
      category: 'reels',
      categoryLabel: 'Reels',
      title: 'Detailing Sunset',
      duration: '00:16',
      client: 'Wikar Edits',
      role: 'Short-Form Edit & Color Grade',
      tools: ['DaVinci Resolve', 'Premiere Pro'],
      outcome: 'Golden-hour automotive detailing reel cut for vertical 9:16 retention.',
      thumbnail: '',
      aspect: '9/16',
      g: 'linear-gradient(175deg,#ff7b39,#2b1b4a 58%,#050609)',
      videoUrl: 'assets/DETAILING sun set.mov'
    }
  ],

  /* Client proof & testimonials */
  metrics: [
    { value: '120+', label: 'Edits delivered' },
    { value: '1M+',  label: 'Client views' },
    { value: '12h',  label: 'Avg. reel turnaround' },
    { value: '1K',   label: 'Color-managed delivery' }
  ],

  services: [
    {
      name: 'Reels & Short-Form',
      formatValue: 'Reels / Short-Form',
      tag: '48h Turnaround',
      desc: 'Scroll-stopping hooks, beat-synced pacing, kinetic captions and sound design built for watch-through.',
      deliverables: ['9:16 + 4:5 exports', 'Custom SFX & risers', '2 revision rounds']
    },
    {
      name: 'YouTube Long-Form',
      formatValue: 'YouTube Long-Form',
      tag: 'Retention-First',
      desc: 'Story-driven structure from raw A-roll, pattern interrupts, clean motion graphics and balanced loudness.',
      deliverables: ['4K 16:9 master', 'B-roll & motion callouts', 'Audio mix (-14 LUFS)']
    },
    {
      name: 'Brand & Color Suite',
      formatValue: 'Brand / Commercial',
      tag: 'DaVinci Resolve',
      desc: 'Commercial offline/online cut, bespoke film-emulation color grade, and multi-aspect deliverables.',
      deliverables: ['Node-based grade', '16:9 + 9:16 + 1:1', 'Clean stems & LUT']
    }
  ],

  testimonials: [
    {
      quote: 'Wikar turned 4 hours of raw A-roll into our highest-retaining YouTube episode of the year. The pacing and sound design felt effortless.',
      author: 'Arjun Mehta',
      role: 'YouTube Creator · 480K Subs'
    },
    {
      quote: 'Every cut lands on the beat without feeling forced. Our paid Reels ROAS jumped as soon as we switched to his edits.',
      author: 'Elena Vance',
      role: 'Creative Lead, Kinetix Audio'
    },
    {
      quote: 'Clean DaVinci grades, organized timelines, and zero back-and-forth. He thinks like a director in the edit suite.',
      author: 'Marcus Cole',
      role: 'Commercial Producer'
    }
  ],

  contact: {
    email: 'wikarwani36@gmail.com',
    /* Paste your Formspree or Web3Forms endpoint here when ready, e.g. 'https://formspree.io/f/xxxxxx' */
    formEndpoint: '',
    socials: [
      { label: 'Instagram', url: 'https://www.instagram.com/wikaredits/' },
      { label: 'YouTube', url: 'https://www.youtube.com/@The-Docx-Series' }
    ]
  }
};
