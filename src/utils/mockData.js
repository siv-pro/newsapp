// Mock database containing premium realistic stock and business updates for offline/fallback mode.
// URLs point to valid, live section indexes.
// Added a detailed 'content' field to enable full-text reading directly inside the app.

export const MOCK_NEWS = [
  {
    id: "mock-1",
    title: "RBI Announces Surprise 25 bps Repo Rate Cut to Boost Economic Growth",
    description: "In an unexpected move, the Reserve Bank of India lowered its benchmark repo rate by 25 basis points to 6.25% today, citing cooling domestic inflation and a need to stimulate corporate capital expenditure.",
    content: `The Reserve Bank of India (RBI) Monetary Policy Committee (MPC) surprised financial markets today by announcing a 25 basis points reduction in the benchmark repo rate, lowering it from 6.50% to 6.25%. This marks the first rate reduction by the central bank in over two years.

Governor Shaktikanta Das, reading the committee's decision, noted that domestic consumer price inflation (CPI) has stabilized well within the central bank's target comfort zone of 4.0% (+/- 2%). 'With macroeconomic stability firmly established, the committee felt it was the appropriate time to pivot towards supporting domestic capital expenditure and industrial growth,' Das stated.

The decision was passed with a 5-to-1 majority vote, catching most capital market analysts off guard, as a consensus forecast had predicted rates would remain unchanged until the next fiscal quarter. The interest rate cut is expected to immediately benefit mortgage and auto loan borrowers, as commercial banks prepare to transition their lending rates downward.

Indian benchmark indices responded enthusiastically to the policy announcement, with the BSE Sensex surging over 650 points and banking shares registering strong buying pressure in afternoon trading.`,
    url: "https://economictimes.indiatimes.com/news/economy/policy",
    author: "The Economic Times",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&auto=format&fit=crop&q=80",
    language: "en",
    category: ["economy"],
    published: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  },
  {
    id: "mock-2",
    title: "US Federal Reserve Signals Higher-for-Longer Interest Rates Amid Stubborn Inflation",
    description: "Federal Reserve Chairman Jerome Powell stated in his testimony today that US core inflation remains above target levels, indicating that the central bank may delay expected rate reductions until late December.",
    content: `Federal Reserve Chairman Jerome Powell delivered a hawkish testimony before the Senate Banking Committee today, dampening expectations for near-term interest rate cuts in the United States. Powell emphasized that despite moderate cooling in service-sector pricing, core inflation measures continue to hover stubbornly above the Fed's long-term 2.0% target.

'The economic outlook is strong, but the battle against inflation is not yet fully won,' Powell testified. 'We require more persistent, high-quality data showing inflation moving sustainably towards our target before we initiate any adjustments to our policy rate.'

Market expectations for a rate cut in September have fallen from 70% to under 30% following the remarks. Bond yields climbed, with the 10-year US Treasury yield reclaiming the 4.25% mark as investors reprice their expectations.

Economists now predict the Fed will maintain the federal funds rate at its current 23-year high of 5.25%–5.50% well into the fourth quarter, with the first potential 25 bps reduction projected no earlier than mid-December.`,
    url: "https://www.reuters.com/markets/us/",
    author: "Reuters",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&auto=format&fit=crop&q=80",
    language: "en",
    category: ["economy"],
    published: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "mock-3",
    title: "Reliance Industries to Spin Off New Green Energy Division; IPO Planned by 2027",
    description: "Mukesh Ambani announced a major restructuring plan for Reliance Industries, separating the retail solar and hydrogen energy ventures into a new entity called Reliance Green Tech, ahead of a public listing.",
    content: `Reliance Industries Limited (RIL) chairman Mukesh Ambani has announced a structural reorganization aimed at unlocking shareholder value from the group's emerging energy assets. The conglomerate plans to demerge its green hydrogen, solar photovoltaic cell manufacturing, and energy storage battery businesses into a new entity, Reliance Green Tech.

The spin-off is slated to complete by mid-2026, followed by a domestic initial public offering (IPO) on Indian exchanges by early 2027. RIL has already committed over $10 billion toward constructing the Dhirubhai Ambani Green Energy Giga Complex in Jamnagar, Gujarat.

'This corporate restructuring represents a major milestone in our commitment to transition into a net-zero carbon enterprise,' Ambani stated in a press release. 'Reliance Green Tech will operate with a dedicated management structure, allowing it to raise independent capital and forge global partnerships more efficiently.'

Existing RIL shareholders are expected to receive shares in the new demerged green energy entity in a ratio that will be finalized by the board in the coming months.`,
    url: "https://economictimes.indiatimes.com/markets",
    author: "The Economic Times",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&auto=format&fit=crop&q=80",
    language: "en",
    category: ["technology"],
    published: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "mock-4",
    title: "Global Tech Giants Form AI Alliance to Standardize Governance Protocols",
    description: "Microsoft, Meta, Google, and Nvidia have signed an agreement establishing a unified development framework. The alliance aims to regulate ethical code audits and prevent algorithmic model security breaches.",
    content: `In a landmark industry movement, Microsoft, Meta, Alphabet (Google), and Nvidia announced the creation of the Open AI Governance Alliance (OAGA). The global consortium aims to establish uniform standards for safety, code auditing, and deployment procedures for frontier generative artificial intelligence models.

The consortium plans to release open-source security audit tools next month, helping developers verify that Large Language Models do not leak private source data or execute malicious commands. Additionally, the alliance will work alongside national regulatory bodies to standardize ethical guidelines.

'AI is advancing at a pace that requires strong, collaborative guardrails,' said a joint statement from the participating CEOs. 'By standardizing testing benchmarks and reporting vulnerabilities openly, we can ensure technology development remains safe, beneficial, and secure for society.'

Analysts view the alliance as a proactive strategy to address mounting regulatory pressure from the European Union and the US Federal Trade Commission, who are currently investigating antitrust risks in advanced semiconductor supply lines.`,
    url: "https://www.bloomberg.com/technology",
    author: "Bloomberg",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=600&auto=format&fit=crop&q=80",
    language: "en",
    category: ["technology"],
    published: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "mock-5",
    title: "Indian Stock Markets Edge Higher as FII Outflows Slow Down; Nifty Reclaims 24,000",
    description: "NSE Nifty 50 and BSE Sensex posted gains today, led by banking and energy stocks, as net institutional selling registered its lowest daily volume in the past six weeks.",
    content: `Indian benchmark stock indices recorded gains in today's session, supported by a significant reduction in Foreign Institutional Investor (FII) selling pressure. The NSE Nifty 50 index surged 1.2% to close at 24,085, while the BSE Sensex rose 820 points to settle at 79,240.

Market breadth was highly positive, with bank, energy, and automobile sector leaders leading the recovery. Shares of HDFC Bank, Reliance Industries, and Tata Motors recorded notable buying volumes, driven in part by positive domestic corporate earnings reports.

According to provisional data from the National Stock Exchange, FIIs registered net sales of only $15 million today, representing their lowest capital outflow session in six weeks. Simultaneously, Domestic Institutional Investors (DIIs) continued their supportive buying trend, net-purchasing equities worth $110 million.

Brokerage firms expect the Nifty index to form a consolidation base around the 23,800–24,200 range ahead of the upcoming union budget announcements.`,
    url: "https://economictimes.indiatimes.com/markets/stocks",
    author: "The Economic Times",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&auto=format&fit=crop&q=80",
    language: "en",
    category: ["politics"],
    published: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "mock-6",
    title: "Tesla Unveils Fully Autonomous Model 2 Priced at $25,000 with Solid-State Battery",
    description: "Elon Musk revealed the production version of Tesla's long-awaited affordable EV, featuring next-generation solid-state batteries capable of 450 miles per charge. Deliveries are set to commence early next year.",
    content: `Tesla Inc. CEO Elon Musk has officially unveiled the Tesla Model 2, a $25,000 electric vehicle designed to expand the automaker's market footprint. The vehicle will feature a compact hatchback design and will be manufactured at Tesla's gigafactories in Shanghai, Berlin, and Texas.

The major highlight of the vehicle is the integration of Tesla's proprietary solid-state battery technology, developed in collaboration with key suppliers. The new battery architecture offers a 450-mile range on a single charge and is capable of recharging from 10% to 80% in under 12 minutes.

Crucially, Musk announced that the Model 2 will ship with the hardware required for Full Self-Driving (FSD) capability. 'The Model 2 is engineered to serve as our primary robotaxi vehicle,' Musk stated. 'It will enable unsupervised autonomous transit at an operating cost of under 10 cents per mile.'

Pre-orders for the Model 2 opened globally today, with initial deliveries to customers in North America scheduled to begin in February.`,
    url: "https://www.reuters.com/business/autos-transportation/",
    author: "Reuters",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&auto=format&fit=crop&q=80",
    language: "en",
    category: ["technology"],
    published: new Date(Date.now() - 15 * 60 * 60 * 1000).toISOString()
  }
];

export const MOCK_STOCK_NEWS = {
  RELIANCE: [
    {
      id: "rel-mock-1",
      headline: "Reliance Industries Partners with Nvidia to Build Indian Supercomputer Infrastructure",
      summary: "Reliance Industries and Nvidia announced an extensive alliance to construct cloud-based AI computing centers in India, utilizing Nvidia GB200 architectures to offer AI services to domestic developers.",
      content: `Reliance Industries Limited (RIL) and semiconductor leader Nvidia Corp. have announced a strategic collaboration to build state-of-the-art artificial intelligence supercomputing infrastructure in India.

The partnership plans to deploy Nvidia's GB200 NVL72 liquid-cooled Grace Blackwell systems inside RIL's green data centers in Gujarat. This computing power will be offered as a cloud-based service, enabling Indian startups, researchers, and enterprises to train massive AI models locally and cost-effectively.

"India has the talent and data to build its own AI," said Nvidia CEO Jensen Huang. "By partnering with Reliance, we are building the foundation that will allow Indian developers to create generative AI applications tailored specifically for their local markets and languages."

Wipro, TCS, and Infosys are slated to be early testing partners on the platform.`,
      source: "The Economic Times",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
      datetime: Math.floor((Date.now() - 1 * 60 * 60 * 1000) / 1000)
    },
    {
      id: "rel-mock-2",
      headline: "Reliance Retail Posts 12% YoY Earnings Growth; Digital Channel Expansion Continues",
      summary: "Reliance Retail reported robust financial results for Q2, registering net profit growth of 12% driven by accelerated grocery deliveries through JioMart and expansion of physical brick-and-mortar storefronts.",
      content: `Reliance Retail Ventures Limited (RRVL) announced its financial results for the second quarter, posting a solid 12% year-on-year increase in net profit. The retail giant's revenue growth was driven by its grocery and consumer electronics segments.

RRVL's digital business, primarily JioMart, saw monthly active users grow by 18%, helped by rapid expansion into tier-2 and tier-3 towns. The company also opened 250 new physical storefronts during the quarter, bringing its total physical footprint to over 18,500 stores across India.

"We continue to deliver strong performance across all categories," said Isha Ambani, Executive Director of Reliance Retail. "Our focus on digital channels and omni-channel experiences has enabled us to reach customers in new areas, keeping our margins steady despite inflationary pressures."`,
      source: "The Economic Times",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80",
      datetime: Math.floor((Date.now() - 24 * 60 * 60 * 1000) / 1000)
    }
  ],
  TCS: [
    {
      id: "tcs-mock-1",
      headline: "TCS Secures $1.5 Billion Cloud Migration Deal with European Insurance Leader",
      summary: "Tata Consultancy Services won a multi-year digital transformation contract from a European banking consortium, migrating their core databases and claims processing infrastructure to Amazon Web Services.",
      content: `Tata Consultancy Services (TCS) has secured a landmark $1.5 billion, seven-year contract with a leading European insurance consortium. TCS will manage the migration of the group's legacy IT systems and core policy databases to a modern hybrid cloud environment.

TCS plans to deploy its proprietary TCS Enterprise Cloud platform alongside Amazon Web Services (AWS) solutions to optimize data flows, security compliance, and claims processing timelines.

"This is one of our largest European deals this fiscal year," said K. Krithivasan, CEO and Managing Director of TCS. "It highlights our capabilities in handling complex cloud migrations for highly regulated financial institutions. Our team will work closely with their engineers to ensure a smooth transition with zero downtime."

TCS will also set up a dedicated cloud center of excellence in Amsterdam to support the project.`,
      source: "The Economic Times",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
      datetime: Math.floor((Date.now() - 2 * 60 * 60 * 1000) / 1000)
    }
  ],
  WIPRO: [
    {
      id: "wipro-mock-1",
      headline: "Wipro Launches Enterprise Generative AI Core Suite Powered by Google Cloud",
      summary: "Wipro Limited rolled out its next-gen enterprise intelligence solutions today, allowing international banking partners to automate code generation and compliance reports using Google Gemini models.",
      content: `Wipro Limited, a leading technology services and consulting company, today announced the launch of its Wipro Enterprise Artificial Intelligence (AI) Core suite. Developed in collaboration with Google Cloud, this new suite is designed to accelerate the adoption of generative artificial intelligence across multinational financial institutions and enterprises.

The Core suite enables companies to securely deploy Gemini-powered virtual assistants and code generation modules, automating heavy operational processes such as developer code reviews, compliance audits, and customer support workflows. Wipro has integrated Google Cloud’s Vertex AI platform to ensure enterprise-grade security, data privacy, and model training compliance.

"Our partnership with Google Cloud brings together cutting-edge AI capabilities and Wipro's deep industry expertise," said Srini Pallia, CEO and Managing Director of Wipro. "The Enterprise AI Core suite is built to address the unique scaling challenges faced by our clients, ensuring they can leverage generative AI securely and at scale."

Wipro has already begun piloting the suite with select banking partners in North America and Europe, reporting up to a 35% improvement in developer efficiency and a 40% reduction in compliance review cycles during initial tests.`,
      source: "The Economic Times",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
      datetime: Math.floor((Date.now() - 1.5 * 60 * 60 * 1000) / 1000)
    },
    {
      id: "wipro-mock-2",
      headline: "Wipro Expands Engineering Operations in Germany with New Munich Tech Center",
      summary: "Wipro has established a specialized automotive software engineering office in Munich to support German manufacturers with local electric drive control architectures and software integrations.",
      content: `Wipro Limited has expanded its presence in Europe by opening a new, state-of-the-art engineering center in Munich, Germany. The facility will focus on developing automotive software, particularly for electric and autonomous vehicles.

The Munich center will house over 150 software engineers, researchers, and project managers, who will work closely with German premium car manufacturers and tier-1 suppliers. Wipro will provide local expertise in electric drive control units, body electronics, and advanced driver assistance systems (ADAS) software integration.

"Germany is a key market for our automotive business," said Jo Debene, Head of Wipro Automotive Germany. "This Munich center allows us to collaborate directly with our clients on their next-generation mobility projects, ensuring faster response times and localized delivery."`,
      source: "The Economic Times",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80",
      datetime: Math.floor((Date.now() - 30 * 60 * 1000) / 1000)
    }
  ],
  AAPL: [
    {
      id: "aapl-mock-1",
      headline: "Apple Announces iPhone 18 Pro with Integrated Neural Coprocessor for Real-Time Models",
      summary: "Apple has unveiled its latest iPhone series, featuring the A20 Pro system-on-chip with a dedicated silicon coprocessor designed to execute local transformer models directly inside native operating apps.",
      content: `Apple Inc. announced its next-generation iPhone 18 Pro lineup today during its annual hardware presentation. The new devices feature the A20 Pro chip, which includes a dedicated neural coprocessor designed specifically to execute local machine learning models directly on-device.

The new neural architecture allows the device to process complex language translation, voice transcriptions, and image adjustments in real time, without transmitting user data to external cloud servers. Apple claims the chip delivers a 50% speed increase over its predecessor while using 30% less battery power.

"We believe the future of AI is on-device," said Apple CEO Tim Cook. "The iPhone 18 Pro brings advanced generative capabilities to users' hands, keeping data secure and private by design. This represents a major step forward in consumer hardware engineering."

The new iPhone models are scheduled for global shipping starting September 22.`,
      source: "Reuters",
      image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80",
      datetime: Math.floor((Date.now() - 1 * 60 * 60 * 1000) / 1000)
    }
  ],
  TSLA: [
    {
      id: "tsla-mock-1",
      headline: "Tesla FSD Receives Regulatory Clearance for Unsupervised Pilot in Germany",
      summary: "Tesla shares rose 4.5% after European transportation authorities granted preliminary approval for its Full Self-Driving software to run without steering wheel torque constraints under specific highway corridors.",
      content: `Tesla Inc. received a major regulatory approval today, as the German Federal Motor Transport Authority (KBA) granted preliminary clearance for its Full Self-Driving (FSD) system to run under Level 3 autonomy on select German autobahn routes.

This marks the first time Tesla has received unsupervised passenger transit approval in Europe. Under the terms, drivers will be permitted to take their hands off the steering wheel and divert their attention, provided the vehicle remains under 80 km/h in designated corridors.

"This is a major milestone for autonomy in Europe," said Elon Musk. "Our vision-only system has proven its safety benchmarks across millions of testing miles. We look forward to rolling this out to customers across more European nations soon."

Tesla shares reacted positively, rising 4.5% in pre-market trading following the news.`,
      source: "Reuters",
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&auto=format&fit=crop&q=80",
      datetime: Math.floor((Date.now() - 5 * 60 * 1000) / 1000)
    }
  ]
};

export const MOCK_STOCK_SEARCH = [
  { symbol: "RELIANCE", description: "Reliance Industries Limited (NSE)", type: "Stock" },
  { symbol: "TCS", description: "Tata Consultancy Services Limited (NSE)", type: "Stock" },
  { symbol: "WIPRO", description: "Wipro Limited (NSE)", type: "Stock" },
  { symbol: "INFY", description: "Infosys Limited (NSE)", type: "Stock" },
  { symbol: "HDFCBANK", description: "HDFC Bank Limited (NSE)", type: "Stock" },
  { symbol: "ICICIBANK", description: "ICICI Bank Limited (NSE)", type: "Stock" },
  { symbol: "AAPL", description: "Apple Inc. (NASDAQ)", type: "Stock" },
  { symbol: "TSLA", description: "Tesla Inc. (NASDAQ)", type: "Stock" },
  { symbol: "MSFT", description: "Microsoft Corporation (NASDAQ)", type: "Stock" },
  { symbol: "NVDA", description: "NVIDIA Corporation (NASDAQ)", type: "Stock" },
  { symbol: "AMZN", description: "Amazon.com Inc. (NASDAQ)", type: "Stock" }
];
