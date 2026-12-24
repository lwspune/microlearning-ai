import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Chola craftsmen cast bronze images of gods, such as Shiva as Nataraja, with very fine detail. How did they get such detail into metal?`,
    reveal: t`They used the **lost-wax** method. The image was first modelled in wax and covered with clay. Heating melted the wax out, molten metal was poured into the hollow it left, and once the metal cooled the clay was broken away.`,
  },
  explanation: {
    intuition: [
      t`The **Cholas** were an old Tamil ruling family; from the ninth century they built a kingdom in the Kaveri delta.`,
      t`Rajaraja I and his son Rajendra I made the Cholas a power on land and sea.`,
      t`They built great Shiva temples at Thanjavur and Gangaikondacholapuram.`,
      t`Settlements and crafts grew up around such temples.`,
      t`Village assemblies, such as the **ur** and the **sabha**, ran local affairs.`,
      t`Inscriptions, often on temple walls, record their decisions, land grants and taxes.`,
    ],
    figure: F.cholaHeartland,
    formal: [
      {
        title: "Rise of the Cholas",
        points: [
          t`Sangam poems of an earlier age already name the Cholas as one of three Tamil chiefly families.`,
          t`In the ninth century the **Muttaraiyar**, a minor family under the Pallava kings of Kanchipuram, held the Kaveri delta.`,
          t`**Vijayalaya**, of the old Chola family of Uraiyur, captured the delta from them in the mid-ninth century.`,
          t`He built the town of **Thanjavur** and a temple there for the goddess Nishumbhasudini.`,
          t`His successors added the Pandya lands to the south and the Pallava lands to the north.`,
        ],
      },
      {
        title: "Rajaraja I (985 to 1014)",
        points: [
          t`**Rajaraja I**, considered the most powerful Chola ruler, became king in 985.`,
          t`He brought most of these southern lands under his control and reorganised the administration.`,
          t`His forces conquered northern Sri Lanka and the Maldive islands.`,
          t`He built the **Brihadeshvara** temple at Thanjavur, also called the Rajarajeshvara, completed about 1010.`,
        ],
      },
      {
        title: "Rajendra I (1014 to 1044)",
        figure: F.rajendraRaids,
        points: [
          t`Rajaraja's son **Rajendra I** continued his policies.`,
          t`He raided the Ganga valley and took the title **Gangaikondachola**, the Chola who took the Ganga.`,
          t`He built a new capital, **Gangaikondacholapuram**, with a great Shiva temple.`,
          t`He developed a **navy** for his raids on Sri Lanka and the countries of Southeast Asia.`,
          t`About 1025 his fleet attacked **Srivijaya**, a sea-trading kingdom based in Sumatra.`,
          t`Later kings, such as Kulottunga I, ruled on; Chola power faded in the thirteenth century.`,
        ],
      },
      {
        title: "Ur, nadu and nagaram",
        points: [
          t`An **ur** was a settlement of peasants; such settlements prospered as irrigation spread.`,
          t`Groups of ur formed a larger unit called a **nadu**.`,
          t`The village council and the nadu dispensed justice and collected taxes.`,
          t`Rich peasants of the **Vellala** caste had much say in the nadu, under the central government's supervision.`,
          t`Kings gave some rich landowners titles such as **muvendavelan** (a peasant serving three kings) and **araiyar** (chief), and high offices.`,
          t`A **nagaram** was an association of traders; nagarams sometimes did administrative work in towns.`,
        ],
      },
      {
        title: "Brahmadeya and the sabha",
        points: [
          t`A **brahmadeya** was land granted to Brahmanas; many Brahmana settlements grew up in the Kaveri valley.`,
          t`Each brahmadeya was looked after by a **sabha**, an assembly of prominent Brahmana landholders.`,
          t`Its decisions were recorded in detail in inscriptions, often on the stone walls of temples.`,
          t`Inscriptions at **Uttaramerur** in Tamil Nadu, from the reign of Parantaka I, describe how a sabha worked.`,
          t`The sabha had separate committees to look after irrigation works, gardens, temples and so on.`,
        ],
      },
      {
        title: "Choosing committee members",
        points: [
          t`A member had to own land that paid land revenue, and a home of his own.`,
          t`He had to be between 35 and 70, know the Vedas, know administration and be honest.`,
          t`A man who had sat on any committee in the last three years could not join another.`,
          t`A man who had not submitted his accounts, or his relatives' accounts, could not stand.`,
          t`Names of eligible men were written on small palm-leaf tickets and put into an earthenware pot.`,
          t`A young boy drew out the tickets, one by one, for each committee.`,
        ],
      },
      {
        title: "Land grants and taxes",
        points: [
          t`**Vellanvagai** was the land of non-Brahmana peasant proprietors.`,
          t`**Brahmadeya** was land gifted to Brahmanas.`,
          t`**Shalabhoga** was land for the maintenance of a school.`,
          t`**Devadana** and **tirunamattukkani** were land gifted to temples.`,
          t`**Pallichchhandam** was land donated to Jaina institutions.`,
          t`The tax most often named is **vetti**, taken as forced labour, not cash; **kadamai** was land revenue.`,
        ],
      },
      {
        title: "Temples and bronzes",
        points: [
          t`Chola temples often became the centres of settlements that grew around them, and of craft production.`,
          t`Rulers and others gave temples land; its produce kept priests, cooks, garland makers, musicians and dancers.`,
          t`Chola kings also had the Tamil hymns of the Nayanars, the Shiva saints, sung in temples.`,
          t`The temples follow the **Dravida** style, with a tall, stepped tower, the **vimana**, over the shrine.`,
          t`Making **bronze** images was the most distinctive temple craft; Chola bronzes rank among the world's finest.`,
          t`The best known show Shiva as **Nataraja**, the lord of the dance.`,
        ],
      },
    ],
    worked: {
      prompt: t`Much of the Chola kingdom's wealth came from farming in the Kaveri delta. Trace how its land was made fit for farming.`,
      steps: [
        t`The Kaveri splits into several small channels before it reaches the Bay of Bengal.`,
        t`These channels often overflowed, laying fertile soil on their banks, but floods were a danger.`,
        t`Embankments were built to stop floods, and canals carried water to the fields.`,
        t`Elsewhere wells were dug, and huge tanks were built to collect rainwater.`,
        t`As irrigation spread, peasant settlements (ur) prospered, and groups of them formed nadu.`,
      ],
      answer: t`Embankments held back the floods, canals spread the river's water, and wells and tanks served other areas, so peasant settlements prospered.`,
    },
    visualSpec: t`A map of the Chola kingdom with Thanjavur, Gangaikondacholapuram and arrows for the raids to Sri Lanka, the Ganga and Srivijaya; tapping a place shows the king and the date.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps the deeds of Rajaraja I and his son Rajendra I.",
      remediation: "Rajaraja I (985 to 1014) built the Brihadeshvara temple at Thanjavur. His son Rajendra I (1014 to 1044) raided the Ganga valley, built Gangaikondacholapuram and sent a fleet to Southeast Asia.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Credits Vijayalaya, the founder, with the later Chola empire or its great temple.",
      remediation: "Vijayalaya captured the Kaveri delta from the Muttaraiyar in the mid-ninth century and built the town of Thanjavur. The great temple there came much later, under Rajaraja I.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks the Cholas were a land power only, with no navy.",
      remediation: "Rajendra I developed a navy. His fleets raided Sri Lanka and the countries of Southeast Asia, including Srivijaya about 1025.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Credits Chola temples to the Pallavas of Kanchipuram, the earlier Tamil power.",
      remediation: "The Pallavas ruled from Kanchipuram before the Cholas rose. The great Shiva temples of Thanjavur and Gangaikondacholapuram were built by the Chola kings Rajaraja I and Rajendra I.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Takes vellanvagai for a grant to Brahmanas or to an institution.",
      remediation: "Vellanvagai was the land of non-Brahmana peasant proprietors. Land gifted to Brahmanas was brahmadeya.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Does not know that devadana and tirunamattukkani were land gifted to temples.",
      remediation: "Devadana and tirunamattukkani were land gifted to temples. Shalabhoga kept a school, and pallichchhandam went to Jaina institutions.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Reads palli as school, so takes pallichchhandam for school land.",
      remediation: "Palli once meant a Jaina or Buddhist establishment, though it means school in Tamil today; pallichchhandam was land for Jaina institutions. Land for a school was shalabhoga.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Mixes up the local bodies: the ur, the nadu, the sabha and the nagaram.",
      remediation: "An ur was a peasant settlement, and a group of ur formed a nadu. The sabha was the assembly of Brahmana landholders of a brahmadeya, and a nagaram was an association of traders.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks anyone could sit on a sabha's committees.",
      remediation: "The Uttaramerur inscriptions set qualifications: a member had to own land that paid revenue and a home, be between 35 and 70, know the Vedas, and be honest.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks the king, or a vote, chose the members of a sabha's committees.",
      remediation: "Names of eligible men were written on palm-leaf tickets and put into a pot. A young boy drew them out, one by one, for each committee.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2025 Sep 486a0da0" },
      stem: t`Chola inscriptions name several categories of land. Which one of the following was meant for the maintenance of a school?`,
      verify: { kind: "value", inputs: {  }, params: { q: "school_land" } },
      options: [
        { key: "A", text: t`Shalabhoga`, correct: true, value: "shalabhoga" },
        { key: "B", text: t`Vellanvagai`, correct: false, misconceptionId: "C02-M5", value: "vellanvagai" },
        { key: "C", text: t`Tirunamattukkani`, correct: false, misconceptionId: "C02-M6", value: "tirunamattukkani" },
        { key: "D", text: t`Pallichchhandam`, correct: false, misconceptionId: "C02-M7", value: "pallichchhandam" },
      ],
      solution: {
        steps: [
          t`Shalabhoga was land for the maintenance of a school: this is the answer.`,
          t`Tirunamattukkani was land gifted to temples, and pallichchhandam land donated to Jaina institutions.`,
          t`Vellanvagai was the land of non-Brahmana peasant proprietors; land gifted to Brahmanas was brahmadeya.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 7003faa4" },
      stem: t`Which one of the following pairs of Chola land categories is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "land_pair" } },
      options: [
        { key: "A", text: t`Vellanvagai : land gifted to Brahmanas`, correct: false, misconceptionId: "C02-M5", value: "vellan_brahmanas" },
        { key: "B", text: t`Devadana : land for Jaina institutions`, correct: false, misconceptionId: "C02-M6", value: "devadana_jaina" },
        { key: "C", text: t`Pallichchhandam : land for a school`, correct: false, misconceptionId: "C02-M7", value: "palli_school" },
        { key: "D", text: t`Tirunamattukkani : land gifted to temples`, correct: true, value: "tiru_temples" },
      ],
      solution: {
        steps: [
          t`Tirunamattukkani, like devadana, was land gifted to temples: this pair is right.`,
          t`Vellanvagai was the land of non-Brahmana peasant proprietors; brahmadeya was the land gifted to Brahmanas.`,
          t`Pallichchhandam went to Jaina institutions, and shalabhoga kept a school.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 39b60be4" },
      stem: t`The Brihadeshvara temple at Thanjavur, a great Shiva temple, was completed about 1010. Which ruler built it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "brihad_builder" } },
      options: [
        { key: "A", text: t`Narasimhavarman II`, correct: false, misconceptionId: "C02-M4", value: "narasimhavarman_ii" },
        { key: "B", text: t`Rajaraja I`, correct: true, value: "rajaraja_i" },
        { key: "C", text: t`Rajendra I`, correct: false, misconceptionId: "C02-M1", value: "rajendra_i" },
        { key: "D", text: t`Vijayalaya`, correct: false, misconceptionId: "C02-M2", value: "vijayalaya" },
      ],
      solution: {
        steps: [
          t`Rajaraja I, king from 985 to 1014, built the Brihadeshvara temple at Thanjavur.`,
          t`Vijayalaya founded the line and built the town of Thanjavur; Rajendra I built Gangaikondacholapuram.`,
          t`Narasimhavarman II was a Pallava king of Kanchipuram, builder of its Kailasanatha temple, before the Cholas rose.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Chola king Rajendra I is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rajendra" } },
      options: [
        { key: "A", text: t`His armies reached Southeast Asia overland, as the Cholas had no navy.`, correct: false, misconceptionId: "C02-M3", value: "overland_asia" },
        { key: "B", text: t`He raided the Ganga valley and built a new capital, Gangaikondacholapuram.`, correct: true, value: "ganga_raid" },
        { key: "C", text: t`He built the Brihadeshvara temple at Thanjavur, completed about 1010.`, correct: false, misconceptionId: "C02-M1", value: "built_brihad" },
        { key: "D", text: t`He took the Kaveri delta from the Muttaraiyar and founded the dynasty.`, correct: false, misconceptionId: "C02-M2", value: "founded_line" },
      ],
      solution: {
        steps: [
          t`Rajendra I raided the Ganga valley and built Gangaikondacholapuram: this statement is right.`,
          t`His father, Rajaraja I, built the Brihadeshvara temple; Vijayalaya took the delta from the Muttaraiyar.`,
          t`Rajendra developed a navy and raided Southeast Asia by sea.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Inscriptions at Uttaramerur describe the working of a Chola sabha. Which one of the following statements about it is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "uttaramerur" } },
      options: [
        { key: "A", text: t`The king's officers chose the members of each of its committees.`, correct: false, misconceptionId: "C02-M10", value: "king_named" },
        { key: "B", text: t`Names of eligible men were written on palm-leaf tickets and drawn by a boy.`, correct: true, value: "lot_tickets" },
        { key: "C", text: t`It was an association of traders that ran the affairs of market towns.`, correct: false, misconceptionId: "C02-M8", value: "traders_body" },
        { key: "D", text: t`Any man of the village, landed or landless, could sit on its committees.`, correct: false, misconceptionId: "C02-M9", value: "open_to_all" },
      ],
      solution: {
        steps: [
          t`Names of eligible men were written on palm-leaf tickets, and a boy drew them from a pot: this statement is right.`,
          t`Members had to own land paying revenue and a home, be between 35 and 70, and know the Vedas.`,
          t`The sabha was the assembly of Brahmana landholders of a brahmadeya; a nagaram was the traders' body.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Chola kingdom is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "chola_state" } },
      options: [
        { key: "A", text: t`Groups of peasant settlements, called ur, formed larger units called nadu.`, correct: true, value: "ur_nadu" },
        { key: "B", text: t`Its power stayed on land; Southeast Asia knew the Cholas only as traders.`, correct: false, misconceptionId: "C02-M3", value: "land_only" },
        { key: "C", text: t`The Pallavas of Kanchipuram built the Shiva temple at Gangaikondacholapuram.`, correct: false, misconceptionId: "C02-M4", value: "pallava_temple" },
        { key: "D", text: t`A nagaram was the assembly of Brahmana landholders that ran a brahmadeya.`, correct: false, misconceptionId: "C02-M8", value: "nagaram_brahmana" },
      ],
      solution: {
        steps: [
          t`Groups of peasant settlements (ur) formed larger units called nadu: this statement is right.`,
          t`A nagaram was an association of traders, and Rajendra I's navy raided Southeast Asia.`,
          t`Rajendra I, a Chola, built the temple at Gangaikondacholapuram; the Pallavas ruled earlier.`,
        ],
      },
    },
  ],
};
