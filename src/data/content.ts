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
  outcome?: string;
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
  summary: "A busy month can look like a successful one until the bills come due. The Numbers Game! asks entrepreneurs to look at what they earned, what it cost to earn it and how much of that income they actually kept.",
  confidential: false,
  overview: "Imagine finishing the month with more customers, longer hours and the same amount left in the bank. Where did the extra money go? That gap between effort and reward is the starting point for this fifteen-chapter book. It gives readers a way to examine a disappointing result without assuming the answer is simply to work harder.\n\nThe book follows money through the decisions that shape an ordinary working month. Income tells one part of the story. Recurring expenses, the cost of doing business and the habits behind everyday spending fill in the rest. A choice that looks affordable on its own can take on a different meaning when the reader sees how often it comes around.\n\nThe questions become personal as the chapters progress. What would count as progress for someone whose income changes from month to month? Which figures would show whether a new way of working was paying off? By the conclusion, the reader has a way to compare the results of a decision with the reasons they made it in the first place.",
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
  summary: "For someone who runs out of money before payday, a long-term wealth plan can feel impossibly distant. This book breaks the distance down into weekly missions, beginning with the money already coming in and the commitments waiting for it.",
  confidential: false,
  overview: "A reader can understand the importance of saving and still have no idea what to do on Friday when several bills are due at once. From Being Broke to Building Wealth begins in that uncomfortable space. The first job is to see where a week’s money goes, including the small purchases that are easy to forget and the payments already spoken for before payday.\n\nEach chapter gives the reader something to try before moving on. The weekly missions bring spending habits, budgeting and debt into the same conversation. A reader who has already cut every expense they reasonably can will recognize the point where the question changes. What would it take to earn more, and how much time and money would a side business require before it helped?\n\nThe later material brings those decisions into a longer financial plan. Readers return to the figures they started with, look at what changed and decide which habits they could sustain through a difficult month. The exercises give them a record of their own choices to consult when the next decision comes along.",
  outcome: "Since publication, From Being Broke to Building Wealth has recorded strong sales on Amazon and attracted numerous reader reviews.",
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
    summary: "A man settles down in the bathroom with a book and every intention of reading just one page. That’s the joke behind Poop and Learn. The challenge for the writing was to give him a good reason to stay for the next one.",
    overview: "The title makes a promise about time. You can open this book anywhere, spend about a minute with it and close it knowing something you didn’t know when you sat down. It’s a collection of bite-sized facts for the kind of reader who loves a good explanation but rarely sets aside an hour to read a reference book.\n\nWhat makes a fact worth a whole page? Sometimes the surprising part is the explanation behind it. Sometimes it’s the familiar assumption the fact overturns. Each entry gives the reader enough context to understand why a detail is interesting and to tell it to somebody else later without having to reach for the book.\n\nThe bathroom setting gives the collection its sense of humor. The writing can afford to take the reader’s curiosity seriously because the title and cover have already delivered the joke. There’s no penalty for skipping ahead, losing your place or leaving halfway through a chapter. The next page is another way in.",
    outcome: "Poop and Learn has seen strong sales on Amazon and received numerous reader reviews.",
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
    summary: "She built a network marketing business with the man she loves. Now she’s trying to work out whether she can leave him and keep the livelihood they built together. Even on days when she’s sure the relationship is over, there’s a meeting on the calendar that requires them both.",
    overview: "To the people who work with them, the couple are proof of what two people can build together. They know how to share a room, how to pick up a point the other has missed and how to persuade someone else to believe in the future. In private, each betrayal makes that future harder for her to picture.\n\nShe can imagine the conversation that would end the relationship. What she struggles to imagine is the day after. Who will handle their shared responsibilities? How much of her income depends on their ability to keep working side by side? And how much of the life she has earned will everyone assume belonged to him?\n\nThe cruelest moments come when the work goes well. For a few hours, she can still see the partnership she once believed in. Then the meeting ends, the room empties and she has to decide what that feeling is worth. The story stays close to her as she tries to separate loyalty to the business, loyalty to him and the promises she once made to herself.",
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
    summary: "A conversation on a seaside pier feels unusually easy because neither stranger expects to see the other again. As the sky turns pink, they each let something slip that they would usually keep to themselves. The trouble begins when one evening no longer feels like enough.",
    overview: "There’s a particular kind of freedom in talking to someone who knows nobody you know. You can give an honest answer without wondering how it will sound when it gets back to your friends. On a pier at sunset, two strangers find themselves enjoying that freedom a little more than either expected.\n\nAs the light changes, the gaps in their conversation grow comfortable. A question that might ordinarily feel too personal receives a careful answer. A moment that could have ended the encounter becomes an excuse to linger. By the time they have to leave, each knows something about the other that would have taken much longer to admit on a conventional first date.\n\nSeeing each other again means risking the memory of that evening. In daylight, they’ll have to decide whether the ease they felt belonged to the place, the hour or the person beside them. The romance develops through the small choices that follow, especially the moments when it would be simpler to retreat into a familiar version of themselves.",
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
    summary: "On Mother’s Day, a woman loses her son to gun violence. Eleven weeks later, his father dies. She still has a family to care for and a business to run. Alone behind the wheel, she finally has somewhere to be a grieving mother without anyone waiting for her to make a decision.",
    overview: "Driving Solo begins with a loss that changes the meaning of Mother’s Day. Before the narrator can make sense of her son’s death, his father dies too. The two losses are close enough together that the people around her are still responding to the first when she has to find words for the second.\n\nAt work, the habits of leadership are almost automatic. There are questions she can answer, decisions she knows how to make and people who take comfort in seeing her do both. The difficulty comes when that competence persuades others that she must be coping. In the privacy of her car, she can let a memory interrupt her. She can cry, pray or drive in silence without having to explain the change in her face.\n\nAcross five central chapters, the memoir follows her through the practical demands of keeping a business alive and the intensely private work of mourning. Faith, therapy and a change of surroundings each have a place in her account. The drives keep bringing us back to the one place where she can admit how different one day feels from the next.",
    outcome: "The author cried when she read the manuscript. She told me I had captured what she’d been trying to put into words. She recognized her own voice in the account of her son, her grief and the life she was still responsible for keeping together.",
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
    summary: "A day in an ancient city looked very different depending on who controlled your time. Across five chapters, this history follows ordinary routines into questions of work, status and the obligations people owed one another.",
    overview: "Imagine two people passing through the same market. One can spend the morning deciding what to buy. The other has been at work for hours and needs to get back before someone notices the delay. The street is the same, but the people moving through it have very different ideas of what the day allows.\n\nDaily Life in the Ancient World approaches history through questions like these. Who decided when work began? Whose labor made it possible for someone else to enjoy a leisurely afternoon? Which obligations came with belonging to a household or community? The chapters move between the small details of daily routines and the customs that gave those routines their shape.\n\nFor readers coming to ancient history for the first time, the familiarity of an errand or a working day offers a way into a less familiar social world. The further the reader follows an ordinary task, the more visible the differences in status, freedom and opportunity become.",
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
    summary: "A woman raised among humans survives an attack when the shadows heal her. She is the lost heir of Obsidian, a dominion believed to have been destroyed. The prince destined to kill her may be the only person who can teach her how to live with what she has become.",
    overview: "Five dominions have learned to live with the absence of a sixth. When the heir of Obsidian awakens, the ruins of her inheritance offer something she has wanted all her life, a place where she belongs. They also give her enemies a reason to fear what she might do with a throne.\n\nThe Prince of Shadows takes her prisoner. A prophecy has already assigned him a role in her death, yet training her brings him close enough to understand how little control she has over the power that saved her. A forbidden ritual binds their lives together. The stronger she grows, the more deeply the magic corrupts him.\n\nAs she gathers the means to restore Obsidian, her desire for a home becomes harder to separate from her appetite for revenge. Assassins and envoys arrive with different ideas about who should rule. By the time the fight reaches the throne, the question is what kind of queen will emerge from it, and how much of the man bound to her will survive the victory.",
    outcome: "The author is now working on the second book in the series. The outline I developed gave the sequel a starting point in the cost of the first victory, the consequences of the binding and an unresolved claim involving the heir of Bone.",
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
    summary: "A job candidate is weighing what to share before an interview. An established employee is wondering how to start a conversation with a manager they’ve known for years. Both are considering disability disclosure, but the timing, relationships and risks look different.",
    overview: "The Disability Disclosure Playbook begins with a decision people can feel pressured to make before they’ve had time to work out what they want from the conversation. A reader might need a change in how a task is organized, want a colleague to understand an absence or simply be considering how much of their personal life they want to discuss at work.\n\nThe guide takes those concerns one at a time. What would the reader like the other person to understand? Who is in a position to help? Which details feel relevant, and which would they prefer to keep private? The answers can change as a person moves from applying for a role to working in it and taking on new responsibilities.\n\nSomeone facing a conversation tomorrow should be able to open the book at the relevant section and find a way to think it through. Someone still unsure about disclosure can take longer, revisit the same questions and consider what would make the conversation worthwhile for them.",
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
    summary: "Two little girls set out on a snowy afternoon near the Great Lake. There’s a cat to keep track of, familiar neighbors nearby and plenty to explore before their mothers call them home. Then a frost fairy appears with a warning.",
    overview: "The girls know this part of the world well. They know the people who live nearby and the sound of their mothers calling for them. On a winter afternoon, though, snow can make even familiar places look as if they belong in a fairy tale. This time, there really is a fairy.\n\nHer warning gives the friends a problem. They have an afternoon of exploring ahead of them, and now they have to decide what to make of a message from someone they’ve only just met. For a child listening to the story, there’s a pleasure in remembering the warning and wondering when the girls will remember it too.\n\nThe adventure unfolds over four short chapters, with sixteen places for illustrations to carry part of the story. Familiar faces, the cat and the return home give young readers something to recognize as the girls move between the everyday world of their neighborhood and the magic of the Great Lake.",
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
    title: "Written consultation",
    description:
      "Send a short note about your idea, reader and timeline. I reply with focused questions, then agree on scope in a written brief so expectations are clear from day one.",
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
    a: "Six stages: written consultation and brief, research and strategy, outline, sample chapter approval, milestone drafting with revisions, then final editing and delivery. You review and approve at every stage, so there are no surprises at the end.",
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
