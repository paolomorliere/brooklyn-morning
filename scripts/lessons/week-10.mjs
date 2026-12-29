export default {
  week: 10,
  theme: 'Personal investing foundations',
  lessons: [
    {
      title: 'Compound growth and the rule of 72',
      explanation: [
        'Compounding means earning returns on your past returns. In year one, $1,000 growing at 7% becomes $1,070. In year two the 7% applies to $1,070, not $1,000, so you earn $74.90 instead of $70. The difference looks trivial at first and becomes enormous over decades, because the base keeps growing.',
        'The rule of 72 is a quick way to feel it: divide 72 by the annual rate to get roughly how many years it takes to double. At 7%, about 10 years; at 4%, about 18; at 10%, about 7. It works for costs too. Inflation of 3% halves the buying power of cash in about 24 years, and a fee of 1% a year quietly takes a large slice of a long-term investment.',
        'The biggest input is time, not brilliance. Someone who invests steadily from 25 to 35 and then stops can end up with more at 65 than someone who starts at 35 and invests every year until 65, at the same return, because the early money has three extra decades to compound.',
      ],
      example: [
        '$10,000 at 7% a year: about $20,000 after 10 years, $39,000 after 20, $76,000 after 30 and $150,000 after 40. The last decade alone adds about $74,000, more than the first three decades combined (about $66,000), with no new money put in. That is what "time in the market" means.',
      ],
      exercise: { prompt: 'Using the rule of 72, roughly how long does it take money to double at 6% a year? And at 9%?', answer: 'About 12 years at 6% (72 / 6) and about 8 years at 9% (72 / 9).' },
    },
    {
      title: 'Index funds versus picking stocks',
      explanation: [
        'An index fund simply owns everything in an index, such as the S&P 500, in proportion to its size. It does not try to pick winners, so it needs no team of analysts and can charge very little: often well under 0.1% a year. An actively managed fund pays people to choose stocks, and charges more for it.',
        'The evidence is lopsided. S&P\'s long-running SPIVA reports compare active funds with their benchmark index, and over periods of ten years or more a large majority of US large-company funds trail the index after fees. Some managers do beat it, but it is very hard to know in advance which ones, and last decade\'s winners are often not the next decade\'s.',
        'The reason is arithmetic more than incompetence. Before costs, all investors together own the market, so their average return is the market\'s return. After costs, the average active dollar must do worse than the average passive dollar, by roughly the difference in fees. Low cost is one of the few things an investor fully controls.',
      ],
      example: [
        'Two funds both earn 7% a year before costs. One charges 0.05%, the other 1%. After 30 years, $10,000 grows to about $75,000 in the first and about $57,000 in the second. The fund manager\'s fee took about $18,000, almost twice the original investment.',
      ],
      exercise: { prompt: 'Why must the average actively managed dollar trail the average index-fund dollar over time?', answer: 'Together, all investors own the market, so before costs they earn the market\'s return on average. Active investors pay higher costs, so after costs their average must be lower.' },
    },
    {
      title: 'Retirement accounts: 401(k), IRA, Roth or traditional',
      explanation: [
        'Retirement accounts are ordinary investments inside a tax wrapper. A 401(k) (403(b) at many non-profits and colleges) is offered through an employer and taken straight from your paycheck. An IRA is one you open yourself at a brokerage. Each has yearly contribution limits set by the IRS, which change most years, so check the current figures rather than remembering old ones.',
        'The main choice is when you pay tax. Traditional contributions are made before tax (or are deductible), grow untaxed, and are taxed as income when you withdraw in retirement. Roth contributions are made after tax, and qualified withdrawals in retirement, growth included, are tax-free. Roughly: Roth tends to suit people who expect a higher tax rate later than now; traditional the reverse.',
        'Many employers match part of what you put into a 401(k), for example 50 cents per dollar up to 6% of salary. That match is an immediate, guaranteed return, which is why it is usually the first thing people are told not to leave on the table. Money taken out before age 59½ generally faces tax plus a 10% penalty, with some exceptions, so these accounts are for the long term. This is general education, not advice for your situation.',
      ],
      example: [
        'An employee earning $70,000 puts 6% ($4,200) into her 401(k), and her employer matches half: $2,100 more. Before any market return, her $4,200 has already become $6,300, a 50% gain. Skipping the match to keep the cash means turning down that money every year.',
      ],
      exercise: { prompt: 'In one sentence each: when is tax paid on a traditional account, and when on a Roth?', answer: 'Traditional: no tax going in, taxed when withdrawn. Roth: taxed going in, qualified withdrawals (including growth) are tax-free.' },
    },
    {
      title: 'An order of operations: cushion, expensive debt, then investing',
      explanation: [
        'Investing works best on a stable base. A common sequence, described by most personal finance educators in some form, goes: keep a small cash buffer; capture any employer match; pay off high-interest debt; build a fuller emergency fund; then invest more for the long term. The logic is about guaranteed returns and avoiding forced selling.',
        'Paying off a credit card charging 24% is a guaranteed 24% return, far better than any reasonable expectation from stocks. An emergency fund (often described as three to six months of essential expenses) earns little, but it stops a car repair or a job loss from forcing you to sell investments at a bad moment or borrow on a card.',
        'Low-interest debt, like a fixed-rate mortgage at 3%, is a different case: the guaranteed return from paying it off early is modest, and many people reasonably invest instead. The point of the order is not a rule but a way of asking, for each spare dollar, "what is the best guaranteed or expected return for this money, and what risk am I taking?"',
      ],
      example: [
        'Someone has $5,000 spare, a $4,000 credit card balance at 22%, and no savings. Investing the $5,000 in stocks might earn 7% in a good year. Paying the card earns a certain 22%, and keeping $1,000 aside means the next surprise bill does not go straight back on the card.',
      ],
      exercise: { prompt: 'Why is paying off a 24% credit card usually better than investing the same money in the stock market?', answer: 'Paying it off is a guaranteed 24% return. Stocks have a much lower expected return, around high single digits a year over the long run, and no guarantee.' },
    },
    {
      title: 'Credit scores and the real cost of debt',
      explanation: [
        'A credit score (the common FICO version runs from 300 to 850) is a lender\'s estimate of how likely you are to repay. FICO says the biggest factors are payment history (paying on time, every time) and amounts owed, especially credit utilisation: how much of your available card limits you are using. Keeping balances well below limits helps; a single missed payment can hurt for years.',
        'The interest rate on a loan is quoted as an APR, the yearly cost. Credit cards often charge 20% or more, which is why carrying a balance is so expensive. Minimum payments are designed to keep you paying for a long time: on a large balance, paying only the minimum can take many years and cost more in interest than the original purchase.',
        'A better score lowers the rate you are offered on a car loan or mortgage, and on a mortgage a difference of even one percentage point adds up to tens of thousands of dollars over 30 years. Checking your own credit report does not lower your score, and US law entitles you to free reports from the three bureaus.',
      ],
      example: [
        'Two people have cards with $10,000 limits. One carries a $9,000 balance (90% utilisation), the other $1,000 (10%). Even if both pay on time, the second will typically have the better score, because using most of your available credit looks riskier to lenders.',
      ],
      exercise: { prompt: 'Name the two factors FICO describes as the most important in a credit score.', answer: 'Payment history (paying on time) and amounts owed, especially how much of your available credit you are using.' },
    },
    {
      title: 'Cash, inflation, and where safe money lives',
      explanation: [
        'Money you will need soon, or cannot afford to see fall, does not belong in stocks: they can drop 30% or more in a bad year. But cash in a checking account paying close to nothing loses buying power to inflation every year. The goal for short-term money is safety and access first, a fair interest rate second.',
        'Common homes for safe money: high-yield savings accounts at online banks, which have paid several times the rate of a typical big-bank savings account; money market funds at brokerages; and US Treasury bills, short-term loans to the federal government. Bank deposits are protected by FDIC insurance up to $250,000 per depositor, per insured bank, per ownership category.',
        'Rates on all of these follow the Federal Reserve. When the Fed raises its rate, savings rates and T-bill yields rise within weeks; when it cuts, they fall. Locking money in a certificate of deposit (CD) fixes the rate for a set term in exchange for giving up access, which can be worth it when rates are expected to fall.',
      ],
      example: [
        'An emergency fund of $15,000 earning 0.01% in a checking account earns $1.50 a year. In a high-yield account paying 4%, it would earn about $600, with the same FDIC protection, and still be available within a day or two.',
      ],
      exercise: { prompt: 'Why is the stock market a poor place for money you need for a house deposit next year?', answer: 'Stocks can fall sharply in any single year, so the money might be worth much less exactly when you need it. Short-term money needs safety and access, not growth.' },
    },
    {
      title: 'Behaviour: steady investing, rebalancing, and staying in',
      explanation: [
        'The biggest risk for most investors is their own reaction to the market. People tend to buy after prices have risen and sell after they have fallen, which locks in losses and misses the recovery. Studies of fund investors repeatedly find that the average investor earns less than the funds they own, because of badly timed buying and selling.',
        'Two simple habits help. Dollar-cost averaging means investing a fixed amount on a schedule, say every paycheck, whatever the market is doing. You automatically buy more shares when prices are low and fewer when they are high, and you stop trying to guess the right moment. Rebalancing means returning to your chosen mix, say 70% stocks and 30% bonds, once a year, which quietly sells what has risen and buys what has fallen.',
        'Missing a handful of the market\'s best days does lasting damage, and the best days tend to come close to the worst, in the middle of panics. Nobody reliably gets out before the falls and back in before the rebounds. A plan written down in calm times, and an automatic contribution, beat willpower in a crisis.',
      ],
      example: [
        'In March 2020 the S&P 500 fell about a third in a few weeks as the pandemic hit. Someone who sold near the bottom and waited for things to "settle" watched the index recover to its previous high by that August. Someone who kept their monthly contribution going bought shares at the lowest prices of the decade.',
      ],
      exercise: { prompt: 'You have a 70% stocks / 30% bonds plan. After a strong year you are at 80/20. What does rebalancing tell you to do?', answer: 'Sell some stocks and buy bonds to get back to 70/30. In effect you take some profit from what rose and buy what lagged.' },
    },
  ],
};
