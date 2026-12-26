import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { benefits } from "@/data/content";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "Meet Mercy Matthew Oyedele | Mercy Writes" },
      {
        name: "description",
        content:
          "Meet Mercy Matthew Oyedele, the ghostwriter and editor behind Mercy Writes. Learn how I shape ideas and preserve each author’s voice.",
      },
      { property: "og:title", content: "About the Ghostwriter" },
      {
        property: "og:description",
        content:
          "How I develop ideas, capture your voice, and deliver publishing-ready manuscripts across fiction and nonfiction.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <div className="mx-auto max-w-6xl">
          <section className="grid items-center md:grid-cols-2">
            <div className="px-6 py-10 lg:px-12">
              <p className="eyebrow">Founder · Mercy Writes</p>
              <h1 className="font-display text-5xl lg:text-7xl mt-5">Meet Mercy</h1>
              <div className="about-bio space-y-5 mt-7">
                <p>When someone tells me they have a book in them, I like to ask which part they’ve already told a friend. Often, that’s where I first hear the voice the book needs.</p>
<p>I’m Mercy Matthew Oyedele, the ghostwriter, editor and founder behind Mercy Writes. Over seven years of writing and editing, I’ve worked with people who arrived with a single memory, a folder of recordings or a manuscript they’d been revising for years.</p>
<p>If we work together, I’m the person who will read those pages, ask you questions and write the chapters. I want you to know a little about me before you decide how much of yourself you’re comfortable sharing.</p>
              </div>
              <div className="editorial-actions">
                <Link to="/contact" className="bureau-button inline-flex">Discuss your book ↗</Link>
                <Link to="/portfolio" className="editorial-link">Explore my work</Link>
              </div>
            </div>
            <img src="/mercy-ivory.webp" width={1000} height={1423} fetchPriority="high"
              alt="Mercy Matthew Oyedele in burgundy glasses and a white turtleneck"
              className="block w-full h-auto object-contain" />
          </section>
          <div className="px-6 lg:px-12">
          <div className="folio-copy py-10">
            <h2>The part you almost leave out</h2>
<p>Imagine you’re telling me about the morning you left home. You’ve given me the year, the town, how old you were and why you had to go. We’re about to move on when you remember that your mother got up early to iron the dress you were travelling in. You laugh a little as you tell me this because she’d spent the better part of the week trying to persuade you to stay.</p>
<p>I’d want to spend a little longer with that memory.</p>
<p>Did she usually iron your clothes? Were you speaking to each other that morning? Did you understand then what it meant for her to get up and do that for you, or is it something you’ve only begun to understand as you’ve grown older?</p>
<p>Those questions could take the chapter in several directions. Perhaps ironing was the way your mother apologised. Perhaps she still believed you were making a terrible mistake and wanted you to look presentable while you made it. Perhaps you have no idea what she was thinking. I have a particular affection for that last answer. It gives us permission to write a mother whose daughter is still trying to understand her.</p>
<p>That’s the part of ghostwriting I love most. A detail you nearly pass over can change the way a reader understands an entire relationship. My job is to notice it, ask about it and give you room to tell me I’ve read it all wrong.</p>

<h2>How I learn to write like you</h2>
<p>I pay close attention to the difference between the way people write when they think they’re supposed to sound like an author and the way they speak when they’re absorbed in a story. You might send me a carefully written account of an argument, then add a voice note to explain why it still makes you laugh. There’s a good chance the opening line of the chapter is somewhere in that voice note.</p>
<p>As I go through your material, I keep track of the expressions you come back to, the sort of thing you find funny and how much you prefer to leave unsaid. I listen for changes in rhythm, too. Someone who takes their time describing a childhood neighbourhood may become very matter of fact when they talk about the day they lost someone. I’m careful with that change. There are times when adding a paragraph about how much something hurt would take away the force of what you’ve already said.</p>
<p>Early in a project, I like to give you a short passage to read aloud. If you stumble over a sentence, I want to know where. If you’d never call your father “Dad”, I need to know what you called him. And if you find yourself putting the pages down to tell me how it really happened, I’m listening. That’s often the most useful part of our first revision.</p>

<h2>Writing about people you still love</h2>
<p>One of the hardest things about writing a memoir is knowing that someone you love may one day read it. You can be grateful for the sacrifices a person made for you and still be hurt by something they did. It can take years to feel comfortable admitting both, even to yourself. I won’t ask you to settle that conflict neatly by the end of a chapter.</p>
<p>Before we begin, we can decide which names to change, which experiences are private and which parts of the story you’re still unsure about including. You can answer my questions in writing or send voice notes when the words come more easily that way. If there’s something I need to understand as your writer that you don’t want in the manuscript, you can tell me that explicitly.</p>
<p>I also take care with what memory can and can’t give us. We might have a letter that establishes the date, two relatives who remember the afternoon differently and a very clear recollection of how you felt walking out of the room. We can write honestly from what you remember without inventing a conversation to make the scene feel complete.</p>
<a href="/service/memoir">Explore memoir writing →</a>

<h2>What I bring to fiction and nonfiction</h2>
<p>When I’m working on a novel, I’m always curious about what a character stands to lose by getting exactly what they want. In a fantasy series, for instance, I want to know who helped the heroine claim her throne and what she promised them in return. The coronation might close the first book. The moment an old ally arrives to collect on that promise could open the second.</p>
<p>That’s why I spend time on the outline before drafting a long novel. I follow decisions through to their consequences, check what each character knows at each point and look for the scenes where a reader’s loyalties might shift. When a middle chapter feels slow, I’ll look back at the choice that brought us there before I suggest adding another twist.</p>
<p>With a business book, I’m interested in the judgement you’ve developed through experience. Say you’re teaching a reader how to decide whether to accept a lucrative contract. I’d ask you to tell me about a time you turned one down. What did you see in the figures? Which question did you ask that a less experienced person might have missed? Walking a reader through that decision gives them something they can use when an offer lands on their own desk.</p>
<Link to="/portfolio">See how I’ve approached different books →</Link>

<h2>What it’s like to work with me</h2>
<p>I founded The Writing Bureau and now work under my personal brand, Mercy Writes. I’m also part of <a href="https://theintercontinentalatelier.org/" target="_blank" rel="noopener noreferrer">Intercontinental Atelier</a>. When you contact me here, you’ll hear from me directly.</p>
<p>Our first exchange is usually about what you have, who you hope will read the book and where you feel stuck. Sometimes an author asks me to rewrite an entire manuscript when the real difficulty is that the story begins six chapters in. If I think you can keep more of your own writing than you expected, I’ll tell you which pages I’d keep and why.</p>
<p>Once we agree on the work, I’ll set out what you’ll receive, what it will cost and when you’ll have pages to review. As the manuscript grows, I keep track of decisions we’ve made together. If you change your mind about the ending halfway through, I’ll go back through the earlier chapters with you to see what needs to change for that ending to feel earned.</p>
<p>My favourite moment comes when an author stops reading a draft as someone checking my work and starts remembering something else they want to tell me. It means the book is beginning to feel like theirs. That’s the feeling I want you to have when you see your name on the cover.</p>
<p>If you’ve been waiting until you can explain the whole book before getting in touch, you can start with the part you’ve already told a friend. I’d love to hear it.</p>
<Link to="/contact">Tell me about your book →</Link>
          </div>
          </div>
          <div className="mx-6 mb-16 border-t border-border pt-14">
            <h2 className="font-display text-3xl">What you can expect</h2>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 border-b border-border pb-4 text-sm leading-relaxed"
                >
                  <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
