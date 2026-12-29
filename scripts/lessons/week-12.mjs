export default {
  week: 12,
  theme: 'Thinking in probabilities',
  lessons: [
    {
      title: 'Independent events and the gambler\'s fallacy',
      explanation: [
        'Two events are independent when one tells you nothing about the other. A fair coin has no memory: after five heads in a row, the chance of heads on the next toss is still exactly one in two. The same holds for roulette spins and lottery draws.',
        'The gambler\'s fallacy is the feeling that a streak must "even out", that black is "due" after a run of red. It confuses the long-run average, which does settle near 50%, with the next single event, which does not care about the past. The long run evens out by swamping streaks with many more events, not by correcting them.',
        'Be careful in the other direction too: many real-world events are not independent. A basketball player\'s shots, a company\'s quarterly results and the weather on consecutive days can be linked. The first question is always: is there a mechanism that connects one outcome to the next?',
      ],
      example: [
        'At the Monte Carlo casino in 1913, black famously came up 26 times in a row on a roulette wheel. Gamblers reportedly lost fortunes betting on red, convinced it was overdue. Each spin still had the same odds as the first; the wheel had no idea what had happened before.',
      ],
      exercise: { prompt: 'A couple has three daughters and expects their fourth child to be a boy "because it\'s their turn". What is the error?', answer: 'The gambler\'s fallacy. Each birth is essentially independent; the previous three do not make a boy more likely next time.' },
    },
    {
      title: 'Expected value: the average outcome of a bet',
      explanation: [
        'Expected value (EV) is what a choice is worth on average if you could repeat it many times: multiply each possible outcome by its probability and add them up. It turns "should I take this bet?" into arithmetic. A bet with a positive EV makes money on average; a negative-EV bet loses on average, however exciting the best case.',
        'Casinos and lotteries are built on negative EV for players. On an American roulette wheel, a $10 bet on red wins $10 with probability 18/38 and loses $10 with probability 20/38: an expected loss of about 53 cents per bet, a house edge of 5.26%. Any single night can go well; thousands of nights cannot.',
        'EV is not everything. It ignores how painful a loss would be. A bet with positive EV that could wipe you out is still a bad idea, and insurance has negative EV yet is sensible, because it protects against a loss you could not absorb. Use EV for repeatable, affordable decisions, and add "can I survive the worst case?" for the rest.',
      ],
      example: [
        'A $2 lottery ticket offers a jackpot of $100 million with odds around 1 in 292 million, plus small prizes. Even before taxes and shared jackpots, the expected value of the jackpot part is about 34 cents. Most of the $2 is, on average, a donation to the lottery.',
      ],
      exercise: { prompt: 'A game costs $5. You win $20 with probability 1/5, otherwise nothing. What is the expected value of playing?', answer: 'Expected winnings are $20 × 1/5 = $4, minus the $5 cost: an expected loss of $1 per play.' },
    },
    {
      title: 'Base rates and Bayes: the positive test puzzle',
      explanation: [
        'A test can be very accurate and a positive result still be more likely wrong than right. The missing ingredient is the base rate: how common the condition is in the first place. When something is rare, even a small false-positive rate produces more false alarms than true cases.',
        'The easiest way to reason about it is with counts instead of percentages. Imagine 1,000 people, work out how many truly have the condition, how many of those test positive, and how many of the rest test positive by mistake. Then compare the two groups of positives. This is Bayes\' rule without the formula.',
        'The same logic applies far beyond medicine: fraud alerts on a card, plagiarism detectors, security screening, and an AI tool flagging "anomalies" in a dataset. Before trusting a flag, ask how common the real thing is, and how often the system flags things that are fine.',
      ],
      example: [
        'A condition affects 1% of people. A test catches 90% of true cases and wrongly flags 9% of healthy people. Out of 1,000 people: 10 have it, 9 test positive. Of the 990 who do not, about 89 test positive anyway. So about 98 people test positive and only 9 are truly ill: a positive result means roughly a 9% chance of having it, not 90%.',
      ],
      exercise: { prompt: 'A card fraud system flags 1 in 100 transactions, but only 1 in 10,000 is actually fraud. Roughly what share of flagged transactions are real fraud, at most?', answer: 'At most about 1%. Even if it catches every fraud (1 in 10,000), it flags 100 in 10,000, so about 99 of every 100 flags are false alarms.' },
    },
    {
      title: 'The law of large numbers, and why insurance works',
      explanation: [
        'The law of large numbers says that as you repeat a random process many times, the average result gets closer to the expected value. Ten coin tosses can easily give 7 heads; ten thousand will give very close to 50%. Individual outcomes stay unpredictable; averages over many become predictable.',
        'This is the business model of insurers and casinos. An insurer cannot know which house will burn down, but across a million policies it can predict quite accurately how many will, and price premiums to cover that plus costs and a profit. The individual buys certainty; the insurer sells something it can afford because it pools many independent risks.',
        'The law breaks down when risks are not independent. A hurricane or a pandemic hits many policyholders at once, which is why insurers buy reinsurance and why some risks, like floods in parts of the US, end up covered by government programmes. In investing, the same idea explains diversification, and its limit: in a crash, many stocks fall together.',
      ],
      example: [
        'One driver\'s chance of a serious accident this year is impossible to call. But a large insurer with millions of drivers can forecast its total claims for the year within a narrow range, because millions of independent small uncertainties add up to a predictable total.',
      ],
      exercise: { prompt: 'Why is a single earthquake a much bigger problem for an insurer than many separate house fires adding up to the same total?', answer: 'The fires are independent and predictable in aggregate. An earthquake creates many correlated claims at once, which pooling cannot smooth out.' },
    },
    {
      title: 'Statistical significance in plain words',
      explanation: [
        'When a study reports that a result is "statistically significant", it usually means the p-value was below 0.05. The p-value answers a narrow question: if there were truly no effect, how surprising would a result at least this large be, just from chance? A p-value of 0.03 means a result like this would turn up about 3% of the time by luck alone.',
        'It does not mean there is a 97% chance the effect is real, and it says nothing about whether the effect is large enough to matter. With a huge sample, a tiny, useless difference can be "significant"; with a small one, a big, real difference can fail to be.',
        'Run enough tests and some will be significant by chance: at the 5% threshold, about 1 in 20 comparisons of things with no real effect will pass anyway. That is why a single surprising finding, especially one picked from many comparisons, deserves caution until it is repeated.',
      ],
      example: [
        'A college compares retention across 40 student groups and finds that students born in March are retained at a "significantly" higher rate. With 40 comparisons, about two would cross the 5% line by chance alone. Without a plausible reason and a repeat in next year\'s data, the March effect is almost certainly noise.',
      ],
      exercise: { prompt: 'A new teaching method raises average scores from 75.0 to 75.3, and with 50,000 students the result is statistically significant. Should a school adopt it on that basis?', answer: 'Not on significance alone. The result is probably real but tiny; whether 0.3 points is worth the cost and effort is a separate question about practical importance.' },
    },
    {
      title: 'Ranges, not points: confidence intervals and forecasts',
      explanation: [
        'A single number hides uncertainty. "Unemployment will be 4.2%" sounds precise; "between 3.9% and 4.5%" is more honest. A confidence interval gives a range built so that, if the study were repeated many times, the method would capture the true value most of the time, typically 95% of the time.',
        'The width of the range is information. A poll showing a candidate at 48% plus or minus 2 points is much more useful than one at 48% plus or minus 7. When two ranges overlap heavily, the honest conclusion is that the data cannot tell the two apart, whatever the headline numbers say.',
        'Good forecasters and analysts speak in ranges and probabilities: "a 70% chance of rain", "revenue between $4.1 and $4.4 million". It feels less decisive, but it lets people plan for the bad end as well as the middle, and it makes it possible to check later whether the forecaster was any good.',
      ],
      example: [
        'Two schools report average satisfaction scores of 4.1 and 4.3 out of 5 from small surveys, with 95% intervals of 3.8–4.4 and 4.0–4.6. The intervals overlap almost entirely. Ranking the second school "better" on this data would be reading noise as a difference.',
      ],
      exercise: { prompt: 'Poll A: 52% ± 2. Poll B: 52% ± 6. Both measure the same candidate. Which tells you more, and why?', answer: 'Poll A. Its range (50–54%) is much narrower than Poll B\'s (46–58%), so it pins the true value down far more precisely.' },
    },
    {
      title: 'Calibration: how good forecasters think',
      explanation: [
        'A forecaster is well calibrated when the things they call 70% likely happen about 70% of the time. Calibration is checkable: collect many forecasts, group them by stated probability, and compare with what happened. Most people are overconfident; the things they are "90% sure" of happen far less than 90% of the time.',
        'Research led by Philip Tetlock, including the Good Judgment Project, found that some ordinary volunteers, the "superforecasters", predicted world events better than many experts. Their habits were learnable: break a question into smaller parts, start from base rates ("how often does this kind of thing happen?"), update in small steps as news arrives, and keep score.',
        'You can apply this to everyday work. Instead of "the report will be done Friday", say "80% by Friday, almost certainly by Tuesday". Write down a few predictions with probabilities, check them later, and notice whether your 90%s really come true nine times in ten.',
      ],
      example: [
        'Asked whether a new rule will pass, a pundit says "definitely". A careful forecaster says: similar bills passed about 30% of the time; this one has unusual support, so 45%. After a key committee vote goes its way, 60%. The second approach can be wrong, but it can be measured and improved.',
      ],
      exercise: { prompt: 'Over a year, of all the events you rated "90% likely", only 70% happened. What does that say about your forecasting?', answer: 'You are overconfident: your stated certainty is higher than your track record justifies, so those forecasts should be closer to 70%.' },
    },
  ],
};
