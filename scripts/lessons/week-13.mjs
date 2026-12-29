export default {
  week: 13,
  theme: 'The psychology of money decisions',
  lessons: [
    {
      title: 'Loss aversion: why losing hurts twice as much',
      explanation: [
        'Psychologists Daniel Kahneman and Amos Tversky showed that people do not weigh gains and losses equally. Losing $100 feels considerably worse than winning $100 feels good; in their experiments, losses weighed roughly twice as much. Most people refuse a coin flip that wins $120 or loses $100, even though it is a good bet.',
        'In investing, loss aversion shows up as holding losing stocks too long, hoping to "get back to even", while selling winners too early to lock in the pleasant feeling of a gain. Researchers call this the disposition effect, and it tends to cost investors money: the losers they keep often keep losing.',
        'It also explains why people check their portfolio and feel worse than the numbers justify. Looking daily means seeing many small losses, each painful; looking yearly smooths them into one, usually positive, number. Checking less often is a legitimate way to make better decisions, not just to feel better.',
      ],
      example: [
        'You bought a stock at $50; it is now $35. You would never buy it today at $35 based on what you know, yet you hold it because selling would "make the loss real". The loss is already real. The only question that matters is whether this is the best place for the money now.',
      ],
      exercise: { prompt: 'Would you accept a coin flip: heads you win $150, tails you lose $100? What does the expected value say, and why do many people still refuse?', answer: 'The expected value is +$25, so it is a good bet. Many refuse because losses feel about twice as strong as equal gains, so the $100 loss looms larger than the $150 win.' },
    },
    {
      title: 'Anchoring: the first number wins',
      explanation: [
        'An anchor is a number that sticks and pulls later judgements towards it, even when it is irrelevant. In a famous 1974 experiment by Tversky and Kahneman, people watched a wheel of fortune land on 10 or on 65, then estimated the percentage of African countries in the United Nations. Those who saw 65 gave much higher estimates than those who saw 10.',
        'Anchors are everywhere in money decisions. A "was $200, now $120" tag makes $120 feel cheap. The first offer in a salary or price negotiation frames everything after it. Investors anchor on the price they paid for a stock or on its all-time high, neither of which says anything about what it is worth today.',
        'Defences: before you see a number, form your own estimate; ask "if I had never seen that figure, what would I think?"; and in negotiations, consider making the first offer yourself, with a reasoned justification, so the anchor is yours.',
      ],
      example: [
        'A house is listed at $1.2 million. Buyers who visit argue about whether $1.1 million or $1.15 million is fair. Hardly anyone asks whether the house is worth $900,000, because the list price has already set the range of the conversation.',
      ],
      exercise: { prompt: 'A stock fell from an all-time high of $120 to $60, and a friend says it is "cheap at half price". What is wrong with the reasoning?', answer: 'It anchors on the old high. The $120 says nothing about current value; the business may have changed. Cheap or not depends on its prospects at $60.' },
    },
    {
      title: 'Sunk costs: money already spent should not steer you',
      explanation: [
        'A sunk cost is money, time or effort that is already spent and cannot be recovered. Rationally, it should not affect what you do next, because it is gone whichever way you choose. Only future costs and benefits differ between your options.',
        'In practice, people find it very hard to walk away from what they have invested: finishing a bad film because they paid for the ticket, pouring money into repairing a car that should be replaced, continuing a project because so much has already gone into it. The British-French Concorde airliner, kept going for years despite clear losses, gave the bias a nickname: the Concorde fallacy.',
        'The test is to imagine starting fresh: "If I had not already spent anything, would I choose this now, at the remaining cost?" If the answer is no, the money already spent is not a reason to continue. Organisations struggle with this even more than individuals, because stopping means someone admitting a mistake.',
      ],
      example: [
        'A department has spent $400,000 on a custom reporting system that still does not work. Finishing it would cost another $200,000; buying a working off-the-shelf tool would cost $80,000. The $400,000 is gone either way. Comparing only what is left, $200,000 against $80,000, makes the choice obvious, even if it is painful.',
      ],
      exercise: { prompt: 'You paid $80 for a concert ticket. On the night you feel ill and would rather stay home. Should the $80 influence your decision?', answer: 'No. The $80 is spent whether you go or not. The only question is whether going tonight would be better than staying home.' },
    },
    {
      title: 'Confirmation bias: seeing what we already believe',
      explanation: [
        'Confirmation bias is the tendency to look for, notice and remember information that supports what we already think, and to dismiss what contradicts it. It is not stupidity; it is how attention works. Once you hold a view, evidence for it feels obviously relevant and evidence against it feels like noise.',
        'Investors who own a stock read the bullish articles and skim past the warnings. Managers who championed a programme see its successes and explain away its failures. Search engines and social feeds make it worse, because they learn what you click and show you more of it.',
        'The best defence is to deliberately seek the opposite case. Before a decision, write down what evidence would change your mind, then go looking for it. This app\'s stock card includes a counterargument and the facts that would prove the pick wrong for exactly this reason: the case against should be as easy to see as the case for.',
      ],
      example: [
        'Convinced that a new tutoring programme works, an administrator shares the three students whose grades rose sharply. The forty whose grades did not change, and the comparison with students who never attended, never come up. Each story is true; the picture is not.',
      ],
      exercise: { prompt: 'Name one practical step that counters confirmation bias before an important decision.', answer: 'Write down in advance what evidence would change your mind and actively look for it, or ask someone to argue the opposite case.' },
    },
    {
      title: 'Availability and recency: vivid beats frequent',
      explanation: [
        'We judge how likely something is by how easily examples come to mind. That shortcut, the availability heuristic, works reasonably well until something vivid, recent or heavily covered distorts it. Plane crashes, shark attacks and dramatic crimes feel more common than they are because they are memorable and widely reported.',
        'Recency bias is its close cousin: giving too much weight to what just happened. After a strong year, investors expect more of the same and pile in; after a crash, they expect further falls and stay out, often just before a recovery. Markets themselves are not immune, which is part of why booms and busts overshoot.',
        'The defence is to ask for the base rate: how often does this happen, over a long period, across many cases? A chart covering 50 years instead of 5, or a statistic instead of a story, usually restores proportion.',
      ],
      example: [
        'After weeks of news coverage of a single plane accident, some travellers choose to drive a long distance instead of flying. Per mile travelled, driving is far more dangerous than commercial flying, so the vivid story led them to the riskier option.',
      ],
      exercise: { prompt: 'After two years of strong stock market returns, a friend wants to put all their savings in because "it only goes up". Which bias is this, and what question would help?', answer: 'Recency bias. Ask what has happened over long periods, including the years when markets fell 20–50%, and whether they could hold through such a fall.' },
    },
    {
      title: 'Overconfidence and hindsight: "I knew it all along"',
      explanation: [
        'Most people rate themselves above average at driving, judging character and, of course, picking investments. Overconfidence leads to trading too often, concentrating money in a few ideas, and underestimating how long projects will take. Studies of individual brokerage accounts have found that the most active traders tend to earn the lowest returns, largely because of costs and poor timing.',
        'Hindsight bias makes it worse. After an event, it feels as if we saw it coming: the crash was "obvious", the election result "predictable". Because our memory quietly rewrites what we believed before, we learn the wrong lesson, that the world is more predictable than it is, and become more confident next time.',
        'A simple fix is to write predictions down before the outcome is known, with a probability, and check them later. It is humbling, and that is the point. Keeping a decision journal ("what I decided, why, what I expected") separates good decisions with bad luck from bad decisions with good luck.',
      ],
      example: [
        'In early 2020, hardly anyone forecast that a virus would close the world\'s economies within weeks. By mid-2020, many commentators described the market crash as something they had seen coming. Their earlier written forecasts usually told a different story.',
      ],
      exercise: { prompt: 'Why can a good decision lead to a bad outcome, and why does that matter for learning?', answer: 'Because outcomes involve luck. Judging decisions only by outcomes teaches the wrong lessons; a decision should be judged on what was known and reasoned at the time.' },
    },
    {
      title: 'Framing, defaults and nudges',
      explanation: [
        'The same choice described differently gets different answers. Told that a surgery has a 90% survival rate, people are far more willing than when told it has a 10% mortality rate, though the facts are identical. "95% fat-free" sells better than "5% fat". This is framing, and it works on experts as well as everyone else.',
        'Defaults are the most powerful frame: whatever happens if you do nothing. When companies switched to enrolling new employees in their 401(k) automatically, with the option to leave, participation jumped. One well-known study by Brigitte Madrian and Dennis Shea found it rose from 37% to 86% of new hires. Countries where organ donation is the default have far higher consent rates than those where you must opt in.',
        'Richard Thaler and Cass Sunstein called this kind of design a "nudge": shaping choices without removing any. You can nudge yourself: automate savings so the default is to save, delete shopping apps so the default is not to buy, put the fruit in front of the biscuits. Designing the default is often easier than relying on willpower.',
      ],
      example: [
        'Two companies offer the same retirement plan. One asks new employees to fill in a form to join; the other enrols everyone automatically and lets them leave with a form. Years later the second company\'s staff have far more saved, though nobody was forced and the plan is identical.',
      ],
      exercise: { prompt: 'Name one default you could change in your own life to make a good habit automatic.', answer: 'Any reasonable answer, for example: an automatic transfer to savings on payday, automatic 401(k) contribution increases, or keeping a water bottle on your desk instead of buying drinks.' },
    },
  ],
};
