import type { Section } from './types';

export const cover = {
  kicker: `NIGERIA WILL BE`,
  ok: `OK`,
  titleA: `The Obi-Kwankwaso plan`,
  titleB: `for Government,`,
  titleYears: `2027-2031`,
  taglineBold: `One term. One country.`,
  tagline: `A government judged by what reaches the household and Nigerians.`,
  preparedBy: `Prepared by`,
  running: `The Obi–Kwankwaso plan for government, 2027–2031`,
  footer: `Nigeria will be OK`,
  contents: `Contents`,
  pillars: `PILLARS`,
  pillar: `PILLAR`,
  closeA: `A New Nigeria is Possible and`,
  closeB: `Nigeria will be OK`,
  party: `NIGERIA DEMOCRATIC CONGRESS`,
  motto: `Service to the People`,
};

export const foreword: Section = {
  slug: 'foreword',
  kind: 'front',
  eyebrow: `FOREWORD`,
  title: `Foreword: why we are standing together`,
  img: '/img/foreword.webp',
  imgAlt: 'Peter Obi and Rabiu Musa Kwankwaso talking together at an outdoor event',
  blocks: [
    { k: 'p', t: `**Fellow Nigerians,**` },
    { k: 'p', t: `In 2023, each of us asked for your vote on different platforms. We did not agree on everything then, and we will not pretend that we agree on everything now. But we agree on what matters most. Nigeria has never lacked potential. What it has lacked is leadership that puts its people first.` },
    { k: 'p', t: `So, we have done something rarely seen in our politics. We have agreed to share one ticket, for one term, on one agenda: a new and productive Nigeria. Peter Obi will serve a single four-year term as President, with Rabiu Musa Kwankwaso beside him as Vice-President. We say this plainly, at the start, because trust must be earned before it is asked for.` },
    { k: 'p', t: `Do not judge us by our speeches. Judge us by what we did with public money when it was in our hands. One of us effectively governed Anambra and left the state safer, with better schools, infrastructure, and savings in the bank. With the same effectiveness, the other commendably governed Kano, provided critical infrastructure, fed its school children and sent thousands of its young people abroad to study.` },
    { k: 'p', t: `Please hold us to every promise in this document. Each one says what we will do, how we will pay for it, and how you will know whether we did it.` },
    { k: 'p', t: `The road ahead will not be easy. Nigerians overcame colonial rule, civil war and military dictatorship. We will overcome these hard years too, particularly the nearly four years of unprecedented hardship and incompetence under President Bola Tinubu led All Progressives Congress (APC). All we ask is that you read this plan and test it.` },
    {
      k: 'sign',
      people: [
        { name: `Peter Gregory Obi`, role: `Presidential Candidate` },
        { name: `Rabiu Musa Kwankwaso`, role: `Vice-Presidential Candidate` },
      ],
      org: `Nigeria Democratic Congress (NDC)`,
    },
  ],
};

export const state: Section = {
  slug: 'state-of-the-nation',
  kind: 'front',
  title: `The state of the nation, September 2026`,
  img: '/img/state.webp',
  imgAlt: 'A very large crowd gathered at an outdoor rally',
  blocks: [
    { k: 'lead', t: `The government tells you the economy is recovering, and on paper some numbers have improved. Growth is about 4% and headline inflation has fallen, though part of the inflation decline reflects the rebasing of the price index in early 2025, not lower food prices. Do Nigerians live on paper, the answer is no! More than six in ten of us, about 140 million people, now live in poverty. One of the key achievements of President Bola Tinubu led APC government is making Nigeria the world’s capital of multi-dimensional poverty. What an achievement! Since May 2023, the naira has lost nearly two-thirds of its value against the dollar, and food prices are still rising by almost a fifth every year. Insecurity has spread to every part of the country. It kills, it empties farms and markets, and it drives up the price of food.` },
    { k: 'p', t: `The test of an economy is not the reserve figure the Central Bank reports. It is whether a mother in Kaduna or Benue can feed her children, keep the lights on and send them to school safely. By that test, the economy is most lamentably failing. Nine in ten working Nigerians have no formal job, and the government has published no unemployment figures since November 2024.` },
    { k: 'p', t: `Meanwhile, the President Bola Tinubu led APC government is recklessly borrowing and imprudently spending with no accountability and transparency. In naira terms, public debt has nearly doubled over three years, from ₦87.4 trillion in June 2023 to ₦166.8 trillion in June 2026 with further borrowing of about $30 billion just approved by the same incompetent led APC National Assembly. Moreover, as a large part of the increase in our national debt comes from the reform induced devaluation of the naira, every dollar we owe is more expensive to repay. That, together with high domestic borrowing costs, is why interest is projected to take more than half of federal revenue this year, money that should have gone to clinics, classrooms or roads. Yet the government keeps asking the National Assembly for new loans. It has committed trillions of naira to many ill-timed and unnecessary projects awarded without competitive tender and required transparency while the mouthed support meant for the poorest families cannot be accounted for. In July 2026, the Auditor-General of the Federation reported that the government could not demonstrate that ₦33.75 billion in cash transfers, paid in 2023 to 3.29 million households, had reached their intended beneficiaries.` },
    {
      k: 'bars',
      title: `Total public debt`,
      sub: `₦ trillion · DMO`,
      tone: 'red',
      rows: [
        { l: `June 2023`, v: `₦87.38 trillion`, pct: 52 },
        { l: `June 2026`, v: `₦166.79 trillion`, pct: 100 },
      ],
    },
    {
      k: 'bars',
      title: `Health, education and defence in the 2026 budget bill`,
      sub: `Share of the budget · ActionAid Nigeria`,
      tone: 'blue',
      rows: [
        { l: `Health`, v: `4.26%`, pct: 43 },
        { l: `Education`, v: `6.05%`, pct: 61 },
        { l: `Defence`, v: `9.30%`, pct: 93 },
      ],
    },
    { k: 'note', t: `Figures as at 28 September 2026.` },
    {
      k: 'stats',
      items: [
        { v: `63%`, t: `of Nigerians live in poverty: about 140 million people (World Bank, 2025)`, tone: 'ink' },
        { v: `87.2m`, t: `people without electricity, more than in any other country (SDG7, 2024)`, tone: 'blue' },
        { v: `18.3m`, t: `children out of school, which UNICEF says is the highest number in the world (UNICEF, 2026)`, tone: 'ink' },
        { v: `7,825`, t: `people abducted in the year to June 2026 (SBM Intelligence)`, tone: 'paper' },
        { v: `54%`, t: `of federal revenue goes on interest payments (IMF, 2026)`, tone: 'ink' },
        { v: `993`, t: `mothers die per 100,000 live births (UN, 2023)`, tone: 'blue' },
      ],
    },
    {
      k: 'datatable',
      head: [`Area`, `Latest figure`, `Period`, `Source`],
      groups: [
        {
          h: `What the government reports`,
          rows: [
            [`Real GDP growth`, `4.43% year on year`, `Q2 2026`, `NBS via Premium Times`],
            [`Headline inflation`, `15.39% (rebased index; the old index stood at about 34% in mid-2024)¹`, `Aug 2026`, `NBS via Legit.ng`],
            [`External reserves`, `$54.61 billion`, `14 Sep 2026`, `Within Nigeria, citing CBN`],
            [`Crude oil output`, `1.68 million barrels a day`, `Aug 2026`, `NUPRC via ThisDay`],
          ],
        },
        {
          h: `What households live`,
          rows: [
            [`People in poverty`, `63% of the population, about 140 million`, `2025`, `World Bank, Nigeria Development Update, Apr 2026`],
            [`Food inflation`, `19.57%`, `Aug 2026`, `NBS via Nairametrics`],
            [`People facing acute food insecurity`, `34.7 million (projected, 27 states + FCT)`, `Jun–Aug 2026`, `Cadre Harmonisé via The Guardian`],
            [`Exchange rate`, `₦1,326 to the dollar (about ₦460 in May 2023)`, `25 Sep 2026`, `Within Nigeria`],
            [`Petrol (Dangote ex-depot price)`, `₦1,350 a litre`, `12 Sep 2026`, `Vanguard`],
            [`Average power on the grid`, `4,102 MW for a nation of over 200 million`, `Aug 2026`, `NERC via CED Magazine`],
            [`People without electricity`, `87.2 million, the largest number of any country`, `2024 data`, `Tracking SDG7 2026`],
            [`Workers in informal jobs`, `93% of the employed`, `Q2 2024`, `NBS Labour Force Survey via MyJobMag`],
            [`Children out of school`, `18.3 million, which UNICEF says is the highest in the world`, `2026`, `UNICEF via P.M. News`],
            [`Maternal deaths`, `993 per 100,000 live births; 29% of all maternal deaths worldwide`, `2023`, `WHO/UN MMEIG via Intelpoint`],
            [`Children who die before age five`, `110 per 1,000 births; 40% of under-fives stunted`, `2023–24`, `NDHS via Daily Trust and FIJ`],
            [`Kidnapping`, `7,825 people abducted and 1,142 killed in 1,713 incidents`, `Jul 2025–Jun 2026`, `SBM Intelligence`],
            [`People displaced inside Nigeria`, `Over 3.7 million`, `Mar 2026`, `IOM via Channels TV`],
          ],
        },
        {
          h: `What the state owes and spends`,
          rows: [
            [`Total public debt`, `₦166.79 trillion ($120.93 billion), up from ₦87.38 trillion in June 2023`, `30 Jun 2026`, `DMO via The Guardian`],
            [`Interest payments`, `About 54% of federal revenue`, `2026 (IMF projection)`, `IMF via TheCable`],
            [`Tax revenue`, `About 10% of GDP`, `2025 (estimate)`, `PwC via BusinessDay`],
            [`Health, education and defence in the 2026 budget bill`, `Health 4.26%; education 6.05%; defence 9.30%`, `2026`, `ActionAid Nigeria`],
          ],
        },
      ],
    },
    { k: 'note', t: `¹ The National Bureau of Statistics rebased the consumer price index in February 2025, with 2024 as the new base year. Figures before and after are not strictly comparable.` },
    {
      k: 'facts',
      intro: `Three more facts complete the picture.`,
      items: [
        { n: `01`, t: `**First, food is exposed to shocks we do not control.** When the 2026 conflict in the Gulf drove up global fuel and fertiliser prices, it hit Nigeria at the worst possible moment. Higher input costs mean dearer food prices.` },
        { n: `02`, t: `**Second, the power system still fails without warning.** On 22 August 2026, the national grid partially collapsed, and supply fell to 1,132 MW for a country with a population of more than 200 million. No factory can plan around a grid like that, and no economy can produce its way out of poverty in the dark.` },
        { n: `03`, t: `**Third, the vote is less protected than it should be.** The Electoral Act 2026 allows results to be collated by hand whenever electronic transmission fails. That is the loophole that cost Nigerians so much confidence in 2023, and the Act has kept it open rather than closing it.` },
      ],
    },
    { k: 'band', t: `Multi-dimensional Poverty, Insecurity, Hunger, Corruption, Unemployment, Darkness, Incompetence, Insensitivity and votes that they will not want to count. This is not the Nigeria our founders imagined, and it is not the Nigeria our children deserve. A New and Productive Nigeria is Possible and Nigeria will be OK!` },
  ],
};

export const believe: Section = {
  slug: 'what-we-believe',
  kind: 'front',
  title: `What we believe`,
  img: '/img/believe.webp',
  imgAlt: 'Supporters raising victory signs inside a hall',
  blocks: [
    { k: 'lead', t: `We will move Nigeria from consumption to production, and we will govern for the many, not the few. Ten convictions shape everything in this plan.` },
    {
      k: 'convictions',
      items: [
        { n: `01`, h: `Security and welfare come first.`, t: `Section 14(2)(b) of the Constitution says that the security and welfare of the people shall be the primary purpose of government. For us that is a duty, not a slogan. And security means more than Security personnel. It means freedom from fear, freedom from want and the freedom to live in dignity.` },
        { n: `02`, h: `Markets where they work, a capable and supportive state where they do not.`, t: `Markets best allocate most resources. But Nigeria's markets are shallow, so government must build what they will not: power, roads, skills, and rules that stop the powerful from capturing everything else. We will bring in private capital through fair, transparent public–private partnerships. Every intervention will have a clear purpose, a time limit and a published test of whether it worked.` },
        { n: `03`, h: `We must make what we use.`, t: `A country this rich in land, people and resources has no business being poor. We will remove what holds production back: insecurity on the farms, unreliable power, costly credit, and poor roads and ports. We will strengthen the naira in a durable way by exporting more and importing less. We will pay our way by effectively tackling corruption, harnessing our abundant human and natural resources for higher productivity and exports, and uniting Nigeria for growth and prosperity. We will vigorously pursue higher productivity through processing, manufacturing and exports on our respective regional and sub-national factor endowments (What each part of Nigeria is endowed with or already grows, mines or makes)` },
        { n: `04`, h: `Prosperity must be shared.`, t: `Growth that enriches a few is not development. We will raise productivity by investing in people's skills and health, and we will protect the most vulnerable while the economy changes.` },
        { n: `05`, h: `One Nigeria, many peoples.`, t: `A President's first task is to hold the country together, unify Nigeria and lead with a common purpose and vision- A New, United and Productive Nigeria. No region, faith or ethnic group will be treated as a stranger in its own land.` },
        { n: `06`, h: `Public office is a public trust.`, t: `We will govern by the seven principles of public life: selflessness, integrity, objectivity, accountability, openness, honesty and leadership by example. We will publish what we spend and accept the consequences when we fall short.` },
        { n: `07`, h: `Strong at home, respected abroad.`, t: `Nigeria earns its place in the world by how it treats its own people. A secure, productive and well-governed Nigeria will lead Africa by example, protect its citizens wherever they live, and work with every region on terms that effectively serve Nigerians.` },
      ],
    },
    { k: 'banner', t: `The last three convictions name the new sources of growth we will build on.` },
    {
      k: 'convictions',
      items: [
        { n: `08`, h: `Our talent is one of our greatest assets.`, t: `Nigerian musicians, filmmakers, and athletes are known around the world, often with little or no help from the state. Working with private investors, we will significantly invest in sports and other sectors of the economy so that talent turns into jobs and earnings at home and abroad.` },
        { n: `09`, h: `The digital economy is how our young people will compete.`, t: `From their phones and laptops, young Nigerians already compete with the best in the world. We will give them broadband, reliable power, digital skills and access to the global economy/markets.` },
        { n: `10`, h: `Our waters are wealth we have ignored.`, t: `Nigeria has 853 km of coastline and great rivers and lakes, yet we import much of the fish we eat. We will secure our waters and develop fishing, aquaculture, shipping and ports, so that this blue economy can feed the nation and create jobs along every coast and riverbank.` },
      ],
    },
  ],
};

export const judged: Section = {
  slug: 'how-we-ask-to-be-judged',
  kind: 'front',
  title: `How we ask to be judged`,
  img: '/img/judged.webp',
  imgAlt: 'Peter Obi speaking into a microphone outdoors',
  blocks: [
    { k: 'lead', t: `Do not judge us by the policies we announce or the projects we commission. Judge us by results. At the end of our term, ask:` },
    {
      k: 'checks',
      items: [
        `Can families travel and farm without fear?`,
        `Are our children in school, safe and learning?`,
        `Is food cheaper compared with what families earn?`,
        `Is corruption falling?`,
        `Are our institutions reformed, stronger and working for citizens?`,
        `Do more Nigerians have decent jobs?`,
        `Are our hospitals affordable, and are they saving more mothers and babies?`,
        `Is there electricity in the home and in the factory?`,
        `Is every vote counted as it is cast?`,
        `Is the gap between rich and poor, and between regions, getting smaller?`,
      ],
    },
    { k: 'p', t: `Every policy in this programme had to pass one test: will it improve the lives, dignity and productive capacity of the Nigerian people and the economy? Where the answer was no, we left it out. While we will effectively support all and beyond the fifty-one (51) priority sectors of the Nigerian economy, we focused on 12 key pillars to highlight our plan and promise to create a New and Productive Nigeria. With the support of Nigerians and the international community, our target is to exceed an annual GDP growth of 10%, massive creation of jobs and reduction in poverty rate, significant reduction of insecurity and inequality, and above all a united, peaceful and very productive Nigeria.` },
  ],
};
