import { MEASURE_HEAD, PROMISE_HEAD, type Section } from './types';

export const p01: Section = {
  slug: 'pillar-01',
  kind: 'pillar',
  n: `01`,
  eyebrow: `PILLAR 1`,
  title: `Security and national unity`,
  img: '/img/pillar-01.webp',
  imgAlt: 'Soldiers in camouflage uniform marching in formation',
  blocks: [
    { k: 'lead', t: `Every Nigerian has the right to live without fear: at home, on the road, on the farm and in school. One of us has served as Minister of Defence, and we know what our forces need and what our communities are going through. Under the APC government, that right has been lost in large parts of the country. In the year to June 2026, 7,825 people were kidnapped and at least 1,142 were killed in kidnappings alone. That is 66% more victims than the year before. Ransoms paid more than tripled, to at least ₦7.78 billion in reported payments (SBM), and much of that money went to armed groups. Ninety-four per cent of the victims were in the North (SBM Intelligence). More than 3.7 million people have been driven from their homes.` },
    { k: 'p', t: `The government will point to a record defence budget, in naira terms. But about three-quarters of the Ministry of Defence budget goes on pay and allowances, and the killing has not stopped. Spending more is not a security policy. The results are.` },
    { k: 'p', t: `This insecurity is fed by corruption, poverty, joblessness, weak policing, ungoverned spaces and impunity. We will put human life and dignity first. We will negotiate and reintegrate where possible but we will use overwhelming lawful force against those who kill and kidnap innocent Nigerians.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`Forest guards to clear criminal hideouts (May 2025)`, `Not yet deployed at scale`, `Recruit, train and field the forest guards`],
        [`Security for every Nigerian`, `Kidnap victims up 66% in a year, to 7,825 (SBM)`, `Cut abductions by at least two-thirds`],
        [`Police withdrawn from VIP escort duty (Nov 2025)`, `An order, not a law; similar orders ignored before`, `End VIP escort duty by order on day one, then make it permanent in law`],
        [`A safe-schools financing plan needing ₦38 billion for 2026`, `₦15 billion approved`, `Fund it in full, with zero school abductions as the goal`],
      ],
    },
    { k: 'h2', t: `Our security policy` },
    { k: 'p', t: `We will review the causes of insecurity, then build and run a single national security blueprint that brings all agencies together, uses lawful force, and hold everyone to account, including our own forces. The aim is simple: every citizen and every community will be safe. The policies below will be put it into practice.` },
    { k: 'h2', t: `What we will do` },
    { k: 'h3', t: `Lead from the front` },
    {
      k: 'ul',
      items: [
        `The President will personally chair a weekly operational meeting of the National Security Council and the heads of intelligence, alongside regular meetings of the Council of State. The buck stops with him.`,
        `In line with the Constitution, appoint security chiefs on competence, with clear lines of command across every agency.`,
      ],
    },
    { k: 'h3', t: `Put the right force on the right job` },
    {
      k: 'ul',
      items: [
        `From day one, revamp and strengthen a security architecture trained and equipped to fight terrorism, banditry and kidnapping, with technology and allied support where needed.`,
        `Refocus the armed forces on external defence, borders, and the elimination of active insurgencies, and designate the police as the lead agency for internal security. We will retake and hand over occupied areas zone by zone under a published plan with no gaps allowed.`,
        `Robustly support a specialised mobile police command, with rapid-response units deployed first to the worst-affected states.`,
        `Hold the Civil Defence Corps (NSCDC) to the job the law already gives it, guarding critical national infrastructure, and give it the equipment, intelligence links and funding to do it.`,
        `Field the forest guards this government announced in May 2025 and has yet to deploy at scale. We will recruit, train and send them in to clear criminal hideouts.`,
        `Create professional border units, work alongside the Coast Guard we will establish in law (Pillar 7) and strengthen Customs and the Civil Defence Corps to stop the flow of small arms.`,
      ],
    },
    { k: 'h3', t: `Make state policing work, safely` },
    {
      k: 'ul',
      items: [
        {
          t: `The states have now ratified the constitutional amendment on state police. Passing a law is the easy part. We will make it work, with:`,
          sub: [
            `national training standards;`,
            `a stable funding formula, so that poorer states are not left behind;`,
            `strong safeguards against abuse and political misuse, so that no governor can turn a police force against opponents.`,
          ],
        },
      ],
    },
    { k: 'h3', t: `Build a police force Nigerians can trust` },
    {
      k: 'ul',
      items: [
        `Grow police numbers steadily towards the widely used benchmark of one officer per 450 people. Today it is roughly one for every 640.`,
        `Have recruits vetted by their own communities through ward committees, so that every officer is known and of good character.`,
        `Raise pay and provide proper equipment and life and medical insurance.`,
        `In November 2025, the President ordered police officers withdrawn from VIP escort duty. Orders like that have been issued and ignored before. We will end the practice immediately, write the ban into law and enforce it.`,
      ],
    },
    { k: 'h3', t: `Take back the forests and the highways` },
    {
      k: 'ul',
      items: [
        `Take, hold and clear the forests that shelter armed groups, from Sambisa to other parts of Nigeria. We will open them with access roads, then return the reclaimed land to productive use as secured farming belts and plantations.`,
        `Designate the most important farm belts and highways as priority corridors, then clear, hold, and protect them until farming, trade, and the roadside economy return.`,
        `Deploy drones, sensors, CCTV, secure communications and rapid-response units in all 36 states and the FCT. Back them with an app-based panic-button alert network and verified incident-dispatch centres. Help must arrive before an attack ends, not hours after.`,
      ],
    },
    { k: 'h3', t: `End impunity` },
    {
      k: 'ul',
      items: [
        `Find and prosecute the financiers, suppliers, logistics networks and informants of terrorism, banditry and kidnapping, whoever they are. A dedicated financial-intelligence team, working through the Nigerian Financial Intelligence Unit, will trace ransom payments until they lead to convictions, not just reports.`,
        `Establish specialised courts to try kidnapping and terrorism cases without delay and with full fair-trial guarantees. Crime must carry a visible price, and the same law must apply to the powerful and the powerless. Terrorism cases already have special sittings. Kidnapping cases, which mostly sit in overloaded state courts, do not.`,
        `Overhaul targeting rules and intelligence checks for air, water and ground operations, and investigate every civilian death openly.`,
      ],
    },
    { k: 'h3', t: `No blanket amnesty, but the door stays open` },
    {
      k: 'ul',
      items: [
        `Reject unconditional or blanket amnesties for violent bandits and terrorists.`,
        `Listen to every aggrieved group willing to lay down arms, and address genuine grievances, without ever trading away the safety of citizens. Peace-building will always be paired with lawful force, accountability, justice and compensation for victims, who come first.`,
      ],
    },
    { k: 'h3', t: `Care for those who serve and those who suffer` },
    {
      k: 'ul',
      items: [
        `Improve remuneration, equipment, rotation and general welfare for our security personnel, and reward courage, honesty and discipline.`,
        {
          t: `Fund the safe schools plan properly. The government's own financing plan called for ₦38 billion for safe schools in 2026, but it approved only ₦15 billion. Months earlier, more than 300 pupils and teachers had been taken from a single school in Papiri, Niger State. Our National Safe Schools Programme working with state/local governments will provide:`,
          sub: [`secured schools;`, `community watch systems;`, `rapid-response links for every vulnerable school.`],
        },
      ],
    },
    { k: 'p', t: `Its goal will be zero school abductions.` },
    {
      k: 'ul',
      items: [
        `Safely return and resettle displaced families in their ancestral homes as their areas are secured. A Women and Children Rehabilitation Fund will support survivors of trafficking, terrorism and banditry.`,
        `End the farmer–herder conflict with modern livestock systems, forage production, water points on ranches, and clear land-use rules agreed with the states.`,
        `Fight the drug trade that fuels violence and open a rehabilitation centre in each geopolitical zone.`,
      ],
    },
    { k: 'h2', t: `Uniting Nigeria` },
    {
      k: 'ul',
      items: [
        `In our first months, the President and Vice-President will use what citizens told us at our campaign town halls across the country to shape a National Programme Against Marginalisation. It will cover equitable federal appointments, balanced siting of federal projects, and an annual equity report published for every state.`,
        `Form a government that reflects the whole country, drawing competent and honest Nigerians from every part, faith and region, at home and in the diaspora.`,
        `Convert the National Orientation Agency into a National Orientation and Integration Commission in the Presidency, charged with building a shared and prosperous citizenship.`,
        `Restore Federal Government Colleges as true high-quality unity schools.`,
        `Make the NYSC a platform for skills and enterprise. We will build on the current reforms, with one difference: we will offer an optional extra year of military training to graduates who want it.`,
        `Hold quarterly dialogues with the National Assembly, governors, business, traditional and religious leaders, and youth and women's groups.`,
        {
          t: `Deliberately link regional economies such as:`,
          sub: [
            `Northern grain and livestock with processors and exporters in the South-West`,
            `Aba garment and footwear makers with Kano leather and textile producers;`,
            `South-South petrochemicals and fertiliser, and North-Central minerals, with the farms and factories across the country that need them.`,
          ],
        },
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`People abducted per year`, `7,825 (Jul 2025–Jun 2026)`, `Zero`],
        [`School abductions`, `More than 300 pupils and teachers taken in a single attack in November 2025`, `Zero`],
        [`Displaced people`, `Over 3.7 million`, `Zero`],
        [`Priority farm and road corridors reopened and held`, `None designated`, `All designated corridors open`],
        [`State police`, `Amendment ratified by the states (Oct 2026); awaiting assent and an enabling law`, `Well trained, funded and sustainable state forces operating.`],
      ],
    },
    { k: 'img', src: '/img/pillar-01-b.webp', alt: 'Peter Obi meeting women at a food processing site' },
  ],
};

export const p02: Section = {
  slug: 'pillar-02',
  kind: 'pillar',
  n: `02`,
  eyebrow: `PILLAR 2`,
  title: `Food and the cost of living`,
  img: '/img/pillar-02.webp',
  imgAlt: 'Bowls of grains and beans on a market stall',
  blocks: [
    { k: 'lead', t: `We will make food affordable by growing more of it, storing it better and moving it more cheaply.` },
    { k: 'p', t: `When Rabiu Kwankwaso governed Kano, public primary pupils were fed every school day. Feeding a nation starts in the same place: on Nigerian farms, by growing more and buying Nigerian.` },
    { k: 'p', t: `In July 2023, the APC government declared a state of emergency on food security. More than three years later, food inflation was still 19.57% in August 2026. In the 2026 lean season, 34.7 million people in 27 states and the FCT were projected to face acute food insecurity. Nigeria has more than enough land to feed itself. What it has lacked is a government at every level that takes farming and the food value chain seriously. An emergency that changes nothing is just a press release.` },
    { k: 'p', t: `Food inflation in Nigeria is mostly a supply problem: bad roads and unreliable power, costly fuel and fertiliser, insecurity and low productivity. Interest rate is also not helping. Even after the recent cuts, the cost of borrowing is far beyond what any farmer or small processor can carry, and it punishes the small businesses that create jobs. The lasting cure is to produce more.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`A state of emergency on food security (July 2023)`, `Food inflation still 19.57% (August 2026); 34.7 million projected to face acute food insecurity`, `A delivery unit with published targets for every state`],
        [`A ₦1.5 trillion Bank of Agriculture recapitalisation (2025)`, `Announced`, `Fund it, and lend to farmers on semi-commercial terms`],
      ],
    },
    { k: 'h2', t: `What we will do` },
    { k: 'h3', t: `Treat food production as a real emergency` },
    {
      k: 'ul',
      items: [
        `In our first month, declare a national food-production emergency that delivers. One delivery unit will report to the President and to the public, with targets for every state that are published and checked.`,
        `Regain, expand and secure farmland lost to insecurity, corridor by corridor, as set out in Pillar 1. A subsidised bag of seed is worthless to a farmer who cannot reach the farm.`,
      ],
    },
    { k: 'h3', t: `Farm with science, not slogans` },
    {
      k: 'ul',
      items: [
        `Distribute fertiliser according to soil-test results and the crop planted on each plot. Every bag should provide the soil with what it needs and increase yields.`,
        `Tie the universities of agriculture and the federal research institutes to farmers through funded extension services, with performance contracts and published results. We will pass and fund the Agricultural Extension Service Bill, which has sat stalled in the National Assembly since 2024, as a Nigerian Extension Services Act.`,
        `Get certified improved seed and seedlings into the hands of farmers, so that every hectare yields more.`,
      ],
    },
    { k: 'h3', t: `Grow at scale, and keep the smallholder` },
    {
      k: 'ul',
      items: [
        `Encourage large commercial farms in every geopolitical zone, especially in the North, each linked to a nearby processing plant. A large ginger farm in Niger State, for example, should feed a ginger plant next door.`,
        `With the resolution of legal huddles to the resumption of work on the Mambilla Hydroelectric dam by the recent ICC ruling, our government will resume work on the project in earnest. This dam has the capacity to generate 3,050 megawatts of electricity.`,
        `The dam also has an irrigation potential that will extend all-season farming by 20,000 hectares. This will provide consistent water supply to boost local agricultural production and enhance regional food security by offering dependable infrastructure for irrigation, livestock husbandry and commercial fishing. This will also boost agro-allied industrial growth primarily in Taraba and Benue States.`,
        `This project is projected to generate over 50,000 permanent and temporary jobs during the construction phase and several other opportunities in farming, fishing, industrial jobs and in export.`,
        `We will construct new small/medium earth dams and water reservoirs, maintain and upgrade existing dams to boost agricultural production as most of the existing dams are too old and urgently need maintenance and upgrading ( Kainji1969, Shiroro 1990, Jebba 1983, Bokori 1981, Challawa 1992, Dadin Kowa 1984, Goronyo 1984, Zobe 1983, Tiga 1974, Kiri 1982, Jibiya 1989, Gusau 1980 etc.).`,
        `These dams will provide consistent water supply to boost local agricultural production and enhance regional food security by offering dependable infrastructure for irrigation, livestock husbandry and commercial fishing. This will also boost agro-allied industrial growth primarily in their localities.`,
        `We will strive to provide guaranteed prices to the farmer for their agricultural produce and  incentivise private investors to locally produce farm machinery and agro-allied inputs to cut down the prices of farm input to the farmer.`,
        `The government will also provide tractor hiring units in all the 774 local governments of the country.`,
        `Support smallholders through cooperatives, with inputs, mechanisation services and credit delivered through a verified digital register of named farmers on mapped land—no ghost beneficiaries.`,
        `Recapitalisation of the Bank of Agriculture. This government announced a ₦1.5 trillion recapitalisation in 2025; we will fund it, and the bank will lend on a semi-commercial basis and make farm insurance work.`,
        `Use land reform to raise productivity. We will work with the states to title farmland digitally, create land banks for commercial farming with fair compensation, and give smallholders secure tenure they can borrow against.`,
        `Make mechanised land preparation affordable through tractor hire and mechanisation service centres in every farming cluster so that farmers can plant at scale.`,
        `Build export terminals, testing laboratories and certification to international standards, so that Nigerian produce can win export prices.`,
        `Let farmers and agro-processors use verified tax-payment records as part of their credit history and collateral.`,
      ],
    },
    { k: 'h3', t: `Water the land and plant for the future` },
    { k: 'p', t: `In partnership with the states and local governments, we will:` },
    {
      k: 'ul',
      items: [
        `Irrigate at least 1 million hectares for dry-season farming by 2031, by completing abandoned dams and canals and reviving the river basin authorities. Today, well under a tenth of Nigeria's irrigable land is in use. Water users' associations will maintain the canals and collect service fees.`,
        `Build small earth dams and micro-turbines in rural areas, giving farming communities the water and power to process their harvest.`,
        `Plant about 2.5 million economic trees every year in every state , from cashew, cocoa, oil palm and shea to gum arabic and moringa, for income, for export and to fight desertification.`,
      ],
    },
    { k: 'h3', t: `Cut fertiliser and input costs` },
    {
      k: 'ul',
      items: [
        `When the 2026 Gulf crisis hit, world urea prices jumped 59% in a single month (IFPRI). Nigeria makes and exports urea from its own gas, yet our farmers still paid sharply more. We will expand domestic fertiliser production and blending using Nigerian gas, and ensure Nigerian fertiliser reaches Nigerian farms first, at fair prices, so that the next shock does not land on the farmer.`,
        `Enforce quality standards to end adulterated fertiliser and fake agrochemicals.`,
      ],
    },
    { k: 'h3', t: `Stop the waste between farm and plate` },
    {
      k: 'ul',
      items: [
        `With the states, local governments and private partners, build storage in every local government area and deploy modular post-harvest processing at cluster level, with local governments running community storage hubs. This will drastically reduce post-harvest losses.`,
        `Run the national strategic food reserve by published rules, not ministerial discretion. It will buy at harvest and release stock in the lean season, protecting farmers from price collapses and families from price spikes.`,
        `End the illegal levies and checkpoints that add cost to every truck of food on our highways.`,
        `Support the traders and aggregators who distribute most of Nigeria's food with credit, proper storage and technology where needed.`,
      ],
    },
    { k: 'h3', t: `Modernise livestock` },
    {
      k: 'ul',
      items: [
        `Promote modern livestock systems as both a food policy and a peace policy. That means ranches developed voluntarily with willing states and communities, forage production and dairy, and the vaccination and tagging of animals. This government created a Ministry of Livestock Development in 2024. We will judge it, and ourselves, by output, not announcements.`,
      ],
    },
    { k: 'h3', t: `Protect the poorest now` },
    {
      k: 'ul',
      items: [
        `Use technology to deliver targeted food support to the poorest households, through a public, verifiable register and direct digital transfers that can be audited to the individual. In July 2026, the Auditor-General reported that the government could not show that ₦33.75 billion in cash transfers had reached genuine beneficiaries. That will not happen under us.`,
        `Cut the cost of moving food. We will end illegal roadside levies, reopen secured highways, move bulk food by rail and river, and convert food trucks to cheaper compressed natural gas (see Pillars 5 and 7).`,
      ],
    },
    { k: 'h2', t: `The role of states and local governments` },
    { k: 'p', t: `Food is grown in local government areas. We will agree on a clear division of work with every state and local government and reward those that deliver.` },
    {
      k: 'ul',
      items: [
        `**States and the FCT** will make land available, maintain rural roads, run extension services with federal support, and host the cluster processing and storage centres.`,
        `**Local governments** will register farmers on the verified digital register, manage community storage hubs and markets, and report local prices and output every month.`,
        `**Incentives:** through the National Economic Council, states and local governments that beat agreed targets for staple crops (grains and tubers) will receive performance grants, creating healthy competition between them.`,
        `**The federal government** will provide finance, research, standards, large irrigation schemes and security for farm corridors to the states and local governments that perform.`,
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`Food inflation`, `19.57% (Aug 2026)`, `Single digits`],
        [`People in acute food insecurity (lean season)`, `34.7 million projected (2026)`, `Halved by 2029; zero by 2031, measured by the Cadre Harmonisé lean-season projection`],
        [`Irrigated farmland`, `Well under 10% of irrigable land in use`, `1 million hectares`],
        [`Farmers using certified improved seed`, `Low; baseline to be surveyed in 2027`, `50%`],
        [`Cost of a basic food basket`, `To be published monthly from day 100`, `Falling relative to the minimum wage`],
      ],
    },
    { k: 'img', src: '/img/pillar-02-b.webp', alt: 'Peter Obi smiling and holding a baby' },
  ],
};

export const p03: Section = {
  slug: 'pillar-03',
  kind: 'pillar',
  n: `03`,
  eyebrow: `PILLAR 3`,
  title: `A stable economy and honest public finance`,
  img: '/img/pillar-03.webp',
  imgAlt: 'A hand fanning out one thousand naira notes',
  blocks: [
    { k: 'lead', t: `We will pursue economic stability that works for the people, not just for the spreadsheet.` },
    { k: 'p', t: `The APC government has lost control of the public purse:` },
    {
      k: 'ul',
      items: [
        `**The debt.** Public debt has reached ₦166.79 trillion. Interest is projected to take more than half of federal revenue in 2026 (IMF). In the first half of the year, the World Bank found that the federal government paid ₦7.7 trillion in interest against revenue of ₦6.2 trillion. The Finance Ministry disputes the World Bank's ratio, saying it includes debt serviced on behalf of the states.`,
        `**The deficit.** The 2026 budget was presented at ₦58 trillion. It came back from the National Assembly at ₦68.3 trillion, with a deficit of ₦31.5 trillion, about 6.4% of GDP. That is more than double the 3% limit in the Fiscal Responsibility Act.`,
        `**The borrowing.** Planned new borrowing for the year rose from ₦17.9 trillion to ₦29.2 trillion.`,
      ],
    },
    { k: 'p', t: `A government that borrows to pay interest and salaries is mortgaging our children's future.` },
    { k: 'p', t: `Our rule is simple: spend every naira on results, borrow only to build, and collect tax from those who can pay before asking more of those who cannot.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`To live within the Fiscal Responsibility Act's 3% deficit limit (the law)`, `A deficit of about 6.4% of GDP in the 2026 budget`, `Back within 3%, with recurrent spending fully covered by revenue by 2029`],
        [`Sustainable debt`, `Interest projected to take more than half of federal revenue`, `Interest below 35% of revenue by 2031`],
        [`Audited federal accounts within six months of year end (the law)`, `Accounts for 2023, 2024 and 2025 demanded by the House in 2026`, `Audited accounts published on time, every year`],
      ],
    },
    { k: 'h2', t: `Our tax policy` },
    { k: 'p', t: `The 2025 tax laws took steps towards simplicity, and we will not tear them up. We will review them and correct what hurts producers and the poor. We will then publish one official, gazetted code covering federal, state and local taxes and levies. Every Nigerian will be able to see in one place what they owe and to whom. Our tax system will rest on five principles:` },
    {
      k: 'ul',
      items: [
        `**One system for all three tiers.** We will adopt a standard tax system across federal, state and local government, ending tax multiplicity and double taxation.`,
        `**Incentives that build.** We will encourage governors to offer tax incentives that advance industrialisation, competitiveness, growth and infrastructure across the states and the FCT.`,
        `**Lower compliance costs.** We will use technology to reduce compliance costs, including excessive penalties and interest on late payments.`,
        `**Protect a living income.** We will raise the ₦800,000 tax-free threshold in the new law and index it to the real cost of a minimum living standard (food, rent, transport, education and healthcare), so that no household is taxed into poverty.`,
        `**Make paying easy.** We will give small firms free access to electronic invoicing, and bring all solid-mineral mining into the formal, tax-paying economy.`,
      ],
    },
    { k: 'h2', t: `What we will do` },
    { k: 'h3', t: `Run the budget like a household that intends to prosper` },
    {
      k: 'ul',
      items: [
        `At inauguration, set up a high-level team to identify waste, duplication, and misdirected spending across every ministry, department, and agency.`,
        `Move progressively to genuine zero-based budgeting, so that every line is justified by what it delivers, not rolled over from last year. We will restructure the Budget Office to deliver value for money.`,
        `Apply a Proof-of-Execution rule: no tranche of money is released until the last one has been independently verified as delivered, and the evidence is published.`,
        `Abolish the Service-Wide Votes as a standing pool of discretionary money. In the 2026 budget proposal, they came to about ₦8.7 trillion, roughly one naira in every seven (BudgIT). Legitimate items will be transferred to the responsible ministries or to the Contingency Fund, where they can be reviewed and audited.`,
        `Cap tax waivers and other tax expenditures at a fixed share of revenue, and publish every waiver, its beneficiary and its cost. The government publishes only a total. Customs told the Senate in 2026 that import-duty waivers approved in 2025 came to about ₦34 trillion, most of it for military hardware, and the beneficiaries have never been published.`,
        `Complete the move to full accrual accounting and publish audited federal accounts on time, as the law requires. In 2026, the House of Representatives had to order the Accountant-General and the Auditor-General to produce the overdue federal accounts for 2023, 2024 and 2025.`,
        `Obey the Fiscal Responsibility Act. That means publishing a Medium-Term Expenditure Framework with every budget and keeping spending, borrowing and waivers within its limits, not breaking them by the trillion.`,
      ],
    },
    { k: 'h3', t: `Bring debt under control` },
    {
      k: 'ul',
      items: [
        `Borrow only for projects that earn or save money. Every loan will be tied to a named project that generates the revenue to repay it, and every loan agreement will be published.`,
        `Refinance high-cost domestic debt as interest rates fall, through normal debt management. Nigeria will honour every obligation it has signed.`,
        `Bring interest payments below 35% of federal revenue by 2031.`,
      ],
    },
    { k: 'h3', t: `Widen the tax net, not the burden` },
    {
      k: 'ul',
      items: [
        `Review the tax laws in force since January 2026, but do not reopen them wholesale. We will not raise tax rates on households that already pay.`,
        `Make compliance easy for everyone: a single taxpayer identity and free e-invoicing. Paying must be easier than evading, with no new burden on investors who already comply. The genuinely poor stay exempt.`,
        `Focus enforcement on large corporations that exploit loopholes, not on the market woman. Micro-traders who choose it will get a single simplified return that replaces today's multiple levies and never adds to them, and the poorest stay exempt.`,
        `Root out corruption in tax administration. We will reform the tax institutions, digitise assessment and payment end-to-end to remove discretion, vet and rotate officials, and prosecute collusion between officials and evaders.`,
        `Make the Nigeria Revenue Service's mandate over oil and gas royalties real in practice, and complete the move to a single agency for taxes, royalties, and duties.`,
        `Use technology and positive incentives to drive voluntary compliance, raise collection rates, and end touting, thuggery, and leakages that plague revenue collection.`,
        `Once the base has widened, review the combined burden on companies, now 30% income tax plus a 4% development levy, and move towards a more competitive single rate with a possibility of a gradual reduction subject to improvements in collection.`,
        `Raise tax revenue from about 10% of GDP (on PwC's estimate; the government cites a higher figure on its own measure) to 15% by 2031 through increasing the base and the efficiency of collection and not the rate. We will not increase tax burden on Nigerians and businesses.`,
      ],
    },
    { k: 'h3', t: `Beat inflation at its source and keep the naira steady` },
    {
      k: 'ul',
      items: [
        `Respect the Central Bank's independence and focus it on price stability and a sound banking system, with an explicit single-digit inflation target.`,
        `Keep development lending out of the Central Bank, where it does not belong, and properly capitalise the Development Bank of Nigeria, the Bank of Industry and the Bank of Agriculture to do the job instead.`,
        `Keep a disciplined managed float, with no return to multiple exchange rates or hand-picked allocations of foreign exchange. The Central Bank will publish its interventions and keep to a target for reserve adequacy. We will strengthen the naira the lasting way: by borrowing less, exporting more, and importing less food, fuel and manufactured goods.`,
        `Keep easing interest rates as inflation falls, so that businesses can afford to borrow and produce.`,
        `Adopt a "twin peaks" model of financial regulation, with one regulator for the soundness of institutions (prudential regulation) and another for how they treat customers (conduct regulation). Supervision will be clear, and consumers protected.`,
      ],
    },
    { k: 'h3', t: `Plan, measure and deliver` },
    {
      k: 'ul',
      items: [
        `Replace the current national plan with our own four-year National Development Plan, with annual targets for every ministry. The President will chair an Economic Transformation Council that tracks delivery.`,
        `Appoint proven professionals to the posts that decide economic outcomes, including Finance, the Central Bank, NNPC, Nigeria Revenue Service, Customs and the Ports Authority.`,
        `Fund the National Bureau of Statistics to measure the informal and digital economy properly and to publish GDP for every state, and encourage every state to build its own statistics bureau.`,
        `Deepen the capital market as a source of long-term finance, and wind down AMCON on a published timetable.`,
      ],
    },
    { k: 'h3', t: `Respect work` },
    {
      k: 'ul',
      items: [
        `Carry out the minimum-wage review due in 2027 with labour and employers, against the real cost of living and productivity.`,
        `Make the non-payment of salaries and pensions a criminal offence, with personal liability for any accounting officer who diverts funds released for their payment.`,
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`Headline inflation`, `15.39% (Aug 2026)`, `Single digits, sustained`],
        [`Interest payments as a share of federal revenue`, `About 54% (2026, IMF)`, `Below 35%`],
        [`Tax revenue as a share of GDP`, `About 10% (2025–26, PwC estimate)`, `15%`],
        [`Federal budget deficit`, `₦31.5 trillion in the 2026 Appropriation Act, about 6.4% of GDP`, `Within the Fiscal Responsibility Act limit of 3% of GDP`],
        [`Tax waivers`, `Total only; beneficiaries not published`, `Capped, with every beneficiary published`],
      ],
    },
    { k: 'img', src: '/img/pillar-03-b.webp', alt: 'Peter Obi waving from a vehicle to a crowd on a busy street' },
  ],
};

export const p04: Section = {
  slug: 'pillar-04',
  kind: 'pillar',
  n: `04`,
  eyebrow: `PILLAR 4`,
  title: `From consumption to production: industry, enterprise and jobs`,
  img: '/img/pillar-04.webp',
  imgAlt: 'A smiling farmer in a straw hat with baskets of tomatoes behind him',
  blocks: [
    { k: 'lead', t: `No country has lifted millions out of poverty without a strong manufacturing base. In Nigeria, manufacturing produced just 7.72% of real GDP in the second quarter of 2026, and 93% of working Nigerians are in informal jobs (NBS, Q2 2024). In the second quarter of 2026, manufacturing grew more slowly than the economy as a whole, and the textile, garment and footwear industry has shrunk quarter after quarter. The APC government has promised to raise manufacturing to 20–25% of GDP by 2030. That promise is a slogan. We would rather promise 15% and meet it than promise 25% and fall short. Our target will be measured and published.` },
    { k: 'p', t: `Nigeria must industrialise, and we have done it before. In the years after independence, Nigeria built textile mills, vehicle assembly plants and processing industries almost from nothing. With good policy and reliable infrastructure, we can do better. Comparative advantage is built through consistency, discipline and investment. Our goal is to put Nigeria on a path to industrialisation within four years that no successor can reverse.` },
    { k: 'h2', t: `Promised, delivered, and what we will do` },
    {
      k: 'promise',
      head: PROMISE_HEAD,
      rows: [
        [`Manufacturing at 20–25% of GDP by 2030`, `7.72% of real GDP (Q2 2026)`, `15% by 2031, measured and published`],
        [`"Nigeria First" in public procurement (May 2025)`, `No published compliance`, `Enforce it and publish which agencies obey`],
        [`Revival of Ajaokuta`, `₦6 billion in salaries in the 2026 budget; no steel`, `Review every Ajaokuta agreement in our first year`],
      ],
    },
    { k: 'h2', t: `What we will do` },
    { k: 'h3', t: `Declare a manufacturing emergency on day one` },
    {
      k: 'ul',
      items: [
        `Put manufacturing at the centre of the Economic Transformation Council (Pillar 3). The President will chair it, with the relevant ministries, departments, and agencies, and industry representatives as members, and a delivery unit will drive it day-to-day.`,
        `Make the Bank of Industry, NEXIM Bank, SMEDAN, and the Raw Materials Research and Development Council work to a single plan, built around a short list of products with strong home and export demand.`,
        `Complete the merger of the Nigerian Investment Promotion Commission and the Nigerian Export Promotion Council, which this government approved in February 2024. The merged agency will scout for investors and help Nigerian firms sell abroad.`,
      ],
    },
    { k: 'h3', t: `Build where each region is strong` },
    { k: 'p', t: `Every zone will host industrial clusters sized to its strengths. Each will have guaranteed power (electricity), access roads, water, testing laboratories, training centres, and one-stop permits ready to go, with environmental impact assessments done.` },
    {
      k: 'table',
      tone: 'zone',
      head: [`Zone`, `Anchor locations`, `Lead industries`],
      rows: [
        [`North-West`, `Kano, Kaduna, Katsina, Sokoto`, `Textiles and garments, leather and footwear, groundnut and oilseed processing, dairy and meat`],
        [`North-East`, `Bauchi, Yola, Maiduguri, Yobe`, `Gum arabic, sesame, livestock processing, gypsum and limestone`],
        [`North-Central`, `Jos, Minna, Makurdi, Lokoja`, `Food processing, soybean, shea, tin and iron ore, steel at Ajaokuta`],
        [`South-West`, `Lagos, Ogun, Oyo, Osun`, `Cocoa, cassava starch and ethanol, electronics assembly, light engineering`],
        [`South-East`, `Aba, Nnewi, Enugu, Onitsha`, `Garments and footwear, auto parts, steel products, ceramics, oil palm`],
        [`South-South`, `Port Harcourt, Warri, Calabar, Uyo`, `Petrochemicals and fertiliser, rubber, fisheries, ship repair`],
      ],
    },
    {
      k: 'ul',
      items: [
        `Start with an industrial park in every state and extend towards every senatorial district, with grants and low-interest credit for tenants and a two-year holiday on rent and local levies. We will power and finish the special agro-industrial processing zones already started and build on them.`,
        `Modernise the existing clusters in Kano, Aba, Port Harcourt, Nnewi, Kaduna, Lagos and Ogun. We will make proper use of Nigeria's more than 50 licensed free trade zones, about 20 of which the zones’ authorities themselves say are not operating. A presidential committee will choose the priority zones and products.`,
        `Revive idle medium-sized factories with working capital and encourage them to form consortia that can supply the whole of Africa.`,
        `Court large investors in steel, petrochemicals, pharmaceuticals and vehicle manufacturing.`,
        `Review every agreement on the Ajaokuta Steel Complex within our first year. The 2026 budget pays ₦6 billion in Ajaokuta salaries for a plant that produces no steel.`,
        `Invite back the vehicle makers that once assembled in Kano, Lagos, Kaduna, Enugu, Ibadan, and Bauchi, as well as those operating today.`,
      ],
    },
    { k: 'h3', t: `Put the small business first` },
    {
      k: 'ul',
      items: [
        `Turn the National Credit Guarantee Company, launched in 2025, into a real MSME finance facility. We will capitalise it properly and publish its loan book. Viable small firms must be able to borrow at rates they can repay.`,
        `Enforce the concessionary interest rates on intervention funds for small businesses. We will work with the Bank of Industry, the Development Bank of Nigeria, and other development finance institutions to ensure the money reaches small firms at the advertised rates.`,
        `Create a well-run venture fund for young founders, so that a Nigerian with a good idea can build it from home. It will bring together the Startup Act seed fund and the iDICE programme, whose $618 million has been slow to reach the young people it was meant for.`,
        `Cut the multiple taxes, levies and permits that make it so costly to start and run a firm.`,
      ],
    },
    { k: 'h3', t: `Buy Nigerian and sell to the world` },
    {
      k: 'ul',
      items: [
        `Enforce the margin of preference in the Public Procurement Act and the "Nigeria First" policy, and publish which agencies obey it. A policy that nobody checks is packaging, not policy.`,
        `Require every major federal project to demonstrate the jobs, technology transfer, and local content it will deliver, and enforce the requirement.`,
        `Make Nigeria the manufacturing hub for West and Central Africa under the African Continental Free Trade Area. We will start with refined products, petrochemicals, plastics, pharmaceuticals, garments and processed food.`,
        `Hold firms that receive state support to published targets for productivity, local content, jobs and exports. Support ends when they miss their targets.`,
      ],
    },
    { k: 'h3', t: `Mine for Nigeria` },
    {
      k: 'ul',
      items: [
        `Bring artisanal miners into a licensed, taxed and safe system that formalises them without abusing them. We will shut down illegal operations and process more minerals at home.`,
      ],
    },
    { k: 'h3', t: `Skill the workforce` },
    {
      k: 'ul',
      items: [
        `Scale up the national skills qualification framework so that welders, electricians, mechanics and tailors hold certificates recognised at home and abroad, reaching hundreds of thousands of artisans, not hundreds.`,
        `In partnership with the states, upgrade and build technical colleges and vocational centres, starting with one in every state, each matched to the resources of its area.`,
        `Seek an amendment to the TETFund Act so that private universities can compete for funding. They will apply through a separate competitive window, judged by an independent review body, without reducing the share that public institutions already receive.`,
        `Establish a Green Army that uses international climate finance to employ young people in reforestation, erosion control and renewable energy.`,
      ],
    },
    { k: 'h2', t: `How you will know` },
    {
      k: 'measure',
      head: MEASURE_HEAD,
      rows: [
        [`Manufacturing share of real GDP`, `7.72% (Q2 2026)`, `At least 15% by 2031, on a path to 20% and above`],
        [`Non-oil exports`, `$6.1 billion (2025)`, `At least $12 billion a year`],
        [`Industrial clusters operating`, `Scattered, under-powered estates`, `In every state, with guaranteed power`],
        [`MSMEs financed through the guarantee facility`, `Not published`, `1 million`],
        [`Share of workers in formal jobs`, `7% (Q2 2024)`, `Rising every year`],
      ],
    },
  ],
};
