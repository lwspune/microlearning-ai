import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Modern India prerequisite graph (NCERT Class 12 "Themes in Indian History, Part III", with Class 8 "Our Pasts III",
 * for NDA's General Ability Test): the European companies and the Company's conquest, the colonial economy, the Acts of
 * Parliament, 1857, the reform movements, the national movement from the Congress's founding to independence, and the
 * first years of the republic. Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Modern India subtopics (PLAN.md "NDA General Ability and Computer Science"). Its revolt of
 * 1857 questions sit under the freedom movement there.
 */
const M = (sub: string) => `nda/modern-india#${sub}`;
const FREEDOM = M("Freedom Movement — INC, Gandhi and Independence");

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "european-traders", title: "The European Trading Companies", group: "The Company's rise", tier: "core",
    oneLiner: t`The Portuguese came first (Vasco da Gama reached Calicut in 1498), then the Dutch, the English East India Company (chartered in 1600) and the French; the Carnatic Wars ended French hopes in India`,
    prereqs: [], ext: [], sources: [M("European Trading and Early British Conquest")],
  },
  {
    id: "C02", slug: "british-conquest", title: "How the Company Won India", group: "The Company's rise", tier: "core",
    oneLiner: t`Plassey (1757) and Buxar (1764) won the Company Bengal and its diwani (1765); wars with Mysore and the Marathas, the subsidiary alliance and the doctrine of lapse spread its rule`,
    prereqs: ["C01"], ext: [], sources: [M("European Trading and Early British Conquest")],
  },
  {
    id: "C03", slug: "colonial-economy", title: "The Colonial Economy", group: "Company rule", tier: "core",
    oneLiner: t`The Permanent Settlement (1793) fixed Bengal's revenue on zamindars, the ryotwari system taxed peasants directly; nationalists such as Dadabhai Naoroji called the outflow of wealth a drain`,
    prereqs: ["C02"], ext: [], sources: [M("British Economic Policy and Industrial India")],
  },
  {
    id: "C04", slug: "company-acts", title: "Parliament and the Company: 1773 to 1858", group: "Company rule", tier: "core",
    oneLiner: t`The Regulating Act (1773), Pitt's India Act (1784) and the Charter Acts brought the Company under Parliament; the Government of India Act 1858 moved India's rule to the Crown`,
    prereqs: ["C02"], ext: [], sources: [M("British Administration, Acts and Legislation")],
  },
  {
    id: "C05", slug: "crown-acts", title: "Reforms under the Crown: 1861 to 1947", group: "Crown rule", tier: "core",
    oneLiner: t`The Indian Councils Acts (1861, 1892, 1909), the Government of India Acts of 1919 (dyarchy in the provinces) and 1935 (provincial autonomy), and the Indian Independence Act 1947`,
    prereqs: ["C04"], ext: [], sources: [M("British Administration, Acts and Legislation")],
  },
  {
    id: "C06", slug: "revolt-of-1857", title: "The Revolt of 1857", group: "Company rule", tier: "core",
    oneLiner: t`Sepoys rose at Meerut on 10 May 1857 and marched to Delhi to proclaim Bahadur Shah Zafar; leaders included Rani Lakshmibai, Nana Saheb, Begum Hazrat Mahal and Kunwar Singh`,
    prereqs: ["C02"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C07", slug: "social-reform", title: "Social Reform in the Nineteenth Century", group: "Reform movements", tier: "core",
    oneLiner: t`Rammohun Roy founded the Brahmo Sabha (1828), later the Brahmo Samaj, and campaigned against sati, banned in 1829; Vidyasagar won the widow remarriage law of 1856; Jyotirao Phule fought caste`,
    prereqs: [], ext: [], sources: [M("19th Century Social and Religious Reform")],
  },
  {
    id: "C08", slug: "religious-reform", title: "Religious Reform and Revival", group: "Reform movements", tier: "core",
    oneLiner: t`Dayananda Saraswati founded the Arya Samaj (1875), Vivekananda the Ramakrishna Mission (1897), Sayyid Ahmad Khan a college at Aligarh (1875); the Theosophical Society worked from Adyar`,
    prereqs: [], ext: [], sources: [M("19th Century Social and Religious Reform")],
  },
  {
    id: "C09", slug: "early-congress", title: "The Early Congress and the Moderates", group: "National movement", tier: "core",
    oneLiner: t`The Indian National Congress first met at Bombay in 1885 under W. C. Bonnerjee; Moderates such as Dadabhai Naoroji and Gokhale sought reform through petitions and debate`,
    prereqs: [], ext: [], sources: [FREEDOM],
  },
  {
    id: "C10", slug: "swadeshi-extremists", title: "Partition of Bengal and the Extremists", group: "National movement", tier: "core",
    oneLiner: t`Curzon's partition of Bengal (1905) set off the Swadeshi movement; the Congress split at Surat (1907); the Lucknow Pact (1916) and the Home Rule Leagues of Tilak and Annie Besant followed`,
    prereqs: ["C09"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C11", slug: "revolutionaries", title: "The Revolutionaries", group: "National movement", tier: "core",
    oneLiner: t`Secret societies such as the Anushilan Samiti and Abhinav Bharat, the Ghadar Party, the Hindustan Socialist Republican Association of Bhagat Singh, and Surya Sen's Chittagong raid (1930)`,
    prereqs: ["C10"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C12", slug: "gandhi-early-satyagrahas", title: "Gandhi's First Satyagrahas", group: "Gandhian era", tier: "core",
    oneLiner: t`Gandhi shaped satyagraha in South Africa, returned in 1915 and led Champaran (1917), Kheda and Ahmedabad (1918); the Rowlatt satyagraha followed, and the Jallianwala Bagh massacre (1919)`,
    prereqs: ["C10"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C13", slug: "non-cooperation", title: "Non-Cooperation and Khilafat", group: "Gandhian era", tier: "core",
    oneLiner: t`The Non-Cooperation movement (1920–22), joined with the Khilafat cause, boycotted British courts, schools and cloth; Gandhi called it off after Chauri Chaura, and the Swaraj Party entered the councils`,
    prereqs: ["C12"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C14", slug: "civil-disobedience", title: "Purna Swaraj and Civil Disobedience", group: "Gandhian era", tier: "core",
    oneLiner: t`After the Simon Commission and the Nehru Report, the Lahore Congress (1929) set purna swaraj as its goal; the Dandi march (1930) began civil disobedience, paused by the Gandhi–Irwin Pact (1931)`,
    prereqs: ["C13"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C15", slug: "quit-india-ina", title: "Quit India and the INA", group: "Gandhian era", tier: "core",
    oneLiner: t`After the Cripps Mission failed, the Congress passed the Quit India resolution on 8 August 1942; Subhas Chandra Bose led the Indian National Army; the naval ratings rose in 1946`,
    prereqs: ["C14"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C16", slug: "independence-partition", title: "Independence and Partition", group: "Independence", tier: "core",
    oneLiner: t`The Cabinet Mission (1946) failed to keep India united; Mountbatten's plan of 3 June 1947 divided British India into India and Pakistan, independent on 14–15 August 1947`,
    prereqs: ["C15"], ext: [], sources: [FREEDOM],
  },
  {
    id: "C17", slug: "post-independence-india", title: "India after 1947", group: "Independence", tier: "core",
    oneLiner: t`Sardar Patel and V. P. Menon brought the princely states into India; linguistic states followed Andhra's creation (1953) and the States Reorganisation Act (1956)`,
    prereqs: ["C16"], ext: [], sources: [M("Post-Independence India")],
  },
];
