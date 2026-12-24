import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In the 1730s a new shuttle let British weavers work much faster. Over the next decades, inventors raced to build spinning machines, not better looms. Why spinning?`,
    reveal: t`Faster weaving used up thread faster than spinners at their wheels could make it. The spinning jenny, the water frame and the mule answered that shortage; machine weaving caught up later with the power loom.`,
  },
  explanation: {
    intuition: [
      t`Before the 1700s, most cloth in Britain was spun and woven by hand, often at home.`,
      t`Then machines, driven by water and later by steam, did the work in **factories**.`,
      t`This change in how goods were made is called the **Industrial Revolution**; Britain led it, from about 1780.`,
      t`Coal, iron, banks, markets and workers from the countryside helped Britain go first.`,
      t`Canals and then railways moved coal and goods faster and more cheaply.`,
      t`Towns grew, workers protested and organised, and thinkers argued about who should own the machines.`,
    ],
    figure: F.industrialIdea,
    formal: [
      {
        title: "Naming the change",
        figure: F.namingChange,
        points: [
          t`The **Industrial Revolution** was the shift from hand tools at home to power-driven machines in factories.`,
          t`In Britain the main changes came between about 1780 and 1850.`,
          t`Scholars such as **Georges Michelet** in France and **Friedrich Engels** in Germany used the term.`,
          t`NCERT credits the economist **Arnold Toynbee** (1852–83) with its first use in English, for the changes of 1760 to 1820.`,
          t`His talks were printed after his death as Lectures on the Industrial Revolution in England (1884).`,
          t`It is older than Toynbee: the French economist J. A. Blanqui used it in 1837, and is often called its first user.`,
        ],
      },
      {
        title: "Why Britain came first",
        figure: F.whyBritain,
        points: [
          t`Britain had been politically stable since the seventeenth century, with one set of laws and one currency.`,
          t`An **enclosure** fenced open fields and common land into large private farms.`,
          t`Enclosures and new farming methods, the **agricultural revolution**, pushed many small farmers off the land.`,
          t`Some of them moved to towns and became workers in the new industries.`,
          t`London was a centre of trade and finance; the **Bank of England** was founded in 1694, and country banks followed.`,
          t`Colonies and overseas trade supplied raw cotton and bought British goods.`,
        ],
      },
      {
        title: "Coal and iron",
        figure: F.coalIron,
        points: [
          t`Britain had plenty of coal and iron ore, often found in the same basins.`,
          t`**Coke** is coal heated to drive off its impurities; it burns hotter and cleaner.`,
          t`In 1709 **Abraham Darby** smelted iron in a blast furnace with coke, at Coalbrookdale.`,
          t`Before this, iron makers used charcoal, made from wood that was growing scarce.`,
          t`In the 1780s **Henry Cort** brought in the **puddling** furnace, which stirred molten iron to remove impurities.`,
          t`Cort also used a **rolling mill** to press hot iron into bars and sheets.`,
        ],
      },
      {
        title: "The cotton machines",
        figure: F.cottonMachines,
        points: [
          t`**John Kay**'s **flying shuttle** (1733) let a weaver weave wider cloth, faster.`,
          t`**James Hargreaves**'s **spinning jenny** (around 1765) let one worker, turning a wheel by hand, spin many threads at once.`,
          t`**Richard Arkwright**'s **water frame** (1769) used water power and spun thread strong enough for pure cotton cloth.`,
          t`**Samuel Crompton**'s **mule** (1779) combined features of the jenny and the water frame, spinning thread strong and fine.`,
          t`**Edmund Cartwright**'s **power loom**, in the 1780s, made weaving a machine's work.`,
          t`In the United States, **Eli Whitney**'s **cotton gin** (1793) separated the seeds from raw cotton.`,
        ],
      },
      {
        title: "Steam power",
        figure: F.steamPower,
        points: [
          t`In 1698 **Thomas Savery** built a steam engine called the Miner's Friend, to pump water out of mines.`,
          t`In 1712 **Thomas Newcomen** built a better engine, but it too mainly pumped water from mines.`,
          t`**James Watt** improved Newcomen's engine; he took out his first patent in 1769.`,
          t`From 1775 Watt worked in partnership with **Matthew Boulton**, a Birmingham manufacturer.`,
          t`Watt's engine turned steam from a mere pump into a **prime mover**: a source of power for machines.`,
          t`Factories no longer had to stand beside rivers for water power.`,
        ],
      },
      {
        title: "Canals and railways",
        figure: F.canalsRailways,
        points: [
          t`Canals came first: **James Brindley**'s **Bridgewater Canal** (1761) carried coal from the mines at Worsley to Manchester.`,
          t`In 1804 **Richard Trevithick** ran one of the first steam locomotives on rails, in Wales.`,
          t`In 1825 the **Stockton–Darlington** line opened, the first public railway to use steam locomotives.`,
          t`In 1830 the **Liverpool–Manchester** line opened.`,
          t`**George Stephenson** and his son Robert built the **Rocket**, which won the 1829 trials held to choose its engines.`,
          t`NCERT also prints 1814 for the Rocket; 1814 was Stephenson's first engine, the Blücher. The Rocket ran in 1829.`,
        ],
      },
      {
        title: "Factories, towns and children",
        figure: F.factoriesTowns,
        points: [
          t`A **factory** is a building where workers run machines under one roof, for fixed hours.`,
          t`Towns such as Manchester grew fast, with crowded, unhealthy housing.`,
          t`Women and children worked long hours in mills and mines for low wages.`,
          t`The **Factory Act of 1833** allowed children under nine to work only in silk factories.`,
          t`It also limited older children's hours and set up factory inspectors.`,
          t`Later laws went further: the Mines Act of 1842 kept women and young boys out of underground work.`,
        ],
      },
      {
        title: "Workers protest and organise",
        figure: F.workersOrganise,
        points: [
          t`**Luddism**, from 1811, was a protest named after a probably legendary leader, General Ned Ludd.`,
          t`Luddites broke machines, but they also demanded a minimum wage and work for those whom machines had replaced.`,
          t`They asked for control over the labour of women and children, and the right to form **trade unions**.`,
          t`A **trade union** is a body of workers who bargain together for wages and conditions.`,
          t`The Combination Acts of 1799 and 1800 banned unions; they were repealed in 1824.`,
          t`The **Chartists** drew up the **People's Charter** (1838), asking for votes for all men over 21 and a secret ballot.`,
        ],
      },
      {
        title: "Free markets and early socialists",
        figure: F.marketsSocialists,
        points: [
          t`**Adam Smith**'s The Wealth of Nations (1776) argued for **laissez-faire**: the state should leave trade and industry alone.`,
          t`**Socialists** opposed private property in the means of production and wanted it owned by society.`,
          t`**Robert Owen**, a British mill owner, ran the New Lanark mills in Scotland as a model community.`,
          t`Owen later tried a cooperative community, New Harmony, in Indiana, USA.`,
          t`The French thinker **Saint-Simon** wanted industry planned for the good of all; his followers were early socialists.`,
          t`The Frenchman **Louis Blanc** wanted the government to back cooperatives in place of capitalist firms.`,
        ],
      },
      {
        title: "Marx, Engels and the spread",
        figure: F.marxSpread,
        points: [
          t`**Capitalism** is a system in which private owners hold the factories and hire workers for wages.`,
          t`**Friedrich Engels** described factory workers' lives in The Condition of the Working Class in England (1845).`,
          t`**Karl Marx** and Engels wrote **The Communist Manifesto** (1848), calling on workers to overthrow capitalism.`,
          t`Marx's **Das Kapital**, whose first volume appeared in 1867, analysed how capitalism works.`,
          t`Industry spread to Germany and the United States, and to Japan after the **Meiji Restoration** (1868).`,
          t`A second wave, from the later nineteenth century, brought chemicals, electricity and steel.`,
        ],
      },
    ],
    worked: {
      prompt: t`Name the person behind each: (a) the spinning mule; (b) the power loom; (c) the Rocket locomotive; (d) The Communist Manifesto.`,
      steps: [
        t`(a) **Samuel Crompton** built the mule (1779), which combined features of the jenny and the water frame.`,
        t`(b) **Edmund Cartwright** built the power loom in the 1780s, which made weaving a machine's work.`,
        t`(c) **George Stephenson** and his son Robert built the Rocket for the Liverpool–Manchester line.`,
        t`(d) **Karl Marx** and **Friedrich Engels** wrote The Communist Manifesto in 1848.`,
      ],
      answer: t`(a) Crompton, (b) Cartwright, (c) George Stephenson, (d) Marx and Engels.`,
      figure: F.industrialWorked,
    },
    visualSpec: t`A timeline from 1698 to 1848 with a British map; tapping a machine shows its inventor, what it did and what problem it answered.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Swaps the spinning machines and their makers: the jenny with Arkwright, or water power with Hargreaves's hand-turned jenny.",
      remediation: "Hargreaves's spinning jenny was turned by hand. Arkwright's water frame used water power and spun a strong thread.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Mixes up spinning and weaving: thinks the flying shuttle spun thread, or that machine weaving came before the spinning machines.",
      remediation: "Kay's flying shuttle (1733) sped up weaving, and spinners could not keep up. The jenny, water frame and mule spun thread; the power loom came later.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Gets the steam story wrong: credits James Watt with the first steam engine, or thinks the early pumping engines drove factory machines.",
      remediation: "Savery (1698) and Newcomen (1712) built engines that pumped water out of mines. Watt improved Newcomen's engine, and his engine came to drive factory machines.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks Britain lacked coal and iron of its own.",
      remediation: "Britain had plenty of coal and iron ore, often in the same basins. Coal fed its steam engines, and coke smelted its iron.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks the state planned and ran early industry, and reads laissez-faire as state control, counting Adam Smith among the socialists.",
      remediation: "Private owners built Britain's mills, often with loans from banks. Adam Smith's Wealth of Nations argued for laissez-faire: the state should leave trade and industry alone.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Misses the agricultural revolution's part: thinks enclosures kept small farmers on their land.",
      remediation: "Enclosures turned open fields and common land into large private farms. Many small farmers lost their land, and some went to work in the towns.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Puts the railways before the canals, or gives a canal to a railway builder.",
      remediation: "Canals came first: James Brindley built the Bridgewater Canal in 1761. Steam railways followed, with the Stockton–Darlington line in 1825.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Confuses the Luddites with the Chartists.",
      remediation: "The Luddites, from 1811, broke machines and demanded a minimum wage and the right to form unions. The Chartists drew up the People's Charter of 1838, asking for votes for all men.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Mixes up the early socialists and their work: puts Robert Owen among the Luddites, or gives him Marx's Communist Manifesto.",
      remediation: "Robert Owen, a mill owner, ran New Lanark as a model community. Marx and Engels wrote The Communist Manifesto (1848); Marx wrote Das Kapital.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks Engels gave English the term 'Industrial Revolution'.",
      remediation: "Michelet in France and Engels in Germany used the term. NCERT credits Arnold Toynbee with its first use in English; his lectures were printed in 1884.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2026 Apr e3f3f54b" },
      stem: t`Which one of the following pairs of an invention and its inventor is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Miner's Friend steam engine: James Watt`, correct: false, misconceptionId: "C03-M3", value: "miners_friend_watt" },
        { key: "B", text: t`Bridgewater Canal: George Stephenson`, correct: false, misconceptionId: "C03-M7", value: "bridgewater_stephenson" },
        { key: "C", text: t`Spinning jenny: Richard Arkwright`, correct: false, misconceptionId: "C03-M1", value: "jenny_arkwright" },
        { key: "D", text: t`Flying shuttle: John Kay`, correct: true, value: "shuttle_kay" },
      ],
      solution: {
        steps: [
          t`John Kay invented the flying shuttle in 1733; so this pair is right.`,
          t`Hargreaves made the spinning jenny; Arkwright made the water frame.`,
          t`Savery built the Miner's Friend in 1698; Watt later improved Newcomen's engine.`,
          t`James Brindley built the Bridgewater Canal; George Stephenson built locomotives.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2023 Sep 84910a79" },
      stem: t`Which one of the following statements about the cotton machines of eighteenth-century Britain is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cotton" } },
      options: [
        { key: "A", text: t`Arkwright's water frame spun thread fit for pure cotton cloth.`, correct: true, value: "water_frame_strong" },
        { key: "B", text: t`Newcomen's steam engine of 1712 drove the first spinning jennies.`, correct: false, misconceptionId: "C03-M3", value: "newcomen_jennies" },
        { key: "C", text: t`Kay's flying shuttle was a machine for spinning thread.`, correct: false, misconceptionId: "C03-M2", value: "shuttle_spun" },
        { key: "D", text: t`Hargreaves's spinning jenny was driven by water power.`, correct: false, misconceptionId: "C03-M1", value: "jenny_water_power" },
      ],
      solution: {
        steps: [
          t`Arkwright's water frame spun a strong thread, so pure cotton cloth could be woven.`,
          t`Hargreaves's jenny was turned by hand; the water frame was the machine that used water power.`,
          t`The flying shuttle sped up weaving, and Newcomen's engine pumped water from mines.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2024 Sep 4ec26b25" },
      stem: t`Which one of the following statements about steam power in eighteenth-century Britain is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "steam" } },
      options: [
        { key: "A", text: t`James Watt built the first steam engine, the Miner's Friend of 1698.`, correct: false, misconceptionId: "C03-M3", value: "watt_first_engine" },
        { key: "B", text: t`Britain's steam engines burned wood, since it had little coal of its own.`, correct: false, misconceptionId: "C03-M4", value: "steam_burned_wood" },
        { key: "C", text: t`Steam railways carried Britain's coal before its first canals were dug.`, correct: false, misconceptionId: "C03-M7", value: "railways_before_canals" },
        { key: "D", text: t`Watt's engine made steam power drive factory machines, not just mine pumps.`, correct: true, value: "watt_factory_power" },
      ],
      solution: {
        steps: [
          t`Savery's and Newcomen's engines mainly pumped water out of mines.`,
          t`Watt improved Newcomen's engine, and his engine came to drive machines in factories.`,
          t`Britain had plenty of coal, and its canals came before the steam railways.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2026 Apr 4da4fdfc" },
      stem: t`Consider the following statements about why Britain was the first country to industrialise: (1) banks could lend money to set up industries; (2) coal and iron ore were plentiful, often in the same basins; (3) enclosures kept small farmers on their land, so few of them moved to towns. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "britain" } },
      options: [
        { key: "A", text: t`1 and 3 only`, correct: false, misconceptionId: "C03-M4", value: "s13" },
        { key: "B", text: t`1 and 2 only`, correct: true, value: "s12" },
        { key: "C", text: t`1, 2 and 3`, correct: false, misconceptionId: "C03-M6", value: "s123" },
        { key: "D", text: t`2 and 3 only`, correct: false, misconceptionId: "C03-M5", value: "s23" },
      ],
      solution: {
        steps: [
          t`Banks, in London and the provinces, could lend money to people setting up industries: (1) is correct.`,
          t`Coal and iron ore were plentiful, often in the same basins: (2) is correct.`,
          t`Enclosures pushed many small farmers off the land, and some became town workers: (3) is wrong.`,
          t`So only statements 1 and 2 are correct.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2026 Sep 15db8925" },
      stem: t`Which one of the following statements about British workers in the early nineteenth century is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "workers" } },
      options: [
        { key: "A", text: t`The Luddites drew up the People's Charter of 1838, asking for votes for all men.`, correct: false, misconceptionId: "C03-M8", value: "luddites_charter" },
        { key: "B", text: t`Enclosures kept small farmers on their land, so few of them needed factory work.`, correct: false, misconceptionId: "C03-M6", value: "enclosures_kept_farmers" },
        { key: "C", text: t`The Luddites demanded a minimum wage and the right to form trade unions.`, correct: true, value: "luddite_demands" },
        { key: "D", text: t`Robert Owen, a mill owner, led the Luddites in breaking machines.`, correct: false, misconceptionId: "C03-M9", value: "owen_led_luddites" },
      ],
      solution: {
        steps: [
          t`The Luddites broke machines, but they demanded a minimum wage and the right to form trade unions.`,
          t`The People's Charter of 1838 was the Chartists' work, not the Luddites'.`,
          t`Enclosures pushed small farmers off the land, and Robert Owen was a reforming mill owner, not a Luddite.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of a writer and a work is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "writers" } },
      options: [
        { key: "A", text: t`Karl Marx: the first volume of Das Kapital`, correct: true, value: "marx_kapital" },
        { key: "B", text: t`Robert Owen: The Communist Manifesto`, correct: false, misconceptionId: "C03-M9", value: "owen_manifesto" },
        { key: "C", text: t`Louis Blanc: The Wealth of Nations`, correct: false, misconceptionId: "C03-M5", value: "blanc_wealth" },
        { key: "D", text: t`Friedrich Engels: Lectures on the Industrial Revolution in England`, correct: false, misconceptionId: "C03-M10", value: "engels_lectures" },
      ],
      solution: {
        steps: [
          t`Karl Marx wrote Das Kapital; its first volume appeared in 1867.`,
          t`Marx and Engels wrote The Communist Manifesto; Robert Owen ran New Lanark.`,
          t`Adam Smith wrote The Wealth of Nations, and Arnold Toynbee gave the Lectures on the Industrial Revolution in England.`,
        ],
      },
    },
  ],
};
