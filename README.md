# Hi, I'm Oksana Kozhan

Business development and partnerships, based in Rennes, France. I build the tools I need to run partner programs, campaigns and products, mostly with Claude Code.

[Portfolio](https://oksanakozhan.vercel.app) · [LinkedIn](https://www.linkedin.com/in/oksana-kozhan/)

## Systems I've built

### Partnership management hub with analytics (private: company data)
The system I run an affiliate partner program from every day, replacing spreadsheets and manual weekly reports.
- **Data pipeline:** pulls partner performance from the program's admin panel and partner records from the CRM API, refreshed daily.
- **KPI dashboard:** month-by-month revenue, top partners, new and repeat sellers, partners above payout thresholds, and quarter-to-date vs last year.
- **Daily sales view:** partner-by-partner sales, new buyers and first-ever sales.
- **Prioritisation:** a Today view that ranks partners by group and priority, with partner ratings, notes, tasks and contact rhythm.
- **Market signals:** watches partners' public YouTube and Telegram channels and logs public brand mentions, flagging non-partner channels as possible leads.
- **AI assistant:** a built-in Claude assistant with read-only access that answers questions about the data and can add follow-up tasks.
- **Outreach:** email drafting and sending, with a sent log per partner.
- **Desktop app:** packaged as a native Mac app, plus a read-only demo mode for presentations.

Stack: Python, JavaScript, Claude Code, CRM API. Demo available on request.

### Exam prep platform with a casino reward layer
Study sites I built for my own exams at Rennes School of Business: one hub, seven subjects, each prep built from the course material. · [live](https://ng302-negotiation-exam-prep.vercel.app)
- **Recall cards** on spaced repetition: missed cards come back the same session, known ones after 1 and 3 days.
- **Timed exam answers** that you self-mark against key points; weak answers send their topics back into the cards.
- **Mock exam, mixed quiz** and a Hofstede country comparator for the cross-cultural subjects.
- **Casino:** chips earned only by studying, spent on casino-style mini-games. No real money. Leaderboards use nicknames only.
- Progress saved on the device; no account needed.
- Next step, in planning: **StudyStakes**, an iPhone app where any student uploads their own course files and gets the same exam path.

### TokTravel: travel ideas from short videos
Save travel places from TikTok, Reels and Shorts into one organised trip list.
- **v1:** AI prototype that turns a TikTok link into travel destinations (React, TypeScript, Supabase).
- **Landing page:** live at [TokTravel.app](https://github.com/Siania/TokTravel.app), with privacy policy and sign-up flow.
- **v2 (private repo):** separate frontend and backend with a versioned `/v1` API. Development runs through AI agents with a written rulebook. Every change needs a reviewed plan and has to pass automated checks before it ships.

### Hammer Time Oy: website for a concrete construction company
Client website for a concrete construction company in Uusimaa, Finland. · [live](https://www.hammertime.fi)
- One-page site in Finnish and English: services, project gallery, founders, contact and map.
- Quote request form and a customer feedback form with star ratings.
- Privacy policy and e-invoicing details for business customers; hosted on Vercel.

### Concrete Takeoff & Bidding Tool
Upload architectural PDFs and get a commercial offer for concrete foundations. OCR and line detection read the drawings; the tool turns the measurements into a priced quote. (Next.js, TypeScript) · [repo](https://github.com/Siania/concreate) · [live](https://concreate-two.vercel.app)

### Linklingo: LinkedIn voice & About
Rewrites a LinkedIn About section in the user's own voice from their uploaded documents. Node/Express backend that can switch between OpenAI, Gemini and xAI models. · [repo](https://github.com/Siania/linklingo) · [live](https://linklingo.vercel.app)

### Gender Guide (PROnouns)
Clear, respectful explanations of gender diversity, adapted to age and audience. Web app packaged for iOS and Android with Capacitor. (React, TypeScript) · [repo](https://github.com/Siania/PROnouns) · [live](https://pronouns-rho.vercel.app)

### Portfolio site
React/Vite site with pre-rendered pages, structured data for search, analytics on CV downloads and contact clicks, and transcript-backed course pages. · [repo](https://github.com/Siania/portfolio) · [live](https://oksanakozhan.vercel.app)

## Other automation

- **Partner communication skill:** a Claude skill that drafts partner emails, chat replies and CRM call summaries in a consistent voice, following a fixed checklist.
- **Job-search pipeline:** built on the open-source [ai-job-search](https://github.com/MadsLorentzen/ai-job-search) framework. I added a script that builds a role-specific CV from a master LaTeX file and an application tracker log.

## Tools
Claude Code · Claude · ChatGPT · React · Next.js · TypeScript · Node.js · Supabase · Vercel · HubSpot · Notion · Google Analytics 4 · Meta Business Suite
