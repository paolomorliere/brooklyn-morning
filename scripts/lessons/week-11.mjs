export default {
  week: 11,
  theme: 'How the internet actually works (no code)',
  lessons: [
    {
      title: 'Packets: how a message crosses the world in pieces',
      explanation: [
        'When you send a photo, it does not travel as one object. Your phone chops it into thousands of small packets, each labelled with where it is going, where it came from and its place in the sequence. The packets travel independently, possibly by different routes, and the receiving device puts them back in order.',
        'This design, called packet switching, came out of research in the 1960s, including work funded by the US Defense Department that led to the ARPANET. Its strength is resilience: no single path has to stay open. If a cable or a router fails, packets are simply sent another way. The rules for addressing and reassembling packets are a shared set of protocols known as TCP/IP.',
        'Physically, the internet is mostly cables. Undersea fibre-optic cables carry the great majority of traffic between continents, as pulses of light. Satellites play a smaller role. Your Wi-Fi or mobile connection is only the last few metres or kilometres of a journey that is overwhelmingly glass fibre.',
      ],
      example: [
        'A video call from Brooklyn to Paris splits your voice and image into small packets many times a second. They cross a fibre cable under the Atlantic in a fraction of a second. If a few packets arrive late or not at all, the call does not stop; the picture just blurs or freezes for a moment, which is what a "bad connection" usually is.',
      ],
      exercise: { prompt: 'Why is it an advantage that packets can take different routes to the same destination?', answer: 'Resilience: if one cable or router fails or is congested, packets go another way, so there is no single point whose failure stops the whole message.' },
    },
    {
      title: 'Addresses and DNS: the internet\'s phone book',
      explanation: [
        'Every device on the internet needs an address so packets can find it. That is the IP address, a string of numbers. The older format, IPv4, looks like 93.184.216.34 and allows about 4.3 billion addresses, which ran short as phones and devices multiplied. The newer IPv6 format allows an almost unlimited number.',
        'People do not remember numbers, so we use names like nytimes.com. The Domain Name System (DNS) translates names into IP addresses. When you type a web address, your device asks a DNS resolver, usually run by your internet provider or a public service, "what is the address for this name?" The answer is cached for a while, so the lookup is usually instant.',
        'Because DNS sits at the start of nearly everything you do online, it is a frequent point of failure. When "the internet is down" for a big chunk of the world at once, the cause is sometimes a DNS problem at one large provider: the websites are still running, but devices cannot find them.',
      ],
      example: [
        'You tap a link to a news site. Before a single byte of the article loads, your phone asks a DNS resolver for that site\'s IP address, gets an answer in a few milliseconds, then sends its request to that address. Every image, ad and video on the page may trigger more lookups for other domains.',
      ],
      exercise: { prompt: 'Your browser says it "cannot find" a well-known website, but a friend\'s phone on a different network loads it fine. Which part of the system is a likely suspect?', answer: 'DNS: your network\'s resolver may be failing to translate the name into an address, while the site itself is up.' },
    },
    {
      title: 'The padlock: what HTTPS does and does not promise',
      explanation: [
        'The padlock and "https" in the address bar mean the connection between your device and the website is encrypted. Anyone in between, such as the café Wi-Fi, your internet provider, or someone snooping on the network, sees scrambled data and cannot read or change what you send and receive, like passwords or card numbers.',
        'The site proves its identity with a certificate, a digital document issued by a trusted authority confirming that the server really controls that domain name. Your browser checks it automatically and warns you loudly when something is wrong. Today almost every legitimate site uses HTTPS, partly because browsers now label plain HTTP pages "Not secure".',
        'What the padlock does not mean is that the site is honest. A scam site can have a perfectly valid certificate for its own lookalike domain. HTTPS answers "is my connection to this domain private?", not "is this the company I think it is?" Always check the domain name itself.',
      ],
      example: [
        'You get an email saying your bank account is locked, with a link to "secure-mybank-login.com". The page has a padlock and looks exactly like the bank. The padlock is real: your connection to that domain is encrypted. It is just encrypted straight to a scammer. The domain is the giveaway, not the padlock.',
      ],
      exercise: { prompt: 'A site shows the padlock. What does that guarantee, and what does it not?', answer: 'It guarantees the connection to that domain is encrypted and the domain\'s certificate is valid. It does not guarantee the site is legitimate or who you think it is.' },
    },
    {
      title: 'The cloud is someone else\'s computer',
      explanation: [
        '"The cloud" means software and storage running in large data centres owned by companies like Amazon (AWS), Microsoft (Azure) and Google, rather than on your own device or office server. When your photos back up or a spreadsheet saves online, the data lives on machines in those buildings, usually copied to more than one location.',
        'Businesses rent computing the way homes buy electricity: pay for what you use, scale up when needed. A start-up no longer needs to buy servers; a retailer can rent extra capacity for Black Friday and give it back in January. The trade-off is dependence. When a big cloud region has an outage, thousands of apps and websites that rely on it can fail at once.',
        'Data centres are large industrial buildings full of servers, with huge demands for electricity and cooling. The growth of AI has made that demand much larger, which is why power supply, chips and new data centre construction now show up in business and energy news, and why this app\'s AI lessons talked about who pays for the infrastructure.',
      ],
      example: [
        'One morning several unrelated apps, a food delivery service, a smart doorbell and a workplace chat tool, all stop working at the same time. The common cause turns out to be an outage at one cloud provider\'s data centre region, which all three rent from.',
      ],
      exercise: { prompt: 'Give one advantage and one risk of a company running its systems in the cloud instead of on its own servers.', answer: 'Advantage: it pays only for what it uses and can scale up or down quickly without buying hardware. Risk: it depends on the provider, so an outage there can take its services down.' },
    },
    {
      title: 'Wi-Fi, 4G and 5G: the last mile',
      explanation: [
        'Wi-Fi and mobile networks are both radio. Wi-Fi is a short-range network you control: a router in your home turns a wired internet connection into radio signals that reach a few rooms. Mobile networks (4G, 5G) are run by carriers from cell towers covering whole neighbourhoods, and hand your connection from tower to tower as you move.',
        'The generations differ in speed, capacity and delay (latency). 5G can be much faster than 4G, but the fastest kind uses high-frequency signals that travel short distances and are blocked by walls, so the experience varies a lot by place. Most 5G coverage uses lower frequencies that reach further but are closer to 4G speeds.',
        'Slow internet is often a local problem, not the whole network. A router in a cupboard, a crowded Wi-Fi channel in an apartment building, or a weak signal indoors can all make a fast connection feel slow. Moving the router into the open or closer to where you use it often helps more than paying for a faster plan.',
      ],
      example: [
        'In a Brooklyn apartment, a laptop next to the router downloads quickly, while a phone two rooms away crawls. The connection from the street is the same; the difference is walls and distance between the phone and the router, plus dozens of neighbours\' networks competing for the same radio channels.',
      ],
      exercise: { prompt: 'Why can a phone show "5G" and still be slow indoors?', answer: 'The fastest 5G uses high frequencies that are blocked by walls and travel short distances; indoors the phone may be on a weaker or lower-frequency signal close to 4G speeds.' },
    },
    {
      title: 'Passwords, two-factor and phishing',
      explanation: [
        'Most account break-ins do not involve clever hacking. They use passwords stolen in a data breach at another site, guessed because they were weak, or handed over to a fake login page. Because people reuse passwords, a leak at one small site can open their email or bank account.',
        'The defences are simple. Use a different password for every important account, which in practice means a password manager. Turn on two-factor authentication (2FA), so a password alone is not enough: an app code, a security key, or a passkey stored on your phone is better than a text message, which can be intercepted by someone taking over your phone number.',
        'Phishing is the art of getting you to log in or pay on a fake page. Warning signs: urgency ("your account will close today"), a request for a code you just received, an unusual link domain, or a message that does not use your name. A real bank or employer will not ask you to read out a one-time code; anyone who asks for one is trying to log in as you.',
      ],
      example: [
        'A text says a package cannot be delivered and asks you to confirm your address and pay $1.99 at a link. The page looks like a delivery company\'s. The $1.99 is not the goal: the card details you type are. The giveaway is the link\'s domain, which is not the courier\'s.',
      ],
      exercise: { prompt: 'Someone calling from "your bank" asks you to read out the code they just texted you, to "verify your identity". What is almost certainly happening?', answer: 'They are trying to log into your account and need the one-time code your bank just sent. Hang up and call the bank on the number on your card.' },
    },
    {
      title: 'Cookies, tracking and what apps know about you',
      explanation: [
        'A cookie is a small file a website stores in your browser so it can recognise you next time: it keeps you logged in and your basket full. That is useful. The controversial kind is the third-party cookie, placed by an advertising or analytics company embedded in many sites, which lets it follow you across the web and build a profile of your interests.',
        'Phones add more signals: an advertising identifier per device, location data, and which apps you use. Data brokers buy and combine this information. Apple and others now ask your permission before apps track you across other companies\' apps, and many browsers block third-party cookies by default, which has shifted the industry towards other techniques.',
        'Free services are often paid for with attention and data. A useful question for any app is "how does this make money?" If the answer is advertising, your behaviour is part of the product. This app is built the other way round: no ads, no analytics, and your to-dos and library stay on your device.',
      ],
      example: [
        'You look at running shoes on one site, then see ads for the same shoes on a news site and in a social app for a week. The shoe site, the news site and the app all embed the same advertising company\'s code, which recognised your browser or device each time and connected the visits.',
      ],
      exercise: { prompt: 'What is the difference between a first-party cookie and a third-party tracking cookie?', answer: 'A first-party cookie is set by the site you are visiting, for things like staying logged in. A third-party cookie is set by another company embedded in many sites, so it can follow you across the web.' },
    },
  ],
};
