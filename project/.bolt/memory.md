# Project memory

## Product intent & audience

- Personal freelancer portfolio for Suman Khan (GitHub: SumanKhan18), upgraded into a premium freelancer-grade site.
- Target audience: prospective clients evaluating hire-ability; emphasizes services (full-stack, blockchain, AI, responsive UI), stats, and live proof of work.
- Projects section includes live links: Kissan Helper (kissanhelper-user.vercel.app/home), Wall Calendar (wall-calender…vercel.app), Krishi IoT Store (krishi-iot-store.vercel.app — IoT/agri-tech store), plus Fake Product Identification and Hospital Management System; cards open live sites.
- Contact section uses real details: email sumankhan2909@gmail.com, WhatsApp 8942938405, location Joypur, Bankura, West Bengal (shown in hero and contact section).
- Contact form has two submission flows: "Send via Email" (mailto with formatted message) and "Send via WhatsApp" (wa.me link with prefilled formatted message); WhatsApp link also in footer.

## Brand personality & voice

- Professional, confident, client-focused freelancer positioning — available-for-work badge, credibility stats.
- UI copy in English; user communicates in Bengali.

## Visual design & UX direction

- Dark theme with dark-green accent palette; premium, non-generic aesthetic.
- Typing animation in hero; smooth scroll animations; animated skill progress bars; stat cards.
- Mobile-responsive with mobile menu; Lucide icons (GitHub/email/WhatsApp etc.).
- Project cards with "Featured · Live" badges, clickable to live demos.

## Decisions, constraints & rationale

- Fresh Vite + React implementation; central data module with sections: Hero, About, Services, Projects, Contact.
- Personal info sourced from user's GitHub profile plus directly provided contact details (email, WhatsApp, address).
- Stack constrained per `.bolt/prompt` (Tailwind, lucide-react, `@/` alias; no extra UI packages).
- Contact form avoids a backend: uses mailto and WhatsApp deep links with preformatted message bodies.

## Open questions & assumptions

- Blockchain/AI service claims and client-satisfaction stats are inferred/unverified; confirm accuracy with user.
- Krishi IoT Store's project details (description, tech stack, position in list) were inferred from the live URL only; confirm accuracy with user.
- WhatsApp number country code assumed India (+91) based on West Bengal address; confirm formatting.