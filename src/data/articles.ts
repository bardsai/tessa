export interface Article {
  num:      string;
  slug:     string;
  title:    string;
  desc:     string;
  tag:      string;
  readTime: string;
  body:     string[];
}

export const articles: Article[] = [
  {
    num:  '001',
    slug: 'the-mods-dilemma',
    title: "The Mod's Dilemma: When Your Favorite Project Starts Acting Like a Bag",
    desc:  'On the thin line between community management and unpaid PR work.',
    tag:   'Community',
    readTime: '4 min read',
    body: [
      "There's a moment every moderator knows but nobody talks about. You're three hours into a community call and someone asks — innocently, genuinely — \"so what does the team plan to do about the FUD?\" And you realize you don't actually know. Because nobody told you. Because you're not on the team. You're the person the team pays in Discord perks and early access to field questions they don't want to answer.",
      "That's the dilemma.",
      "Community moderation in web3 occupies a strange space between employee and fan. You have access, inside knowledge, and a title that sounds important. But you're not on the cap table. You're not in the Monday standup. And when things go sideways — when the tokenomics turn out to be interesting at best, when the roadmap quietly shifts — you're the one facing the community.",
      "I've been that person. Multiple times. For projects I genuinely believed in.",
      "The line I've drawn for myself: I moderate communities I'd invest in. I ghostwrite for founders I'd trust with my wallet. The moment I find myself defending decisions I wasn't part of making, and wouldn't have made myself, that's when I write a polite exit message and find something worth my 2am.",
      "Not every project deserves a loyal moderator. Some deserve an honest resignation letter.",
    ],
  },
  {
    num:  '002',
    slug: 'what-ai-agents-actually-do',
    title: "What AI Agents Actually Do When You're Not Looking",
    desc:  'A plain-language breakdown for people tired of being talked down to.',
    tag:   'AI / Education',
    readTime: '5 min read',
    body: [
      "Let me skip the part where I define \"large language model\" and you pretend you didn't already know.",
      "Here's the thing about AI agents that most explainer threads get wrong: they describe what the technology is, not what it's actually doing in your protocol's infrastructure. So let me be specific.",
      "When a DeFi protocol deploys an AI agent, they're usually deploying something that can read on-chain data, parse it into something a language model can reason about, and then — depending on how brave the engineering team is — take actions based on that reasoning. Those actions might be: creating a summary for Discord, flagging unusual wallet activity, or adjusting liquidity parameters.",
      "The \"agent\" part just means it can take a sequence of steps without you holding its hand for each one.",
      "What makes agents actually useful — versus just interesting — is memory and tool access. A model without memory just answers questions. A model with memory can track a conversation, a portfolio, or a protocol's health over time. A model with tools can send messages, place trades, or query APIs.",
      "Most of what gets called \"AI agents\" in web3 right now is a model with one tool and very short memory. Which is fine. That's how every technology starts.",
      "What you should be watching for: multi-agent setups, where agents check each other's work. That's where it gets interesting, and a little terrifying.",
    ],
  },
  {
    num:  '003',
    slug: 'trust-the-process',
    title: 'Why "Trust the Process" Is Doing a Lot of Work in Crypto Twitter',
    desc:  'A short essay on vibes-based investing and the narratives that sustain it.',
    tag:   'Opinion',
    readTime: '3 min read',
    body: [
      "Four words doing the heavy lifting for an entire speculation economy.",
      "\"Trust the process\" is the most efficient piece of narrative technology crypto ever produced. It acknowledges uncertainty, defers accountability, and frames patience as virtue — all in under four syllables. Whoever came up with it deserves a separate NFT collection.",
      "The phrase works because it moves the burden of proof. Instead of the team proving they're building something real, you're the one who needs to prove you have enough patience to see it through. You're not skeptical. You're early and impatient. Two very different things that somehow got confused.",
      "I've ghostwritten enough project communications to know how this happens. It's not always cynical. Sometimes founders genuinely believe in what they're building and don't have the language to explain why the roadmap slipped. \"Trust the process\" becomes a placeholder for a better explanation that hasn't arrived yet.",
      "The tell, if you're looking for one: teams that say \"trust the process\" and then ship something the following week are probably fine. Teams that say it every month without shipping anything are testing how long you'll wait.",
      "Your patience has a price. Make sure someone's actually building the thing you bought it for.",
    ],
  },
  {
    num:  '004',
    slug: 'discord-mod-playbook',
    title: 'The Discord Mod Playbook Nobody Talks About',
    desc:  'What actually happens in the mod-only channel at 2am.',
    tag:   'Operations',
    readTime: '6 min read',
    body: [
      "Nobody publishes this. For obvious reasons. Here it is anyway.",
      "When a protocol is in crisis, Discord is the first place the community goes — and mods are there before founders are awake, before there's an official statement, often before there's even a confirmed situation to have a statement about. Good mods know how to be present without saying anything that will become a screenshot.",
      "Second rule of the mod channel: nothing in the mod channel is private. Act accordingly.",
      "Third, and this one matters: the most important moderator skill is not banning people. It's de-escalation. Anyone can click the hammer. Very few people can turn a thread full of \"rug incoming\" posts into a productive conversation about what the team needs to communicate better. That's the actual job.",
      "The playbook, simplified — Step one: acknowledge the concern, not the conclusion. \"I hear you're worried about X\" is different from \"I understand why you think we're getting rugged.\" Step two: buy time with honesty. \"I don't have information on that yet, I'm checking\" is always better than silence. Step three: loop in the team. Privately. Not in front of the community. Step four: follow up. Even if the update is \"still no update.\" Radio silence reads as confirmation of the worst interpretation.",
      "The projects that survive bad weeks are the ones where the community moderators felt respected enough to stay in the foxhole. Treat them like contractors, and they'll behave like contractors.",
    ],
  },
];
