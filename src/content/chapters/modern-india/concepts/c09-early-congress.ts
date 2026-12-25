import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`In the 1880s a retired British official, A. O. Hume, helped educated Indians from many regions come together in one body. Why would a Briton help Indians organise against British policies?`,
    reveal: t`Hume believed Indians needed a peaceful, all-India forum for their grievances. Some later writers said he meant it as a 'safety valve' to let off discontent. Many historians reject that view: Indians had been building their own associations for over thirty years, and they used Hume's help for their own ends.`,
  },
  explanation: {
    intuition: [
      t`By the 1870s English-educated Indians, such as lawyers, teachers and journalists, were reading and writing about how India was ruled.`,
      t`They formed **associations**, bodies of people who meet and act together for a shared aim.`,
      t`Harsh laws and racial insults in the 1870s and 1880s made them angrier.`,
      t`In December 1885 leaders from many regions met at Bombay and founded the **Indian National Congress**.`,
      t`Its early leaders, the **Moderates**, asked for reforms within British rule, by petitions and debate.`,
      t`They also showed how British rule was making India poorer.`,
    ],
    figure: F.congressRoots,
    formal: [
      {
        title: "Associations before the Congress",
        figure: F.associationsLadder,
        points: [
          t`British Indian Association (Calcutta, 1851): it spoke mainly for Indian landlords.`,
          t`East India Association (London, 1866): Dadabhai Naoroji founded it to win British opinion for Indian demands.`,
          t`Poona Sarvajanik Sabha (1870): M. G. Ranade was among its leading figures.`,
          t`Indian Association (Calcutta, 1876): Surendranath Banerjea and Ananda Mohan Bose founded it, drawing in the educated middle class.`,
          t`Madras Mahajana Sabha (1884) and Bombay Presidency Association (1885) followed.`,
          t`Pherozeshah Mehta, K. T. Telang and Badruddin Tyabji founded the Bombay Presidency Association.`,
        ],
      },
      {
        title: "Grievances under Lytton",
        points: [
          t`Lord Lytton was the Viceroy from 1876 to 1880.`,
          t`The **Vernacular Press Act** (1878) let the government curb newspapers in Indian languages that criticised it.`,
          t`The **Arms Act** (1878) barred Indians from keeping arms without a licence.`,
          t`The top age for the Indian Civil Service (ICS) examination, held only in London, was cut from 21 to 19.`,
          t`That made it even harder for Indians to enter the ICS.`,
          t`Lytton's successor, Lord Ripon, repealed the Vernacular Press Act in 1882.`,
        ],
      },
      {
        title: "The Ilbert Bill (1883)",
        figure: F.ilbertChain,
        points: [
          t`Under Ripon, the law member C. P. Ilbert brought in a bill in 1883.`,
          t`It would let Indian judges try Europeans in criminal cases, putting them on a par with British judges.`,
          t`Europeans in India protested loudly and forced the government to back down.`,
          t`Indians saw the racial bias in British rule more clearly than before.`,
          t`They also saw how well an organised, all-India protest could work.`,
        ],
      },
      {
        title: "The Congress is founded",
        figure: F.firstSession,
        points: [
          t`A. O. Hume, a retired British official of the ICS, helped bring leaders from many regions together.`,
          t`The first session was planned for Poona, but was moved to Bombay because of a cholera outbreak there.`,
          t`It met at Gokuldas Tejpal Sanskrit College, Bombay, in December 1885.`,
          t`72 delegates came from all over India; **W. C. Bonnerji** presided, and Hume became general secretary.`,
          t`Lord Dufferin was then the Viceroy.`,
          t`The Congress said it spoke for all Indians, whatever their class, colour, caste, creed, language or gender.`,
        ],
      },
      {
        title: "The safety-valve view",
        points: [
          t`A **safety valve** lets off pressure so that a machine does not burst.`,
          t`One theory says Hume founded the Congress as a safety valve, to let off Indian discontent and protect British rule.`,
          t`It is a theory, not a settled fact; many historians reject it.`,
          t`They point out that Indian associations had been growing for decades before Hume's role.`,
          t`Some argue Indian leaders used Hume's help, since officials were less likely to suspect a body a Briton backed.`,
        ],
      },
      {
        title: "The next sessions",
        figure: F.sessionsMap,
        points: [
          t`1886: the second session met at Calcutta, with Dadabhai Naoroji presiding.`,
          t`That year the Indian Association's National Conference merged with the Congress.`,
          t`1887: at Madras, Badruddin Tyabji became the first Muslim president of the Congress.`,
          t`From 1885 the Congress met once a year, usually in late December, in a different city each time.`,
        ],
      },
      {
        title: "Who the Moderates were",
        points: [
          t`From 1885 to 1905 the Congress was led by leaders later called the **Moderates**.`,
          t`They included Dadabhai Naoroji, Pherozeshah Mehta, Badruddin Tyabji, W. C. Bonnerji and Surendranath Banerjea.`,
          t`Romesh Chunder Dutt (R. C. Dutt) and G. K. Gokhale were Moderates too; M. G. Ranade, a judge and reformer, guided many of them.`,
          t`Gokhale, a follower of Ranade, founded the Servants of India Society in 1905.`,
          t`Many early leaders were lawyers, journalists or teachers, mostly from Bombay and Calcutta.`,
        ],
      },
      {
        title: "How the Moderates worked",
        points: [
          t`They used constitutional means, within the law: petitions, resolutions, meetings and speeches.`,
          t`They wrote in newspapers and sent speakers around the country to build public opinion.`,
          t`They believed the British respected freedom and justice, and would grant just demands.`,
          t`So their task, they felt, was to make the government aware of Indian feelings.`,
          t`By the 1890s Tilak, Bipin Chandra Pal and Lala Lajpat Rai criticised this as 'politics of prayers'.`,
        ],
      },
      {
        title: "What the Moderates demanded",
        points: [
          t`More Indians in the Legislative Councils, and more power for the councils.`,
          t`Indians in high posts, with ICS examinations held in India as well as in London.`,
          t`Separation of the judiciary from the executive, so officials could not also act as judges.`,
          t`Repeal of the Arms Act, and freedom of speech and expression.`,
          t`A cut in military spending, lower land revenue, and more money for irrigation.`,
        ],
      },
      {
        title: "Naoroji and the drain",
        figure: F.naorojiLadder,
        points: [
          t`The Moderates argued that British rule had brought poverty and famines to India.`,
          t`Naoroji called the outflow of wealth to Britain the **drain**; see the colonial economy concept.`,
          t`His book Poverty and Un-British Rule in India came out in 1901; R. C. Dutt wrote The Economic History of India.`,
          t`In 1892 Naoroji was elected to the British House of Commons.`,
          t`He presided over the Congress three times: 1886, 1893 and 1906.`,
        ],
      },
      {
        title: "What the early Congress achieved",
        points: [
          t`Its pressure helped bring the Indian Councils Act 1892, which enlarged the councils.`,
          t`It spread political awareness and built an all-India platform.`,
          t`It drew mainly the educated few; peasants and workers were not yet in it.`,
          t`By 1905 younger leaders wanted bolder methods; the next concept takes up that story.`,
        ],
      },
    ],
    worked: {
      figure: F.lyttonRipon,
      prompt: t`Sort these into measures of Lord Lytton's government and of Lord Ripon's: (a) the Vernacular Press Act; (b) the Ilbert Bill; (c) the Arms Act; (d) the repeal of the Vernacular Press Act.`,
      steps: [
        t`Lytton was Viceroy from 1876 to 1880; Ripon followed him.`,
        t`(a) and (c) were both passed in 1878: Lytton's.`,
        t`(d) came in 1882, when Ripon repealed the press law: Ripon's.`,
        t`(b) The Ilbert Bill came in 1883, under Ripon: Ripon's.`,
      ],
      answer: t`Lytton: (a), (c). Ripon: (b), (d).`,
    },
    visualSpec: t`A map of India with the early associations (Calcutta 1851 and 1876, Poona 1870, Madras 1884, Bombay 1885) lighting up, then lines joining them to Bombay in December 1885.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Confuses the British Indian Association (1851) with the Indian Association (1876) because of the names.",
      remediation: "The British Indian Association (Calcutta, 1851) spoke mainly for landlords. The Indian Association (Calcutta, 1876) of Surendranath Banerjea drew in the educated middle class.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Takes Naoroji's East India Association for a body in India, like the Calcutta associations.",
      remediation: "Dadabhai Naoroji founded the East India Association in London in 1866, to win British opinion. The Indian Association was Surendranath Banerjea's, at Calcutta in 1876.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Gives A. O. Hume credit for everything: takes him for the first president and his Indian National Union for the first association.",
      remediation: "Hume helped bring leaders together, but W. C. Bonnerji presided over the first session in 1885. Indian associations, such as the British Indian Association of 1851, had existed for decades.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Swaps the first two sessions of the Congress, putting Naoroji in the chair in 1885.",
      remediation: "The first session met at Bombay in December 1885 under W. C. Bonnerji. Dadabhai Naoroji presided over the second, at Calcutta in 1886.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Gets the Ilbert Bill controversy backwards, thinking Indians opposed it.",
      remediation: "The Ilbert Bill would have let Indian judges try Europeans. Europeans in India opposed it and forced the government to back down, which angered Indians.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Mixes up the measures of Lytton and Ripon.",
      remediation: "Lytton (1876 to 1880) passed the Vernacular Press Act and the Arms Act in 1878. Ripon repealed the press law in 1882, and the Ilbert Bill came under him in 1883.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Credits the Moderates with the methods and aims of later nationalists: boycott, mass agitation, complete independence.",
      remediation: "The Moderates worked within the law, by petitions, resolutions and meetings, and asked for reforms within British rule. Boycott came with the Swadeshi movement of 1905; complete independence was adopted in 1929.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Thinks the Moderates had lost faith in British justice even while petitioning.",
      remediation: "The Moderates believed the British respected freedom and justice and would grant just demands once they knew Indian feelings. Doubt about that faith marked the critics who came after them.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Takes the Moderates for loyalists who praised British rule and raised no criticism.",
      remediation: "The Moderates criticised British rule sharply: Naoroji and R. C. Dutt showed how it drained India's wealth. They asked for cuts in military spending and more say for Indians.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Takes the safety-valve theory of the Congress's founding for a settled fact.",
      remediation: "The safety-valve view, that Hume founded the Congress to protect British rule, is only a theory. Many historians reject it, since Indians had been organising for decades before 1885.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2018 Apr 04741b1e" },
      stem: t`Which association, set up in Calcutta in 1851, spoke mainly for the interests of Indian landlords?`,
      verify: { kind: "value", inputs: {  }, params: { q: "bia" } },
      options: [
        { key: "A", text: t`The East India Association`, correct: false, misconceptionId: "C09-M2", value: "east_india_association" },
        { key: "B", text: t`The Indian National Union`, correct: false, misconceptionId: "C09-M3", value: "indian_national_union" },
        { key: "C", text: t`The British Indian Association`, correct: true, value: "british_indian_association" },
        { key: "D", text: t`The Indian Association of Calcutta`, correct: false, misconceptionId: "C09-M1", value: "indian_association" },
      ],
      solution: {
        steps: [
          t`The British Indian Association was set up in Calcutta in 1851 and spoke mainly for landlords.`,
          t`The Indian Association came in 1876, and Naoroji founded the East India Association in London in 1866.`,
          t`Hume's Indian National Union came only in the 1880s, just before the Congress.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 337c70c8" },
      stem: t`Which one of the following statements about the founding of the Indian National Congress is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "founding" } },
      options: [
        { key: "A", text: t`W. C. Bonnerji presided over its first session, at Bombay.`, correct: true, value: "bombay_1885_72" },
        { key: "B", text: t`A. O. Hume presided over its first session, at Poona.`, correct: false, misconceptionId: "C09-M3", value: "hume_presided" },
        { key: "C", text: t`Dadabhai Naoroji presided over its first session, at Calcutta.`, correct: false, misconceptionId: "C09-M4", value: "calcutta_naoroji" },
        { key: "D", text: t`Historians agree it was set up only as a safety valve for British rule.`, correct: false, misconceptionId: "C09-M10", value: "safety_valve_agreed" },
      ],
      solution: {
        steps: [
          t`The first session met at Gokuldas Tejpal Sanskrit College, Bombay, in December 1885; 72 delegates came.`,
          t`W. C. Bonnerji presided, not Hume, who was its general secretary.`,
          t`Naoroji presided over the second session, at Calcutta in 1886.`,
          t`The safety-valve view is a theory that many historians reject.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2017 Sep a8087428" },
      stem: t`Which one of the following statements about the Ilbert Bill (1883) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ilbert" } },
      options: [
        { key: "A", text: t`Indian leaders opposed it, while Europeans in India supported it.`, correct: false, misconceptionId: "C09-M5", value: "indians_opposed" },
        { key: "B", text: t`Lord Lytton's government brought it in, along with the Arms Act.`, correct: false, misconceptionId: "C09-M6", value: "lytton_brought" },
        { key: "C", text: t`Indians answered it with a nationwide boycott of British goods.`, correct: false, misconceptionId: "C09-M7", value: "boycott_answer" },
        { key: "D", text: t`It would let Indian judges try Europeans in criminal cases.`, correct: true, value: "indian_judges_try_europeans" },
      ],
      solution: {
        steps: [
          t`The Ilbert Bill (1883) would let Indian judges try Europeans in criminal cases.`,
          t`Europeans in India opposed it; Indians supported it and were angered when the government backed down.`,
          t`It came under Ripon, not Lytton, and there was no boycott: the early nationalists petitioned and held meetings.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 8078ab17" },
      stem: t`Consider the following statements about the Moderates who led the Congress from 1885 to 1905: (1) They pressed their demands by constitutional means: petitions, resolutions, meetings and speeches. (2) They held that British rule could not be reformed, so appeals to the British were useless. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "methods" } },
      options: [
        { key: "A", text: t`1 only`, correct: true, value: "one_only" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C09-M7", value: "two_only" },
        { key: "C", text: t`Both 1 and 2`, correct: false, misconceptionId: "C09-M8", value: "both" },
        { key: "D", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C09-M9", value: "neither" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: the Moderates used petitions, resolutions, meetings and speeches, within the law.`,
          t`Statement 2 is wrong: they believed the British would grant just demands once made aware of them.`,
          t`So 1 only.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Dadabhai Naoroji is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "naoroji" } },
      options: [
        { key: "A", text: t`He founded the Indian Association at Calcutta in 1876.`, correct: false, misconceptionId: "C09-M2", value: "founded_indian_association" },
        { key: "B", text: t`He argued that British rule had made India richer.`, correct: false, misconceptionId: "C09-M9", value: "rule_made_richer" },
        { key: "C", text: t`He was elected to the British House of Commons in 1892.`, correct: true, value: "commons_1892" },
        { key: "D", text: t`He presided over the first session of the Congress, in 1885.`, correct: false, misconceptionId: "C09-M4", value: "first_president" },
      ],
      solution: {
        steps: [
          t`Naoroji was elected to the British House of Commons in 1892.`,
          t`He presided over the second session (1886), not the first, and founded the East India Association in London.`,
          t`He argued that British rule drained India's wealth and kept it poor.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following was a demand of the Indian National Congress in its first twenty years (1885 to 1905)?`,
      verify: { kind: "value", inputs: {  }, params: { q: "demand" } },
      options: [
        { key: "A", text: t`Repeal of Lord Ripon's Vernacular Press Act`, correct: false, misconceptionId: "C09-M6", value: "repeal_ripon_press_act" },
        { key: "B", text: t`Civil service examinations held in India too`, correct: true, value: "ics_in_india" },
        { key: "C", text: t`Complete independence from British rule`, correct: false, misconceptionId: "C09-M7", value: "complete_independence" },
        { key: "D", text: t`More spending on the army to guard the frontiers`, correct: false, misconceptionId: "C09-M9", value: "more_army_spending" },
      ],
      solution: {
        steps: [
          t`The early Congress asked for ICS examinations in India as well as in London, so Indians could reach high posts.`,
          t`It asked for a cut in military spending, not more, and for reforms within British rule, not independence.`,
          t`Ripon repealed the Vernacular Press Act in 1882; Lytton had passed it, so it was no longer in force.`,
        ],
      },
    },
  ],
};
