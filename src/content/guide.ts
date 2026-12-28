/**
 * Konten Help Center (/guide/): Admin Guide dan User Guide, plus formulir Feature Request.
 * Sumber: halaman Guide di landing Whitespace Talent (versi EN). Gambarnya layar aplikasi yang sesungguhnya (`screens.ts`).
 * Teks `**tebal**` dirender sebagai huruf tebal.
 */
import { contactEmail } from "@/config/site";
import { screens } from "./screens";
import type { AppScreenData, MessageFormData } from "./types";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "steps"; items: string[] }
  | { type: "callout"; label: string; text: string }
  /** Layar aplikasi yang sesungguhnya (`screens.ts`), bukan gambar tiruan */
  | { type: "screen"; screen: AppScreenData; caption: string };

export type GuideArticle = { slug: string; title: string; blocks: GuideBlock[] };
export type GuideSection = { title: string; articles: GuideArticle[] };
export type Guide = {
  id: string;
  label: string;
  /** Untuk siapa panduan ini, tampil sebagai label kecil di kartu */
  audience: string;
  description: string;
  sections: GuideSection[];
};

const guides: Guide[] = [
  {
    id: "admin",
    label: "Admin Guide",
    audience: "For admins",
    description: "Set up your workspace, manage people and roles, and keep your knowledge base trustworthy.",
    sections: [
      {
        title: "Setup & access",
        articles: [
          {
            slug: "create-workspace",
            title: "Create your workspace",
            blocks: [
              {
                type: "p",
                text: "Your workspace is your company's private space. Everything in it, knowledge, role plays, and call analyses, stays separate from every other company's, and the AI never sees another company's data.",
              },
              { type: "h2", text: "Steps" },
              {
                type: "steps",
                items: [
                  "Accept your invite and set an admin password, or sign in with **Google** or **Microsoft**.",
                  "Name the workspace and set your default language to **Bahasa Indonesia** or English.",
                  "Complete the **Business profile**: your industry and the rules your AI must follow.",
                ],
              },
              {
                type: "callout",
                label: "Tip",
                text: "Put your products, prices, and policies in the Knowledge Universe. Every answer and role play draws on the knowledge you approve there.",
              },
            ],
          },
          {
            slug: "add-users-roles",
            title: "Add users and assign roles",
            blocks: [
              {
                type: "p",
                text: "You can invite people one at a time or in bulk from **Workspace Admin → Members**, and give each person a role that decides what they can see and do.",
              },
              { type: "h2", text: "Steps" },
              {
                type: "steps",
                items: [
                  "Open **Workspace Admin** and go to **Members**.",
                  "Click **Invite people** and add work emails, or create one link to share with a group.",
                  "Pick a role for each: Employee, Contributor, Content manager, Supervisor, or Admin.",
                  "Send. Invitees set up their account and land straight in their workspace.",
                ],
              },
              {
                type: "p",
                text: "Each member's record shows when they joined and which invitation they used, if any.",
              },
            ],
          },
          {
            slug: "role-model",
            title: "Understand the role model",
            blocks: [
              {
                type: "p",
                text: "Access is role-based by design. Everyone practices and learns; a supervisor also follows their own team; a content manager owns the knowledge base. By default a topic is open to everyone, and you can limit it to chosen groups or people. Chat then never uses it to answer anyone else, except admins, who can read every topic.",
              },
              {
                type: "steps",
                items: [
                  "**Employee** — runs role plays, asks chat, follows learning paths, and uploads their own calls.",
                  "**Contributor** — everything an employee can do, plus adds content for approval.",
                  "**Content manager** — adds, reviews, and approves knowledge, and builds learning paths.",
                  "**Supervisor** — everything an employee can do, plus sees the ratings, transcripts, uploaded calls, and Ask AI chats of the people on their team.",
                  "**Admin** — manages members, roles, billing, and the workspace, and can open the team's ratings, transcripts, uploaded calls, and Ask AI chats.",
                ],
              },
            ],
          },
          {
            slug: "invite-history",
            title: "Joining and invitations",
            blocks: [
              {
                type: "p",
                text: "Your workspace is closed to the public. People join with an invitation, or with your company code and a work email, once you list your email domains.",
              },
              {
                type: "p",
                text: "**Invitations** lists every invitation and shows whether it is active, used, expired, or revoked. Open a member's record to see when they joined, edit their role, or remove their access.",
              },
            ],
          },
        ],
      },
      {
        title: "Content & team",
        articles: [
          {
            slug: "extract-performers",
            title: "Extract your top performers",
            blocks: [
              {
                type: "p",
                text: "The knowledge base is only as good as what your best people know. **Extraction Studio** pulls that out of their heads instead of asking them to write documents.",
              },
              { type: "h2", text: "Steps" },
              {
                type: "steps",
                items: [
                  "Open **Extraction Studio** and start an interview with a top closer.",
                  "Let the AI interviewer ask, by voice or text. It probes for the context experts don't realise they hold.",
                  "Have SOPs, scripts, or decks? Open **Add Content** and drag a folder there. The AI writes the drafts and suggests a folder for each.",
                  "Review the drafts, then send them for approval.",
                ],
              },
              {
                type: "screen",
                screen: screens.interview,
                caption: "The AI interview, asking a top rep how they answer “too expensive”",
              },
            ],
          },
          {
            slug: "approve-content",
            title: "Approve content before it goes live",
            blocks: [
              {
                type: "p",
                text: "Articles and files stay hidden from your team until a content manager approves them. This keeps the Knowledge Universe trustworthy.",
              },
              {
                type: "steps",
                items: [
                  "Open **Manage Content → Content Approval** to see pending drafts.",
                  "Read the draft, fix its title if needed, then check the folder and who will see it. If the content needs changes, send it back with a note.",
                  "**Approve & publish** to make it live, or **Send back** with a note.",
                ],
              },
              {
                type: "screen",
                screen: screens.approval,
                caption: "Content Approval: everything waiting for a decision",
              },
              {
                type: "callout",
                label: "Note",
                text: "Approved content immediately becomes answerable in chat and usable as a coaching reference.",
              },
            ],
          },
          {
            slug: "team-dashboard",
            title: "Follow your team's progress",
            blocks: [
              {
                type: "p",
                text: "Supervisors and admins use the **Team Dashboard** to see who is learning, who is practicing, and who needs a nudge.",
              },
              {
                type: "steps",
                items: [
                  "**Team** — people with an overdue path or who never practiced come first. **Remind** nudges your own reports, and people you assigned, about an overdue or stalled path.",
                  "**Learning paths** — how each path is going.",
                  "**Role plays** — finished practice calls, each compared with the previous attempt.",
                  "**Monthly report** — each person's month, which you can export as a PDF.",
                  "**Content** and **Contributor** — what is being opened, and who adds to the library.",
                ],
              },
              {
                type: "screen",
                screen: screens.team,
                caption: "Team Dashboard: who is active and who needs attention",
              },
              {
                type: "callout",
                label: "Who sees what",
                text: "A supervisor can open the feedback and transcript of the people on their own team. Practice recordings stay with the rep unless your company turns listening on.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "user",
    label: "User Guide",
    audience: "For sales teams",
    description: "Get set up, learn, rehearse with AI role plays, and get coaching on your real calls.",
    sections: [
      {
        title: "Getting started",
        articles: [
          {
            slug: "set-up-account",
            title: "Set up your account",
            blocks: [
              {
                type: "p",
                text: "You'll get an email invite from your admin. Setting up takes under a minute.",
              },
              {
                type: "steps",
                items: [
                  "Open the invite and click **Accept**.",
                  "Set a password, or continue with **Google** or **Microsoft**.",
                  "Confirm your name so your supervisor sees the right person.",
                ],
              },
            ],
          },
          {
            slug: "find-your-way",
            title: "Find your way around",
            blocks: [
              {
                type: "p",
                text: "Everything you need sits in one workspace, and every part draws on the same approved knowledge.",
              },
              {
                type: "steps",
                items: [
                  "**AI Chat** — ask a question and see which company article the answer came from.",
                  "**Knowledge Universe** — search and read your company's articles, documents, and videos.",
                  "**Learning Path** — follow the paths assigned to you.",
                  "**Scenario Studio** — practice a live sales call with the AI.",
                  "**Reflection Studio** — upload a real call or meeting and see what to fix first.",
                ],
              },
            ],
          },
        ],
      },
      {
        title: "Learn & practice",
        articles: [
          {
            slug: "ask-ai-chat",
            title: "Ask the AI Chat",
            blocks: [
              {
                type: "p",
                text: "Chat answers from your company's approved knowledge and shows where each answer came from.",
              },
              { type: "h2", text: "Steps" },
              {
                type: "steps",
                items: [
                  "Open **Chat** and ask in your own words, by typing or by voice, in Bahasa Indonesia or English.",
                  "Check the **sources** under the answer. The percentage is how closely each one matched your question.",
                  "Tap a source to preview it without leaving the chat.",
                  "Ask a follow-up. Chat remembers the recent messages in the conversation.",
                ],
              },
              {
                type: "screen",
                screen: screens.chat,
                caption: "An answer in AI Chat, with its sources underneath",
              },
              {
                type: "callout",
                label: "Note",
                text: "An answer labeled **General knowledge** did not come from your company's library. Check it before you repeat it to a customer.",
              },
            ],
          },
          {
            slug: "follow-learning-path",
            title: "Follow a learning path",
            blocks: [
              {
                type: "p",
                text: "A learning path is a short course built from your company's knowledge: readings, videos, tests, and sometimes a graded role play.",
              },
              { type: "h2", text: "Steps" },
              {
                type: "steps",
                items: [
                  "Open **Learning Path**. Paths assigned to you show a due date, in red when it has passed.",
                  "Open the path and continue from the first item you haven't finished.",
                  "Mark readings and videos done to count them. A lock shows what to finish first.",
                  "Pass the test or the graded role play to complete that item.",
                ],
              },
              {
                type: "screen",
                screen: screens.path,
                caption: "A learning path: what is done and what comes next",
              },
            ],
          },
          {
            slug: "start-roleplay",
            title: "Start an AI role play",
            blocks: [
              {
                type: "p",
                text: "A role play lets you rehearse a hard conversation out loud, against an AI that plays the buyer and pushes back like the real one will.",
              },
              { type: "h2", text: "Steps" },
              {
                type: "steps",
                items: [
                  "Open **Scenario Studio** and create a scenario, or open one your team already shares.",
                  "Describe the situation: who you're meeting, what has happened, and what they want. The AI fills in the other steps, and you can change any of them.",
                  "Choose **AI as customer** to practice selling. Press **Start call** and speak, in Bahasa Indonesia or English.",
                  "End the call to see your review: what to fix first, what to keep doing, and the moment in the call where it happened.",
                ],
              },
              { type: "screen", screen: screens.aiCustomer, caption: "A live voice call with an AI buyer" },
              {
                type: "callout",
                label: "Switch seats",
                text: "Choose **AI as sales rep** to play the customer yourself and hear how the AI answers your hardest questions. That call is not graded.",
              },
            ],
          },
        ],
      },
      {
        title: "Real calls & coaching",
        articles: [
          {
            slug: "analyze-call",
            title: "Analyze a real sales call",
            blocks: [
              {
                type: "p",
                text: "Upload a recording of a real call and Reflection Studio coaches you on it.",
              },
              { type: "h2", text: "Steps" },
              {
                type: "steps",
                items: [
                  "Open **Reflection Studio** and upload the call recording.",
                  "Say what kind of conversation it was and answer two short questions, so the review is read in the right light.",
                  "Confirm the speaker labels when asked.",
                  "Wait for the analysis, accuracy matters more than speed, so it thinks for a moment.",
                ],
              },
              {
                type: "callout",
                label: "Who can see it",
                text: "Your supervisor and company admins can open your uploaded calls, their results, and your Ask AI chats, and openings are recorded. Your private notes stay yours. Deleting an analysis also deletes its recording, unless another analysis still uses it.",
              },
            ],
          },
          {
            slug: "read-reflection",
            title: "Read your reflection result",
            blocks: [
              {
                type: "p",
                text: "The result tells you what to fix first and shows the moment in the call behind it.",
              },
              {
                type: "steps",
                items: [
                  "**Your rating** — Strong, Solid, Fair, or Needs work, with how many criteria passed. When you have an earlier sales call, it also says whether you're up, steady, or down.",
                  "**Fix first** and **Keep doing** — the few points that matter most, usually with the moment in the call.",
                  "**Scorecard** — every criterion, passed or not, and what to say next time.",
                  "**Key moments** — objections and buying signals in time order, with what was said and a better way.",
                  "**Find what fixes these gaps** — the knowledge in your library that closes the gap.",
                ],
              },
              {
                type: "screen",
                screen: screens.reflection,
                caption: "A reflection result: the summary, what to fix first, and what to keep doing",
              },
            ],
          },
        ],
      },
    ],
  },
];

/** Teks halaman Help Center (hero, pencarian, navigasi artikel). */
const guidePage = {
  metadata: {
    title: "Guide",
    description:
      "Step-by-step guides for admins and sales teams using Repskill. Admin Guide, User Guide, and feature requests.",
  },
  eyebrow: "Help Center",
  title: "How Can We Help You?",
  lead: "Step-by-step guides for admins and sales teams using Repskill.",
  searchPlaceholder: "Search the guide…",
  searchLabel: "Search the guide",
  clearSearch: "Clear search",
  browse: "Browse the guide",
  home: "Guide",
  article: "Article",
  prev: "Previous",
  next: "Next",
  notFound: "Can't find what you need?",
  notFoundLead: "Write to us with your question, or tell us what the product is missing.",
  emailUs: "Email Us",
  results: "Search Results",
  /** `{n}` = jumlah artikel, `{q}` = kata yang dicari */
  foundOne: "{n} article matches “{q}”.",
  foundMany: "{n} articles match “{q}”.",
  empty: "No articles match your search. Try a different term, or tell us what's missing.",
};

const sameWords = [
  ["password", "reset password", "forgot password"],
  ["sign in", "log in", "login"],
  ["role play", "role plays", "roleplay"],
  ["upload", "uploads", "file", "document"],
];

const featureRequest = {
  slug: "feature-request",
  label: "Request a Feature",
  title: "Request a Feature",
  lead: "Missing something, or have an idea that would help your team sell? Tell us. We read every request.",
  form: {
    source: "repskill.ai/guide/feature-request",
    type: "feature-request",
    subject: "Feature request",
    fields: {
      name: "Your Name",
      email: "Work Email",
      message: "What should we build?",
      messagePlaceholder: "Describe the feature and why it would help your team…",
    },
    errors: {
      name: "Please tell us who you are.",
      email: "Please enter a valid work email.",
      message: "Please describe what you'd like us to build.",
      messageShort: "A little more detail would help.",
    },
    submit: "Send Request",
    success: {
      title: "Thanks, your request is noted",
      body: "We read every request. If it shapes the roadmap, we'll follow up.",
    },
    error: `Your request was not sent. Please try again, or email ${contactEmail}.`,
  } as MessageFormData,
};

/* ---------- helpers ---------- */

export type GuideEntry = { guide: Guide; section: GuideSection; article: GuideArticle; href: string };

/** Help Center dalam satu bahasa */
export type GuideContent = {
  /** Alamat halaman indeks; alamat panduan dan artikelnya ada di bawahnya */
  home: string;
  page: typeof guidePage;
  guides: Guide[];
  /** Kata yang berarti sama: artikel yang memuat salah satunya ikut ketemu lewat kata lainnya */
  sameWords: string[][];
  featureRequest: typeof featureRequest & { href: string };
  /** Semua artikel berurutan (Admin lalu User), untuk pencarian dan tombol Previous/Next */
  entries: GuideEntry[];
};

export const guideHref = (content: Pick<GuideContent, "home">, guideId: string) =>
  `${content.home}${guideId}/`;
export const articleHref = (content: Pick<GuideContent, "home">, guideId: string, slug: string) =>
  `${content.home}${guideId}/${slug}/`;

/** Rangkai alamat dan daftar artikel dari teks satu bahasa. Versi Bahasa Indonesia: `src/content/id/guide.ts`. */
export function buildGuide(text: {
  home: string;
  page: typeof guidePage;
  guides: Guide[];
  sameWords: string[][];
  featureRequest: typeof featureRequest;
}): GuideContent {
  return {
    ...text,
    featureRequest: { ...text.featureRequest, href: `${text.home}${text.featureRequest.slug}/` },
    entries: text.guides.flatMap((guide) =>
      guide.sections.flatMap((section) =>
        section.articles.map((article) => ({
          guide,
          section,
          article,
          href: articleHref(text, guide.id, article.slug),
        })),
      ),
    ),
  };
}

export const englishGuide = buildGuide({
  home: "/guide/",
  page: guidePage,
  guides,
  sameWords,
  featureRequest,
});

/** Teks polos sebuah artikel (tanpa `**`), untuk pencarian dan meta description. */
export const articlePlainText = (article: GuideArticle) =>
  article.blocks
    .flatMap((b) => {
      if (b.type === "steps") return b.items;
      if (b.type === "screen") return [b.caption];
      return [b.text];
    })
    .join(" ")
    .replace(/\*\*/g, "");

/** Deskripsi untuk mesin pencari: paragraf pertama artikel, hanya kalimat utuh, sampai ±200 karakter. */
export const articleDescription = (article: GuideArticle) => {
  const first = article.blocks.find((b) => b.type === "p");
  const [lead = "", ...rest] = (first?.text ?? "").replace(/\*\*/g, "").split(/(?<=[.!?])\s+/);
  let text = lead;
  for (const sentence of rest) {
    if (text.length + 1 + sentence.length > 200) break;
    text += ` ${sentence}`;
  }
  return text;
};

export const guideRoutes: string[] = [
  englishGuide.home,
  ...englishGuide.guides.map((g) => guideHref(englishGuide, g.id)),
  ...englishGuide.entries.map((e) => e.href),
  englishGuide.featureRequest.href,
];
