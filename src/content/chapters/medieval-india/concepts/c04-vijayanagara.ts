import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`The kings of Vijayanagara did not sign their royal orders with their own names. Whose name did they sign, and why?`,
    reveal: t`They signed **Shri Virupaksha**, usually in the Kannada script. The rulers claimed to rule on behalf of the god Virupaksha, a form of Shiva and the guardian deity of the kingdom.`,
  },
  explanation: {
    intuition: [
      t`**Vijayanagara**, meaning city of victory, was the name of both a city and an empire in south India.`,
      t`A **dynasty** is a line of rulers from one family; four dynasties ruled Vijayanagara in turn.`,
      t`Its rulers fought the Sultans of the Deccan and the Gajapati rulers of Orissa for land and trade.`,
      t`The empire reached its height under Krishnadeva Raya, who ruled from 1509 to 1529.`,
      t`Military chiefs called **amara-nayakas** governed territories for the king and kept troops for him.`,
      t`In 1565 the Deccan Sultans' combined armies defeated it, and the capital was sacked.`,
    ],
    formal: [
      {
        title: "Founding and four dynasties",
        figure: F.vijayanagaraDynasties,
        points: [
          t`By tradition and inscriptions, two brothers, Harihara and Bukka, founded Vijayanagara in 1336.`,
          t`Its rulers called themselves **rayas**.`,
          t`The **Sangama** dynasty, the founders' line, kept control until 1485.`,
          t`The **Saluvas**, military commanders, then ruled until 1503.`,
          t`The **Tuluvas** replaced the Saluvas in 1503; Krishnadeva Raya was a Tuluva.`,
          t`By 1542 control passed to the **Aravidu** lineage, which held power till the end of the seventeenth century.`,
        ],
      },
      {
        title: "Rivals and the horse trade",
        points: [
          t`Vijayanagara competed with the Sultans of the Deccan and the Gajapati rulers of Orissa.`,
          t`They fought over fertile river valleys and the wealth of overseas trade.`,
          t`The **Bahmani** kingdom of the Deccan later broke up into sultanates such as Bijapur, Ahmadnagar and Golconda.`,
          t`Warhorses were imported from Arabia and Central Asia, at first through Arab traders.`,
          t`Local horse merchants, the **kudirai chettis**, also took part in this trade.`,
          t`From 1498 the Portuguese came to the west coast and tried to set up trading and military stations.`,
        ],
      },
      {
        title: "Krishnadeva Raya (1509 to 1529)",
        points: [
          t`In 1512 he took the **Raichur doab**, the fertile land between the Tungabhadra and Krishna rivers.`,
          t`He subdued the rulers of Orissa in 1514 and severely defeated the Sultan of Bijapur in 1520.`,
          t`He built fine temples and added tall **gopurams**, gateway towers, to many south Indian temples.`,
          t`He wrote the **Amuktamalyada**, a work on statecraft, in Telugu.`,
          t`He founded a township near the capital, Nagalapuram, named after his mother.`,
          t`After his death in 1529, rebellious nayakas (military chiefs) troubled his successors.`,
        ],
      },
      {
        title: "The amara-nayaka system",
        points: [
          t`An **amara-nayaka** was a military commander to whom the raya gave a territory to govern.`,
          t`He collected taxes and dues from the peasants, craftspersons and traders of that territory.`,
          t`He kept part of the revenue for himself and to maintain a set force of horses and elephants.`,
          t`He sent the king tribute every year, and kings sometimes transferred nayakas from place to place.`,
          t`Many of its features were probably borrowed from the Delhi Sultanate's iqta (revenue assignment) system.`,
          t`In the seventeenth century many nayakas set up independent kingdoms, hastening the empire's collapse.`,
        ],
      },
      {
        title: "Talikota, 1565",
        figure: F.talikota,
        points: [
          t`Over time the Deccan Sultanates formed an alliance against Vijayanagara.`,
          t`In 1565 **Rama Raya**, the chief minister, led Vijayanagara's army into battle.`,
          t`The battle was at **Rakshasi-Tangadi**, also known as Talikota.`,
          t`The combined armies of Bijapur, Ahmadnagar and Golconda routed his forces.`,
          t`The victors sacked the city of Vijayanagara, and within a few years it was abandoned.`,
          t`The empire went on in the east: the Aravidus ruled from Penukonda, later from Chandragiri.`,
        ],
      },
      {
        title: "Hampi and the royal centre",
        points: [
          t`In 1800 Colin Mackenzie, an East India Company engineer, brought the ruins at **Hampi** to light.`,
          t`He prepared the first survey map of the site; Hampi is named after the local goddess Pampadevi.`,
          t`The **royal centre** lay in the south-western part of the city.`,
          t`It held over 60 temples, and about 30 building complexes there are identified as palaces.`,
          t`The **Mahanavami dibba** is a massive platform there, its base covered with relief carvings.`,
          t`Its rituals probably marked **Mahanavami**, the great ninth day of the ten-day autumn festival.`,
        ],
      },
      {
        title: "The sacred centre",
        points: [
          t`The **Virupaksha temple** honours Virupaksha, a form of Shiva and the kingdom's guardian deity.`,
          t`Krishnadeva Raya built the hall in front of its main shrine to mark his accession.`,
          t`He also had its eastern gopuram built.`,
          t`The **Vitthala temple** honours Vitthala, a form of Vishnu generally worshipped in Maharashtra.`,
          t`One of its shrines is built in the shape of a chariot.`,
        ],
      },
      {
        title: "Visitors from abroad",
        points: [
          t`Niccolò de Conti, an Italian trader, visited in the fifteenth century.`,
          t`Abdur Razzaq, an ambassador from Shah Rukh, the Timurid ruler of Persia, came in 1443 and praised its forts.`,
          t`Domingo Paes and Fernão Nuniz, from Portugal, described the city in the sixteenth century.`,
          t`A later concept covers the travellers of medieval India more fully.`,
        ],
      },
    ],
    worked: {
      prompt: t`Vijayanagara stood in one of the driest parts of the peninsula. Trace how its builders brought water to the city and its fields.`,
      steps: [
        t`The Tungabhadra river forms a natural basin here, and streams flow down to it from granite hills.`,
        t`Embankments along these streams made reservoirs that stored rainwater.`,
        t`The most important, now called the **Kamalapuram tank**, was built early in the fifteenth century.`,
        t`Its water irrigated nearby fields and ran through a channel to the royal centre.`,
        t`The **Hiriya canal** drew water from a dam on the Tungabhadra to the valley between the sacred centre and the urban core.`,
      ],
      answer: t`Tanks such as Kamalapuram stored rainwater for the fields and the royal centre, and the Hiriya canal carried river water from a dam on the Tungabhadra.`,
    },
    visualSpec: t`A map of the capital with its sacred centre, royal centre and water works; tapping a ruin shows what it was and who built it.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks Krishnadeva Raya belonged to the founding line, or that his Tuluva dynasty founded the empire.",
      remediation: "Harihara and Bukka of the Sangama dynasty founded Vijayanagara in 1336. Krishnadeva Raya, a Tuluva, ruled much later, from 1509 to 1529.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Swaps the Saluvas and the Tuluvas, the second and third dynasties.",
      remediation: "The Saluvas came second, ruling from 1485 to 1503. The Tuluvas, Krishnadeva Raya's line, replaced them in 1503.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Mixes up Krishnadeva Raya with Rama Raya, the Aravidu chief minister who led the army at Talikota.",
      remediation: "Krishnadeva Raya, a Tuluva, died in 1529. Rama Raya, of the Aravidu lineage, led the army at Rakshasi-Tangadi (Talikota) in 1565.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks the Mughals were Vijayanagara's great enemy and destroyed it.",
      remediation: "Vijayanagara's rivals were the Deccan Sultans and the Gajapatis of Orissa. In 1565 the combined armies of Bijapur, Ahmadnagar and Golconda routed it.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks Krishnadeva Raya wrote the Amuktamalyada in Sanskrit, the classical court language.",
      remediation: "Krishnadeva Raya wrote the Amuktamalyada, a work on statecraft, in Telugu.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Thinks amara-nayakas owned their territories outright.",
      remediation: "The raya gave amara-nayakas territories to govern. They sent him tribute every year, and kings sometimes transferred them.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Confuses the amara-nayaka system with the Mughal mansab system of numbered ranks.",
      remediation: "Numbered ranks (mansabs) belong to the Mughals. An amara-nayaka governed a territory and kept horses and elephants from its revenue.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks the Mahanavami dibba was a temple shrine.",
      remediation: "The Mahanavami dibba is a massive platform in the royal centre, probably used for the rituals of the Mahanavami festival. Virupaksha's shrine is a temple in the sacred centre.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Mixes up the Virupaksha and Vitthala temples.",
      remediation: "Virupaksha, a form of Shiva, was the kingdom's guardian deity. Vitthala, a form of Vishnu, is generally worshipped in Maharashtra.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Thinks the empire ended with the battle of Talikota in 1565, with the Tuluvas as its last dynasty.",
      remediation: "The capital was sacked, but the Aravidus, in control since 1542, ruled on from Penukonda and Chandragiri. Rebellious nayakas troubled the rayas long before the empire's end.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 97f67125" },
      stem: t`Arrange the dynasties of Vijayanagara in the order in which they ruled: (1) Tuluva; (2) Sangama; (3) Aravidu; (4) Saluva.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order_dynasties" } },
      options: [
        { key: "A", text: t`2, 1, 4, 3`, correct: false, misconceptionId: "C04-M2", value: "order_2143" },
        { key: "B", text: t`2, 4, 3, 1`, correct: false, misconceptionId: "C04-M10", value: "order_2431" },
        { key: "C", text: t`2, 4, 1, 3`, correct: true, value: "order_2413" },
        { key: "D", text: t`1, 2, 4, 3`, correct: false, misconceptionId: "C04-M1", value: "order_1243" },
      ],
      solution: {
        steps: [
          t`The Sangama dynasty, the founders' line, ruled from 1336 to 1485.`,
          t`The Saluvas followed until 1503, when the Tuluvas, Krishnadeva Raya's line, replaced them.`,
          t`By 1542 control had passed to the Aravidus, who lasted till the end of the seventeenth century.`,
          t`So the order is 2, 4, 1, 3.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Vijayanagara reached its height under Krishnadeva Raya. To which dynasty did he belong?`,
      verify: { kind: "value", inputs: {  }, params: { q: "kr_dynasty" } },
      options: [
        { key: "A", text: t`The Sangama dynasty`, correct: false, misconceptionId: "C04-M1", value: "sangama" },
        { key: "B", text: t`The Saluva dynasty`, correct: false, misconceptionId: "C04-M2", value: "saluva" },
        { key: "C", text: t`The Aravidu dynasty`, correct: false, misconceptionId: "C04-M3", value: "aravidu" },
        { key: "D", text: t`The Tuluva dynasty`, correct: true, value: "tuluva" },
      ],
      solution: {
        steps: [
          t`Krishnadeva Raya ruled from 1509 to 1529, at the empire's height.`,
          t`He belonged to the Tuluva dynasty, which replaced the Saluvas in 1503.`,
          t`The Sangamas founded the empire; Rama Raya, who led the army at Talikota, was of the Aravidu lineage.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2017 Apr a178d03f" },
      stem: t`Which one of the following statements about Krishnadeva Raya is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "kr_statement" } },
      options: [
        { key: "A", text: t`He won his greatest victories against Babur's Mughal armies.`, correct: false, misconceptionId: "C04-M4", value: "beat_babur" },
        { key: "B", text: t`He wrote the Amuktamalyada, on statecraft, in Sanskrit.`, correct: false, misconceptionId: "C04-M5", value: "sanskrit_work" },
        { key: "C", text: t`He severely defeated the Sultan of Bijapur in 1520.`, correct: true, value: "defeated_bijapur" },
        { key: "D", text: t`He led the army that was routed at Talikota in 1565.`, correct: false, misconceptionId: "C04-M3", value: "led_at_talikota" },
      ],
      solution: {
        steps: [
          t`Krishnadeva Raya severely defeated the Sultan of Bijapur in 1520: this statement is right.`,
          t`He wrote the Amuktamalyada in Telugu, not Sanskrit, and his rivals were the Deccan Sultans, not the Mughals.`,
          t`He died in 1529; Rama Raya led the army at Talikota in 1565.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 9eab9289" },
      stem: t`Which one of the following statements about the battle of Rakshasi-Tangadi (Talikota) in 1565 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "talikota" } },
      options: [
        { key: "A", text: t`Krishnadeva Raya himself commanded the Vijayanagara army in it.`, correct: false, misconceptionId: "C04-M3", value: "kr_commanded" },
        { key: "B", text: t`It was a victory for Akbar's Mughal army as it pushed south.`, correct: false, misconceptionId: "C04-M4", value: "akbar_won" },
        { key: "C", text: t`It ended the empire: no Vijayanagara dynasty ruled after it.`, correct: false, misconceptionId: "C04-M10", value: "empire_ended" },
        { key: "D", text: t`Bijapur, Ahmadnagar and Golconda together routed Vijayanagara's army.`, correct: true, value: "deccan_sultans" },
      ],
      solution: {
        steps: [
          t`Rama Raya, the chief minister, led Vijayanagara's army; Krishnadeva Raya had died in 1529.`,
          t`The combined armies of Bijapur, Ahmadnagar and Golconda routed it: this statement is right.`,
          t`The Mughals did not fight this battle, and the Aravidus ruled on from Penukonda and Chandragiri.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the amara-nayakas of Vijayanagara is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "nayaka" } },
      options: [
        { key: "A", text: t`They stayed loyal to the raya until the empire ended at Talikota in 1565.`, correct: false, misconceptionId: "C04-M10", value: "loyal_to_1565" },
        { key: "B", text: t`They governed territories given by the raya and kept troops from the revenue.`, correct: true, value: "territory_troops" },
        { key: "C", text: t`They owned their territories outright, so the king could not transfer them.`, correct: false, misconceptionId: "C04-M6", value: "owned_outright" },
        { key: "D", text: t`They held numbered ranks, called mansabs, that fixed their pay and horsemen.`, correct: false, misconceptionId: "C04-M7", value: "mansab_rank" },
      ],
      solution: {
        steps: [
          t`The raya gave each amara-nayaka a territory to govern; he collected its taxes.`,
          t`He kept part of the revenue to maintain horses and elephants for the king: this statement is right.`,
          t`Kings sometimes transferred nayakas, mansabs were Mughal ranks, and rebellious nayakas troubled the rayas after 1529.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2019 Sep 923411f9" },
      stem: t`Which one of the following statements about Hampi, the ruined capital of Vijayanagara, is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hampi" } },
      options: [
        { key: "A", text: t`Colin Mackenzie brought its ruins to light in 1800.`, correct: true, value: "mackenzie" },
        { key: "B", text: t`Akbar's Mughal army sacked it after a battle in 1565.`, correct: false, misconceptionId: "C04-M4", value: "akbar_sacked" },
        { key: "C", text: t`Its Mahanavami dibba was the main shrine of Virupaksha.`, correct: false, misconceptionId: "C04-M8", value: "dibba_shrine" },
        { key: "D", text: t`Its Vitthala temple housed the kingdom's guardian god, a form of Shiva.`, correct: false, misconceptionId: "C04-M9", value: "vitthala_guardian" },
      ],
      solution: {
        steps: [
          t`Colin Mackenzie, an East India Company engineer, brought the ruins at Hampi to light in 1800: this statement is right.`,
          t`The Mahanavami dibba is a platform in the royal centre, not a shrine.`,
          t`Virupaksha, a form of Shiva, was the guardian deity; Vitthala is a form of Vishnu. The Deccan Sultans, not Akbar, sacked the city.`,
        ],
      },
    },
  ],
};
