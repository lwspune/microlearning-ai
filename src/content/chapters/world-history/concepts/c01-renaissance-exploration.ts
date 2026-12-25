import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Islands such as Cuba, Jamaica and Hispaniola lie between North and South America, about half a world away from India. Yet they are called the West Indies. Why?`,
    reveal: t`The Genoese sailor Christopher Columbus, sailing west for Spain, reached them and believed he was near Asia, which Europeans called 'the Indies'. The name stuck.`,
  },
  explanation: {
    intuition: [
      t`From the fourteenth century, cities in Italy saw a **Renaissance**, a 'rebirth' of ancient Greek and Roman learning.`,
      t`**Humanists** studied those ancient writers and took a new interest in human life in this world.`,
      t`Artists such as **Leonardo da Vinci** and **Michelangelo** showed the human body with a new realism.`,
      t`Gutenberg's **printing press** spread books, and with them new ideas, across Europe.`,
      t`**Martin Luther**'s protest split the Western Church; this movement is called the **Reformation**.`,
      t`Sailors found sea routes to India and the Americas, and astronomers put the Sun at the centre.`,
    ],
    figure: F.renaissanceIdea,
    formal: [
      {
        title: "Rebirth in Italian cities",
        figure: F.italianCities,
        points: [
          t`**Renaissance** means 'rebirth': a revival of interest in the learning and art of ancient Greece and Rome.`,
          t`It began in the city-states of Italy, such as Florence and Venice, from the fourteenth century.`,
          t`A **city-state** is a city that rules itself and the land around it.`,
          t`Trade and banking made these cities rich, and rich families paid artists and scholars.`,
          t`A **patron** is someone who pays for and supports the work of artists or scholars.`,
          t`In Florence, the **Medici**, a family of bankers, were the leading patrons.`,
        ],
      },
      {
        title: "Humanism",
        figure: F.humanities,
        points: [
          t`The **humanities** were grammar, rhetoric, poetry, history and moral philosophy; scholars of them were called **humanists**.`,
          t`Humanists read ancient Greek and Roman authors closely and wanted to learn from them.`,
          t`**Petrarch**, an Italian poet of the fourteenth century, is often called the father of humanism.`,
          t`Most humanists remained Christians, but humanist culture slackened the control of religion over human life.`,
          t`Humanists did not condemn the pursuit of wealth, power and glory.`,
          t`They held that human nature was many-sided, and they wrote about good manners.`,
        ],
      },
      {
        title: "Writers of the age",
        figure: F.writers,
        points: [
          t`**Dante**, a poet of Florence and a forerunner of the Renaissance, wrote the **Divine Comedy**.`,
          t`He wrote it in Italian, the language people spoke, rather than in Latin.`,
          t`**Machiavelli**, also of Florence, wrote **The Prince**, a book on how rulers win and keep power.`,
          t`**Erasmus** of Holland and **Thomas More** of England, who wrote **Utopia**, criticised the Church's greed.`,
          t`Both stayed in the Catholic Church; neither led a break from it.`,
        ],
      },
      {
        title: "Artists",
        figure: F.artists,
        points: [
          t`Renaissance artists aimed at **realism**: showing people and things as they really look.`,
          t`They studied the human body, and used **perspective**, which makes a flat picture look deep.`,
          t`**Leonardo da Vinci** painted the **Mona Lisa** and **The Last Supper**, a wall painting in Milan.`,
          t`Leonardo also studied anatomy and sketched designs for flying machines.`,
          t`**Michelangelo** painted the ceiling of the **Sistine Chapel** in Rome and carved the marble statue **David**.`,
          t`**Raphael** painted **The School of Athens**, which shows the thinkers of ancient Greece.`,
        ],
      },
      {
        title: "Constantinople and printing",
        figure: F.constantinoplePrinting,
        points: [
          t`In 1453 the **Ottoman Turks** captured **Constantinople**, the capital of the Byzantine Empire.`,
          t`Some Greek scholars moved west to Italy, and this is often said to have helped the study of Greek.`,
          t`But humanism had already begun in Italy about a century earlier; 1453 was not its start.`,
          t`Printing began much earlier in China, Japan and Korea, with carved wooden blocks.`,
          t`At Mainz, in Germany, **Johannes Gutenberg** built a press with **movable metal type**: single letters, set and reused.`,
          t`His press printed the Bible in the 1450s, and printed books soon spread across Europe.`,
        ],
      },
      {
        title: "Luther and the Reformation",
        figure: F.reformation,
        points: [
          t`An **indulgence** was a document sold by the Church, said to free the buyer from punishment for sins.`,
          t`In 1517 **Martin Luther**, a German monk, wrote his **Ninety-five Theses** against the sale of indulgences.`,
          t`By tradition he posted them on a church door at **Wittenberg**.`,
          t`Luther taught that a person did not need priests to reach God; faith alone was enough.`,
          t`Printed copies spread his ideas fast, and he translated the Bible into German.`,
          t`His followers came to be called **Protestants**; **Zwingli** in Zurich and **Calvin** in Geneva led other Protestant churches.`,
        ],
      },
      {
        title: "England and the Catholic reply",
        figure: F.catholicReply,
        points: [
          t`In the 1530s **Henry VIII** broke with the Pope and made the king head of the **Church of England**.`,
          t`Thomas More refused to accept the king as head of the Church, and was executed.`,
          t`The **Counter-Reformation** was the Catholic Church's own reform and its reply to the Protestants.`,
          t`In 1540 the Pope approved the **Society of Jesus** (the **Jesuits**), founded by the Spaniard **Ignatius Loyola**.`,
          t`The Jesuits worked to combat Protestantism, through schools and missions.`,
          t`The **Council of Trent** (1545 to 1563) restated Catholic teaching and set out reforms.`,
        ],
      },
      {
        title: "The new astronomy",
        figure: F.astronomy,
        points: [
          t`The Church taught the old Greek view that the Earth stood still at the centre of the universe.`,
          t`**Copernicus**, a Polish astronomer, put the Sun at the centre, with the Earth and planets moving round it.`,
          t`His book appeared in 1543, the year he died.`,
          t`**Kepler** showed that the planets move round the Sun in **ellipses**, which are oval paths.`,
          t`**Galileo** studied the sky with a telescope and backed Copernicus; the Church tried and condemned him.`,
          t`**Newton**'s law of gravitation explained why the planets move as they do.`,
        ],
      },
      {
        title: "Portugal sails round Africa",
        figure: F.portugalRoute,
        points: [
          t`Europeans wanted a sea route to the spices and other riches of Asia.`,
          t`Prince **Henry the Navigator** of Portugal sponsored voyages down the west coast of Africa.`,
          t`In 1488 **Bartholomew Dias** sailed round the **Cape of Good Hope**, near Africa's southern tip.`,
          t`In 1498 **Vasco da Gama** went round the Cape and reached **Calicut**, on India's west coast.`,
          t`This opened a sea route from Europe to India round Africa.`,
        ],
      },
      {
        title: "Spain sails west",
        figure: F.spainWest,
        points: [
          t`**Christopher Columbus**, from Genoa, sailed west across the Atlantic for Spain in 1492.`,
          t`He reached islands in the Caribbean, believing he had reached Asia; he never reached India.`,
          t`In 1494 the **Treaty of Tordesillas** divided newly found lands between Spain, to the west of a line, and Portugal, to the east.`,
          t`**Amerigo Vespucci**, a Florentine navigator, described these lands as a new world, not part of Asia.`,
          t`A map of 1507 gave these lands the name **America**, after him.`,
        ],
      },
      {
        title: "Round the world, and conquest",
        figure: F.roundTheWorld,
        points: [
          t`**Ferdinand Magellan**, a Portuguese sailing for Spain, set out west in 1519.`,
          t`He crossed the ocean he named the Pacific, and was killed in the Philippines in 1521.`,
          t`**Juan Sebastian Elcano** brought one ship home in 1522: the first voyage round the world.`,
          t`A **conquistador** was a Spanish conqueror in the Americas.`,
          t`**Hernan Cortes** conquered the **Aztec** Empire of Mexico, from 1519 to 1521.`,
          t`**Francisco Pizarro** conquered the **Inca** Empire of Peru in the 1530s.`,
        ],
      },
    ],
    worked: {
      prompt: t`Name the person who wrote or made each work: (a) the Divine Comedy; (b) The Prince; (c) Utopia; (d) the paintings on the Sistine Chapel ceiling.`,
      steps: [
        t`(a) **Dante** of Florence wrote the Divine Comedy, in Italian rather than Latin.`,
        t`(b) **Machiavelli**, also of Florence, wrote The Prince, on how rulers win and keep power.`,
        t`(c) **Thomas More** of England wrote Utopia; he criticised the Church but stayed Catholic.`,
        t`(d) **Michelangelo** painted the Sistine Chapel ceiling; he also carved the statue David.`,
      ],
      answer: t`(a) Dante, (b) Machiavelli, (c) Thomas More, (d) Michelangelo.`,
      figure: F.renaissanceWorked,
    },
    visualSpec: t`A timeline from Petrarch to Newton beside a world map; tapping a voyage traces its route, and tapping a name shows the person's work.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Credits a famous work to the wrong contemporary: Leonardo's paintings to Michelangelo, or Copernicus's Sun-centred idea to Galileo.",
      remediation: "Leonardo da Vinci painted the Mona Lisa and The Last Supper; Michelangelo painted the Sistine Chapel ceiling. Copernicus put the Sun at the centre; Galileo's telescope later backed him.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks Renaissance humanism turned away from this world and condemned wealth, power and glory, like a monastic movement.",
      remediation: "Humanist culture slackened the control of religion over human life. Humanists did not condemn the pursuit of wealth, power and glory.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks the Renaissance began with the fall of Constantinople in 1453.",
      remediation: "Humanism had begun in Italian cities in the fourteenth century, about a century before 1453. Greek scholars who came west after 1453 are often said to have helped the study of Greek.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Gets printing's history wrong: thinks Gutenberg invented printing itself, or that his press came after the Reformation began.",
      remediation: "Printing began much earlier in China, Japan and Korea. Gutenberg's press with movable metal type worked at Mainz in the 1450s, and print spread Luther's ideas after 1517.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks the humanist critics of the Church, Erasmus and Thomas More, led the break from the Catholic Church.",
      remediation: "Erasmus and More criticised the Church's greed but stayed Catholic. Luther's protest of 1517 began the Reformation; More was executed for refusing to accept Henry VIII as head of the Church.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Misreads the Catholic Church's reply: puts the Jesuits on the Protestant side, or thinks the Church welcomed the new astronomy.",
      remediation: "In the Counter-Reformation the Catholic Church resisted the Protestants: Loyola's Jesuits worked to combat Protestantism. The Church also tried and condemned Galileo for backing Copernicus.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Reverses the two pictures of the heavens: thinks Copernicus kept the Earth at the centre, or that the Church's older view put the Sun there.",
      remediation: "The older view, taught by the Church, kept a fixed Earth at the centre. Copernicus put the Sun at the centre, with the Earth and planets moving round it.",
      fallback: { kind: "ext", topic: "the solar system" },
    },
    {
      id: "C01-M8",
      mistake: "Mixes up the voyages: who rounded the Cape, who reached India, and where Columbus landed.",
      remediation: "Dias rounded the Cape of Good Hope in 1488; Vasco da Gama reached Calicut in 1498. Columbus sailed west in 1492 and reached the Caribbean, believing it was Asia.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Swaps the conquistadors: Cortes with the Incas, or Pizarro with the Aztecs.",
      remediation: "Hernan Cortes conquered the Aztec Empire of Mexico. Francisco Pizarro conquered the Inca Empire of Peru.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks Magellan himself completed the first voyage round the world.",
      remediation: "Magellan was killed in the Philippines in 1521. Juan Sebastian Elcano brought one ship home in 1522, completing the first voyage round the world.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2023 Apr f9a0416b" },
      stem: t`Which one of the following pairs is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Michelangelo: The Mona Lisa`, correct: false, misconceptionId: "C01-M1", value: "michelangelo_mona_lisa" },
        { key: "B", text: t`Leonardo da Vinci: The Last Supper`, correct: true, value: "leonardo_last_supper" },
        { key: "C", text: t`Hernan Cortes: the conquest of the Incas`, correct: false, misconceptionId: "C01-M9", value: "cortes_incas" },
        { key: "D", text: t`Copernicus: an Earth-centred universe`, correct: false, misconceptionId: "C01-M7", value: "copernicus_earth_centred" },
      ],
      solution: {
        steps: [
          t`Leonardo da Vinci painted The Last Supper, a wall painting in Milan; so this pair is right.`,
          t`The Mona Lisa is also Leonardo's; Michelangelo painted the Sistine Chapel ceiling.`,
          t`Cortes conquered the Aztecs of Mexico; Pizarro conquered the Incas.`,
          t`Copernicus put the Sun, not the Earth, at the centre.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2018 Apr 3415eb00" },
      stem: t`Which one of the following statements about Renaissance humanist culture is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "humanism" } },
      options: [
        { key: "A", text: t`It criticised material wealth, power and glory.`, correct: false, misconceptionId: "C01-M2", value: "criticised_wealth" },
        { key: "B", text: t`It began only after scholars fled Constantinople in 1453.`, correct: false, misconceptionId: "C01-M3", value: "began_after_1453" },
        { key: "C", text: t`Its leading scholars, such as Erasmus, left the Catholic Church.`, correct: false, misconceptionId: "C01-M5", value: "erasmus_left_church" },
        { key: "D", text: t`It slackened the control of religion over human life.`, correct: true, value: "slackened_religion" },
      ],
      solution: {
        steps: [
          t`Most humanists stayed Christian, but humanist culture slackened the control of religion over human life.`,
          t`Humanists did not criticise wealth, power and glory, and Erasmus stayed in the Catholic Church.`,
          t`Humanism had begun in Italy in the fourteenth century, long before 1453.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Reformation is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "reformation" } },
      options: [
        { key: "A", text: t`Movable-type printing started in Europe only after the Reformation of 1517.`, correct: false, misconceptionId: "C01-M4", value: "print_after_luther" },
        { key: "B", text: t`Thomas More led England's break with the Pope.`, correct: false, misconceptionId: "C01-M5", value: "more_led_break" },
        { key: "C", text: t`Luther's Ninety-five Theses attacked the sale of indulgences.`, correct: true, value: "luther_indulgences" },
        { key: "D", text: t`Ignatius Loyola founded the Jesuits to spread Protestant teaching.`, correct: false, misconceptionId: "C01-M6", value: "jesuits_protestant" },
      ],
      solution: {
        steps: [
          t`In 1517 Luther's Ninety-five Theses attacked the sale of indulgences.`,
          t`Gutenberg's press was already working in the 1450s, and printed copies spread Luther's ideas.`,
          t`Loyola's Jesuits worked against Protestantism, and Henry VIII, not More, broke with the Pope.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the fifteenth century is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fifteenth" } },
      options: [
        { key: "A", text: t`Gutenberg printed with movable metal type at Mainz.`, correct: true, value: "gutenberg_mainz" },
        { key: "B", text: t`The Renaissance began when Constantinople fell in 1453.`, correct: false, misconceptionId: "C01-M3", value: "renaissance_began_1453" },
        { key: "C", text: t`Vasco da Gama rounded the Cape of Good Hope in 1488.`, correct: false, misconceptionId: "C01-M8", value: "gama_rounded_cape" },
        { key: "D", text: t`Michelangelo painted The Last Supper in the 1490s.`, correct: false, misconceptionId: "C01-M1", value: "michelangelo_last_supper" },
      ],
      solution: {
        steps: [
          t`Gutenberg printed with movable metal type at Mainz, and his press printed the Bible in the 1450s.`,
          t`Humanism had begun in Italy a century before Constantinople fell in 1453.`,
          t`Dias rounded the Cape in 1488, and The Last Supper is Leonardo's work.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2023 Apr 7afcfd74" },
      stem: t`Which one of the following statements about the new astronomy of the sixteenth and seventeenth centuries is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "astronomy" } },
      options: [
        { key: "A", text: t`Galileo was the first to propose that the planets circle the Sun.`, correct: false, misconceptionId: "C01-M1", value: "galileo_first" },
        { key: "B", text: t`Before Copernicus, the Church taught that the Earth circles the Sun.`, correct: false, misconceptionId: "C01-M7", value: "church_taught_sun_centre" },
        { key: "C", text: t`Copernicus held that the Earth and the planets move round the Sun.`, correct: true, value: "copernicus_sun_centre" },
        { key: "D", text: t`The Church accepted Galileo's defence of the Sun-centred view.`, correct: false, misconceptionId: "C01-M6", value: "church_accepted_galileo" },
      ],
      solution: {
        steps: [
          t`Copernicus put the Sun at the centre, with the Earth and the planets moving round it; his book appeared in 1543.`,
          t`Before him, the Church taught that a fixed Earth stood at the centre.`,
          t`Galileo later backed Copernicus with his telescope, and the Church tried and condemned him.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the voyages of exploration is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "voyages" } },
      options: [
        { key: "A", text: t`Magellan himself sailed all the way round the world.`, correct: false, misconceptionId: "C01-M10", value: "magellan_completed" },
        { key: "B", text: t`Bartholomew Dias rounded the Cape of Good Hope in 1488.`, correct: true, value: "dias_cape" },
        { key: "C", text: t`Columbus reached India in 1492, sailing west for Spain.`, correct: false, misconceptionId: "C01-M8", value: "columbus_india" },
        { key: "D", text: t`Francisco Pizarro conquered the Aztec Empire of Mexico.`, correct: false, misconceptionId: "C01-M9", value: "pizarro_aztecs" },
      ],
      solution: {
        steps: [
          t`Bartholomew Dias rounded the Cape of Good Hope in 1488, sailing for Portugal.`,
          t`Columbus reached the Caribbean, not India, believing it was Asia.`,
          t`Cortes, not Pizarro, conquered the Aztecs; Magellan was killed in the Philippines, and Elcano finished the voyage.`,
        ],
      },
    },
  ],
};
