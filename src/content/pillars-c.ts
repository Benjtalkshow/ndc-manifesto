import { MEASURE_HEAD, PROMISE_HEAD, type Section } from './types';

export const p09: Section = {
  slug: 'pillar-09',
  kind: 'pillar',
  n: `09`,
  eyebrow: `PILLAR 9`,
  title: `Nigeria in the world, the diaspora and the blue economy`,
  img: '/img/pillar-09.webp',
  imgAlt: 'Black and white photograph of the candidates walking into a hall',
  blocks: [
    { k: 'lead', t: `A nation's voice abroad is only as strong as its record at home. A Nigeria that feeds, secures and employs its people will lead Africa by example and be heard in every capital. Our foreign policy will earn its keep: winning trade and investment, protecting Nigerians wherever they live, and speaking for Africa.` },
    { k: 'p', t: `Under the APC government, Nigeria's neighborhoods is disintegrating. Niger, Mali, and Burkina Faso left ECOWAS in January 2025, and the region's leading power could not hold them back.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`Regional leadership`, `Niger, Mali and Burkina Faso left ECOWAS (January 2025)`, `Rebuild relations and lead ECOWAS by example`],
        [`Support for Nigerian shipping`, `The vessel financing fund unspent for 20 years; release approved only in September 2026`, `Disburse it, with every loan published`],
      ],
    },
    { k: 'h2', t: `Diplomacy that earns its keep` },
    {
      k: 'ul',
      items: [
        `Turn every embassy into a trade, investment and citizen-protection office, with clear targets for exports won and investment attracted.`,
        `Rebuild relations with Niger, Mali and Burkina Faso in a spirit of good neighbourliness, shared history and mutual respect, and lead ECOWAS by example.`,
        `Use the African Continental Free Trade Area to sell Nigerian goods across the continent. We will pursue balanced partnerships with the United States of America, Europe, Canada, China, the Gulf, India and the BRICS group, which Nigeria joined as a partner country in 2025, based on trade, technology transfer and training.`,
        `Press for reform of the UN Security Council that gives Africa, and Nigeria specifically, a permanent voice.`,
        `Review the international loans, memoranda of understanding, and agreements already signed to assess what they deliver to Nigeria. We will conduct stronger due diligence before signing new ones and track each one afterwards.`,
      ],
    },
    { k: 'h2', t: `The diaspora: partners in building Nigeria, and a home to return to` },
    { k: 'p', t: `Nigerians abroad sent home about $22 billion in 2025. They are among the country's largest sources of foreign exchange, and they still cannot vote.` },
    {
      k: 'ul',
      items: [
        `Launch Operation Beyond Remittance through the existing Diaspora Commission and the investment agencies. It will offer a retail diaspora bond open to small savers, not just institutions, and funds for productive investment at home.`,
        `Open fast-track routes for diaspora doctors, engineers, scientists, academics, financiers and other professionals to serve in public institutions, whether full-time, part-time, on sabbatical or remotely, with competitive pay and protected tenure.`,
        {
          t: `Make returning home seamless, with:`,
          sub: [
            `faster recognition of foreign qualifications;`,
            `duty relief on professional tools and household effects;`,
            `pension and social-security agreements, so that years worked abroad still count.`,
          ],
        },
        `Give Nigerians abroad the vote (Pillar 8), and protect their rights wherever they live.`,
        `Promote Nigerian arts, music, food, culture and sport to the rest of the world.`,
      ],
    },
    { k: 'h2', t: `The blue economy` },
    { k: 'p', t: `Nigeria has about 853 km of coastline and a 200-nautical-mile exclusive economic zone. Yet it produces only about 1.4 million tonnes of the 3.6 million tonnes of fish it needs, and, by a 2025 federal government estimate, it spends $1 billion or more a year importing fish. This government created a Ministry of Marine and Blue Economy in 2023. Our test for it will be fish on the table and jobs on the coast.` },
    {
      k: 'ul',
      items: [
        `Grow aquaculture with quality feed, fingerlings, cold storage and credit.`,
        `Support artisanal and industrial fisheries with boats, equipment, landing sites and cold chains. We will use the Navy and the Coast Guard we will establish in law (Pillar 7) to stop illegal, unreported and unregulated fishing.`,
        `Make the Cabotage Vessel Financing Fund finance a competitive Nigerian shipbuilding industry and make Nigerian ports the logistics hub for West and Central Africa.`,
        `Complete the planned deep-sea ports, and modernise the Eastern ports at Port Harcourt, Ibom, Onne, Warri and Calabar (as the Ports Authority groups them). We will link every port to rail and inland dry ports.`,
        `Explore offshore wind and other forms of marine renewable energy and develop coastal tourism that protects mangroves and marine life.`,
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`Diaspora investment in productive sectors (beyond remittances)`, `Not tracked`, `Tracked and published yearly`],
        [`Diaspora voting`, `Not in law`, `Enacted and used in the 2031 general election`],
        [`Domestic fish production`, `About 1.4 million tonnes against demand of 3.6 million (2025)`, `Most of the gap closed by domestic production`],
      ],
    },
  ],
};

export const p10: Section = {
  slug: 'pillar-10',
  kind: 'pillar',
  n: `10`,
  eyebrow: `PILLAR 10`,
  title: `Health: quality care for every Nigerian`,
  img: '/img/pillar-10.webp',
  imgAlt: 'A nurse checking a small child in a hospital ward while his father watches',
  blocks: [
    { k: 'lead', t: `Every Nigerian should be able to get essential healthcare when they need it, whatever their income or wherever they live, without being pushed into hardship. And every health professional should have a reason to build a career in Nigeria.` },
    { k: 'p', t: `For too many households, illness is not only a medical problem. It means lost income, debt and preventable death:` },
    {
      k: 'ul',
      items: [
        `**Mothers.** Nigeria accounts for 29% of the world's maternal deaths, at 993 per 100,000 live births (UN, 2023).`,
        `**Children.** The 2023–24 Nigeria Demographic and Health Survey recorded 110 under-five deaths and 41 newborn deaths per 1,000 live births. Newborn deaths have not fallen since 2018. Forty per cent of under-fives are stunted, and the share of children who receive no vaccine at all rose from 19% to 31% between the last two surveys.`,
        `**The cost.** Households pay most of the cost of their own care out of pocket: about 72% on the World Health Organization's measure, and 59% even on the government's own accounts.`,
        `**The budget.** The 2026 budget bill allocated just 4.26% of federal spending to health.`,
      ],
    },
    { k: 'p', t: `In 2023, the APC government promised a functioning primary health centre in every one of Nigeria's 17,600 wards. By April 2025, it had revitalised around 900. The typical primary health centre meets only about 41% of the national minimum standard.` },
    { k: 'p', t: `Nigeria also carries a double burden of disease. On one side are malaria, tuberculosis, HIV and respiratory infections. On the other are hypertension, diabetes, heart disease, cancers, kidney disease and sickle-cell disease. Health centres without staff, drugs, power or referral links push patients to wait until they are gravely ill. Meanwhile, trained doctors, nurses and midwives keep leaving: more than 42,000 nurses left in three years, by the government's own count. In Anambra, Peter Obi established the state's first teaching hospital. Nationally, we will treat healthcare as a foundation of human dignity, human capital and productivity. Health is part of the basic deal between a citizen and the state, which we call the National Citizenship Value Proposition.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`A functioning primary health centre in every ward, about 17,600 in all (2023)`, `Around 900 revitalised by April 2025`, `Every ward covered, with each centre's compliance published yearly`],
        [`Better child health`, `Children receiving no vaccine at all up from 19% to 31%`, `80% of children fully immunised`],
        [`More money for health`, `4.26% of federal spending in the 2026 budget bill`, `At least 10% in our first budget; 15% by 2031`],
      ],
    },
    { k: 'h2', t: `What we will do` },
    { k: 'h3', t: `Make primary healthcare the foundation` },
    {
      k: 'ul',
      items: [
        `With the states and local governments, make the promise of a primary health centre in every ward a reality. Each will meet the national minimum standard: qualified staff, essential medicines, basic diagnostics, solar power, clean water, sanitation, records and referral links. We will publish every centre's compliance every year.`,
        `Strengthen the Basic Health Care Provision Fund, which the National Health Act 2014 sets at no less than 1% of the Consolidated Revenue Fund. Releases will be linked to performance, spending will be tracked independently, and the results will be reported publicly.`,
        `Site new facilities and equipment based on need in underserved rural and peri-urban communities, not on political considerations. Bring community health workers into a properly supervised national primary-care workforce.`,
      ],
    },
    { k: 'h3', t: `Protect families from the cost of illness` },
    {
      k: 'ul',
      items: [
        `Provide insurance coverage for the cost of treating Nigeria's five deadliest diseases.`,
        `With the motor insurance industry, provide free accident and emergency care for trauma cases through nominated emergency hospitals in every local government area. The law already promises emergency treatment, and an accident-victims compensation fund now exists. We will make both pay out, everywhere.`,
        `Give active-duty military and law-enforcement personnel free insurance covering 100% of their medical costs. We will fund the defence health scheme properly and extend full cover to the police and other security services.`,
        `Bring out-of-pocket spending down from about 72% to the barest minimum through a stronger National Health Insurance Authority.`,
        `Expand effective health insurance from about one Nigerian in ten towards universal coverage. We will start with poor households, pregnant women, children, older people, persons with disabilities and people living with HIV, by fully funding and publishing the Vulnerable Group Fund that the 2022 health insurance law created.`,
        `Raise health to at least 10% of the federal budget in our first budget, and to the 15% Abuja Declaration target by 2031.`,
        `Link primary health centres to the insurance scheme, so that coverage means care close to home, and require HMOs and providers to publish their claims, quality and complaints data.`,
        `Establish a dedicated Health Bank as the permanent successor to the Central Bank's healthcare intervention facility. It will provide long-term financing to health facilities and local manufacturers, and finance health infrastructure from the primary to the tertiary level.`,
      ],
    },
    { k: 'h3', t: `Save mothers and babies` },
    {
      k: 'ul',
      items: [
        `Focus on antenatal care, skilled birth attendance, emergency obstetric and newborn care, immunisation, nutrition, and postnatal support, with essential maternal and newborn medicines stocked where needed.`,
        `With the states, make antenatal care and delivery free in every public facility. Today's free-caesarean scheme for poor women reaches only a few; we will cover every birth.`,
        `Strengthen immunisation through community mobilisation and tracing of children who miss their vaccines and build nutrition screening and treatment into primary care.`,
        `Set annual targets to cut maternal, newborn and under-five deaths, and report against them publicly.`,
      ],
    },
    { k: 'h3', t: `Protect lives and dignity in the HIV response` },
    {
      k: 'ul',
      items: [
        `Guarantee quality-assured antiretroviral therapy for the roughly 2 million Nigerians living with HIV, wherever they live and whatever they can pay. We will speed up testing, promptly link people to care, and adopt a national strategy to keep patients on treatment.`,
        `Make viral suppression the central measure of success and expand viral-load testing. We will link HIV care with services for TB, hypertension, diabetes, cancer, kidney disease, mental health and reproductive health.`,
        `Strengthen the prevention of mother-to-child transmission, support community-led organisations, protect confidentiality, and provide real remedies against discrimination.`,
        `Raise domestic HIV financing every year through clear federal and state commitments, while keeping strategic partnerships with international partners. When foreign aid is cut, Nigerian lives must not depend on it.`,
      ],
    },
    { k: 'h3', t: `Train and retain our health workers` },
    {
      k: 'ul',
      items: [
        `Carry out a national assessment of health-workforce needs, and complete a full review of pay, allowances and working conditions within 12 months, and make strikes a thing of the past. We will expand specialist training in medicine, nursing, midwifery, pharmacy, laboratory science and the allied professions.`,
        `Give health workers reasons to stay: rural allowances, career progression, safer workplaces and continuous professional development. That will improve the ratio of health professionals to citizens and make "Train and Retain" a reality.`,
        `Manage migration through ethical bilateral agreements under the National Health Workforce Migration Policy, which this government adopted in 2024 and has left largely unfunded. We will launch a Nigerian Health Professionals Diaspora Programme for return, teaching, telemedicine, research and technology transfer.`,
      ],
    },
    { k: 'h3', t: `Hospitals, emergencies and medicines` },
    {
      k: 'ul',
      items: [
        `Modernise federal tertiary hospitals in line with published clinical service plans, until they can treat the conditions for which our leaders now fly abroad. We will strengthen state secondary hospitals as referral centres and expand cancer centres and diagnostics in partnership with private partners.`,
        `Prioritise emergency medical response, blood services, trauma, intensive and emergency obstetric care, with national equipment-maintenance standards and fast, safe referral between facilities.`,
        `Strengthen NAFDAC and intensify the fight against fake and falsified drugs. We will use transparent pooled procurement and strategic stockholding. No patient should leave with a prescription they cannot fill.`,
        `Support local production of medicines, vaccines, diagnostics and consumables where it is viable, and develop indigenous and herbal medicines through regulation, research and scientific validation.`,
      ],
    },
    { k: 'h3', t: `Data, research and accountability` },
    {
      k: 'ul',
      items: [
        `Set interoperable standards for electronic health records, referrals, laboratory results and insurance claims, with strong data-protection and cybersecurity safeguards.`,
        `Strengthen the Nigeria Centre for Disease Control and map the disease burden by locality. Within a One Health approach, we will fund research on national priorities: malaria, TB, HIV, antimicrobial resistance, maternal health, cancer, sickle cell disease, and mental health.`,
        `Protect primary healthcare and essential public-health spending whenever the budget is adjusted. We will publish allocations, releases and outputs, and issue an annual Health Sector Performance Report.`,
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`Household out-of-pocket share of health spending`, `About 72% (WHO)`, `Reduced to the barest minimum, reported yearly`],
        [`Effective health-insurance coverage`, `About one in ten Nigerians`, `Rising every year towards universal coverage`],
        [`Maternal deaths per 100,000 births`, `993 (UN, 2023)`, `Below 500`],
        [`Under-five deaths per 1,000 births`, `110 (NDHS 2023–24)`, `Below 75`],
        [`Births attended by a skilled health worker`, `46% (NDHS 2023–24)`, `75%`],
        [`Children fully immunised`, `39% (NDHS 2023–24)`, `80%`],
        [`Children under five who are stunted`, `40% (NDHS 2023–24)`, `Below 30%`],
        [`Health share of the federal budget`, `4.26% (2026 bill)`, `15%`],
        [`Primary health centres meeting the national minimum standard`, `Typical centre meets about 41% of the standard (2024 study)`, `One fully compliant centre in every ward, reported every year`],
        [`People living with HIV who are virally suppressed`, `87% know their status; 98% of those are on treatment; 95% of those are suppressed (NACA, 2025)`, `Central indicator, published yearly`],
      ],
    },
    { k: 'img', src: '/img/pillar-10-b.webp', alt: 'A crowd of supporters with flags and campaign posters' },
  ],
};

export const p11: Section = {
  slug: 'pillar-11',
  kind: 'pillar',
  n: `11`,
  eyebrow: `PILLAR 11`,
  title: `Technology, the digital economy and a state citizens can see`,
  img: '/img/pillar-11.webp',
  imgAlt: 'A young man wearing a virtual reality headset in red and blue light',
  blocks: [
    { k: 'lead', t: `Nigeria's problem has never been potential. It is a state that fails to turn potential into results. We will use technology to make good conduct the default and bad conduct visible. Judge us by what Nigerians can do with technology by 29 May 2031, not by what government launches.` },
    { k: 'p', t: `We already hold assets that most countries took decades to build:` },
    {
      k: 'ul',
      items: [
        `about 136 million people enrolled for a National Identification Number;`,
        `an electronic payments system that moved more than ₦1 quadrillion in 2024;`,
        `about $22 billion a year in diaspora remittances;`,
        `some of Africa's most valuable technology companies.`,
      ],
    },
    { k: 'p', t: `Too often these assets sit side by side, never joined up and never put to work for the ordinary citizen.` },
    { k: 'p', t: `Nigeria scored 26 out of 100 on Transparency International's 2025 Corruption Perceptions Index, falling to 142nd place. Botswana and Rwanda, which began far poorer than Nigeria, both scored 58. The difference is institutions.` },
    { k: 'p', t: `South Korea, Singapore, Botswana, Georgia, Estonia, Rwanda, Vietnam, India and Ukraine show the same pattern. Their leaders delivered visible wins within two or three years, built a competent core of the state and used technology to make public conduct visible. Some of these countries are not democracies. Nigeria is, and must make this leap as one, so its reforms must be built to survive elections, including the one after ours. Their leaders bound themselves first. So will we.` },
    { k: 'p', t: `We will also be honest about the numbers. The government's own broadband plan promised 70% penetration by 2025. The regulator's figure was 57.4% in July 2026, and that counts subscriptions, not people. Independent estimates put the actual internet user rate at about 45%. We will report both figures and be judged on the harder one.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`70% broadband penetration by 2025`, `57.4% by subscriptions (July 2026); about 45% of Nigerians actually online`, `Two in three Nigerians online, with both figures reported`],
        [`A fight against corruption`, `Nigeria fell to 142nd on the Corruption Perceptions Index (2025)`, `Open contracting by law, and published asset declarations`],
      ],
    },
    { k: 'h2', t: `What we will do` },
    { k: 'h3', t: `Bind ourselves first` },
    {
      k: 'ul',
      items: [
        `The President, the Vice-President, and every minister will publish their asset declarations upon taking office and upon leaving office. The current President has not made his public.`,
        `Strengthen the procurement process and contract publication in law, beyond the reach of any successor who would quietly reverse them, and have an independent partner verify our results every year.`,
        `Recruit the heads of the agencies that run Nigeria's digital infrastructure on published criteria, for fixed terms.`,
        `Make no retrospective tax or regulatory changes affecting investors.`,
      ],
    },
    { k: 'h3', t: `The digital and creative economy` },
    {
      k: 'ul',
      items: [
        `With the states, bring fibre broadband to every state capital, every tertiary institution, and the major towns, and reduce the cost of internet access.`,
        `Replace sudden levies and shifting rules with a stable, light-touch, tax-friendly regime for start-ups. We will make the existing Startup Act portal a true one-stop shop, where a founder can register a company and claim Startup Act incentives within days.`,
        `Build national AI capability. We will scale up and properly fund the Nigerian-language model launched in 2025 and build shared public computing capacity and open datasets. Nigeria should help shape the technology rather than renting it.`,
        `Digitise government from end to end, from procurement to the courts, to make it more efficient. This will also reduce corruption and enlarge the market for Nigerian tech firms.`,
        `Protect Nigerian creators. We will enforce copyright against piracy, fund training, and back Nollywood, music and fashion as major export industries.`,
        `The President will chair a quarterly science and technology council that sets national research priorities with industry. Research institutes will be funded to solve the problems industry and farmers identify, and to commercialise what works.`,
      ],
    },
    { k: 'h3', t: `Take the early wins within reach` },
    {
      k: 'ul',
      items: [
        `Pay farmer support and social transfers straight into NIN-verified accounts, or through agents, with no middlemen. Some transfers already go this way. From 2027, everyone will be audited.`,
        `Federal agencies are already required by circular to publish their procurement on the Nigeria Open Contracting Portal (NOCOPO), and many simply ignore the requirement. From late 2027, we will make the complete publication of contracts a legal duty, with sanctions for agencies that fail to do so.`,
        `Fast-track Project BRIDGE, the national fibre programme, which has about US$800 million in World Bank, African Development Bank, and EBRD funding committed. We will publish progress by state, agree a federal–state compact on right-of-way charges, and protect telecom infrastructure as critical national infrastructure.`,
        `Run a 100-day review of government technology spending, move agencies onto cloud services hosted in Nigerian data centres, and publish the savings.`,
        `Cut the cost of formal remittances and offer investment instruments to the diaspora.`,
      ],
    },
    { k: 'h2', t: `Our eight digital commitments` },
    {
      k: 'ol',
      items: [
        `**Connect.** Bring every public school, health facility and local government office online through Project BRIDGE, powered and in use, and raise the share of Nigerians using the internet from about 45% to at least two in three.`,
        `**Afford.** Make a basic data basket affordable for the poorest 40% by cutting operators' costs in power, right-of-way, vandalism and spectrum. There will be no new taxes on calls, texts or data. The 5% telecom excise is gone, and it stays gone.`,
        `**Employ.** Pay for publicly funded training in in-demand digital skills, with at least 60% of trainees in work or self-employment 12 months later.`,
        `**Serve.** Make the 50 most-used federal services available to complete online or through an accredited local agent. Agencies will be linked through a secure, logged data exchange in accordance with the Nigeria Data Protection Act.`,
        `**Build.** Give investors one coordinated regulatory front door, implement the Nigeria Startup Act in full, and grow research and digital-service exports.`,
        `**Account.** Run all federal procurement above the threshold through one e-procurement system built on NOCOPO, publishing every contract from tender to completion.`,
        `**Trust.** Set audited cybersecurity standards for critical public systems and keep a public register of government AI systems by risk level. We will attract data-centre investment well beyond today's capacity of under 100 MW.`,
        `**Count.** Make every election result independently verifiable, as set out below.`,
      ],
    },
    { k: 'h2', t: `Elections Nigerians can verify` },
    {
      k: 'ul',
      items: [
        {
          t: `After review with INEC, propose amendments to the Electoral Act 2026 that:`,
          sub: [
            `define "communication failure";`,
            `require every failure to be logged and certified by the device;`,
            `set an upload deadline before ward collation can begin.`,
          ],
        },
      ],
    },
    { k: 'p', t: `This is the loophole the current law left open, and we will close it.` },
    {
      k: 'ul',
      items: [
        `Publish every polling-unit result sheet and accreditation count as open, machine-readable data. We will commission independent public security audits of BVAS and IReV before every general election.`,
        `Connect every polling unit with satellite backup.`,
        `Establish an Electoral Offences Commission, which the Senate voted for in 2021 and which was never created.`,
        `Release INEC's funding in full and on time.`,
        `Seek a constitutional amendment to end the presidential appointment of INEC's leadership, as the Uwais Committee recommended (Pillar 8).`,
        `Prove these reforms in the off-cycle governorship elections held during our term, before the 2031 general election.`,
      ],
    },
    { k: 'h2', t: `Pay for it honestly and report every year` },
    {
      k: 'ul',
      items: [
        {
          t: `Finance these commitments mainly from money already committed or earmarked:`,
          sub: [
            `Project BRIDGE, including the US$500 million of World Bank financing approved in October 2025;`,
            `the technology share of the Development Levy, which will stay ring-fenced under any future reform of company tax (Pillar 3);`,
            `the Universal Service Provision Fund;`,
            `competitively procured private capital.`,
          ],
        },
      ],
    },
    { k: 'p', t: `No new consumer tax is needed.` },
    {
      k: 'ul',
      items: [
        `Never count procurement savings in advance. Before election day, we will publish an independently reviewed costing of all eight commitments under minimum, base and expanded scenarios.`,
        `Publish a baseline for every commitment within 100 days, report to the nation on 29 May each year, including the targets we miss, and commission an independent end-of-term audit.`,
      ],
    },
    { k: 'p', t: `We name the hard choices now:` },
    {
      k: 'ul',
      items: [
        `Open procurement and direct payments create losers, and they will resist.`,
        `Joined-up data can be abused. Every use will comply with the Nigeria Data Protection Act, undergo independent review, and be visible to the citizen concerned.`,
        `Internet prices will come down gradually, as operators' costs fall, not overnight.`,
        `States control right-of-way and land.`,
        `Reliable power remains the hardest constraint on the digital economy.`,
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`Nigerians actually using the internet`, `About 45% (late 2025)`, `At least two in three`],
        [`Cost of a basic data basket for the poorest 40%`, `Baseline to be set in 2027`, `5% of income`],
        [`Trainees in paid work 12 months after publicly funded training`, `Not tracked`, `At least 60%`],
        [`Most-used federal services completable online or at a local agent`, `Inventory by September 2027`, `All 50`],
        [`Above-threshold federal procurement published in full`, `Required by circular, widely ignored`, `100% by May 2029`],
        [`Polling-unit results published as open data within the legal deadline`, `Not required in law`, `Tested in off-cycle elections before 2031`],
        [`Research and development as a share of GDP`, `Baseline to be set in 2027`, `Toward 0.5%`],
      ],
    },
    { k: 'img', src: '/img/pillar-11-b.webp', alt: 'A huge crowd with raised hands seen from above' },
  ],
};

export const p12: Section = {
  slug: 'pillar-12',
  kind: 'pillar',
  n: `12`,
  eyebrow: `PILLAR 12`,
  title: `Fairness, inequality and social justice`,
  img: '/img/pillar-12.webp',
  imgAlt: 'Peter Obi holding a microphone beside supporters in red hats',
  blocks: [
    { k: 'lead', t: `Growth that leaves most Nigerians behind is not development. We will measure our success by whether the gap between rich and poor, between women and men and between regions gets smaller, and we will protect the most vulnerable while the economy is rebuilt.` },
    { k: 'p', t: `Under the APC government, poverty has risen every single year: from 56% of Nigerians in 2023 to 61% in 2024 and 63% in 2025, about 140 million people (World Bank). It promised cash transfers to 15 million households; by September 2025, its own Finance Minister reported that 8.5 million had been paid. It promised that women would hold 35% of appointments; after the 2024 reshuffle, women held 7 of 48 cabinet posts.` },
    { k: 'p', t: `Opportunity still depends too much on where a child is born, whether she is a girl, and whether her family has connections. Fairness is not charity. It is how a country uses all its talent.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`35% of appointments for women`, `7 of 48 cabinet posts after the October 2024 reshuffle`, `At least 35%`],
        [`Cash transfers to 15 million households`, `8.5 million paid by September 2025`, `Every eligible household paid, traceable to the individual`],
        [`Less poverty`, `Poverty up every year: 56% (2023), 61% (2024), 63% (2025)`, `Poverty falling every year, published by NBS with a target to move about 100 million Nigerians out of poverty by 2031`],
      ],
    },
    { k: 'h2', t: `What we will do` },
    {
      k: 'ul',
      items: [
        {
          t: `**Women.**`,
          sub: [
            `Reserve at least 35% of appointments for women.`,
            `Support the constitutional amendment for reserved legislative seats for women.`,
            `Allow the foreign-born husbands of Nigerian women to acquire citizenship, as the wives of Nigerian men already can.`,
            `Fight gender-based violence and trafficking with a strengthened NAPTIP.`,
          ],
        },
        {
          t: `**Young people.** Give youth their own agenda, not a footnote:`,
          sub: [
            `finance for young founders;`,
            `support for the digital and creative industries;`,
            `special presidential initiative to support sports development through academies, training, provision of required facilities with strong partnership with states and local governments to committedly align and support a national sports development initiative.`,
            `a standing youth council with a real voice in policy.`,
          ],
        },
        `**Persons with disabilities.** Enforce the Discrimination Against Persons with Disabilities (Prohibition) Act 2018 in full, including accessible public buildings and transport and the 5% employment quota in public service.`,
        `**The poorest.** Open, clean, and publish the National Social Register using a published formula that anyone can verify. We will pay support directly and digitally so that every naira can be traced to a real person and linked to skills, credit, and work.`,
        `**Retirees.** Pay pensions on time and in full, clear the arrears, and index pensions to current pay, as the Constitution already requires: pensions must be reviewed whenever public salaries are, and at least every five years.`,
        `**Measure inequality openly.** Publish an annual national report on poverty, income inequality, and gender and regional gaps for every state.`,
        `**Justice for all.** Expand legal aid so that poor Nigerians can defend their rights, and expedite trials for people held in pre-trial detention.`,
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`People in poverty`, `63%, about 140 million (World Bank, 2025)`, `Falling every year with a target to move about 100 million Nigerians out of poverty by 2031`],
        [`Annual inequality report by state`, `Not published`, `Published every year`],
        [`Women in federal appointments`, `7 of 48 cabinet posts (after Oct 2024)`, `At least 35%`],
        [`Households on the public social register paid digitally`, `Register not public`, `Every eligible household, traceable to the individual`],
        [`Pension arrears`, `Unpaid arrears in many schemes`, `Cleared, with pensions paid on time`],
      ],
    },
  ],
};
