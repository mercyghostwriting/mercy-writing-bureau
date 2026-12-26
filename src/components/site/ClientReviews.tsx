const reviews = [
  {
    "buyer": "kaykayzwart",
    "country": "United States",
    "quote": "Mercy is a VERY talented writer. She did a lot of research for the area and era of the project and turned up details I had not remembered. I would easily recommended her for complicated project as this one was. Top notch hire her with confidence of a great result",
    "rating": 5,
    "featured": true
  },
  {
    "buyer": "prebam",
    "country": "United Arab Emirates",
    "quote": "Very good work",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "loganscott3",
    "country": "United Kingdom",
    "quote": "amazing experience",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "kaykayzwart",
    "country": "United States",
    "quote": "What can I say? The delivery looks great.! I couldn’t have done a better job myself.",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "james_12648",
    "country": "United States",
    "quote": "Great to work with Mercy I love her attention to details,patience with me and her delivery exceptional Would recommend her expertise",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "amysmithdpro",
    "country": "United Kingdom",
    "quote": "Excellent experience! She understood my vision perfectly and transformed my ideas into clear, engaging writing. Her professionalism, attention to detail, and ability to capture the right tone really stood out. Highly recommend!",
    "rating": 5,
    "featured": true
  },
  {
    "buyer": "andrea_ceee",
    "country": "Sweden",
    "quote": "Mercy did an excellent job refifning my book. The writing feels more engaging, natural and compelling without losing the heart of the story. And the attention to detail? hmmmm It really stood out. She really knows her craft, and I'd gladly work with her again.",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "quin_sharon",
    "country": "United States",
    "quote": "The speedy delivery really stood out to me. Mercy worked efficiently without sacrificing quality, and her communication made the entire experience stress free.",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "stephendells",
    "country": "Australia",
    "quote": "Best ghostwriting expert in the world. Highly recommend!!!",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "deborahortiz_",
    "country": "Switzerland",
    "quote": "The thing I'll remember most about working with Mercy is how quickly she completed everything. She respected my timeline, communicated consistently, and delivered a story that was both engaging and professionally written. I'm extremely happy with the outcome.",
    "rating": 5,
    "featured": false
  },
  {
    "buyer": "stephendells",
    "country": "Australia",
    "quote": "I couldn't believe how fast Mercy worked. She consistently sent updates and delivered the final content earlier than our agreed deadline. The pacing, dialogue, and storytelling were excellent, making the entire experience smooth from start to finish. I 100% recommend her!",
    "rating": 5,
    "featured": true
  }
];

export function ClientReviews({featured=false}:{featured?:boolean}){
 const selected=featured?reviews.filter(r=>r.featured):reviews;
 return <div className={featured?"grid gap-8 lg:grid-cols-3":"grid gap-x-12 gap-y-8 md:grid-cols-2"}>
 {selected.map(({buyer,country,quote,rating})=>(
  <a key={buyer+quote} href="https://www.fiverr.com/s/gvNkg9Y" target="_blank" rel="noopener noreferrer" className="block min-w-0 focus-visible:outline-2 hover:underline underline-offset-4" title="Open the service listing in a new tab">
  <figure className="min-w-0 border-t border-primary/30 pt-5">
   <figcaption className="flex flex-wrap items-center justify-between gap-2">
    <div><strong className="text-sm font-semibold">{buyer}</strong>
     <div className="mt-1 text-sm text-muted-foreground">{country}</div></div>
    <div className="text-right text-primary">
     <span aria-hidden="true" className="tracking-wider">{"★".repeat(rating)}</span>
     <span className="sr-only">{rating} out of 5 stars</span>
     <span className="ml-2" aria-hidden="true">↗</span><span className="sr-only">Open review source in a new tab</span>
    </div>
   </figcaption>
   <blockquote className="mt-5 text-base leading-relaxed">“{quote}”</blockquote>
  </figure></a>
 ))}
 </div>
}