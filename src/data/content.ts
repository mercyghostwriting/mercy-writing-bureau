// EDIT ME: All portfolio content lives here. Replace placeholder values with
// verified project details. Nothing here should be invented — placeholders are
// clearly marked with the PLACEHOLDER prefix.

export const PLACEHOLDER = "[Add verified detail here]";

export type Project = {
  id: string;
  internalLabel: string;
  title: string;
  subtitle?: string;
  genre?: string;
  status?: string;
  category:
    | "Business"
    | "Memoir"
    | "Personal Development"
    | "Fiction"
    | "Mystery and Thriller"
    | "Other Nonfiction";
  service: string;
  wordCount?: string;
  summary: string;
  coverImage?: string;
  confidential: boolean;
  overview: string;
  objective?: string;
  scope?: string;
  contribution: string;
  approach?: string;
  deliverables?: string;
  result?: string;
  testimonial?: { quote: string; author: string };
};

const categories: Project["category"][] = [
  "Business",
  "Memoir",
  "Personal Development",
  "Fiction",
  "Mystery and Thriller",
  "Other Nonfiction",
];

export const FILTERS = ["All", ...categories] as const;

const numbersGame: Project = {
  id: "project-01",
  internalLabel: "Project 01",
  title: "The Numbers Game!",
  coverImage: "/covers/01.webp",
  subtitle: "If the Numbers Don't Work… Neither Do You.",
  genre: "Financial Education / Entrepreneurship",
  status: "Completed and formatted for Lulu",
  category: "Business",
  service:
    "Nonfiction manuscript development, editing, book organization, and publishing preparation",
  wordCount: "15 chapters, including a conclusion and author section",
  summary:
    "A practical financial and business book that helps readers understand the numbers behind their income, expenses, decisions, and long-term progress. The completed manuscript contains 15 structured chapters and was edited, organized, and formatted into a professional 6 × 9 edition ready for Lulu publishing.",
  confidential: false,
  overview:
    "The Numbers Game! is a financial education and personal-development book built around a straightforward principle: meaningful financial progress depends on understanding and managing the numbers behind everyday decisions. The book transforms financial concepts into structured lessons that readers can understand and apply without requiring an advanced background in finance.",
  objective:
    "The objective was to develop a practical and accessible book that would help readers evaluate their financial behaviour, understand how their decisions affect their results, and make more informed choices about money, work, and personal progress. The manuscript needed to feel educational without becoming overly technical or difficult to follow.",
  scope:
    "Nonfiction manuscript development · Content and chapter organization · Structural editing · Clarity and readability improvements · Tone and language refinement · Transition development · Chapter consistency · Front and back matter organization · 6 × 9 interior formatting · Lulu publishing preparation",
  contribution:
    "I helped develop and refine the book's content into a clear, properly organized manuscript. The work focused on improving the progression of ideas, strengthening explanations, maintaining a consistent voice, and ensuring that the individual chapters supported the book's central message. I also helped prepare the completed content as a professional 6 × 9 book interior suitable for Lulu.",
  approach:
    "The manuscript was developed chapter by chapter, with attention given to how each financial lesson connected to the next. Repetitive ideas were reduced, explanations were clarified, and transitions were improved so the book would read as one cohesive journey rather than a collection of disconnected financial observations. The final stage involved organizing the complete manuscript, checking the chapter sequence, arranging the front and back matter, and preparing the interior layout for publishing.",
  deliverables:
    "Complete 15-chapter nonfiction manuscript · Structured table of contents · Edited and refined chapters · Concluding section · Author section · Professionally formatted 6 × 9 interior · Lulu-ready PDF edition",
  result: "The manuscript was completed and prepared as a Lulu-ready 6 × 9 book edition.",
};

const brokeToWealth: Project = {
  id: "project-02",
  internalLabel: "Project 02",
  title: "From Being Broke to Building Wealth",
  coverImage: "/covers/02.webp",
  genre: "Personal Finance and Wealth Building",
  status: "Completed manuscript",
  category: "Personal Development",
  service: "Nonfiction editing, rewriting, structural development, and manuscript refinement",
  wordCount: "Approximately 186–187 formatted pages",
  summary:
    "A practical personal-finance book designed to help readers improve their financial habits, reduce unnecessary spending, manage debt, increase income, and build long-term wealth. The manuscript combines straightforward explanations with weekly missions, examples, exercises, and realistic action steps.",
  confidential: false,
  overview:
    "From Being Broke to Building Wealth is a structured personal-finance guide that turns broad financial principles into practical weekly actions. It covers budgeting, spending, debt reduction, income growth, side hustles, financial planning, and sustainable wealth-building habits.",
  objective:
    "The client wanted a useful and accessible book that would help readers move from financial uncertainty to greater control over their money. The material needed to be practical, motivating, properly organized, and understandable to readers without advanced financial knowledge.",
  scope:
    "Nonfiction manuscript editing · Rewriting and content refinement · Chapter and section organization · Development of clearer explanations · Improvement of exercises and weekly missions · Tone and consistency editing · Readability and flow improvement · Final manuscript polishing",
  contribution:
    "I helped strengthen the manuscript's structure, clarity, and practical value. The work included refining explanations, improving transitions, organizing the weekly missions, and ensuring that each chapter moved readers toward a clear financial action.",
  approach:
    "The material was organized around progressive financial goals. Each chapter was reviewed to ensure that its lessons, examples, exercises, and action steps worked together. Complex ideas were presented in straightforward language while preserving an encouraging and realistic tone.",
  deliverables:
    "Completed nonfiction manuscript · Approximately 186–187 formatted pages · Structured chapters and weekly missions · Practical activities and reflection exercises · Revised and professionally polished content",
  result:
    "A complete personal-finance manuscript that gives readers a structured and actionable path toward improving their finances and building wealth.",
};

export const projects: Project[] = [
  numbersGame,
  brokeToWealth,
  {
    "id": "project-03",
    "internalLabel": "Project 03",
    "title": "Poop and Learn: One Minute Facts",
    "category": "Other Nonfiction",
    "genre": "Humor & Trivia",
    "service": "Short-form nonfiction and cover development",
    "wordCount": "One minute per entry",
    "coverImage": "/covers/03.webp",
    "confidential": false,
    "summary": "A bathroom reader for anyone who picks up a book for a minute and ends up staying for three more facts. Open anywhere, read one entry, and come away with something worth repeating.",
    "overview": "The joke is on the cover. Inside, each piece has about a minute to make a curious reader care about a subject they may never have thought to look up. There’s no running argument to follow and no need to remember where you stopped. Each page offers the small pleasure of finding out something unexpected in the middle of an ordinary day.",
    "contribution": "I worked with the short reading time as a limit on how much ground each entry could cover. One interesting question, a clear explanation and a memorable detail were enough. For the cover, I leaned into the absurd seriousness of a grown man settling down with a good book in the bathroom."
  },
  {
    "id": "project-04",
    "internalLabel": "Project 04",
    "title": "The Weight of Staying",
    "category": "Fiction",
    "genre": "Contemporary relationship fiction",
    "service": "Original fiction and character development",
    "coverImage": "/covers/04.webp",
    "confidential": false,
    "summary": "A young woman has built a network marketing business with the man she loves. When he betrays her, she can imagine ending the relationship. She has a much harder time imagining how she’ll earn a living the next morning.",
    "overview": "The two of them have spent years giving other people reasons to believe in their future. Now she has to stand beside him at work while privately questioning everything they built together. Every commitment on the calendar gives them another reason to see each other. Every good day in the business makes it a little harder to decide what she can afford to leave behind.",
    "contribution": "I wanted readers to feel the difference between deciding to leave and being able to leave. I kept bringing the couple back into the same professional space, where they still know how to work together. Their competence as partners makes the private betrayal harder to untangle."
  },
  {
    "id": "project-05",
    "internalLabel": "Project 05",
    "title": "When the Sky Turned Pink",
    "category": "Fiction",
    "genre": "Contemporary romance",
    "service": "Romance writing and dialogue development",
    "coverImage": "/covers/05.webp",
    "confidential": false,
    "summary": "Two strangers meet on a seaside pier at sunset and tell each other things they usually keep to themselves. Then one of them wants to meet again.",
    "overview": "For one evening, neither of them has to worry about what the other will think tomorrow. The light is fading, the conversation comes easily, and both expect to go home with a story about someone they once met by the sea. A second meeting changes the terms. Now each of them has to decide how much of that first evening’s honesty they can live with in daylight.",
    "contribution": "I built the opening around the small risks people take in conversation. A question gets a more candid answer than expected. A joke gives someone a chance to change the subject. I let those choices carry the attraction so the invitation to meet again would feel like a genuine risk."
  },
  {
    "id": "project-06",
    "internalLabel": "Project 06",
    "title": "Driving Solo",
    "category": "Memoir",
    "genre": "Grief and family memoir",
    "service": "Memoir ghostwriting and structural development",
    "wordCount": "Prologue, five chapters and epilogue",
    "coverImage": "/covers/06.webp",
    "confidential": false,
    "summary": "A mother loses her son on Mother’s Day. Eleven weeks later, his father dies. While she tries to keep her business running, the time she spends alone behind the wheel becomes the one part of her day that belongs entirely to her.",
    "overview": "People still need answers from her. There are decisions to make at work and a family whose grief has its own rhythms. In the car she can cry, pray, remember a conversation or simply sit in silence. Through those drives, the memoir follows the distance between the woman people depend on and the mother who is still trying to take in what happened.",
    "contribution": "I worked from handwritten notes and personal recollections, using the drives as a recurring place for the narrator to speak freely. The five central chapters gave the memories a structure while leaving room for anger, faith and ordinary moments of relief to return in unexpected order."
  },
  {
    "id": "project-07",
    "internalLabel": "Project 07",
    "title": "Daily Life in the Ancient World",
    "category": "Other Nonfiction",
    "genre": "Narrative history",
    "service": "Historical nonfiction ghostwriting and revision",
    "wordCount": "Five chapters",
    "coverImage": "/covers/07.webp",
    "confidential": false,
    "summary": "What could you learn about an ancient city by following its residents through an ordinary day? These chapters explore how work, social standing and local customs shaped the choices people made.",
    "overview": "The book takes a close look at familiar questions. Who had a say in how the day was spent? Which tasks depended on other people? What could someone’s place in society tell you about the freedoms they took for granted? Looking at daily routines makes the differences between lives in the same community easier to see.",
    "contribution": "I wrote five chapters for general readers. When the author asked for the internal headings to come out, I rebuilt the transitions around the people in each passage. A detail about someone’s routine could lead naturally into the custom that explained it."
  },
  {
    "id": "project-08",
    "internalLabel": "Project 08",
    "title": "The Obsidian Queen",
    "category": "Fiction",
    "genre": "Dark romantic fantasy",
    "service": "Novel outlining and worldbuilding",
    "coverImage": "/covers/08.webp",
    "confidential": false,
    "summary": "A woman raised among humans survives a brutal attack when the shadows heal her. They also awaken the heir to a kingdom the world believed it had destroyed.",
    "overview": "Five dominions remain. The return of a sixth threatens to draw them into war. The one person who can teach the lost heir to control her power is a prince prophesied to kill her. When he binds his life to hers, her growing strength begins to corrupt him. Reclaiming the throne may cost her the person whose fate is now inseparable from her own.",
    "contribution": "I developed the outline around the consequences of the binding. Each gain in power changes the balance between the two leads as well as the political balance outside their walls. I mapped those shifts from the first awakening through the battle for the throne, leaving one succession question open for the next book."
  },
  {
    "id": "project-09",
    "internalLabel": "Project 09",
    "title": "The Disability Disclosure Playbook",
    "category": "Other Nonfiction",
    "genre": "Disability and employment",
    "service": "Nonfiction editing and publication preparation",
    "wordCount": "Approximately 50,000 words",
    "coverImage": "/covers/09.webp",
    "confidential": false,
    "summary": "Should I tell my employer? Who needs to know, and how much do I want to share? This workplace guide gives readers room to consider those questions on their own terms.",
    "overview": "A person preparing for an interview may have very different concerns from someone who has worked with the same manager for years. The book considers the timing, language and personal stakes of disclosure across working life. Readers can follow the discussion from the beginning or go straight to the question that brought them to the book.",
    "contribution": "I approached the manuscript as a reference readers might open halfway through. I condensed repeated explanations, kept essential context close to the decisions it informed and worked on a consistent hierarchy of headings for the paperback and ebook."
  },
  {
    "id": "project-10",
    "internalLabel": "Project 10",
    "title": "A Winter Adventure",
    "category": "Fiction",
    "genre": "Children’s fairy tale, ages 4–7",
    "service": "Children’s writing and illustration planning",
    "wordCount": "Four chapters and 16 illustration blocks",
    "coverImage": "/covers/10.webp",
    "confidential": false,
    "summary": "Two friends, a cat and a winter afternoon near the Great Lake. The girls know the neighbors and the way home by heart. Then a frost fairy appears with a warning.",
    "overview": "The Great Lake is familiar territory until the girls have a reason to look at it differently. A warning from a fairy is an unusual thing to carry through an afternoon, especially when there is still so much to explore. By the time the girls hear their mothers calling them home, the world they know has made room for a little magic.",
    "contribution": "I planned the story across sixteen illustrated sections, listening for where a young reader would want the page to turn. The pictures could show the first glimpse of the fairy. That left the dialogue free to reveal how differently the girls understood what they had seen."
  },
];

export function getProject(id: string) {
  return projects.find((p) => p.id === id);
}

export const services = [
  {
    id: "nonfiction",
    title: "Nonfiction Ghostwriting",
    description:
      "Turn expertise, research, and lived experience into a structured nonfiction book that reads clearly and sounds like you.",
  },
  {
    id: "business-books",
    title: "Business and Leadership Books",
    description:
      "Position your ideas with authority — frameworks, case studies, and lessons shaped into a book that earns trust with clients and peers.",
  },
  {
    id: "memoir",
    title: "Memoir and Autobiography Writing",
    description:
      "Your life story told with warmth and narrative shape, preserving the details, voice, and emotion that make it yours.",
  },
  {
    id: "fiction",
    title: "Fiction Ghostwriting",
    description:
      "Character-driven novels built on a solid structure, consistent voice, and scenes that keep readers turning pages.",
  },
  {
    id: "thrillers",
    title: "Mystery and Thriller Writing",
    description:
      "Tight plotting, credible clues, and controlled pacing so tension builds cleanly from the first page to the final reveal.",
  },
  {
    id: "book-outlines",
    title: "Book Outlines and Story Development",
    description:
      "A chapter-by-chapter blueprint that solves structure problems before a single draft chapter is written.",
  },
  {
    id: "developmental-editing",
    title: "Developmental Editing",
    description:
      "A deep read of structure, argument, pacing, and voice — with practical revision notes you can act on.",
  },
  {
    id: "proofreading",
    title: "Book Editing and Proofreading",
    description:
      "Line-level clarity, consistency, and correctness so your manuscript reads like a professionally published book.",
  },
  {
    id: "kdp-formatting",
    title: "KDP Formatting and Publishing Support",
    description:
      "Print and ebook files prepared to specification, with guidance through the self-publishing upload process.",
  },
];

export const processSteps = [
  {
    title: "Discovery and Project Brief",
    description:
      "We talk through your idea, audience, goals, and timeline, then agree on scope in a written brief so expectations are clear from day one.",
  },
  {
    title: "Research and Book Strategy",
    description:
      "I research your subject, market, and reader, and recommend the angle, structure, and tone that will serve the book best.",
  },
  {
    title: "Outline Development",
    description:
      "You receive a chapter-by-chapter outline for review. We refine it together until the shape of the book feels right.",
  },
  {
    title: "Sample Chapter Approval",
    description:
      "I write a sample chapter so you can hear your voice on the page and approve the style before full drafting begins.",
  },
  {
    title: "Manuscript Writing and Revisions",
    description:
      "Chapters are delivered in agreed milestones, with your feedback folded into each round so nothing drifts off course.",
  },
  {
    title: "Final Editing and Delivery",
    description:
      "The complete manuscript is edited, proofread, and delivered in publishing-ready files, with full ownership transferred to you.",
  },
];

export const benefits = [
  "Writing tailored to your natural voice",
  "Original content developed for each project",
  "Confidentiality and NDA availability",
  "Clear milestone-based communication",
  "Research-driven storytelling",
  "Collaborative revisions",
  "Full ownership transferred after final payment",
  "Publishing-ready final files",
];

export type Testimonial = {
  name: string;
  projectType: string;
  quote: string;
  initials: string;
};

// EDIT ME: replace with verified client testimonials only.
export const testimonials: Testimonial[] = [
  {
    name: "[Client name or anonymous label]",
    projectType: "[Project type]",
    quote: "Add verified client testimonial here.",
    initials: "—",
  },
  {
    name: "[Client name or anonymous label]",
    projectType: "[Project type]",
    quote: "Add verified client testimonial here.",
    initials: "—",
  },
  {
    name: "[Client name or anonymous label]",
    projectType: "[Project type]",
    quote: "Add verified client testimonial here.",
    initials: "—",
  },
];

export const faqs = [
  {
    q: "What types of books do you ghostwrite?",
    a: "Both fiction and nonfiction — business and leadership, memoir and autobiography, personal development, and selected fiction genres including mystery, thriller, and romance. If your idea sits outside these areas, tell me about it and I'll say honestly whether I'm the right writer for it.",
  },
  {
    q: "Will I own the copyright to my book?",
    a: "Yes. Full copyright and ownership transfer to you after final payment. My name appears nowhere on the work unless you choose to credit me.",
  },
  {
    q: "Is my project kept confidential?",
    a: "Yes. Your identity, materials, and manuscript stay private. Projects are only shown in my portfolio with explicit written permission, and confidential work is presented anonymously.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Yes. I'm happy to sign your NDA before we discuss project details, or to provide a standard confidentiality agreement if you'd prefer.",
  },
  {
    q: "How does the ghostwriting process work?",
    a: "Six stages: discovery and brief, research and strategy, outline, sample chapter approval, milestone drafting with revisions, then final editing and delivery. You review and approve at every stage, so there are no surprises at the end.",
  },
  {
    q: "Can you help if I only have an idea?",
    a: "Absolutely. Many projects start as a rough idea, a set of notes, or a few recorded conversations. Development interviews and outlining are part of the work.",
  },
  {
    q: "Do you provide editing and formatting?",
    a: "Yes — developmental editing, line editing and proofreading, and KDP-ready print and ebook formatting are available as standalone services or bundled with a ghostwriting project.",
  },
  {
    q: "How long does it take to complete a book?",
    a: "Timelines depend on word count, research depth, and how quickly feedback comes back. Every project gets a scheduled milestone plan before writing begins.",
  },
  {
    q: "How are payments and milestones structured?",
    a: "Work is split into milestones, with payment terms agreed in writing before work begins.",
  },
  {
    q: "How many revisions are included?",
    a: "We agree on the number and scope of revisions before work begins. For longer projects, feedback is built into the milestones.",
  },
];

export const trustBar = [
  "Original, Confidential Writing",
  "Full Copyright Transfer",
  "Research-Based Content",
  "Publishing-Ready Manuscripts",
];

export const CONTACT_EMAIL = "mercymatt.ghostwrite@gmail.com";

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mercy-oyedele-1181803b9/" },
  { label: "Instagram", href: "https://www.instagram.com/folashade.mercie/" },
] as const;
