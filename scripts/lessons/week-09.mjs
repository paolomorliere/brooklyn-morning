export default {
  week: 9,
  theme: 'The stock market, level three: reading a company',
  lessons: [
    {
      title: 'The income statement: from revenue to profit',
      explanation: [
        'The income statement answers one question: over a period (a quarter or a year), did the company make money? It starts at the top with revenue, everything customers paid, and subtracts costs in layers until it reaches net income at the bottom. That is why people call revenue the "top line" and profit the "bottom line".',
        'The layers matter more than the final number. Revenue minus the direct cost of making what was sold gives gross profit. Subtract the costs of running the business (salaries, rent, marketing, research) and you get operating income: what the business itself earns. Then come interest on debt and taxes, and what is left is net income. Divide net income by the number of shares and you get earnings per share (EPS), the figure in most headlines.',
        'Operating income is often the most honest line, because it shows the business before financing choices and one-off items. A company can lift net income by selling a building or cutting its tax bill; it is much harder to fake a rising operating income year after year.',
      ],
      example: [
        'A coffee chain sells $100 million of drinks. Beans, milk, cups and store staff cost $60 million, leaving $40 million gross profit. Head office, advertising and rent cost $25 million, so operating income is $15 million. After $3 million of interest and $3 million of tax, net income is $9 million. With 10 million shares, EPS is $0.90.',
      ],
      exercise: { prompt: 'Two companies both report $10 million of net income. One got there with $12 million of operating income; the other with $4 million of operating income plus a $6 million gain from selling a factory. Which result is more repeatable?', answer: 'The first. Its profit comes from the business itself. The second depends on a one-off sale that will not happen again next year.' },
    },
    {
      title: 'The balance sheet: what a company owns and owes',
      explanation: [
        'Where the income statement covers a period, the balance sheet is a snapshot of one day. It lists assets (what the company owns: cash, inventory, money customers owe it, buildings, equipment) and liabilities (what it owes: bills to suppliers, debt, wages due). The difference is shareholders\' equity, the owners\' stake on paper. It always balances: assets equal liabilities plus equity.',
        'Two questions matter most to a reader. First, can the company pay its near-term bills? Compare current assets (cash and things that become cash within a year) with current liabilities (bills due within a year). Second, how much debt does it carry? Debt is not bad in itself, but interest must be paid in good years and bad, and too much of it turns a weak year into a crisis.',
        'Book value (equity) is an accounting figure, not a market price. A software company\'s most valuable assets, its code, brand and people, barely appear on the balance sheet, so its book value looks tiny next to its stock market value. A bank or a steel maker, whose assets are mostly money or machines, is closer to its book value.',
      ],
      example: [
        'A furniture retailer holds $50 million in cash and inventory and owes $20 million to suppliers within the year: comfortable. A second retailer has the same $50 million but $45 million due within the year and a large loan to refinance. If sales slow, the second one has very little room to manoeuvre, even if both reported the same profit.',
      ],
      exercise: { prompt: 'A company\'s total assets are $800 million and its total liabilities are $600 million. What is its shareholders\' equity, and does that tell you what the company is worth on the stock market?', answer: '$200 million. No: that is book value. The market value depends on what investors expect the company to earn, and can be far above or below book value.' },
    },
    {
      title: 'The cash flow statement, and why cash beats earnings',
      explanation: [
        'Profit and cash are not the same thing. Accounting records a sale when it happens, even if the customer pays in 90 days, and spreads the cost of a new machine over its useful life instead of counting it all on the day it was bought. The cash flow statement strips that away and shows the actual money that came in and went out.',
        'It has three parts. Operating cash flow is the cash the business itself generated. Investing cash flow is mostly spending on equipment, buildings and acquisitions (usually negative). Financing cash flow is borrowing, repaying debt, issuing shares, buying shares back and paying dividends. Operating cash flow minus capital spending gives free cash flow: the cash left over that could be returned to owners or used to grow.',
        'A healthy company\'s operating cash flow tracks or exceeds its net income over time. When profits keep rising but cash does not follow, ask why. Customers may be paying more slowly, inventory may be piling up, or the accounting may be optimistic. "Earnings fully backed by cash", a phrase on this app\'s stock card, is exactly this check.',
      ],
      example: [
        'A toy maker reports record profit for the year, but most of December\'s sales were to retailers who will pay in March, and its warehouses are full of unsold stock. Net income looks great; operating cash flow is negative. If the retailers pay late or return goods, that profit can shrink, but the cash problem is already real today.',
      ],
      exercise: { prompt: 'A company has operating cash flow of $50 million and spends $20 million on new equipment. What is its free cash flow, and name two things it could do with it.', answer: '$30 million. It could pay dividends, buy back shares, pay down debt, or invest in growth such as an acquisition.' },
    },
    {
      title: 'Margins: how much of each dollar a company keeps',
      explanation: [
        'A margin is a profit line divided by revenue. Gross margin is gross profit over revenue; operating margin is operating income over revenue; net margin is net income over revenue. Margins let you compare companies of very different sizes, and the same company across years.',
        'Margins differ enormously by industry, so compare like with like. A supermarket that keeps 3 cents of operating profit per dollar is doing fine; a software company keeping 3 cents is in trouble. That is why this app\'s stock card judges valuation and margins "against its own industry" rather than against the whole market.',
        'The trend often tells you more than the level. A widening operating margin means the company keeps more of each extra dollar of sales, often because fixed costs (rent, head office, research) are spread over more revenue. That effect is called operating leverage, and it cuts both ways: when sales fall, those fixed costs stay, and margins shrink quickly.',
      ],
      example: [
        'A gym chain with $10 million of revenue and $8 million of costs, most of them fixed rent and staff, earns $2 million: a 20% operating margin. If membership rises 20% to $12 million and costs rise only to $8.5 million, operating income jumps to $3.5 million, a 29% margin. Revenue grew 20%; profit grew 75%.',
      ],
      exercise: { prompt: 'Company A: revenue $200 million, operating income $30 million. Company B: revenue $50 million, operating income $10 million. Which has the higher operating margin?', answer: 'Company B, with 20% ($10m / $50m), against 15% for Company A ($30m / $200m). A earns more in dollars, but B keeps more of each dollar.' },
    },
    {
      title: 'Valuation beyond P/E: EV/EBITDA, free cash flow yield, price-to-book',
      explanation: [
        'The P/E ratio (price divided by earnings per share) is the most quoted valuation measure, but it ignores debt and depends on net income, which accounting choices can move. Enterprise value (EV) fixes the first problem: market value of the shares plus debt minus cash. It is roughly what you would pay to buy the whole company, debts included.',
        'EV divided by EBITDA (earnings before interest, taxes, depreciation and amortisation, a rough proxy for operating cash) compares companies with different amounts of debt on a fairer footing. Free cash flow yield turns things around: free cash flow divided by market value, expressed as a percentage, like the yield on a bond. A 6% free cash flow yield means the business generates 6 cents of spare cash per dollar of share price each year.',
        'Price-to-book (market value over book value) is most useful for banks and insurers, whose assets are mostly financial and fairly valued on the balance sheet. No single ratio is enough. A low multiple can mean a bargain, or a business the market expects to shrink. The question is always "cheap compared with what, and why?"',
      ],
      example: [
        'Two companies each have a $1 billion stock market value. One has no debt and $100 million in cash: EV is $900 million. The other owes $600 million: EV is $1.6 billion. Their P/E ratios might look the same, but buying the second means taking on its debt, so it is the more expensive business.',
      ],
      exercise: { prompt: 'A company has a market value of $2 billion and free cash flow of $160 million a year. What is its free cash flow yield?', answer: '8% ($160m / $2,000m). Every year the business produces cash equal to 8% of what the market values it at.' },
    },
    {
      title: 'Earnings season: 10-Qs, 10-Ks, guidance and the reaction',
      explanation: [
        'US public companies report every quarter. The quarterly report filed with the SEC is the 10-Q; the annual one, audited and much more detailed, is the 10-K. Both are free on the SEC\'s EDGAR website, and this app\'s stock card reads its figures from them. Most companies report in the few weeks after each quarter ends, which is what people call earnings season.',
        'The stock\'s reaction depends less on the results than on expectations. Analysts publish estimates, and the "consensus" is their average. A company can grow profits 20% and see its shares fall because investors expected 25%, or because management lowered its guidance, its own forecast for the coming quarters. Guidance often moves the price more than the quarter just finished.',
        'Read beyond the headline: is revenue growth coming from more customers, higher prices, or an acquisition? Did margins widen or narrow? What did management say on the earnings call about demand? The headline EPS beat-or-miss is the least informative part of the report.',
      ],
      example: [
        'A retailer reports quarterly earnings per share of $1.50 against a consensus of $1.40, a clear beat. The stock still falls 8% that day, because the company cut its full-year sales forecast, saying shoppers were trading down to cheaper items. The market priced the next twelve months, not the last three.',
      ],
      exercise: { prompt: 'Which filing would you read to understand a company\'s risks and business in depth for the whole year: the 10-Q or the 10-K?', answer: 'The 10-K. It is the annual, audited report, with a full description of the business, its risk factors and its complete financial statements.' },
    },
    {
      title: 'Moats: what makes a business hard to compete with',
      explanation: [
        'High profits attract competitors. Over time, most excess returns get competed away: someone builds a cheaper version or a better one. A "moat", the term Warren Buffett popularised, is whatever stops that from happening and lets a company keep earning high returns for years.',
        'Common moats: network effects (a marketplace or payment network gets more useful as more people use it, so a newcomer starts at a disadvantage); switching costs (moving a company\'s accounting system or data is painful, so customers stay); cost advantages (scale lets a giant retailer buy cheaper than anyone else); intangible assets (brands people pay more for, patents, licences); and efficient scale (a market only big enough for one or two players, like a regional airport).',
        'A moat is visible in the numbers: margins and returns that stay high through good and bad years, not just in one boom. It is also not permanent. Technology can drain a moat, as streaming did to video rental chains. When you read about a company, ask: why can\'t a well-funded competitor simply copy this?',
      ],
      example: [
        'A popular spreadsheet program has been around for decades. Rivals offer similar features for less, yet companies keep paying, because their files, templates, training and habits are built around it. That switching cost is a moat: the product does not need to be the best, only good enough that changing is not worth the disruption.',
      ],
      exercise: { prompt: 'A new restaurant with no special location or brand earns very high profits in its first year. Why might you expect those profits to fall?', answer: 'Nothing stops competitors from copying it. With no moat, new restaurants will open nearby and compete away the excess profit.' },
    },
  ],
};
