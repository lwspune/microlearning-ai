import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Russia's October Revolution was celebrated in the Soviet Union every 7 November. How can an October revolution fall in November?`,
    reveal: t`Russia then used the old Julian calendar, 13 days behind the Western one. The October Revolution, 25 October by Russia's calendar, fell on 7 November in the West.`,
  },
  explanation: {
    intuition: [
      t`Two **world wars**, in 1914 to 1918 and 1939 to 1945, drew in most of the great powers.`,
      t`The first ended with the Treaty of Versailles and a **League of Nations** meant to keep the peace.`,
      t`In 1917 two revolutions in Russia ended the Tsar's rule and brought Lenin's **Bolsheviks** to power.`,
      t`Between the wars dictators rose: **Mussolini** in Italy in 1922, then **Hitler** in Germany after a great economic slump.`,
      t`After the second war, the **United Nations** and the Bretton Woods institutions were set up.`,
      t`The USA and the USSR then faced each other in a **Cold War** until the USSR broke up in 1991.`,
    ],
    figure: F.twentiethIdea,
    formal: [
      {
        title: "The First World War",
        figure: F.firstWorldWar,
        points: [
          t`The **First World War** (1914 to 1918) was fought mainly in Europe, between two groups of allied powers.`,
          t`The **Triple Entente** joined Britain, France and Russia; the **Triple Alliance** joined Germany, Austria-Hungary and Italy.`,
          t`In June 1914 Archduke **Franz Ferdinand**, heir to Austria-Hungary's throne, was assassinated at **Sarajevo**.`,
          t`Within weeks the alliances turned this crisis into a European war.`,
          t`Italy stayed out at first, then joined the Entente side, the **Allies**, in 1915.`,
          t`The USA joined the Allies in 1917; Germany signed an **armistice**, an agreement to stop fighting, in November 1918.`,
        ],
      },
      {
        title: "The peace of 1919",
        figure: F.peace1919,
        points: [
          t`US President **Woodrow Wilson**'s **Fourteen Points** (1918) proposed a league of nations to keep the peace.`,
          t`The **Treaty of Versailles** (1919) took Germany's colonies, limited its army and blamed it for the war.`,
          t`It also made Germany pay **reparations**: payments for the damage the war had done.`,
          t`The **League of Nations** began work in 1920, with its seat at Geneva.`,
          t`The US Senate refused to accept the treaty, and the USA never joined the League.`,
          t`The war turned Europe from a continent of creditors into one of debtors, and raised soldiers above civilians.`,
        ],
      },
      {
        title: "Russia before 1917",
        figure: F.russiaBefore,
        points: [
          t`Tsar **Nicholas II** ruled Russia as an **autocrat**: a ruler whose power no parliament limited.`,
          t`Russia's **Social Democratic Workers Party** split: **Lenin**'s **Bolsheviks** wanted a disciplined party that controlled its membership.`,
          t`The **Mensheviks** wanted the party open to all, as in Germany.`,
          t`On **Bloody Sunday**, in January 1905, troops fired on a workers' procession at the Tsar's Winter Palace.`,
          t`It set off the **1905 Revolution**; lawyers, doctors and engineers formed the **Union of Unions**.`,
          t`The Union demanded a **Constituent Assembly**; the Tsar allowed an elected parliament, the **Duma**, but kept his power.`,
        ],
      },
      {
        title: "1917: two revolutions",
        figure: F.revolutions1917,
        points: [
          t`In February 1917 food shortages and war losses led to strikes and mutinies in Petrograd.`,
          t`Tsar Nicholas II gave up his throne, and a **Provisional Government**, a temporary one, took over.`,
          t`It kept Russia in the war; from July 1917 **Alexander Kerensky** headed it.`,
          t`Lenin returned in April; his **April Theses** demanded an end to the war, land for peasants and nationalised banks.`,
          t`A Bolshevik slogan of 1917 was 'Peace, Land, Bread'.`,
          t`In the **October Revolution** of 1917 the Bolsheviks overthrew Kerensky's Provisional Government.`,
        ],
      },
      {
        title: "Building the Soviet Union",
        figure: F.sovietUnion,
        points: [
          t`By the **Treaty of Brest-Litovsk** (1918), the Bolsheviks made peace with Germany.`,
          t`A civil war followed, which the Bolsheviks' Red Army won by the early 1920s.`,
          t`Lenin's **New Economic Policy** (1921) let peasants sell surplus grain and allowed small private trade.`,
          t`The **USSR**, the Union of Soviet Socialist Republics, was formed in 1922.`,
          t`After Lenin died in 1924, **Joseph Stalin** rose to lead it.`,
          t`From the late 1920s Stalin's **Five-Year Plans** built industry, and **collectivisation** forced peasants onto collective farms.`,
        ],
      },
      {
        title: "Depression and dictators",
        figure: F.depressionDictators,
        points: [
          t`The **Great Depression**, a deep world slump, began around 1929, with the Wall Street crash; in the USA, Roosevelt's **New Deal** answered it.`,
          t`**Fascism** is rule by one leader and party that crush opposition and glorify the nation and war.`,
          t`In 1922 **Mussolini** led his fascists' **March on Rome** and became Italy's prime minister.`,
          t`Germany's **Weimar Republic** was weakened by reparations, soaring prices and the Depression.`,
          t`In January 1933 President Hindenburg appointed **Hitler**, leader of the **Nazi** party, Chancellor of Germany.`,
          t`The **Enabling Act** (March 1933) let Hitler rule by decree; other parties were soon banned.`,
        ],
      },
      {
        title: "The Second World War",
        figure: F.secondWorldWar,
        points: [
          t`Germany invaded Poland on 1 September 1939; Britain and France then declared war on Germany.`,
          t`The **Axis** powers, Germany, Italy and Japan, fought the **Allies**, led by Britain, the USSR and the USA.`,
          t`Germany attacked the USSR in June 1941; Japan bombed **Pearl Harbor** in December 1941, bringing the USA in.`,
          t`On **D-Day**, in June 1944, Allied troops landed in Normandy, France.`,
          t`Germany surrendered in May 1945; after US atomic bombs on **Hiroshima** and **Nagasaki** in August, Japan surrendered.`,
          t`The Nazis' **Nuremberg Laws** (1935) stripped Jews of citizenship; in the **Holocaust** they killed about six million Jews.`,
        ],
      },
      {
        title: "New world institutions",
        figure: F.institutions,
        points: [
          t`In July 1944 the Allies met at **Bretton Woods**, USA, to plan the post-war world economy.`,
          t`They set up the **International Monetary Fund** and the **International Bank for Reconstruction and Development**, the World Bank.`,
          t`The **Bretton Woods system** fixed exchange rates: currencies were pegged to the US dollar, and the dollar to gold.`,
          t`The **United Nations Charter** was signed at the **San Francisco** conference in June 1945.`,
          t`The **United Nations** came into being on 24 October 1945; it took the place of the League of Nations.`,
        ],
      },
      {
        title: "The Cold War",
        figure: F.coldWar,
        points: [
          t`The **Cold War** was a rivalry between the USA and the USSR, without a direct war between the two.`,
          t`The **Truman Doctrine** (1947) offered US help to countries resisting communism: a policy of **containment**.`,
          t`The **Marshall Plan** gave US aid to rebuild the economies of Western Europe.`,
          t`The US-led alliance **NATO** was formed in 1949; the USSR's **Warsaw Pact** followed in 1955.`,
          t`The **Korean War** (1950 to 1953) and the **Cuban Missile Crisis** (1962) were among its tensest moments.`,
          t`In 1961 East Germany built the **Berlin Wall** to cut East Berlin off from West Berlin.`,
        ],
      },
      {
        title: "A new map, an ending",
        figure: F.newMap,
        points: [
          t`In the decades after 1945 most colonies in Asia and Africa won independence: India in 1947, Algeria from France in 1962.`,
          t`Many new states, India among them, joined neither bloc and formed the **Non-Aligned Movement**.`,
          t`In China, Mao Zedong's communists founded the **People's Republic of China** on 1 October 1949.`,
          t`**Gorbachev**, Soviet leader from 1985, brought **glasnost**, openness, and **perestroika**, restructuring.`,
          t`The Berlin Wall fell on 9 November 1989, and Germany was reunited in October 1990.`,
          t`The USSR was dissolved in December 1991; its break-up marked the end of the Cold War.`,
        ],
      },
    ],
    worked: {
      prompt: t`Put these events of the Second World War in order, earliest first: (a) D-Day; (b) Germany invades Poland; (c) atomic bombs fall on Hiroshima and Nagasaki; (d) Japan bombs Pearl Harbor.`,
      steps: [
        t`Germany invaded Poland on 1 September 1939, and the war began: **(b)** comes first.`,
        t`Japan bombed Pearl Harbor in December 1941, bringing the USA into the war: **(d)**.`,
        t`Allied troops landed in Normandy on D-Day, June 1944: **(a)**.`,
        t`The atomic bombs fell in August 1945, months after Germany had surrendered: **(c)** comes last.`,
      ],
      answer: t`(b), (d), (a), (c).`,
      figure: F.twentiethWorked,
    },
    visualSpec: t`A timeline from 1905 to 1991 with tracks for wars, revolutions and institutions; tapping an event shows who led it and what it changed.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Folds the 1905 Revolution into 1917: places Bloody Sunday in 1917, as the start of the revolution that ended the Tsar's rule.",
      remediation: "Bloody Sunday came in January 1905 and set off the 1905 Revolution, after which the Tsar allowed a Duma. The Tsar gave up his throne only in February 1917.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks only workers and peasants rose in 1905, and that the middle classes stood by the Tsar.",
      remediation: "In 1905 lawyers, doctors, engineers and other middle-class workers formed the Union of Unions and demanded a Constituent Assembly.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Sees the Russian Revolution as the Bolsheviks' work alone: thinks they overthrew the Tsar, and misses the risings that came before.",
      remediation: "Russia rose in 1905, and in February 1917 the Tsar gave up his throne to a Provisional Government. In October 1917 the Bolsheviks overthrew that government, headed by Kerensky.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Swaps Lenin's and Stalin's parts: credits Stalin with leading the October Revolution or with the New Economic Policy.",
      remediation: "Lenin wrote the April Theses, led the October Revolution and began the New Economic Policy in 1921. Stalin rose after Lenin died in 1924 and brought collectivisation and the Five-Year Plans.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks the horror of the First World War turned Europe against dictators and soldiers.",
      remediation: "The war glorified soldiers and national honour, and popular support grew for conservative dictatorships that had recently come to power.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Mixes up the League of Nations and the United Nations: thinks the USA joined the League, credits the League to Roosevelt, or dates the UN to 1919.",
      remediation: "Wilson proposed the League, set up in 1920 under the peace of 1919, but the USA never joined it. The UN Charter was signed at San Francisco in 1945, and the USA was a founder.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Swaps Hitler and Mussolini: gives Hitler the March on Rome of 1922, or thinks he seized power by force.",
      remediation: "Mussolini led the March on Rome in 1922. Hitler was appointed Chancellor of Germany by President Hindenburg in January 1933.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Misplaces the Bretton Woods system: thinks it drew up the UN Charter, or that it let exchange rates float.",
      remediation: "The Bretton Woods conference (1944) set up the IMF and the World Bank, with fixed exchange rates pegged to the US dollar. The UN Charter was signed at San Francisco in 1945.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Swaps the Cold War alliances: thinks NATO was the Soviet-led alliance.",
      remediation: "NATO, formed in 1949, was the US-led Western alliance. The USSR led the Warsaw Pact, formed in 1955.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Misplaces the Berlin Wall in time: thinks it went up as the war ended in 1945, or came down after the USSR broke up.",
      remediation: "The Berlin Wall was built in 1961 and fell on 9 November 1989. Germany was reunited in 1990, and the USSR was dissolved in December 1991.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2026 Apr 71d1df16" },
      stem: t`Consider the following statements about the Russian Revolution of 1905: (1) The incident known as Bloody Sunday started the series of events called the 1905 Revolution; (2) Lawyers, doctors, engineers and other middle-class workers formed the Union of Unions and demanded a Constituent Assembly. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "russia_1905" } },
      options: [
        { key: "A", text: t`2 only`, correct: false, misconceptionId: "C04-M1", value: "two_only" },
        { key: "B", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C04-M3", value: "neither_true" },
        { key: "C", text: t`Both 1 and 2`, correct: true, value: "both_true" },
        { key: "D", text: t`1 only`, correct: false, misconceptionId: "C04-M2", value: "one_only" },
      ],
      solution: {
        steps: [
          t`In January 1905 troops fired on a workers' procession: Bloody Sunday set off the 1905 Revolution. Statement 1 is right.`,
          t`That year middle-class workers formed the Union of Unions and demanded a Constituent Assembly. Statement 2 is right too.`,
          t`So both statements are correct.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2021 Apr 5e9cdb16" },
      stem: t`Which one of the following statements about Russia in 1917 is correct? (Months are by the Russian calendar of the time.)`,
      verify: { kind: "value", inputs: {  }, params: { q: "russia_1917" } },
      options: [
        { key: "A", text: t`In October the Bolsheviks overthrew Tsar Nicholas II and ended his rule.`, correct: false, misconceptionId: "C04-M3", value: "overthrew_tsar" },
        { key: "B", text: t`In October the Bolsheviks seized power under Stalin's leadership.`, correct: false, misconceptionId: "C04-M4", value: "stalin_led_october" },
        { key: "C", text: t`In January the shooting of marching workers on Bloody Sunday set off the revolution.`, correct: false, misconceptionId: "C04-M1", value: "bloody_sunday_1917" },
        { key: "D", text: t`In October the Bolsheviks overthrew the Provisional Government headed by Kerensky.`, correct: true, value: "overthrew_kerensky" },
      ],
      solution: {
        steps: [
          t`In October 1917 the Bolsheviks, led by Lenin, overthrew the Provisional Government headed by Alexander Kerensky.`,
          t`The Tsar had already given up his throne in February 1917.`,
          t`Bloody Sunday belongs to January 1905, and Stalin rose to lead only after Lenin died in 1924.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2023 Sep 3f0dcdc9" },
      stem: t`Which one of the following statements about the years after the First World War is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "after_ww1" } },
      options: [
        { key: "A", text: t`The USA joined the new League of Nations to help keep the peace.`, correct: false, misconceptionId: "C04-M6", value: "usa_joined_league" },
        { key: "B", text: t`Hitler seized power in Germany by a march on the capital in 1922.`, correct: false, misconceptionId: "C04-M7", value: "hitler_march_1922" },
        { key: "C", text: t`Europe turned from a continent of creditors into one of debtors.`, correct: true, value: "creditors_to_debtors" },
        { key: "D", text: t`Support for dictators fell as people turned against war and soldiers.`, correct: false, misconceptionId: "C04-M5", value: "dictators_lost_support" },
      ],
      solution: {
        steps: [
          t`The war cost Europe so much that, from a continent of creditors, it turned into one of debtors.`,
          t`Support grew for conservative dictatorships, and the USA never joined the League of Nations.`,
          t`The March on Rome in 1922 was Mussolini's; Hitler was appointed Chancellor in 1933.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2020 Apr 2203a738" },
      stem: t`Which one of the following statements about the end of the Second World War is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "end_ww2" } },
      options: [
        { key: "A", text: t`The United Nations Charter was part of the Treaty of Versailles.`, correct: false, misconceptionId: "C04-M6", value: "un_from_versailles" },
        { key: "B", text: t`The Bretton Woods conference drew up the United Nations Charter.`, correct: false, misconceptionId: "C04-M8", value: "bretton_woods_un" },
        { key: "C", text: t`The Berlin Wall was built across Berlin as the war ended in 1945.`, correct: false, misconceptionId: "C04-M10", value: "wall_built_1945" },
        { key: "D", text: t`The United Nations Charter was signed at San Francisco in 1945.`, correct: true, value: "charter_san_francisco" },
      ],
      solution: {
        steps: [
          t`The UN Charter was signed at the San Francisco conference in June 1945.`,
          t`The Treaty of Versailles (1919) belongs to the First World War, and Bretton Woods (1944) set up the IMF and World Bank.`,
          t`The Berlin Wall went up only in 1961.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2019 Apr 9dccd434" },
      stem: t`Which one of the following statements about the years after 1945 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "after_1945" } },
      options: [
        { key: "A", text: t`The Berlin Wall came down only after the USSR broke up.`, correct: false, misconceptionId: "C04-M10", value: "wall_fell_after_ussr" },
        { key: "B", text: t`The Truman Doctrine (1947) aimed to contain communism.`, correct: true, value: "truman_containment" },
        { key: "C", text: t`NATO, formed in 1949, was the military alliance led by the USSR.`, correct: false, misconceptionId: "C04-M9", value: "nato_soviet_led" },
        { key: "D", text: t`The Bretton Woods system let exchange rates float freely.`, correct: false, misconceptionId: "C04-M8", value: "floating_rates" },
      ],
      solution: {
        steps: [
          t`The Truman Doctrine of 1947 offered US help to countries resisting communism: containment.`,
          t`NATO was the US-led alliance; the USSR led the Warsaw Pact. Bretton Woods fixed exchange rates.`,
          t`The Wall fell in November 1989, two years before the USSR was dissolved in December 1991.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2019 Apr 1c1ebf88" },
      stem: t`Which one of the following pairs of a leader and a programme or event is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "leaders" } },
      options: [
        { key: "A", text: t`Lenin: the April Theses (1917)`, correct: true, value: "lenin_april_theses" },
        { key: "B", text: t`Stalin: the New Economic Policy (1921)`, correct: false, misconceptionId: "C04-M4", value: "stalin_nep" },
        { key: "C", text: t`Hitler: the March on Rome (1922)`, correct: false, misconceptionId: "C04-M7", value: "hitler_march_on_rome" },
        { key: "D", text: t`F. D. Roosevelt: the League of Nations (1920)`, correct: false, misconceptionId: "C04-M6", value: "roosevelt_league" },
      ],
      solution: {
        steps: [
          t`Lenin set out the April Theses in 1917: an end to the war, land for peasants, nationalised banks.`,
          t`The New Economic Policy (1921) was Lenin's, and the March on Rome (1922) was Mussolini's.`,
          t`Wilson proposed the League of Nations; Roosevelt's era brought the New Deal and plans for the UN.`,
        ],
      },
    },
  ],
};
