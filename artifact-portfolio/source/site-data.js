/* =====================================================================
   SITE DATA: every piece of text, link and project on the site lives here.
   Edit a value and republish. A heading with an "...Accent" twin shows that
   closing phrase in the italic accent style. Empty strings ("") are hidden on the
   page, so an unfinished field never shows a bracket placeholder to visitors.
   ===================================================================== */
window.SITE = {
  studio: {
    label: "Free tool",
    heading: "Get Your Free Logo Animation",
    headingAccent: "Logo Animation",
    description: "Drop your logo, pick a motion style and download a ready-to-use animation. It is free, instant and private: your logo never leaves your browser.",
    steps: [
      { title: "Drop your logo", text: "SVG gives the best results. PNG, JPG and WebP work too." },
      { title: "Choose a style", text: "Pick one of the motion styles, then tune speed, size and colors." },
      { title: "Preview and download", text: "Watch it live, then download the video or the final frame." }
    ],
    dropTitle: "Drop your logo here",
    dropHint: "or click to choose a file. SVG, PNG, JPG or WebP, up to 8 MB.",
    sampleButton: "Use a sample logo",
    svgButton: "Upload SVG (recommended)",
    svgHint: "SVG keeps edges razor sharp and unlocks the Path animation styles. In Illustrator, Figma or Canva use Export or Save as SVG, and convert text to outlines first.",
    groups: { classic: "Classic", "3d": "3D cinematic", creative: "Creative", signature: "Signature (works with any logo)", path: "Path animation (SVG only)" },
    pathHint: "Path styles follow the lines of your logo, so they need an SVG.",
    stylesLabel: "Motion style",
    controlsLabel: "Fine tune",
    downloadVideo: "Download video",
    downloadFrame: "Download final frame (PNG)",
    replay: "Replay",
    privacy: "Everything runs in your browser. Keep this tab open while the video is being recorded.",
    cta: { text: "Want a custom animation made for your brand?", button: "Let's Talk", href: "#contact" },
    upsell: { text: "Like it? I can polish this into a full brand intro with custom sound design and 4K export.", button: "Chat on WhatsApp", href: "https://wa.me/8801830556849?text=Hi%20Hasan%2C%20I%20made%20a%20logo%20animation%20and%20want%20a%20custom%20version." }
  },
  pet: { enabled: true },
  profile: {
    name: "Md Hasan Mahmud",
    title: "Motion Designer & Video Editor",
    experience: "4+ Years of Professional Experience",
    based: "Bangladesh",
    since: "2022"
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" }
  ],
  navCta: { label: "Let's Talk", href: "#contact" },

  hero: {
    eyebrow: "Motion Designer & Video Editor",
    headline: "Bringing Ideas to Life Through Motion.",
    headlineAccent: "Through Motion.",
    headlineAlt: "I Turn Ideas Into Motion That Moves People.", /* alternative, not shown */
    description: [
      "I'm Hasan, a Motion Designer and Video Editor with 4+ years of experience creating engaging visual experiences for brands, digital products, and businesses.",
      "From SaaS product animations to creative commercials, I transform complex ideas into clear, compelling visual stories."
    ],
    freeCta: { label: "Get Your Free Logo Animation", href: "#studio" },
    primaryCta: { label: "Explore My Work", href: "#work" },
    secondaryCta: { label: "Let's Work Together", href: "#contact" },
    availability: "Available for Freelance & Remote Opportunities.",
    scroll: "Scroll to explore",
    reelLabel: "UI motion study, 30 fps",
    reelSrc: "",
    reelPoster: ""
  },

  featured: {
    heading: "A Selection of Work I'm Proud Of.",
    headingAccent: "I'm Proud Of.",
    description: "A collection of creative projects where design, storytelling, and motion come together to create meaningful visual experiences.",
    cardCta: "View Project",
    sectionCta: { label: "Explore All Projects", href: "#work" },
    max: 6
  },

  services: {
    label: "What I Do",
    heading: "Creative Solutions, Designed to Move.",
    headingAccent: "Designed to Move.",
    description: "I help businesses and creative teams communicate ideas, showcase products, and connect with audiences through purposeful motion and visual storytelling.",
    items: [
      { title: "Motion Graphics", motif: "ease",
        summary: "Transforming ideas and messages into visually engaging animations that capture attention and communicate effectively.",
        deliverables: ["2D Motion Graphics", "Animated Typography", "Infographic Animation", "Visual Storytelling", "Brand Animation"] },
      { title: "SaaS & UI Animation", motif: "ui",
        summary: "Bringing digital products to life through smooth interface animations, product demonstrations, feature highlights, and engaging UI interactions.",
        deliverables: ["Product Feature Animation", "UI/UX Animation", "Software Demonstrations", "App & Website Animations", "Product Launch Videos"] },
      { title: "2D Explainer & Promotional Videos", motif: "film",
        summary: "Turning complex products, services, and concepts into easy-to-understand videos that educate, engage, and convert.",
        deliverables: ["Animated Explainer Videos", "Product Promotional Videos", "Service Introduction Videos", "Feature Highlight Videos", "Brand Story Videos"] },
      { title: "Commercial Video Editing", motif: "edit",
        summary: "Crafting polished, engaging video content for brands, advertising campaigns, product launches, and social media platforms.",
        deliverables: ["Social Media Ads", "Promotional Videos", "Product Commercials", "Short-Form Video Editing", "Corporate Videos"] },
      { title: "Logo & Brand Animation", motif: "logo",
        summary: "Creating memorable animated brand identities, logo reveals, and motion systems that give brands a distinctive visual presence.",
        deliverables: ["Logo Reveal", "Animated Brand Identity", "Logo Transitions", "Brand Motion Elements"] },
      { title: "AI-Powered Visual Content", motif: "ai",
        summary: "Combining creative direction, motion design, and AI-powered tools to produce compelling product visuals and commercial content.",
        deliverables: [] }
    ]
  },

  clients: {
    label: "Selected Clients",
    heading: "Trusted by Brands and Teams I've Worked With.",
    headingAccent: "I've Worked With.",
    items: [
      { name: "Daily Star", logo: "", hideName: false, whiten: false },
      { name: "Arong", logo: "", hideName: false, whiten: false },
      { name: "Brack", logo: "", hideName: false, whiten: false },
      { name: "ICT Award", logo: "", hideName: false, whiten: false },
      { name: "Ldiva", logo: "", hideName: false, whiten: false },
      { name: "Amar Instructor", logo: "", hideName: false, whiten: false },
      { name: "It Schorlas BD", logo: "", hideName: false, whiten: false },
      { name: "Nokshibrand", logo: "", hideName: false, whiten: false },
      { name: "eExpertize Digital Agency", logo: "", hideName: false, whiten: false },
      { name: "Multimedia Gen", logo: "", hideName: false, whiten: false },
      { name: "Bramhanbaria Digital press & metallic point", logo: "", hideName: false, whiten: false },
      { name: "Chanamukhi", logo: "", hideName: false, whiten: false },
      { name: "Ldiqo", logo: "", hideName: false, whiten: false },
      { name: "Ashra", logo: "", hideName: false, whiten: false },
      { name: "GUK EYE HOSPITAL", logo: "", hideName: false, whiten: false },
      { name: "ADXCEL", logo: "", hideName: false, whiten: false },
      { name: "RABA", logo: "", hideName: false, whiten: false },
      { name: "BTMXHOST", logo: "", hideName: false, whiten: false },
      { name: "Smart Parcel Tracker", logo: "", hideName: false, whiten: false }
    ]
  },

  tools: {
    label: "My Creative Toolkit",
    heading: "The Tools Behind the Creativity.",
    headingAccent: "Behind the Creativity.",
    description: "I combine professional creative software with emerging AI technologies to bring ideas to life efficiently and creatively.",
    items: ["Adobe After Effects", "Adobe Premiere Pro", "Adobe Illustrator", "Adobe Photoshop", "Google Flow", "Google Veo", "Google AI Studio", "Suno AI"]
  },

  trust: {
    label: "Experience & Expertise",
    heading: "Built on Experience. Driven by Creativity.",
    headingAccent: "Driven by Creativity.",
    items: [
      { value: "4+ Years", label: "Professional Experience" },
      { value: "Multiple Industries", label: "Creative Projects Across Different Sectors" },
      { value: "End-to-End", label: "From Concept to Final Delivery" }
    ]
  },

  teaser: {
    label: "A Little About Me",
    heading: "Behind Every Frame, There's a Story.",
    headingAccent: "There's a Story.",
    paragraphs: [
      "I'm Md Hasan Mahmud, a Motion Designer and Video Editor passionate about transforming ideas into meaningful visual experiences.",
      "Since 2022, I've been working with brands, businesses, and creative teams to produce motion graphics, SaaS animations, promotional videos, and engaging digital content.",
      "I believe great motion design isn't just about movement. It's about communication, storytelling, and creating an experience that people remember."
    ],
    cta: { label: "More About Me", href: "#about" }
  },

  finalCta: {
    heading: "Have an Idea? Let's Make It Move.",
    headingAccent: "Let's Make It Move.",
    description: "Whether you're launching a product, building a brand, or looking for creative content, I'd love to help bring your vision to life.",
    primary: { label: "Start a Project", href: "#contact" },
    secondary: { label: "Say Hello", href: "mailto:mdhasanmahmud24hrs@gmail.com" }
  },

  work: {
    label: "The Portfolio",
    heading: "Selected Work & Creative Experiments.",
    headingAccent: "Creative Experiments.",
    description: "Explore a collection of motion design, product animations, visual storytelling, and commercial video projects created with purpose and creativity.",
    allLabel: "All",
    categories: ["SaaS & UI Animation", "Motion Graphics", "Explainer Videos", "Logo Animation", "Commercial Videos", "Video Editing", "Social Media Content"],
    empty: "No projects found in this category."
  },

  /* Default case-study copy. A project with  template: true  uses these for any section it does not write itself. */
  caseStudy: {
    intro: "A creative project focused on transforming an idea into a compelling visual experience through motion, design, and storytelling.",
    role: "Motion Designer / Video Editor",
    challenge: { label: "The Challenge", heading: "Understanding the Challenge.", text: "The objective was to communicate the client's message clearly while creating a visually engaging experience that captures the audience's attention." },
    approach: { label: "The Approach", heading: "From Concept to Creation.", text: "I approached the project by combining creative direction, visual research, design development, and motion execution to create a cohesive final result." },
    process: { label: "The Creative Process", heading: "Behind the Motion.", steps: ["Research & Creative Direction", "Concept Development", "Storyboarding", "Design & Style Frames", "Animation & Motion Development", "Sound Design & Editing", "Final Rendering & Delivery"] },
    output: { label: "Final Output", heading: "The Final Experience.", text: "The final result brings the original concept to life through carefully crafted visuals, purposeful animation, and engaging storytelling." },
    outcome: { label: "Project Outcome", heading: "The Result.", text: "A complete visual solution designed to communicate the idea effectively and deliver a polished creative experience." },
    labels: { client: "Client", type: "Project Type", format: "Format", role: "Role", year: "Year", software: "Software", duration: "Duration" },
    prev: "Previous Project", next: "Next Project", back: "Back to All Projects"
  },

  /* PROJECTS. type is "Video" or "Image". A project opens a detail page when it has a video, images, or  detail: true.
     Fields: slug, title, category (one of work.categories), type, year, description, thumb, video, images [], client, role,
     software [], duration, intro, liveUrl, featured (false hides it from Home), template (true = show full case-study sections). */
  projects: [
    { slug: "ui-motion-study", title: "UI Motion Study", category: "SaaS & UI Animation", type: "Video", year: "",
      description: "A looping motion study of product dashboards and mobile screens.",
      thumb: "ui-motion-poster.jpg", poster: "ui-motion-poster.jpg", video: "ui-motion-study.mp4", images: [],
      client: "", role: "Motion Designer / Video Editor", software: [], duration: "00:15", intro: "", liveUrl: "", featured: true, template: false },
    { slug: "pixizen", title: "Pixizen", category: "SaaS & UI Animation", type: "Video", year: "",
      description: "Motion graphics, UI animations and promotional content for Pixizen.io, an AI-powered SaaS platform.",
      thumb: "", video: "", images: [], client: "", role: "", software: [], duration: "", intro: "", liveUrl: "", featured: true, template: false },
    { slug: "zenbify", title: "Zenbify", category: "SaaS & UI Animation", type: "Video", year: "",
      description: "Motion design for the product at zenbify.io.",
      thumb: "", video: "", images: [], client: "", role: "", software: [], duration: "", intro: "", liveUrl: "", featured: true, template: false },
    { slug: "zenbichat", title: "Zenbichat", category: "SaaS & UI Animation", type: "Video", year: "",
      description: "Motion design for the Zenbichat product.",
      thumb: "", video: "", images: [], client: "", role: "", software: [], duration: "", intro: "", liveUrl: "", featured: true, template: false }
  ],

  about: {
    label: "Get to Know Me",
    heading: "I'm Hasan. I Make Things Move.",
    headingAccent: "I Make Things Move.",
    intro: [
      "I'm Md Hasan Mahmud, a Motion Designer and Video Editor based in Bangladesh, with over five years of professional experience in visual communication and digital content creation.",
      "My journey began in 2022, driven by a passion for design, animation, and storytelling. Over the years, I've worked across different industries, collaborating on projects that range from brand visuals and social media content to SaaS product animations and commercial videos.",
      "My approach combines creativity with purpose. I focus on understanding the message behind every project and finding the most effective way to communicate it visually.",
      "Whether it's animating a digital product, creating a promotional video, or developing a visual story, my goal remains the same: create work that looks great and communicates effectively."
    ],
    philosophy: "Good design gets attention. Great motion makes people remember.",
    philosophyAccent: "Great motion makes people remember.",
    factsLabels: { name: "Name", title: "Title", experience: "Experience", based: "Based in", since: "Working since" },
    experienceHeading: "Experience Timeline",
    current: { period: "2026 — Present", role: "Motion Graphics Designer", org: "ZenbitX LLC",
      text: "Working on SaaS product animations, UI motion, marketing content, and creative projects for Pixizen and Pixizen Studio." },
    previous: { period: "Before 2026", role: "Previous Professional Experience", org: "",
      text: "Worked with creative teams and businesses across different industries, contributing to motion graphics, UI animation, product visuals, social media content, and promotional video production.",
      includesLabel: "Experience includes",
      list: ["Product Motion Design", "SaaS & UI Animation", "2D Animation", "Commercial Video Production", "Social Media Creative Content"] },
    skillsHeading: "Core Skills",
    skills: ["Motion Graphics", "UI Animation", "SaaS Product Animation", "Video Editing", "Visual Storytelling", "2D Animation", "Logo Animation", "Explainer Videos", "Commercial Content", "Creative Direction", "AI-Assisted Content Creation"],
    educationLabel: "Education",
    education: "Bachelor's Degree — Currently Pursuing",
    resume: { label: "Download My Resume", file: "Hasan_Mahmud_Resume.pdf", pageLabel: "View Resume Page", pageHref: "resume.html" }
  },

  servicesPage: {
    label: "Services",
    heading: "Let's Create Something That Stands Out.",
    headingAccent: "Stands Out.",
    description: "I collaborate with businesses, agencies, and creative teams to deliver thoughtful motion design and video solutions that help communicate ideas and elevate brands.",
    listHeading: "Services & Deliverables",
    deliverablesLabel: "Deliverables",
    workflowLabel: "My Workflow",
    workflowHeading: "From First Call to Final Delivery.",
    workflow: [
      { title: "Discovery", text: "Understanding your goals, audience, requirements, and creative direction." },
      { title: "Concept", text: "Developing the visual concept, script, storyboard, and creative approach." },
      { title: "Production", text: "Designing, animating, editing, and refining every visual element." },
      { title: "Delivery", text: "Final quality checks, revisions, and delivery in the required formats." }
    ],
    cta: { text: "Have a project in mind? Let's discuss it.", button: "Request a Quote", href: "#contact" }
  },

  contact: {
    label: "Let's Connect",
    heading: "Have a Project? Let's Talk.",
    headingAccent: "Let's Talk.",
    description: [
      "Have an idea, a project, or an opportunity in mind? I'm always interested in connecting with people who value creativity and meaningful visual communication.",
      "Let's discuss how we can bring your next idea to life."
    ],
    email: "mdhasanmahmud24hrs@gmail.com",
    location: "Bangladesh",
    availability: "Freelance & Remote Opportunities",
    whatsappNumber: "+8801830556849",
    whatsappText: "Hi Hasan, I'd like to talk about a motion project.",
    labels: { email: "Email", location: "Location", availability: "Availability", whatsapp: "WhatsApp", messageWa: "Message on WhatsApp", copy: "Copy email", copied: "Copied" },
    form: {
      name: "Your Name", email: "Your Email", type: "Project Type", typeOther: "Something else", budget: "Estimated Budget", budgetHint: "Optional", details: "Project Details",
      submit: "Send Message",
      errName: "Please enter your name.", errEmail: "Please enter a valid email address.", errDetails: "Please tell me a little about the project.",
      readyTitle: "Your message is ready.",
      readyText: "This site cannot send it for you. Choose how you want to send it and it will reach me.",
      sendEmail: "Send by email", sendWhatsapp: "Send on WhatsApp", copyMessage: "Copy message", edit: "Edit message",
      copied: "Message copied.",
      error: "Something went wrong. Please try again or contact me directly via email.",
      success: "Thanks for reaching out! Your message has been received. I'll get back to you as soon as possible." /* kept for when a form service is connected */
    }
  },

  socials: [
    { label: "WhatsApp", url: "https://wa.me/8801830556849?text=Hi%20Hasan%2C%20I%27d%20like%20to%20talk%20about%20a%20motion%20project." },
    { label: "Facebook", url: "https://www.facebook.com/Aixzoinfo" },
    { label: "Behance", url: "https://www.behance.net/mdhasanmahmud6" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mdhasanmahmud6/" }
  ],

  footer: {
    tagline: "Designing Ideas. Creating Motion. Telling Stories.",
    description: "Independent Motion Designer & Video Editor creating meaningful visual experiences for brands, businesses, and digital products.",
    quickLinksLabel: "Quick Links", socialLabel: "Social", contactLabel: "Contact",
    location: "Based in Bangladesh · Available Worldwide",
    copyright: "© 2026 Md Hasan Mahmud. All Rights Reserved.",
    backToTop: "Back to Top",
    cta: { label: "Let's Create Together", href: "#contact" }
  },

  microcopy: {
    loading: "Loading creative work...",
    projectLoading: "Preparing the next project...",
    notFound: { heading: "Looks like this frame is missing.", headingAccent: "is missing.", description: "The page you're looking for doesn't exist or may have been moved.", cta: "Back to Home" },
    externalLink: "View Live Project"
  }
};
