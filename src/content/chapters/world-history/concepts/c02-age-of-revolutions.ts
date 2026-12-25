import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`In 1789 the French king was close to bankruptcy, partly because of a war his country had helped to win across the Atlantic. Which war was it, and how did it bring revolution home?`,
    reveal: t`France helped the thirteen American colonies win independence from Britain. The war added more than a billion livres to France's debt, and to raise new taxes Louis XVI called the Estates-General in May 1789.`,
  },
  explanation: {
    intuition: [
      t`Thinkers of the **Enlightenment** argued that people have rights no king may take away.`,
      t`Britain's thirteen colonies in North America refused taxes laid by a Parliament where they had no members.`,
      t`They declared independence on 4 July 1776 and won it in a war against Britain.`,
      t`In France, a costly debt and unfair taxes led to a revolution in 1789.`,
      t`The French Revolution ended the monarchy; then the **Jacobins** ruled through a **Reign of Terror**.`,
      t`After years of unrest, the general **Napoleon Bonaparte** took power and made himself emperor.`,
    ],
    figure: F.revolutionsIdea,
    formal: [
      {
        title: "The Enlightenment",
        figure: F.enlightenment,
        points: [
          t`The **Enlightenment**, of the late seventeenth and eighteenth centuries, was a movement that trusted reason and questioned the power of kings and the Church.`,
          t`England's **Glorious Revolution** (1688) and **Bill of Rights** (1689) limited the king's power and strengthened Parliament.`,
          t`**John Locke**, in his **Two Treatises of Government**, argued against the divine and absolute right of kings.`,
          t`**Montesquieu**, in **The Spirit of the Laws**, proposed dividing power among the legislature, the executive and the judiciary.`,
          t`**Rousseau** wrote **The Social Contract**: government rests on an agreement among the people and their **general will**.`,
          t`**Voltaire** mocked the Church's intolerance and defended freedom of religion and of speech.`,
        ],
      },
      {
        title: "Thirteen colonies protest",
        figure: F.coloniesProtest,
        points: [
          t`Britain ruled **thirteen colonies** along the east coast of North America.`,
          t`In 1765 the **Stamp Act** taxed printed papers such as newspapers and legal documents.`,
          t`The colonies sent no members to the British Parliament, so they cried 'No taxation without representation'.`,
          t`Colonists **boycotted** British goods: they refused to buy them.`,
          t`At the **Boston Tea Party** (1773), colonists threw the East India Company's tea into Boston harbour.`,
          t`In 1774 the **First Continental Congress** met at Philadelphia; it listed grievances and agreed to stop trade with Britain.`,
        ],
      },
      {
        title: "Independence declared",
        figure: F.independenceDeclared,
        points: [
          t`Fighting with British troops began in 1775.`,
          t`The **Second Continental Congress** made **George Washington** commander of the colonists' army.`,
          t`On 4 July 1776 this Congress adopted the **Declaration of Independence**, at Philadelphia.`,
          t`**Thomas Jefferson** drafted most of the Declaration.`,
          t`It said that all men are created equal, with rights that include life, liberty and the pursuit of happiness.`,
        ],
      },
      {
        title: "Independence won",
        figure: F.independenceWon,
        points: [
          t`France, Britain's old rival, joined the war on the colonists' side in 1778.`,
          t`By the **Treaty of Paris** (1783), Britain recognised the independence of the United States.`,
          t`In 1787 a convention at Philadelphia wrote the **Constitution of the United States**.`,
          t`It divided power among Congress, the President and the courts, as Montesquieu had proposed.`,
          t`In 1789 George Washington became the first President of the United States.`,
        ],
      },
      {
        title: "France under the Old Regime",
        figure: F.estates,
        points: [
          t`The **Old Regime** means French society and government before 1789; **Louis XVI** became king in 1774.`,
          t`Society was divided into three **estates**: the clergy (First), the nobility (Second) and everyone else (Third).`,
          t`The Third Estate held merchants, lawyers, peasants, artisans and labourers: the great majority of people.`,
          t`By birth, the clergy and the nobles were exempt from paying taxes to the state.`,
          t`The Third Estate paid them, including the **taille**, a direct tax, and also paid **tithes** to the Church.`,
          t`Helping the Americans had added over a billion livres to France's debt, so the king needed new taxes.`,
        ],
      },
      {
        title: "1789: the Revolution begins",
        figure: F.revolution1789,
        points: [
          t`The **Estates-General**, an assembly of all three estates, met at Versailles in May 1789.`,
          t`Each estate had one vote; the Third Estate demanded one vote for each member instead.`,
          t`Its deputies declared themselves a **National Assembly** and swore the **Tennis Court Oath** to draft a constitution.`,
          t`On 14 July 1789 a crowd stormed the **Bastille**, a fortress-prison that stood for the king's power.`,
          t`In August 1789 the Assembly adopted the **Declaration of the Rights of Man and Citizen**.`,
          t`It declared liberty, equality before the law and freedom of speech, and placed sovereignty in the nation.`,
        ],
      },
      {
        title: "From monarchy to republic",
        figure: F.monarchyToRepublic,
        points: [
          t`The **Constitution of 1791** made France a **constitutional monarchy**: the king kept his throne, with limited powers.`,
          t`Only men over 25 who paid a set amount of tax could vote; women had no vote.`,
          t`**Olympe de Gouges** wrote the **Declaration of the Rights of Woman and Citizen** (1791), demanding equal rights.`,
          t`She declared that the nation is the union of woman and man.`,
          t`A **republic** is a state with no king, whose head and government are chosen by the people.`,
          t`In September 1792 France abolished the monarchy and became a republic; Louis XVI was executed in January 1793.`,
        ],
      },
      {
        title: "The Jacobins and the Terror",
        figure: F.jacobinsTerror,
        points: [
          t`The **Jacobin** club's members came mainly from the less prosperous: small shopkeepers, artisans, servants and daily-wage workers.`,
          t`Many Jacobins wore long striped trousers, not nobles' knee breeches, and were called **sans-culottes**: 'those without knee breeches'.`,
          t`Their leader **Maximilian Robespierre** dominated the government during the **Reign of Terror**, 1793 to 1794.`,
          t`Those seen as enemies of the republic, including nobles, clergy and rival revolutionaries, were arrested and tried; those found guilty were guillotined.`,
          t`In 1793 the Jacobin government closed women's clubs; Olympe de Gouges, who protested, was executed.`,
          t`In July 1794 Robespierre himself was convicted and guillotined.`,
        ],
      },
      {
        title: "The Directory and Napoleon",
        figure: F.napoleon,
        points: [
          t`From 1795 a **Directory**, an executive of five members, ruled France, amid much unrest.`,
          t`In 1799 the general **Napoleon Bonaparte** seized power, and in 1804 he crowned himself emperor.`,
          t`His **Civil Code** of 1804 did away with privileges based on birth and set equality before the law.`,
          t`It secured the right to property; in lands under his control he freed peasants from serfdom and manorial dues.`,
          t`His armies conquered much of Europe, carrying these laws with them.`,
          t`He was finally defeated at **Waterloo** in 1815.`,
        ],
      },
      {
        title: "After Napoleon",
        figure: F.afterNapoleon,
        points: [
          t`At the **Congress of Vienna** (1815), hosted by Austria's **Metternich**, the victors restored the Bourbon dynasty in France.`,
          t`Revolutions for liberal and national rights broke out across Europe in 1848.`,
          t`In Italy, **Mazzini** founded **Young Italy**; **Cavour**, chief minister of Sardinia-Piedmont, and **Garibaldi**'s Red Shirts drove unification.`,
          t`In 1861 **Victor Emmanuel II** was proclaimed king of united Italy.`,
          t`Prussia, led by its chief minister **Bismarck**, won three wars, with Denmark, Austria and France.`,
          t`In January 1871 the Prussian king, **William I**, was proclaimed German Emperor at Versailles.`,
        ],
      },
    ],
    worked: {
      prompt: t`Put these events in order, earliest first: (a) Napoleon crowns himself emperor; (b) the storming of the Bastille; (c) the Declaration of Independence; (d) France becomes a republic.`,
      steps: [
        t`The Declaration of Independence was adopted on 4 July 1776: **(c)** comes first.`,
        t`The Bastille was stormed on 14 July 1789: **(b)**.`,
        t`France abolished its monarchy in September 1792, after the Constitution of 1791: **(d)**.`,
        t`Napoleon seized power in 1799 and crowned himself emperor in 1804: **(a)** comes last.`,
      ],
      answer: t`(c), (b), (d), (a).`,
      figure: F.revolutionsWorked,
    },
    visualSpec: t`A timeline from 1765 to 1815 with an American and a French track; tapping an event shows who led it and what it changed.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps the French thinkers' works and ideas: gives Rousseau's general will or Social Contract to Montesquieu, or Montesquieu's separation of powers to Rousseau.",
      remediation: "Rousseau wrote The Social Contract and spoke of the general will. Montesquieu wrote The Spirit of the Laws and proposed separating the legislature, executive and judiciary.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks the Enlightenment and the Revolution upheld the divine right of kings.",
      remediation: "Locke's Two Treatises of Government argued against the divine and absolute right of kings. The Declaration of the Rights of Man placed sovereignty in the nation, not in the king.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Credits George Washington with writing the Declaration of Independence.",
      remediation: "Thomas Jefferson drafted most of the Declaration of Independence. George Washington commanded the colonists' army and became the first President in 1789.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Mixes up the American congresses: thinks the First Continental Congress (1774) adopted the Declaration of Independence.",
      remediation: "The First Continental Congress (1774) listed grievances and agreed to stop trade with Britain. The Second Continental Congress adopted the Declaration on 4 July 1776.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Misses France's part in the American war: thinks France stayed out or sided with Britain.",
      remediation: "France, Britain's rival, joined the war on the colonists' side in 1778. The war added over a billion livres to France's debt, which helped bring on its own revolution.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Reverses the tax burden of the Old Regime: thinks the clergy and nobles paid most of the taxes.",
      remediation: "By birth, the clergy and the nobles were exempt from taxes to the state. The Third Estate paid them, including the taille, and also paid tithes to the Church.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Squeezes the Revolution's stages together: thinks the monarchy ended in 1789, or that the Jacobins or Napoleon took power that year.",
      remediation: "France was a constitutional monarchy under the Constitution of 1791 and became a republic in September 1792. The Terror came in 1793 to 1794; Napoleon seized power in 1799.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Misplaces the sides in the Terror: thinks the sans-culottes opposed the Jacobins, that Olympe de Gouges backed them, or that Napoleon led them.",
      remediation: "The sans-culottes were Jacobins themselves, and Robespierre led them in the Terror. Olympe de Gouges protested against the Jacobin government and was executed; Napoleon seized power only in 1799.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks the Revolution gave women the vote, in the Constitution of 1791 or under the Jacobins.",
      remediation: "The Constitution of 1791 gave the vote only to men over 25 who paid a set amount of tax. The Jacobins closed women's clubs in 1793; French women won the vote only in the 1940s.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks Napoleon's Civil Code brought back the privileges of birth that the Revolution had ended.",
      remediation: "The Civil Code of 1804 did away with privileges based on birth, set equality before the law and secured the right to property.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2021 Sep e449ad71" },
      stem: t`Which one of the following pairs of a person and a work, idea or deed is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "thinkers" } },
      options: [
        { key: "A", text: t`Rousseau: The Social Contract`, correct: true, value: "rousseau_social_contract" },
        { key: "B", text: t`Montesquieu: the general will`, correct: false, misconceptionId: "C02-M1", value: "montesquieu_general_will" },
        { key: "C", text: t`John Locke: a defence of the divine right of kings`, correct: false, misconceptionId: "C02-M2", value: "locke_divine_right" },
        { key: "D", text: t`George Washington: drafting the Declaration of Independence`, correct: false, misconceptionId: "C02-M3", value: "washington_drafted" },
      ],
      solution: {
        steps: [
          t`Rousseau wrote The Social Contract, and also A Discourse on Political Economy; so this pair is right.`,
          t`The general will is Rousseau's idea; Montesquieu proposed the separation of powers.`,
          t`Locke argued against the divine right of kings, and Thomas Jefferson, not Washington, drafted the Declaration.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2019 Sep 5ab40992" },
      stem: t`Which one of the following statements about the American War of Independence is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "american" } },
      options: [
        { key: "A", text: t`George Washington wrote most of the Declaration of Independence.`, correct: false, misconceptionId: "C02-M3", value: "washington_wrote_declaration" },
        { key: "B", text: t`The First Continental Congress adopted the Declaration of Independence.`, correct: false, misconceptionId: "C02-M4", value: "first_congress_declaration" },
        { key: "C", text: t`France fought on Britain's side against the rebel colonies.`, correct: false, misconceptionId: "C02-M5", value: "france_sided_britain" },
        { key: "D", text: t`Colonists boycotted British goods in protest against the Stamp Act.`, correct: true, value: "boycott_stamp_act" },
      ],
      solution: {
        steps: [
          t`Colonists boycotted British goods against taxes such as the Stamp Act of 1765, crying 'No taxation without representation'.`,
          t`The Second Continental Congress, not the First (1774), adopted the Declaration, which Jefferson drafted.`,
          t`France fought on the colonists' side, from 1778.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about France in 1789 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "france_1789" } },
      options: [
        { key: "A", text: t`France had stayed out of the American War of Independence.`, correct: false, misconceptionId: "C02-M5", value: "france_stayed_out" },
        { key: "B", text: t`Deputies of the Third Estate declared themselves a National Assembly.`, correct: true, value: "third_estate_national_assembly" },
        { key: "C", text: t`The clergy and the nobles paid most of the taxes to the state.`, correct: false, misconceptionId: "C02-M6", value: "privileged_paid_taxes" },
        { key: "D", text: t`The fall of the Bastille ended the monarchy and made France a republic.`, correct: false, misconceptionId: "C02-M7", value: "bastille_made_republic" },
      ],
      solution: {
        steps: [
          t`In June 1789 the Third Estate's deputies declared themselves a National Assembly and swore the Tennis Court Oath.`,
          t`The clergy and nobles were exempt from taxes to the state; the Third Estate paid them.`,
          t`France stayed a monarchy until 1792, and its help to the Americans had deepened its debt.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/practice 7d9cf733" },
      stem: t`Which one of the following statements about the Jacobins is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "jacobins" } },
      options: [
        { key: "A", text: t`Their government gave French women the right to vote.`, correct: false, misconceptionId: "C02-M9", value: "jacobins_gave_women_vote" },
        { key: "B", text: t`Their leader, Robespierre, was guillotined in July 1794.`, correct: true, value: "robespierre_guillotined_1794" },
        { key: "C", text: t`The sans-culottes were a rival group that fought against them.`, correct: false, misconceptionId: "C02-M8", value: "sans_culottes_rivals" },
        { key: "D", text: t`They took power in 1789 and abolished the monarchy that year.`, correct: false, misconceptionId: "C02-M7", value: "jacobins_ruled_from_1789" },
      ],
      solution: {
        steps: [
          t`Robespierre led the Jacobins in the Terror of 1793 to 1794, and was guillotined in July 1794.`,
          t`The sans-culottes were Jacobins themselves, not rivals; France became a republic only in 1792.`,
          t`The Jacobin government closed women's clubs in 1793; French women won the vote only in the 1940s.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/world-history/2018 Apr b5c58943" },
      stem: t`Which one of the following statements about rights in the French Revolution is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rights" } },
      options: [
        { key: "A", text: t`Napoleon's Civil Code of 1804 restored the nobles' privileges of birth.`, correct: false, misconceptionId: "C02-M10", value: "code_restored_privileges" },
        { key: "B", text: t`Olympe de Gouges argued that women should have the same rights as men.`, correct: true, value: "gouges_equal_rights" },
        { key: "C", text: t`The Constitution of 1791 gave women the right to vote.`, correct: false, misconceptionId: "C02-M9", value: "constitution_1791_women_vote" },
        { key: "D", text: t`The Declaration of the Rights of Man upheld the king's divine right to rule.`, correct: false, misconceptionId: "C02-M2", value: "declaration_divine_right" },
      ],
      solution: {
        steps: [
          t`Olympe de Gouges's Declaration of the Rights of Woman and Citizen (1791) demanded the same rights for women as for men.`,
          t`The Constitution of 1791 gave women no vote; Napoleon's Civil Code of 1804 ended privileges of birth.`,
          t`The Declaration of the Rights of Man placed sovereignty in the nation, not in the king.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Napoleon Bonaparte is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "napoleon" } },
      options: [
        { key: "A", text: t`He was finally defeated at Waterloo in 1815.`, correct: true, value: "waterloo_1815" },
        { key: "B", text: t`His Civil Code of 1804 brought back privileges based on birth.`, correct: false, misconceptionId: "C02-M10", value: "code_restored_privileges" },
        { key: "C", text: t`He seized power in 1789, soon after the Bastille fell.`, correct: false, misconceptionId: "C02-M7", value: "napoleon_power_1789" },
        { key: "D", text: t`He led the Jacobins during the Reign of Terror.`, correct: false, misconceptionId: "C02-M8", value: "napoleon_led_jacobins" },
      ],
      solution: {
        steps: [
          t`Napoleon was finally defeated at Waterloo in 1815.`,
          t`He seized power in 1799, years after the Terror ended; Robespierre had led the Jacobins.`,
          t`His Civil Code of 1804 did away with privileges based on birth.`,
        ],
      },
    },
  ],
};
