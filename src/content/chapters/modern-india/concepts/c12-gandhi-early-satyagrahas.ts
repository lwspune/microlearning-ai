import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c12: Concept = {
  id: "C12",
  status: "approved",
  hook: {
    prompt: t`One cold night in June 1893 a young Indian lawyer with a first-class ticket was put off a train at Pietermaritzburg, in South Africa, because a white passenger objected. Why does that night matter to India's freedom struggle?`,
    reveal: t`The lawyer was Mohandas Karamchand Gandhi. Insults like this one set him on two decades of struggle for the rights of Indians in South Africa, and there he worked out satyagraha, the method he later brought home to India.`,
  },
  explanation: {
    intuition: [
      t`Gandhi spent over twenty years in South Africa, fighting laws that treated Indians as inferior.`,
      t`There he shaped **satyagraha**: resisting an unjust law openly, without violence, and accepting the punishment.`,
      t`He came home in 1915 and spent a year travelling to learn about India.`,
      t`In 1917 and 1918 he led three local struggles: of indigo growers, of peasants and of mill workers.`,
      t`In 1919 the Rowlatt Act let the government jail Indians without trial, and Gandhi called a nationwide protest.`,
      t`At Jallianwala Bagh in Amritsar, troops then fired on an unarmed crowd, and Indian anger grew.`,
    ],
    figure: F.gandhiLadder,
    formal: [
      {
        title: "Gandhi in South Africa",
        points: [
          t`In 1893 Gandhi, a young lawyer, went to Natal in South Africa to work on a case for an Indian firm.`,
          t`Indians there, traders and labourers alike, faced laws and insults that treated them as inferior.`,
          t`In 1894 Gandhi founded the **Natal Indian Congress** to speak for them.`,
          t`In 1903 he started a newspaper, **Indian Opinion**, to put their case.`,
          t`He set up the **Phoenix Settlement** near Durban (1904) and **Tolstoy Farm** near Johannesburg (1910).`,
          t`These were communities where his co-workers lived simply, shared the work and trained for the struggle.`,
        ],
      },
      {
        title: "Satyagraha takes shape",
        points: [
          t`**Satyagraha** means 'insistence on truth': opposing an injustice without violence and accepting the penalty.`,
          t`In 1906 the Transvaal proposed a law, enacted in 1907, making Indians register, give fingerprints and carry a certificate, like a pass.`,
          t`Gandhi led Indians in refusing to obey it; many, Gandhi among them, went to jail.`,
          t`Protests went on for years, with strikes and marches; a 1914 settlement removed some grievances.`,
          t`NCERT says it was in South Africa that Gandhi first forged satyagraha, his method of non-violent protest.`,
          t`He left South Africa in 1914 with the method tested and his name known in India.`,
        ],
      },
      {
        title: "Return to India, 1915",
        points: [
          t`Gandhi landed at Bombay on 9 January 1915; the day is now marked as Pravasi Bharatiya Divas.`,
          t`He took Gopal Krishna Gokhale, the Moderate leader, as his political guru.`,
          t`On Gokhale's advice he spent a year travelling across British India to know its land and people.`,
          t`In 1915 he set up an **ashram** (a community where people live and work together) at Kochrab, Ahmedabad.`,
          t`In 1917 the ashram moved to the banks of the Sabarmati river: the **Sabarmati Ashram**.`,
        ],
      },
      {
        title: "The speech at Banaras, 1916",
        points: [
          t`His first major public appearance in India was at the opening of Banaras Hindu University, February 1916.`,
          t`Princes, donors and Congress leaders sat in the audience.`,
          t`Gandhi charged the Indian elite with not caring for the labouring poor.`,
          t`He said Indian nationalism must speak for the peasants and workers who made up most of India.`,
          t`In 1917 he put this into practice, first among the peasants of Champaran.`,
        ],
      },
      {
        title: "Champaran, 1917",
        figure: F.tinkathia,
        points: [
          t`Champaran is a district in north Bihar, where European planters grew **indigo**, a plant that gives blue dye.`,
          t`Under the **tinkathia** system, tenants had to grow indigo on three-twentieths of their land for the planters.`,
          t`They had to sell it at prices the planters fixed; NCERT says Gandhi sought them secure tenure and a free choice of crops.`,
          t`Rajkumar Shukla, a cultivator of Champaran, met Gandhi at the Lucknow Congress of 1916 and persuaded him to come.`,
          t`Gandhi reached Champaran in April 1917; ordered to leave the district, he refused, and the order was dropped.`,
          t`An inquiry, with Gandhi a member, led to the end of the tinkathia system.`,
        ],
      },
      {
        title: "Who worked at Champaran",
        points: [
          t`Rajendra Prasad and J. B. Kripalani worked with Gandhi there; both later became national leaders.`,
          t`Mazharul Haq, a Bihar lawyer, and Mahadev Desai, later Gandhi's secretary, joined too.`,
          t`They took down the statements of thousands of peasants about their treatment.`,
          t`Champaran was Gandhi's first satyagraha in India, not his first anywhere: South Africa came first.`,
        ],
      },
      {
        title: "Ahmedabad mill strike, 1918",
        points: [
          t`In 1918, in Ahmedabad, cotton mill owners and their workers quarrelled over wages.`,
          t`Gandhi took up the workers' cause and asked for a 35 per cent rise in wages.`,
          t`Anusuya Sarabhai, sister of the mill owner Ambalal Sarabhai, stood with the workers.`,
          t`When the strikers began to waver, Gandhi went on a fast to keep them firm.`,
          t`The owners agreed to settle by arbitration, and the workers got the 35 per cent rise, by the usual account.`,
          t`Of his three early satyagrahas, it was the one fought by industrial workers, not peasants.`,
        ],
      },
      {
        title: "Kheda, 1918",
        figure: F.earlySatyagrahas,
        points: [
          t`In Kheda district, Gujarat, the crops failed in 1918, and plague had struck too.`,
          t`The peasants asked for **remission** (cancellation) of that year's land revenue; the government refused.`,
          t`Gandhi advised them to withhold the revenue until their demand was met.`,
          t`Vallabhbhai Patel, then a lawyer in Ahmedabad, joined Gandhi in the campaign.`,
          t`The government agreed to collect the revenue only from peasants who could pay, and the campaign ended.`,
          t`Do not mix it up with Bardoli: that revenue campaign, led by Patel, came ten years later, in 1928.`,
        ],
      },
      {
        title: "The Rowlatt Act, 1919",
        points: [
          t`The Act followed the report of the Sedition Committee, chaired by Justice Sidney Rowlatt.`,
          t`It was passed in March 1919, despite the united opposition of the Indian members of the Imperial Legislative Council.`,
          t`It let the government detain suspects without trial, often quoted as for up to two years.`,
          t`It also let political cases be tried by judges without a jury; Lord Chelmsford was Viceroy.`,
          t`People summed it up as 'no dalil, no vakil, no appeal': no argument, no lawyer, no appeal.`,
          t`It is not the Government of India Act 1919, the reform Act that brought dyarchy later that year.`,
        ],
      },
      {
        title: "The Rowlatt satyagraha",
        points: [
          t`Gandhi started a Satyagraha Sabha in February 1919, whose members pledged to break the Act.`,
          t`He called a nationwide **hartal** for 6 April 1919.`,
          t`In a hartal, shops close and work stops for the day as a protest.`,
          t`It was Gandhi's first all-India protest; cities across India stopped work.`,
          t`In places, especially Punjab, the protests turned violent, and the government cracked down.`,
          t`On 10 April 1919 two Amritsar leaders, Saifuddin Kitchlew and Satyapal, were arrested, and riots broke out.`,
        ],
      },
      {
        title: "Jallianwala Bagh, 13 April 1919",
        figure: F.jallianwalaLadder,
        points: [
          t`On 13 April 1919, the festival of Baisakhi, a crowd gathered in Jallianwala Bagh, a walled ground in Amritsar.`,
          t`Some had come for the festival; others were at a meeting against the arrests.`,
          t`General Dyer brought in troops, blocked the narrow way out and ordered them to fire without warning.`,
          t`The government's own figure was 379 killed; the Congress's inquiry put the number near 1,000.`,
          t`Martial law followed in Punjab, with floggings and other humiliating punishments.`,
        ],
      },
      {
        title: "After the massacre",
        points: [
          t`In October 1919 the government set up the **Hunter Committee** to inquire into the Punjab disorders.`,
          t`It criticised Dyer, who was removed from his command; the Congress held an inquiry of its own.`,
          t`In May 1919 Rabindranath Tagore gave up his knighthood in protest.`,
          t`In 1920 Gandhi returned his **Kaiser-i-Hind** medal, a British award for public service, as Non-Cooperation began.`,
          t`These events helped turn Gandhi from a loyal critic into an opponent of British rule; Non-Cooperation came next.`,
        ],
      },
    ],
    worked: {
      figure: F.gandhiOrder,
      prompt: t`Put these in order, earliest first: (a) the Kheda satyagraha; (b) Gandhi's return to India from South Africa; (c) the passing of the Rowlatt Act; (d) the Champaran satyagraha.`,
      steps: [
        t`(b) Gandhi landed at Bombay in January 1915.`,
        t`(d) He went to Champaran in April 1917.`,
        t`(a) Kheda came in 1918, the year of the Ahmedabad mill strike.`,
        t`(c) The Rowlatt Act was passed in March 1919.`,
      ],
      answer: t`(b), (d), (a), (c).`,
    },
    visualSpec: t`A timeline from 1893 to 1919 beside two maps, South Africa and India: tapping each event lights its place (Durban, Champaran, Ahmedabad, Kheda, Amritsar) and shows who struggled, against what, and how it ended.`,
  },
  misconceptions: [
    {
      id: "C12-M1",
      mistake: "Thinks Gandhi first used satyagraha in India, at Champaran, and worked in South Africa only as a lawyer.",
      remediation: "Gandhi first forged satyagraha in South Africa, from 1906, against a law that made Indians register. Champaran (1917) was his first satyagraha in India.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M2",
      mistake: "Mixes up Gandhi's bases: puts the Sabarmati or Kochrab ashram in South Africa, or Phoenix and Tolstoy Farm in India.",
      remediation: "The Phoenix Settlement (near Durban) and Tolstoy Farm (near Johannesburg) were in South Africa. In India he set up the Kochrab ashram in 1915, which moved to the Sabarmati in 1917.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M3",
      mistake: "Swaps Champaran and Kheda: puts revenue remission in Champaran or indigo in Kheda, or gives Patel the Champaran role.",
      remediation: "Champaran (Bihar, 1917) was against forced indigo growing; Rajkumar Shukla brought Gandhi there. Kheda (Gujarat, 1918) sought remission of revenue after a crop failure; Vallabhbhai Patel joined it.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M4",
      mistake: "Mixes up peasants and workers: takes the Kheda or Champaran peasants for mill or factory workers.",
      remediation: "Champaran's indigo growers and Kheda's cultivators were peasants. The Ahmedabad satyagraha of 1918 was the one fought by industrial workers, the city's cotton mill hands.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M5",
      mistake: "Misdates Gandhi's return: thinks he was back in India by 1905 and led the Swadeshi movement against the partition of Bengal.",
      remediation: "Gandhi was in South Africa from 1893 to 1914 and returned in January 1915. The Swadeshi movement of 1905 was led mainly by the Extremists, such as Tilak, Lajpat Rai and Bipin Chandra Pal.",
      fallback: { kind: "concept", id: "C10" },
    },
    {
      id: "C12-M6",
      mistake: "Confuses Kheda (1918) with the Bardoli satyagraha of 1928, since both were Gujarat revenue campaigns with Patel.",
      remediation: "Kheda was in 1918, among Gandhi's first satyagrahas in India. Bardoli, led by Vallabhbhai Patel against a rise in land revenue, came ten years later, in 1928.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M7",
      mistake: "Confuses the Rowlatt Act with the Government of India Act 1919, the reform Act that brought dyarchy.",
      remediation: "The Rowlatt Act (March 1919) was a repressive law: it let the government detain suspects without trial. Dyarchy came with the Government of India Act 1919, the Montagu–Chelmsford reforms.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M8",
      mistake: "Reverses cause and effect: thinks the Jallianwala Bagh massacre came first, and the Rowlatt Act or satyagraha came after it.",
      remediation: "The Rowlatt Act was passed in March 1919 and the hartal against it was held on 6 April. The massacre came after, on 13 April 1919, amid the protests.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M9",
      mistake: "Misplaces the Hunter Committee: takes it for the Congress's own inquiry, or thinks its report led to the Rowlatt Act.",
      remediation: "The government set up the Hunter Committee in October 1919 to inquire into the Punjab disorders; the Congress held a separate inquiry. The Rowlatt Act came from Justice Rowlatt's Sedition Committee.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M10",
      mistake: "Swaps the honours given up after the massacre: thinks Gandhi gave up a knighthood, or Tagore returned the Kaiser-i-Hind.",
      remediation: "Rabindranath Tagore gave up his knighthood in May 1919. Gandhi, who was never knighted, returned his Kaiser-i-Hind medal in 1920, as Non-Cooperation began.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C12-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2020 Apr 8ba643c9" },
      stem: t`Which one of the following statements about Gandhi's years in South Africa (1893 to 1914) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "south_africa" } },
      options: [
        { key: "A", text: t`He worked there only as a lawyer; his first satyagraha came at Champaran.`, correct: false, misconceptionId: "C12-M1", value: "champaran_first" },
        { key: "B", text: t`He founded the Sabarmati Ashram there, near Durban, as his first base.`, correct: false, misconceptionId: "C12-M2", value: "sabarmati_durban" },
        { key: "C", text: t`He came back from there in 1905 to lead the Swadeshi movement.`, correct: false, misconceptionId: "C12-M5", value: "returned_1905" },
        { key: "D", text: t`He first used satyagraha there, against a law making Indians register.`, correct: true, value: "sa_satyagraha" },
      ],
      solution: {
        steps: [
          t`In South Africa Gandhi first used satyagraha, from 1906, against a Transvaal law making Indians register.`,
          t`Champaran (1917) was his first satyagraha in India; the Sabarmati Ashram was in Ahmedabad, India.`,
          t`He returned only in 1915; the Swadeshi movement of 1905 was led mainly by the Extremists.`,
        ],
      },
    },
    {
      id: "C12-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2019 Sep cff36b3b" },
      stem: t`Which one of the following pairs of one of Gandhi's early satyagrahas and its cause is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Kheda, 1928: remission of land revenue`, correct: false, misconceptionId: "C12-M6", value: "kheda_1928" },
        { key: "B", text: t`Ahmedabad, 1918: mill workers' demand for higher wages`, correct: true, value: "ahmedabad_wages" },
        { key: "C", text: t`Champaran, 1917: remission of revenue after a crop failure`, correct: false, misconceptionId: "C12-M3", value: "champaran_revenue" },
        { key: "D", text: t`Kheda, 1918: a strike by textile mill workers`, correct: false, misconceptionId: "C12-M4", value: "kheda_mill_strike" },
      ],
      solution: {
        steps: [
          t`Ahmedabad, 1918, was a dispute between mill owners and workers over wages.`,
          t`Kheda, 1918, was a peasants' demand for remission of revenue; Champaran, 1917, was against forced indigo growing.`,
          t`Bardoli, not Kheda, was the revenue campaign of 1928.`,
        ],
      },
    },
    {
      id: "C12-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice bcef6442" },
      stem: t`Which one of the following statements about the Champaran satyagraha (1917) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "champaran" } },
      options: [
        { key: "A", text: t`It was the first time Gandhi had used satyagraha anywhere.`, correct: false, misconceptionId: "C12-M1", value: "first_ever" },
        { key: "B", text: t`Planters made tenants grow indigo on three-twentieths of their land.`, correct: true, value: "tinkathia" },
        { key: "C", text: t`Vallabhbhai Patel invited Gandhi there and led the campaign with him.`, correct: false, misconceptionId: "C12-M3", value: "patel_invited" },
        { key: "D", text: t`Workers in the planters' indigo factories struck work for higher wages.`, correct: false, misconceptionId: "C12-M4", value: "factory_strike" },
      ],
      solution: {
        steps: [
          t`Under the tinkathia system, planters made tenants grow indigo on three-twentieths of their land.`,
          t`Rajkumar Shukla, a local cultivator, brought Gandhi there; Patel worked with Gandhi at Kheda, in 1918.`,
          t`The indigo growers were tenant peasants, not factory workers, and Gandhi had used satyagraha in South Africa first.`,
        ],
      },
    },
    {
      id: "C12-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2025 Apr 39c3f783" },
      stem: t`Which one of the following statements about the Rowlatt Act of 1919 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rowlatt_act" } },
      options: [
        { key: "A", text: t`It followed the report of the Hunter Committee.`, correct: false, misconceptionId: "C12-M9", value: "hunter_report" },
        { key: "B", text: t`It let the government detain suspects without a trial.`, correct: true, value: "detention_without_trial" },
        { key: "C", text: t`It brought dyarchy to the provinces, with Indian ministers.`, correct: false, misconceptionId: "C12-M7", value: "dyarchy" },
        { key: "D", text: t`It was passed after the Jallianwala Bagh massacre, to curb protest.`, correct: false, misconceptionId: "C12-M8", value: "after_massacre" },
      ],
      solution: {
        steps: [
          t`The Rowlatt Act of March 1919 let the government detain suspects without a trial.`,
          t`It followed Justice Rowlatt's Sedition Committee; the Hunter Committee came later, after the massacre.`,
          t`The massacre came after the Act, in April; dyarchy came with the Government of India Act 1919.`,
        ],
      },
    },
    {
      id: "C12-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Jallianwala Bagh massacre at Amritsar is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "jallianwala" } },
      options: [
        { key: "A", text: t`Gandhi launched the Rowlatt satyagraha as a protest against it.`, correct: false, misconceptionId: "C12-M8", value: "satyagraha_against_it" },
        { key: "B", text: t`Gandhi gave up his British knighthood soon afterwards.`, correct: false, misconceptionId: "C12-M10", value: "gandhi_knighthood" },
        { key: "C", text: t`General Dyer had his troops fire on the crowd without warning.`, correct: true, value: "dyer_ordered" },
        { key: "D", text: t`The Congress set up the Hunter Committee to inquire into it.`, correct: false, misconceptionId: "C12-M9", value: "hunter_by_congress" },
      ],
      solution: {
        steps: [
          t`On 13 April 1919 General Dyer had his troops fire on the crowd without warning.`,
          t`The government, not the Congress, set up the Hunter Committee; the Congress held its own inquiry.`,
          t`The Rowlatt satyagraha came before the massacre; Tagore gave up his knighthood, and Gandhi returned his Kaiser-i-Hind medal.`,
        ],
      },
    },
    {
      id: "C12-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 1d15a43b" },
      stem: t`Gandhi's first call for an all-India hartal was a protest against which one of the following?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hartal" } },
      options: [
        { key: "A", text: t`The Jallianwala Bagh massacre`, correct: false, misconceptionId: "C12-M8", value: "jallianwala_massacre" },
        { key: "B", text: t`Dyarchy under the Government of India Act 1919`, correct: false, misconceptionId: "C12-M7", value: "act_1919_dyarchy" },
        { key: "C", text: t`The partition of Bengal`, correct: false, misconceptionId: "C12-M5", value: "partition_bengal" },
        { key: "D", text: t`The Rowlatt Act`, correct: true, value: "rowlatt_act" },
      ],
      solution: {
        steps: [
          t`Gandhi called the hartal of 6 April 1919 against the Rowlatt Act.`,
          t`The massacre came later, on 13 April, and dyarchy came with a different Act at the end of 1919.`,
          t`In 1905, when Bengal was partitioned, Gandhi was still in South Africa.`,
        ],
      },
    },
  ],
};
