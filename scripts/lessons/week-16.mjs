export default {
  week: 16,
  theme: 'The Fed, rates and the market',
  lessons: [
    {
      title: 'The Federal Reserve: who it is and what it is for',
      explanation: [
        'The Federal Reserve is the central bank of the United States, created by Congress in 1913 after a series of banking panics. It has a Board of Governors in Washington and twelve regional Reserve Banks, including the New York Fed in lower Manhattan, which carries out much of its market work.',
        'Congress gave it a "dual mandate": maximum employment and stable prices, usually read together with moderate long-term interest rates. Since 2012 the Fed has defined stable prices as 2% inflation a year on average, measured mainly by an index called PCE. Its decisions on interest rates are made by the Federal Open Market Committee (FOMC), which has eight scheduled meetings a year.',
        'The Fed is designed to be independent of day-to-day politics: governors serve long terms, and its decisions do not need approval from the President or Congress. The idea is that a central bank under political pressure would keep rates too low before elections and let inflation run. It still answers to Congress, and its chair testifies there regularly.',
      ],
      example: [
        'Eight times a year, at 2 pm Eastern on the second day of an FOMC meeting, the Fed publishes a short statement with its rate decision, and the chair holds a press conference half an hour later. Markets often move more on a single changed word in that statement than on the decision itself, which is usually expected.',
      ],
      exercise: { prompt: 'What are the two goals in the Fed\'s "dual mandate"?', answer: 'Maximum employment and stable prices (defined as 2% inflation over time).' },
    },
    {
      title: 'How the Fed sets rates, and how they reach you',
      explanation: [
        'The Fed\'s main tool is the federal funds rate, the rate banks charge each other for overnight loans. The FOMC sets a target range, such as 4.25% to 4.50%, and keeps the market rate inside it mainly by setting the interest it pays banks on the reserves they hold at the Fed. A bank will not lend to another bank for less than it can earn risk-free at the Fed.',
        'That overnight rate ripples outward. Banks\' prime rate, the base for most credit cards and home equity lines, moves almost in lockstep with it, so card rates change within a billing cycle or two. Savings account and money market rates follow, sometimes slowly. Car loans adjust over weeks.',
        'Mortgages are different. A 30-year fixed mortgage rate follows long-term Treasury yields, which reflect what markets expect the Fed to do over many years, and inflation expectations. So mortgage rates can rise before the Fed hikes, or fall before it cuts, and sometimes move the opposite way from a single Fed decision.',
      ],
      example: [
        'When the Fed raised rates rapidly in 2022, someone carrying a credit card balance saw their APR climb within months, with every hike. Their neighbour with a fixed-rate mortgage taken in 2021 paid exactly the same monthly amount throughout, while new buyers faced mortgage rates roughly double those of a year earlier.',
      ],
      exercise: { prompt: 'Why did existing fixed-rate mortgage holders feel nothing when the Fed raised rates, while credit card holders felt it quickly?', answer: 'A fixed mortgage locks the rate for its whole term. Credit card rates are variable and tied to the prime rate, which moves with the Fed\'s rate almost immediately.' },
    },
    {
      title: 'Bond prices and yields move in opposite directions',
      explanation: [
        'A bond pays fixed interest, the coupon, and returns its face value at maturity. Once issued, it trades in the market at a price that can rise or fall. The yield is the return you get if you buy at today\'s price and hold to maturity. Because the coupon is fixed, the only way a bond\'s yield can change is through its price.',
        'If new bonds start paying more because rates have risen, nobody will pay full price for an old bond paying less. Its price falls until its yield matches the new ones. When rates fall, old bonds paying higher coupons become more valuable, and their prices rise. Price up, yield down; price down, yield up.',
        'The longer a bond\'s maturity, the more its price swings when rates change, because the fixed coupons stretch further into the future. That is why "safe" long-term Treasury bonds lost a large share of their value in 2022 as rates rose quickly, and why the bond losses at some banks contributed to the failure of Silicon Valley Bank in March 2023.',
      ],
      example: [
        'You own a 10-year bond paying 2% a year on $1,000. Rates rise and new 10-year bonds pay 4%. To sell yours, you must cut the price far enough that a buyer earns about 4% overall, so it might sell for around $840. Had rates fallen to 1% instead, buyers would pay well over $1,000 for your 2%.',
      ],
      exercise: { prompt: 'Interest rates fall sharply. What happens to the price of bonds you already own, and why?', answer: 'Their prices rise. Your bonds pay higher fixed coupons than new bonds, so buyers will pay more for them until their yield matches the new, lower rates.' },
    },
    {
      title: 'The yield curve and what an inversion means',
      explanation: [
        'The yield curve plots Treasury yields against maturity, from three months out to thirty years. Normally it slopes upward: lenders want more interest to tie money up for longer, because of inflation risk and uncertainty. A steep upward curve usually goes with expectations of growth.',
        'When short-term yields rise above long-term ones, the curve is "inverted". It usually happens when the Fed has pushed short rates high to fight inflation, while markets expect the economy to slow and rates to fall later. A popular gauge compares the 2-year and 10-year Treasury yields.',
        'An inverted curve has preceded most US recessions of the past half-century, which is why it makes headlines. But it is a warning sign, not a law: the lag can be a year or two, and the curve inverted in 2022 and stayed inverted for an unusually long time without a recession following in the next two years. Treat it as one piece of evidence about expectations, not a countdown clock.',
      ],
      example: [
        'Suppose 2-year Treasuries yield 4.8% and 10-year Treasuries yield 4.0%. Investors are accepting less to lend for ten years than for two. They are, in effect, betting that today\'s high short-term rates will not last, usually because they expect the economy to weaken and the Fed to cut.',
      ],
      exercise: { prompt: 'What does it mean when the yield curve is inverted, and what does it often signal?', answer: 'Short-term Treasury yields are higher than long-term ones. It often signals that markets expect the economy to slow and interest rates to fall, and it has preceded many recessions, though not on a fixed schedule.' },
    },
    {
      title: 'QE and QT: when the Fed buys and sells bonds',
      explanation: [
        'When the federal funds rate is already near zero and the economy still needs support, the Fed has another tool: buying large amounts of Treasury bonds and mortgage-backed securities. This is quantitative easing (QE). It pushes long-term interest rates down, makes borrowing cheaper, and puts more money into the financial system.',
        'The Fed used QE heavily after the 2008 financial crisis and again in 2020, when the pandemic froze markets. Its balance sheet, the bonds it holds, grew from under $1 trillion before 2008 to about $9 trillion at its 2022 peak. The Fed pays for the bonds by creating bank reserves, which is why QE is often loosely described as "printing money".',
        'Quantitative tightening (QT) is the reverse: letting bonds mature without replacing them, which shrinks the balance sheet and gently pushes long-term rates up. QE and QT matter for markets because they affect the supply of safe assets and the cost of money; critics argue QE also inflated the prices of stocks, homes and other assets, widening wealth gaps.',
      ],
      example: [
        'In March 2020, as investors rushed to sell even Treasury bonds for cash, the Fed announced it would buy bonds in whatever amounts were needed. Markets steadied within weeks, and mortgage rates fell to record lows later that year, helped by the Fed\'s purchases of mortgage-backed securities.',
      ],
      exercise: { prompt: 'When would the Fed turn to QE instead of simply cutting the federal funds rate?', answer: 'When the federal funds rate is already near zero, so it cannot be cut meaningfully further, and the economy still needs support.' },
    },
    {
      title: 'Why stocks care so much about interest rates',
      explanation: [
        'A stock\'s value rests on the profits a company is expected to earn in the future. A dollar of profit years from now is worth less today, and how much less depends on interest rates. When rates rise, future profits are "discounted" more heavily, so investors pay less for them today. When rates fall, the same future profits are worth more.',
        'Rates also set the competition. When safe Treasury bills pay 5%, a stock needs to offer a good deal more to be worth the risk; when they pay close to nothing, as from 2009 to 2015 and again in 2020–21, investors pushed into stocks and other risky assets in search of return. "There is no alternative" became a market slogan in those years.',
        'Companies whose profits lie far in the future, such as fast-growing technology firms that are not yet very profitable, are the most sensitive, much like long-term bonds. That is a big part of why technology stocks fell so hard in 2022 as rates jumped, while energy and other companies earning large profits today held up far better.',
      ],
      example: [
        'Two companies are each expected to earn $100 million in total. One earns it mostly this year and next; the other expects to earn most of it ten years from now. When rates rise from 1% to 5%, the second company\'s value falls far more, because its profits are further away and are discounted over many more years at the higher rate.',
      ],
      exercise: { prompt: 'Why do fast-growing companies with profits far in the future tend to fall more when interest rates rise?', answer: 'Their value depends on distant profits, which are discounted over more years. A higher rate shrinks the present value of far-off money much more than near-term money.' },
    },
    {
      title: 'Release days: jobs, inflation and the Fed\'s calendar',
      explanation: [
        'A handful of scheduled reports move markets more than almost any company news. The jobs report, from the Bureau of Labor Statistics, usually comes out at 8:30 am Eastern on the first Friday of the month: it gives the number of jobs added (nonfarm payrolls), the unemployment rate and wage growth. The Consumer Price Index (CPI), also from the BLS, comes out monthly and measures inflation.',
        'Markets react to surprises, not to the numbers themselves. Economists publish forecasts beforehand, and if jobs or inflation come in far from the consensus, traders change their view of what the Fed will do next. Strong jobs and hot inflation suggest higher rates for longer, which can push stocks and bonds down; weak data can do the opposite.',
        'The Fed\'s own calendar adds its eight meetings, the minutes of each meeting three weeks later, and, four times a year, a "dot plot" showing where each official expects rates to be. Knowing these dates explains many days when the whole market moves together for no company-specific reason.',
      ],
      example: [
        'Economists expect 150,000 new jobs. The report shows 300,000 and faster wage growth. Within minutes, Treasury yields jump, because traders now expect the Fed to keep rates higher for longer, and stock index futures fall, even though strong hiring is, in itself, good news for the economy.',
      ],
      exercise: { prompt: 'Why can strong jobs numbers sometimes make the stock market fall?', answer: 'Because they suggest the economy is running hot, so the Fed may keep interest rates higher for longer, which lowers the value investors put on future profits.' },
    },
  ],
};
