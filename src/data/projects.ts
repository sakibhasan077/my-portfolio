/*
 * Centralized project data (README §10–§11).
 * These are SAMPLE entries marked `isSample: true` until the owner supplies
 * real projects — no live URLs, repos, or metrics are ever fabricated.
 * When a link does not exist, keep it `null` and the UI shows "coming soon".
 *
 * This module is dependency-free on purpose: src/proxy.ts imports the slug
 * list on every request. Component references (icons) live in
 * src/data/project-icons.ts and never cross into client components.
 */

export type ProjectIconKey =
  | "book-open"
  | "calendar"
  | "cart"
  | "portfolio"
  | "weather";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  problem: string;
  tags: string[];
  features: string[];
  challenges: { challenge: string; solution: string }[];
  improvements: string[];
  roadmap: string[];
  liveUrl: string | null;
  repoUrl?: string | null;
  clientUrl?: string | null;
  serverUrl?: string | null;
  iconKey: ProjectIconKey;
  /** Placeholder visual accent — swap alongside real screenshots. */
  accent: "indigo" | "violet" | "cyan";
  /** Real screenshot path under /public. `null` falls back to the CSS placeholder. */
  image: string | null;
  isSample: boolean;
};

export const projects: Project[] = [
  {
  "slug": "wedplan",
  "title": "WedPlan - Wedding Planning Platform",
  "summary": "A full-stack role-based platform that connects customers with wedding vendors, streamlines service discovery and bookings, and provides dedicated operational dashboards for customers, vendors, and administrators.",
  "overview": "WedPlan is an end-to-end wedding services marketplace built to simplify event planning. Customers can discover approved wedding vendors, filter services by category, location, and price, review complete service details, and submit booking requests. Vendors can publish and manage their offerings, process customer requests, monitor service activity, and upgrade to a premium subscription. Administrators oversee the platform through user management, service approval workflows, transaction monitoring, and moderation tools. The application combines a Next.js and React frontend with a secure Express and MongoDB backend, Better Auth authentication, Stripe payments, and ImgBB image hosting.",
  "problem": "Wedding planning typically requires customers to coordinate with multiple vendors across scattered channels while vendors struggle to manage availability, inquiries, approvals, and subscription operations in one place. WedPlan addresses this fragmentation by providing a centralized, role-aware marketplace for service discovery, booking management, content moderation, and premium vendor subscriptions.",
  "tags": [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Base UI",
    "Better Auth",
    "Express.js",
    "MongoDB",
    "Stripe",
    "ImgBB",
    "Motion"
  ],
  "features": [
    "Responsive public experience with featured services, service categories, platform benefits, and a step-by-step planning section",
    "Advanced wedding service browsing with name search, category and location filters, price sorting, loading states, and empty states",
    "Better Auth authentication with email and password login, Google OAuth, protected routes, and customer/vendor role assignment",
    "Complete customer booking workflow with event date, venue, message, booking history, status tracking, and pending-request cancellation",
    "Vendor service management with creation, editing, deletion, active/inactive availability controls, and approval-status visibility",
    "Vendor booking dashboard for reviewing customer details and accepting or rejecting pending requests",
    "Free and premium subscription plans with Stripe Checkout, secure payment verification, payment success/cancel flows, and premium badges",
    "Administrator dashboards for platform statistics, user search and role filtering, account blocking, service moderation, and transaction review",
    "Protected server communication using Better Auth-issued session tokens in Bearer authorization headers",
    "ImgBB profile and service image uploads with responsive image galleries",
    "Role-specific navigation, profile settings, responsive sidebars, and mobile-friendly dashboard layouts",
    "Business-rule enforcement for service approval, free-vendor active-service limits, duplicate bookings, ownership, and account blocking"
  ],
  "challenges": [
    {
      "challenge": "Keeping customer, vendor, and administrator capabilities isolated without creating a fragmented user experience.",
      "solution": "Implemented a shared authentication session layer and role-specific navigation, route guards, server actions, and dashboard layouts. Protected API mutations pass session tokens through a centralized Bearer authorization helper."
    },
    {
      "challenge": "Preventing invalid or unauthorized booking and service operations across the client-server boundary.",
      "solution": "Designed server-side ownership and role checks together with guarded client workflows. Booking, cancellation, vendor updates, and administrative actions use explicit status and ownership validation instead of relying only on UI restrictions."
    },
    {
      "challenge": "Activating premium subscriptions safely without trusting browser redirects or client-side payment state.",
      "solution": "Integrated Stripe Checkout and a signed webhook flow so only verified checkout completion events update premium subscription state and create transaction records."
    },
    {
      "challenge": "Managing service lifecycle states while preserving clear public and administrative views.",
      "solution": "Modeled services with pending, approved, and rejected approval states plus independent active/inactive availability. Public browsing shows only approved active services, while vendors and administrators receive lifecycle-specific controls."
    },
    {
      "challenge": "Delivering reliable profile and marketplace image uploads in a serverless-friendly architecture.",
      "solution": "Added direct ImgBB upload flows for profile images and service galleries, with responsive Next.js rendering and graceful UI fallbacks."
    },
    {
      "challenge": "Supporting a growing set of filtered marketplace and dashboard queries without losing usability.",
      "solution": "Structured server actions around reusable authenticated fetch helpers and URL-based query parameters, enabling search, category, location, price, status, role, and vendor/customer-specific views."
    }
  ],
  "improvements": [
    "Add automated unit, integration, and end-to-end test coverage for authentication, role guards, booking rules, and payment webhooks",
    "Introduce optimistic updates and stronger cache revalidation for faster dashboard interactions",
    "Add pagination and server-side sorting for high-volume service, user, booking, and transaction lists",
    "Improve image optimization and add upload validation for file type, dimensions, and size",
    "Add real-time booking notifications and vendor/customer status alerts",
    "Strengthen observability with structured logging, error reporting, audit trails, and payment reconciliation",
    "Add saved favorites, vendor ratings and reviews, and customer booking reminders"
  ],
  "roadmap": [
    "Expand service discovery with geolocation-based search and interactive maps",
    "Add an end-to-end wedding checklist and budget planning workspace",
    "Support recurring premium billing and complete subscription lifecycle management",
    "Build direct messaging and scheduling between customers and vendors",
    "Introduce analytics dashboards with booking conversion and revenue insights",
    "Add automated CI/CD quality gates and comprehensive production monitoring"
  ],
  "liveUrl": "https://wedplan-client-one.vercel.app",
  "repoUrl": "https://github.com/sakibhasan077/wedplan-client",
  "clientUrl": "https://github.com/sakibhasan077/wedplan-client",
  "serverUrl": "https://github.com/sakibhasan077/wedplan-server",
  "iconKey": "calendar",
  "accent": "indigo",
  "image": null,
  "isSample": false
},
  {
    slug: "book-nook",
    title: "BookNook",
    summary:
      "A community library platform for discovering books, sharing a collection, and managing borrowing activity.",
    overview:
      "BookNook brings readers and community-contributed books together in a responsive web app. Visitors can explore the catalog and book details, while signed-in members can add and manage books, borrow available titles, return them, and review their personal activity. The Next.js frontend connects to a separate Express API for book and borrowing operations, with Better Auth handling account sessions.",
    problem:
      "A shared collection can be difficult to explore and keep organized when book details, available copies, contributions, and borrowing activity are tracked separately. BookNook provides one interface for browsing the collection and managing these reader and contributor workflows.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "MongoDB",
      "Express.js",
    ],
    features: [
      "Browse the shared book collection and view individual book details.",
      "Explore featured book imagery and a new-arrivals section on the homepage.",
      "Sign up and sign in with email/password or Google authentication.",
      "Add books with metadata, category, cover image URL, and copy count.",
      "View, edit, and delete books contributed by the signed-in member.",
      "Borrow available books and view personal borrowing dates and history.",
      "Return borrowed books and refresh the member's borrowing list.",
      "Use responsive layouts and reader testimonial carousels.",
    ],
    challenges: [
      {
        challenge:
          "Personalized book and borrowing pages need the signed-in identity, while the separate API expects authenticated requests.",
        solution:
          "Use Better Auth sessions to identify the member and retrieve bearer tokens for API requests, with server-side token handling on personalized pages and client-side token handling for interactive actions.",
      },
      {
        challenge:
          "Book availability and borrowing actions span book details, member activity pages, and the backend API.",
        solution:
          "Keep book and borrow operations behind dedicated API endpoints, disable the borrow action when no copies are available, and refresh the relevant page after borrow or return actions.",
      },
    ],
    improvements: [
      "Add catalog search, category filters, sorting, and pagination for larger collections.",
      "Improve form submission states and field-level feedback for book management actions.",
      "Add explicit empty, loading, and recoverable error states for API-backed pages.",
      "Use real, project-specific screenshots in place of portfolio placeholder visuals.",
    ],
    roadmap: [
      "Add favorites or a personal reading wishlist.",
      "Introduce overdue tracking, borrowing limits, and return reminders.",
      "Expand discovery with richer recommendations and searchable reader reviews.",
      "Add library administration tools and collection activity analytics.",
    ],
    liveUrl: "https://book-nook077.vercel.app",
    clientUrl: "https://github.com/sakibhasan077/book-nook-client",
    serverUrl: "https://github.com/sakibhasan077/book-nook-server",
    iconKey: "book-open",
    accent: "indigo",
    image: "/image/Book-Nook.png",
    isSample: false,
  },
  {
    slug: "bazar-dor",
    title: "BazarDor — বাজার দর",
    summary:
      "A bilingual (বাংলা) market-price tracker that helps shoppers in Bangladesh compare daily product prices across local markets.",
    overview:
      "BazarDor (\"market price\") lets users browse a full product catalog, see today's price against yesterday's, and check which items went up or down. It's built on the Next.js 16 App Router with React Server Components, streams data with skeleton loading states, and ships a Bengali-first, mobile-friendly UI using HeroUI, daisyUI, and Tailwind CSS 4.",
    problem:
      "Daily grocery prices in Bangladesh vary widely between local markets and change every day, but there's no single place to see today's rate, compare it with yesterday's, or find the cheapest market — shoppers rely on word of mouth and overpay.",
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Better Auth",
      "MongoDB",
      "HeroUI",
      "daisyUI",
    ],
    features: [
      "Product catalog with today's price, yesterday's price, and percentage change",
      '"আজ দাম বেড়েছে" (price up) and "আজ দাম কমেছে" (price down) sections sorted by biggest change',
      "Category filtering via navbar and dropdown menus",
      "Per-product detail page with a market-wise price table and computed min/max",
      "Email/password sign-up and sign-in plus Google & GitHub OAuth via Better Auth",
      "Profile page for signed-in users to view and update their info",
      "Bengali-first UI with Hind Siliguri font and bn-BD number formatting",
      "Route-level streaming with skeleton placeholders (loading.tsx)",
      "Custom Bengali 404 page for missing products/categories",
      "Fully responsive layout for desktop, tablet, and mobile",
    ],
    challenges: [
      {
        challenge:
          "Product data comes from an external REST API, so page loads had to stay fast while waiting on network responses.",
        solution:
          "Fetched data in React Server Components with ISR revalidation (80s on the home page, 500s on category pages) and paired each route with a loading.tsx skeleton for streaming UI.",
      },
      {
        challenge:
          "Auth had to work with multiple providers without introducing a heavy backend.",
        solution:
          "Integrated Better Auth with the MongoDB adapter — email/password plus Google and GitHub OAuth — exposed through a single catch-all API route (app/api/auth/[...all]).",
      },
      {
        challenge:
          "Price movements (up/down/flat) and per-market min/max needed to be computed consistently across pages.",
        solution:
          "Centralized the shared shapes in TypeScript interfaces (AllProductType, MarketsType) and derived the trend and extremes from the change payload on the server before rendering.",
      },
      {
        challenge:
          "The entire UI is Bangla-first, which breaks default number and typography handling.",
        solution:
          "Used the Hind Siliguri font and bn-BD locale formatting for all numbers and localized copy throughout the app.",
      },
    ],
    improvements: [
      "Add search and sorting (by price, change %, or name) across the catalog",
      "Add price history charts per product to visualize trends over time",
      "Replace polling-style revalidation with webhooks or a cron to refresh the cache",
      "Persist a favorites/watchlist per user with MongoDB",
      "Add dark mode and language toggling between বাংলা and English",
      "Add unit and E2E test coverage (Vitest + Playwright)",
    ],
    roadmap: [
      "Price alerts — notify users when a watched product crosses a target price",
      "Weekly and monthly price trend reports per district",
      "PWA support with offline access to recently viewed products",
      "Admin dashboard for reporting incorrect market prices",
      "Expand beyond groceries to fish, meat, and seasonal produce markets",
    ],
    liveUrl: "https://bazar-dor-three-inky.vercel.app", // add your Vercel deployment URL here
    repoUrl: "https://github.com/sakibhasan077/bazar-dor",
    iconKey: "cart", // match against your ProjectIconKey map
    accent: "cyan",
    image: "/image/bajar.png", // add your screenshot path here (under /public)
    isSample: false,
  },
  {
    slug: "developer-portfolio",
    title: "Developer Portfolio",
    summary:
      "My own developer portfolio — a dark, gradient-rich single-page site with dynamic project detail pages, a spam-protected contact endpoint, and every piece of content living in typed data files.",
    overview:
      "Built with Next.js 16.4.3 (App Router) and React 19.3, styled through Tailwind CSS v4 theme tokens and shadcn/ui primitives, and animated with Motion. One page composes the Hero, About, Skills, Education, Projects, and Contact sections, and each project gets a dynamic /projects/[slug] detail page. All copy, links, and icons live in src/data, so content can be updated without touching a component. It runs on Next.js Cache Components with partial prefetching and the React Compiler enabled, and deploys to Vercel.",
    problem:
      "A developer needs one place to present skills, education, and projects — but portfolio templates usually hard-code copy inside JSX, ship fabricated placeholder links, and treat accessibility as an afterthought. I wanted a site where content is editable without editing components, missing information renders as a clearly marked placeholder instead of an invented fact, and a distinctive design never comes at the cost of keyboard access, SEO, or performance.",
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Motion",
      "React Icons",
      "Vercel",
    ],
    features: [
      "Single-page layout with sticky nav, active-section highlighting, and a compact mobile menu",
      "Cyber Aurora dark theme — palette and gradient tokens defined in Tailwind CSS v4 `@theme`, no config file",
      "Project grid with dynamic /projects/[slug] detail pages covering overview, problem, features, challenges, improvements, and roadmap",
      "Typed content layer in src/data — swap copy, URLs, and icons without editing components",
      "Contact form posting to /api/contact with server-side validation, a honeypot spam trap, per-IP rate limiting, and Resend delivery",
      "Resume download (with a designed fallback when the PDF is absent) plus GitHub, LinkedIn, and Discord links",
      "Scroll-reveal Motion animations that respect prefers-reduced-motion",
      "Accessibility pass: visible focus rings, keyboard-reachable nav with aria-current, semantic landmarks, and ARIA labels on decorative visuals",
      "Per-route SEO metadata with an Open Graph image and custom favicon",
      "Custom 404 page for unknown project slugs, validated before render so it returns a real 404 status",
    ],
    challenges: [
      {
        challenge:
          "Under Cache Components, notFound() on a cold request streamed a 200 status with 404 content, so bad URLs looked successful to crawlers.",
        solution:
          "Added src/proxy.ts to validate /projects/:slug before the route renders, guaranteeing a genuine 404 status without giving up streaming.",
      },
      {
        challenge:
          "Icon components can't cross into client components — React can't serialize functions — and lucide-react v1 dropped the GitHub/LinkedIn brand icons.",
        solution:
          "The data layer stores only serializable iconKey strings; the component mapping lives in src/data/project-icons.ts, with brand marks sourced from react-icons.",
      },
      {
        challenge:
          "Once cacheComponents was enabled, uncached runtime reads (cookies(), headers()) inside pages failed prerendering with blocking-route errors.",
        solution:
          "Wrapped those reads in Suspense boundaries or marked the async work 'use cache', following the labeled fixes the build prints.",
      },
      {
        challenge:
          "The spec forbids fabricating personal details, but an unfinished portfolio can look broken instead of intentional.",
        solution:
          'Built clearly marked placeholder UI — disabled placeholder links, PlaceholderNote, and "Sample project" badges — so missing data reads as deliberate rather than invented.',
      },
    ],
    improvements: [
      "Add real screenshots to replace the CSS placeholder thumbnails",
      "Add unit and E2E tests plus a CI workflow (none exist today)",
      "Ship sitemap.xml, robots.txt, and JSON-LD structured data",
      "Add a light variant of the Cyber Aurora theme with a persisted toggle",
      "Generate a unique Open Graph image per project route at build time",
    ],
    roadmap: [
      "Long-form case studies with real metrics for each project",
      "MDX-powered blog section",
      "বাংলা/English language toggle for the content layer",
      "Automated Lighthouse checks on every deploy",
      "RSS feed for new projects and posts",
    ],
    liveUrl: "https://sakibhasan077.vercel.app/",
    repoUrl: "https://github.com/sakibhasan077/my-portfolio",
    iconKey: "portfolio", // requires the union + registry edits noted at the top
    accent: "violet",
    image: "/image/portfolio.png", // set to "/image/portfolio.png" once a real screenshot exists
    isSample: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
