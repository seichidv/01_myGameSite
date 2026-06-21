export const posts = [
  {
    slug: "make-room-for-growth",
    title: "Make Room For Growth",
    date: "5/28/19",
    icon: "Lamp",
    tone: "sand",
    image: "studio-desk-lamp.jpg",
    excerpt:
      "Why the best mechanics are often the ones we cut, and what that teaches us about designing with restraint.",
    paragraphs: [
      "Every prototype starts crowded. Extra rules, extra components, extra ways to win — it feels generous, but it rarely feels good at the table. Growth in design usually means subtraction before addition: clearing space so the mechanics that matter can breathe.",
      "We test this the hard way, by playing the same build dozens of times and watching where attention drifts. The fix is almost never a new rule. It's removing the one that's quietly competing for the player's focus.",
      "A cleaner system isn't a simpler one — it's a system where every piece earns its place. That's the standard we hold every release to before it ever reaches a shelf.",
    ],
  },
  {
    slug: "turn-intention-into-action",
    title: "Turn Intention Into Action",
    date: "5/28/19",
    icon: "NotebookPen",
    tone: "stone",
    image: "studio-notebook.jpg",
    excerpt:
      "Inside the playtesting ritual that turns a rough idea into a rule set worth printing.",
    paragraphs: [
      "An idea on paper and a rule that survives contact with real players are two very different things. The gap between them closes one playtest at a time, with notes that are honest about what didn't land.",
      "We set a simple bar for every session: did the table lean in? Confusion is data, frustration is data, the long pause before someone makes a move is data. None of it is failure — it's the material we shape the next draft from.",
      "Momentum comes from showing up to the table again and again, not from waiting for the rules to feel finished. They rarely do, right up until the moment they're right.",
    ],
  },
  {
    slug: "small-steps-create-big-shifts",
    title: "Small Steps Create Big Shifts",
    date: "5/28/19",
    icon: "Boxes",
    tone: "ink",
    image: "studio-components.jpg",
    excerpt:
      "How a single component swap — a token, a card, a single line of rules text — can change the entire feel of a game.",
    paragraphs: [
      "Designers tend to reach for big changes when a game isn't working: new phases, new win conditions, an entirely new theme. Often the real fix is smaller than that, and easy to miss because it looks too minor to matter.",
      "We've watched a single token change how an entire table reads the board. We've watched one re-worded rule remove an hour of rules-lawyering. Precision beats overhaul more often than we expected when we started.",
      "That's the discipline behind every release: protect the small decisions as carefully as the big ones, because players feel both.",
    ],
  },
  {
    slug: "redefine-success",
    title: "Redefine Success",
    date: "5/28/19",
    icon: "Flower2",
    tone: "sand",
    image: "studio-still-life.jpg",
    excerpt:
      "A finished game isn't the one with the most content — it's the one players keep returning to the table for.",
    paragraphs: [
      "It's tempting to measure a release by how much it contains: expansions, modes, miniatures, hours of content. None of that matters if the core loop doesn't earn a second sitting.",
      "We measure success by replay, not by inventory. A box that gets pulled off the shelf again next weekend has done its job in a way that a longer rulebook never will.",
      "That standard shapes everything upstream — what we cut, what we keep, and what we're willing to spend another six months refining before it ships.",
    ],
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
