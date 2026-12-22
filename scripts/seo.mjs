// Search and AI-visibility data for the build: page titles and descriptions,
// structured data (schema.org JSON-LD) and llms.txt. Imported by build.mjs.
//
// Titles: about 60 characters at most, with the words people search for first
// and the brand last. Descriptions: 120-158 characters, saying what PUAH does
// on that page and that it's free and confidential where that's true.

export const SITE = 'https://www.puahfertility.org';
export const ORG_ID = SITE + '/#org';
const WEBSITE_ID = SITE + '/#website';
const PHONE = '+1-888-993-7824';

export const META = {
  'home': {
    title: 'PUAH | Jewish Fertility Guidance & Halachic IVF Support',
    description: 'Free, confidential fertility guidance for Jewish couples: rabbis and medical advisors for halachic questions, IVF lab supervision and support since 1980.',
  },
  'about': {
    title: 'About PUAH | Jewish Fertility & Halacha Experts Since 1980',
    description: 'PUAH has guided more than 100,000 Jewish families through infertility since 1980, bringing rabbis and fertility doctors together. Free and confidential.',
  },
  'about-story': {
    title: 'Our Story: Founded by Rabbi Menachem Burstein | PUAH',
    description: 'How Rabbi Menachem Burstein founded PUAH in 1980 and built it into a worldwide fertility organization that has guided more than 100,000 Jewish families.',
  },
  'about-mission': {
    title: 'Our Mission: Halacha and Fertility Medicine | PUAH',
    description: "PUAH's mission is to help Jewish couples build healthy families, with fertility guidance that honors both Halacha and modern reproductive medicine.",
  },
  'about-team': {
    title: 'Our Rabbis & Fertility Advisors | PUAH',
    description: "Meet PUAH's rabbinic advisors, regional directors and staff in the US and Israel, with guidance in English, Hebrew, Spanish and French.",
  },
  'about-council': {
    title: 'Medical Advisory Council: Leading Fertility Doctors | PUAH',
    description: "PUAH's Medical Advisory Council: reproductive endocrinologists and urologists from RMA, CCRM, Columbia, Weill Cornell, Northwell and other leading centers.",
  },
  'about-endorsements': {
    title: 'Rabbinic Endorsements from Leading Poskim | PUAH',
    description: "PUAH's fertility guidance and lab supervision carry the endorsement of leading poskim and rabbinic authorities in America, Israel and around the world.",
  },
  'about-testimonials': {
    title: 'Fertility Stories & Testimonials from Families | PUAH',
    description: 'Jewish couples share how PUAH guided them through infertility, IVF and loss with rabbinic, medical and emotional support. Read their stories or share yours.',
  },
  'services': {
    title: 'Free Fertility Services for Jewish Couples | PUAH',
    description: 'Fertility counseling, Ask the Rabbi, IVF lab supervision, Shabbos blood draws and financial assistance. Every PUAH service is free and confidential.',
  },
  'svc-guidance': {
    title: 'Jewish Fertility Counseling & Emotional Support | PUAH',
    description: "Free, personal fertility guidance from PUAH's Cares Team: rabbis and mental health specialists for infertility, loss, intimacy and taharas hamishpacha.",
  },
  'svc-ask': {
    title: 'Ask a Rabbi: Fertility & Halacha Questions | PUAH',
    description: "Ask PUAH's rabbis about infertility, niddah, genetics, high-risk pregnancy and intimacy. Free and completely confidential, by form or at 888.993.7824.",
  },
  'svc-ask-answers': {
    title: 'Ask the Rabbi: Answered Questions on Niddah & Fertility | PUAH',
    description: "44 real questions answered by PUAH's rabbis and advisors: family purity, fertility treatment, pregnancy and genetics. Ask your own, free and confidential.",
  },
  'svc-lab': {
    title: 'Kosher IVF: Fertility Lab Supervision (Hashgacha) | PUAH',
    description: 'PUAH pioneered hashgacha in fertility labs: discreet, trained supervisors oversee IUI and IVF lab work, trusted by the rabbinic spectrum. Free to families.',
  },
  'svc-shabbos': {
    title: 'Shabbos Blood Draws & Fertility Injections | PUAH',
    description: 'PUAH arranges at-home blood draws and injection help on Shabbos and Yom Tov, so fertility treatment stays on schedule. Fully subsidized by PUAH.',
  },
  'svc-financial': {
    title: 'Jewish IVF Grants & Fertility Financial Assistance | PUAH',
    description: 'Help paying for IVF: fertility grants, interest-free loans, FundMe campaigns and discounted clinics and medication for Jewish couples. Apply confidentially.',
  },
  'pillars': {
    title: 'Three Pillars Campaign for Jewish Fertility | PUAH',
    description: "PUAH's campaign to make sure every Jewish family facing infertility can find trusted rabbinic guidance, world-class medical insight and community support.",
  },
  'pillar-rabbinic': {
    title: 'Rabbinic Leadership Initiative on Fertility | PUAH',
    description: "PUAH's Rabbinic Leadership Initiative trains rabbanim across the Jewish world to guide couples through fertility questions with confidence and compassion.",
  },
  'pillar-medical': {
    title: 'National Medical Thinktank: Torah & Medicine | PUAH',
    description: "PUAH's National Medical Thinktank brings leading Jewish physicians and scientists together to give halachic clarity on fertility medicine.",
  },
  'pillar-education': {
    title: 'Jewish Fertility Education & Awareness | PUAH',
    description: "PUAH's Education & Awareness Division builds a trusted digital home for Jewish fertility knowledge: halachic, medical, emotional and inspirational.",
  },
  'getinvolved': {
    title: 'Get Involved: Support Jewish Families | PUAH',
    description: "Help Jewish couples facing infertility: volunteer your time, share your family's story or give. Every gift keeps PUAH's fertility help free for families.",
  },
  'gi-volunteer': {
    title: 'Volunteer with PUAH | Jewish Fertility Support',
    description: 'Volunteer with PUAH: host a get-together, help with an awareness talk in your community or lend your professional skills to help Jewish couples.',
  },
  'give': {
    title: 'Donate to PUAH: Free Fertility Help for Families',
    description: 'Families never pay for PUAH. Your tax-deductible gift funds fertility counseling, IVF lab supervision and rabbinic guidance. PUAH is a 501(c)(3).',
  },
  'books': {
    title: 'Books & Sefarim on Fertility and Halacha | PUAH',
    description: "Sefarim and books from PUAH's rabbis on fertility, medicine and Halacha, including Sefer PUAH, Shu\"t PUAH and Rav Gideon Weitzman's English books.",
  },
  'resources': {
    title: 'Jewish Fertility Library: Halacha & Medicine | PUAH',
    description: "160+ free articles on fertility, halacha and emotional support, reviewed by PUAH's rabbis and medical advisors. IVF, niddah, genetics and more.",
  },
  'dictionary': {
    title: 'Fertility Dictionary: IVF & Halachic Terms Explained | PUAH',
    description: 'Fertility terms in plain English, from AMH and IVF to PGT and ICSI, with the halachic terms alongside. A free glossary from PUAH.',
  },
  'contact': {
    title: 'Contact PUAH | Free, Confidential Fertility Help',
    description: "Reach PUAH's rabbis and fertility advisors at 888.993.7824 or send a question online. Free and confidential, in English, Hebrew, Spanish and French.",
  },
  'topic-ivf': {
    title: 'Starting IVF: Halachic Guidance & Support | PUAH',
    description: 'Starting IVF? PUAH explains each stage, arranges lab supervision and Shabbos help, and answers halachic questions before you begin. Free and confidential.',
  },
  'topic-ttc': {
    title: 'Trying to Conceive? When to Get Help | PUAH',
    description: "Not pregnant yet? PUAH helps you know when to seek help, which tests come first and which specialist to see, with halachic guidance. Free and confidential.",
  },
  'topic-cycles': {
    title: 'Halachic Infertility: Ovulation Before Mikveh | PUAH',
    description: 'Short cycles or early ovulation before mikveh night? PUAH began with this question, and many couples find a solution. Free, confidential guidance.',
  },
  'topic-spotting': {
    title: 'Spotting During Fertility Treatment: Niddah Questions | PUAH',
    description: "Fertility medications often cause spotting, and the niddah questions are time-sensitive. PUAH's rabbis are a phone call away. Free and confidential.",
  },
  'topic-male': {
    title: 'Male Infertility: Discreet Guidance & Halacha | PUAH',
    description: 'Male factor infertility, semen analysis and sperm retrieval raise medical and halachic questions. PUAH guides men privately through every step.',
  },
  'topic-loss': {
    title: 'Pregnancy Loss & Miscarriage Support | PUAH',
    description: 'After a miscarriage or pregnancy loss, PUAH offers emotional support, medical direction and halachic answers. Free, confidential help for Jewish couples.',
  },
  'topic-genetics': {
    title: 'Genetic Testing, PGT & Carrier Screening | PUAH',
    description: 'Carrier screening, PGT or a result you don\'t understand? PUAH helps with the medical and halachic questions genetic testing raises. Free and confidential.',
  },
  'rabbi-menachem-burstein': {
    title: "Rabbi Menachem Burstein | Founder & Dean | PUAH",
    description: "Born in Uruguay, Rabbi Burstein studied at Yeshivat Merkaz HaRav in Jerusalem and received ordination from the Chief Rabbinate of Israel. He developed\u2026",
  },
  'rabbi-elan-segelman': {
    title: "Rabbi Elan Segelman | Rabbinic Director, USA | PUAH",
    description: "Rabbinic Director of PUAH America and Rav of the Young Israel of Hancock Park, Los Angeles. A former Lander College rebbe and medical-halacha educator at New York Medical College.\u2026",
  },
  'rabbi-eliezer-krohn': {
    title: "Rabbi Eliezer Krohn | Rabbinic Advisor, USA | PUAH",
    description: "Ruv of Bais Medrash Ahavas Torah, Passaic, NJ. A sought-after posek, lecturer, and mohel who received semicha from Beis Medrash Gavoha of Lakewood\u2026",
  },
  'rabbi-dovid-bogopulsky': {
    title: "Rabbi Dovid Bogopulsky | Regional Director, Florida | PUAH",
    description: "Assistant rabbi at the Boca Jewish Center and rebbe at the Yeshiva of South Florida. He leads PUAH\u2019s Florida branch, launched in 2026, supporting couples\u2026",
  },
  'rabbi-meir-gavriel-elbaz': {
    title: "Rabbi Meir Gavriel Elbaz | Rabbinic Advisor, USA | PUAH",
    description: "Rabbi of Congregation Ohel Simcha in Queens and Sephardic Director at Lander College for Men. He heads the English division of Halacha Yomit and serves\u2026",
  },
  'rabbi-yoni-danzger': {
    title: "Rabbi Yoni Danzger | Regional Director, East Coast | PUAH",
    description: "Rabbi of The Roslyn Synagogue in Roslyn Heights, NY, since 2021, succeeding its founding rabbi. Raised in Woodmere, he studied at Yeshivat Sha\u2019alvim\u2026",
  },
  'rabbi-gideon-weitzman': {
    title: "Rabbi Gideon Weitzman | Rabbinic Advisor, Head of English Dept. | PUAH",
    description: "Heads PUAH's English-speaking section in Israel and is rabbi of the Merkaz Modiin Synagogue. Born in Britain, he studied at Yeshivat Beit El, received\u2026",
  },
  'rabbi-elchanan-lewis': {
    title: "Rabbi Elchanan Lewis | Rabbinic Advisor, English Dept. | PUAH",
    description: "Ordained by the Chief Rabbinate of Israel; rabbi of Congregation Tiferet Avot in Efrat and a longtime halachic responder.",
  },
  'topic-ivf-judaism': {
    title: 'Is IVF Allowed in Judaism? IVF & Halacha Explained | PUAH',
    description: "Is IVF permitted in Jewish law? PUAH's rabbis explain what halacha says about IVF, lab supervision and sperm collection, with links to in-depth articles.",
  },
  'topic-egg-donation': {
    title: 'Egg Donation in Halacha: Jewish Law & Donor Eggs | PUAH',
    description: "Egg donation raises questions of motherhood and Jewish status. PUAH explains the halachic issues, Jewish and non-Jewish donors, and guides each couple.",
  },
  'topic-preserve': {
    title: 'Egg Freezing & Fertility Preservation in Halacha | PUAH',
    description: 'Thinking about egg freezing, or facing chemotherapy? PUAH guides you on fertility preservation and the halachic questions, before treatment starts.',
  },
};

// Page-specific share images (default: the founder photo).
export const OG_IMAGES = {
  'topic-ivf': '/img/couple-advisor.jpg', 'topic-ttc': '/img/negative-test.jpg', 'topic-cycles': '/img/calendar.jpg',
  'topic-spotting': '/img/puahline-rabbi.jpg', 'topic-male': '/img/male-fertility.jpg', 'topic-loss': '/img/pregnancy-loss.jpg',
  'topic-genetics': '/img/genetic-testing.jpg', 'topic-preserve': '/img/egg-freezing.jpg', 'svc-lab': '/img/mashgicha-lab.jpg',
  'svc-financial': '/img/paying-for-treatment.jpg', 'svc-guidance': '/img/photos/couple-2.jpg', 'about-team': '/img/team.jpg',
  'svc-ask': '/img/puahline-rabbi.jpg', 'topic-ivf-judaism': '/img/rabbanim.jpg', 'topic-egg-donation': '/img/photos/couple-3.jpg', 'svc-ask-answers': '/img/puahline-rabbi.jpg',
  'rabbi-menachem-burstein': '/img/team/burstein.jpg', 'rabbi-elan-segelman': '/img/team/segelman.jpg', 'rabbi-eliezer-krohn': '/img/team/krohn.jpg', 'rabbi-dovid-bogopulsky': '/img/team/bogopulsky.jpg', 'rabbi-meir-gavriel-elbaz': '/img/team/elbaz.jpg', 'rabbi-yoni-danzger': '/img/team/danzger.jpg', 'rabbi-gideon-weitzman': '/img/team/weitzman.jpg', 'rabbi-elchanan-lewis': '/img/team/lewis.jpg',
};

// Breadcrumb parents for second-level pages.
const PARENT = { about: 'about', services: 'services', pillars: 'pillars', 'get-involved': 'getinvolved' };

// What each service page offers, for Service markup.
const SERVICES = {
  'svc-guidance': 'Fertility counseling and emotional support',
  'svc-ask': 'Rabbinic answers to fertility and family purity questions',
  'svc-lab': 'Halachic supervision (hashgacha) of IVF and IUI laboratories',
  'svc-shabbos': 'Shabbos and Yom Tov blood draws and fertility injections',
  'svc-financial': 'Financial assistance for fertility treatment',
};

const ORG = {
  '@type': 'NGO',
  '@id': ORG_ID,
  name: 'PUAH',
  alternateName: ['PUAH Institute', 'Machon Puah', 'PUAH Fertility', 'American Friends of PUAH'],
  url: SITE + '/',
  logo: SITE + '/img/puah-logo.png',
  image: SITE + '/img/founder.jpg',
  description: 'PUAH is a nonprofit that gives Jewish couples free, confidential fertility guidance rooted in Halacha: rabbinic answers, fertility counseling, halachic supervision of IVF labs, Shabbos treatment help and financial assistance. Founded in 1980 by Rabbi Menachem Burstein, it has guided more than 100,000 families.',
  foundingDate: '1980',
  founder: { '@type': 'Person', name: 'Rabbi Menachem Burstein' },
  nonprofitStatus: 'Nonprofit501c3',
  taxID: '11-3403453',
  telephone: PHONE,
  address: { '@type': 'PostalAddress', postOfficeBoxNumber: '297185', addressLocality: 'Brooklyn', addressRegion: 'NY', postalCode: '11229', addressCountry: 'US' },
  areaServed: [{ '@type': 'Country', name: 'United States' }, { '@type': 'Country', name: 'Israel' }, 'Worldwide'],
  contactPoint: [{ '@type': 'ContactPoint', telephone: PHONE, contactType: 'fertility guidance', availableLanguage: ['English', 'Hebrew', 'Spanish', 'French'] }],
  knowsAbout: ['Infertility', 'IVF', 'Halacha and fertility', 'Halachic infertility', 'Niddah and taharas hamishpacha', 'IVF lab supervision (hashgacha)', 'Kosher IVF', 'Male infertility', 'Genetic testing and PGT', 'Egg freezing', 'Pregnancy loss', 'Fertility treatment on Shabbos'],
  sameAs: ['https://en.wikipedia.org/wiki/Puah_Institute', 'https://www.wikidata.org/wiki/Q787997', 'https://www.instagram.com/puah_fertility/', 'https://www.facebook.com/puahfertility/', 'https://www.youtube.com/channel/UC3PupKMKMuC_6Pj9i2-KdGA'],
  subjectOf: { '@type': 'WebSite', name: 'PUAH Digital Resource Library', url: 'https://www.puahlibrary.org/' },
};

const PAGE_TYPE = {
  'about': 'AboutPage', 'about-story': 'AboutPage', 'about-mission': 'AboutPage', 'about-team': 'AboutPage', 'about-council': 'AboutPage',
  'about-endorsements': 'AboutPage', 'contact': 'ContactPage', 'services': 'CollectionPage', 'resources': 'CollectionPage', 'books': 'CollectionPage',
};

const decode = (t) => t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'")
  .replace(/&ldquo;|&rdquo;/g, '"').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&uuml;/g, 'ü').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
const text = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
export const slug = (t) => text(t).toLowerCase().replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Dictionary: give each term an id so it can be linked to (/dictionary#amh).
export function anchorTerms(html) {
  const seen = new Set();
  return html.replace(/<div class="term"( data-cat="[^"]*")>(\s*<h4>)([\s\S]*?)<\/h4>/g, (m, cat, pre, name) => {
    const abbr = (name.match(/<span class="abbr">([^<]+)<\/span>/) || [])[1];
    let id = slug(abbr || name.replace(/<span[\s\S]*?<\/span>/, ''));
    while (seen.has(id)) id += '-2';
    seen.add(id);
    return `<div class="term" id="${id}"${cat}>${pre}${name}</h4>`;
  });
}

function dictionaryTerms(html) {
  return [...html.matchAll(/<div class="term" id="([^"]+)"[^>]*>\s*<h4>([\s\S]*?)<\/h4>\s*<p>([\s\S]*?)<\/p>/g)].map(([, id, name, desc]) => {
    const abbr = (name.match(/<span class="abbr">([^<]+)<\/span>/) || [])[1];
    const term = { '@type': 'DefinedTerm', '@id': `${SITE}/dictionary#${id}`, name: text(name.replace(/<span[\s\S]*?<\/span>/, '')), description: text(desc), url: `${SITE}/dictionary#${id}` };
    if (abbr) term.alternateName = abbr;
    return term;
  });
}

function councilPeople(html) {
  return [...html.matchAll(/<div class="card council-card">[\s\S]*?<h3>([\s\S]*?)<\/h3><div class="tag">([\s\S]*?)<\/div><p class="muted">([\s\S]*?)<\/p>/g)]
    .map(([, name, role, place]) => ({ '@type': 'Person', name: text(name), jobTitle: text(role), worksFor: { '@type': 'Organization', name: text(place) }, affiliation: { '@id': ORG_ID } }));
}

// Public profiles for team members (schema.org sameAs), keyed by card id.
const TEAM_SAME_AS = {
  'rabbi-eliezer-krohn': ['https://torahanytime.com/speakers/122', 'https://torahdownloads.com/s-144-rabbi-eliezer-krohn.html'],
  'rabbi-meir-gavriel-elbaz': ['https://www.yutorah.org/teachers/Rabbi-Meir-Gavriel-Elbaz', 'https://launch.torahanytime.com/speakers/52'],
  'rabbi-yoni-danzger': ['https://www.roslynsynagogue.org/about-us'],
  'rabbi-gideon-weitzman': ['https://ktav.com/pages/gideon-weitzman', 'https://mizrachi.org.uk/amo-team/rav-gideon-weitzman', 'https://torahinmotion.org/speakers/rabbi-gideon-weitzman'],
};

function teamPeople(html) {
  return [...html.matchAll(/<div id="(rabbi-[a-z-]+)" class="card[\s\S]*?<h3[^>]*>(?:<a[^>]*>)?(Rabbi [^<]+)(?:<\/a>)?<\/h3>(?:<div class="tag">([^<]+)<\/div>)?[\s\S]*?<p class="muted"[^>]*>([\s\S]*?)<\/p>/g)]
    .map(([, id, name, role, bio]) => rabbiPerson(id, name, role, bio));
}

// One rabbi: the Person on their own profile page (/about/team/<id>).
function rabbiPerson(id, name, role, bio) {
  const url = `${SITE}/about/team/${id}`;
  const person = { '@type': 'Person', '@id': url + '#person', url, name: text(name), jobTitle: role ? text(role) : (/Burstein/.test(name) ? 'Founder & Dean' : 'Rabbinic Advisor'), description: text(bio), worksFor: { '@id': ORG_ID } };
  if (TEAM_SAME_AS[id]) person.sameAs = TEAM_SAME_AS[id];
  return person;
}

function profilePerson(id, html) {
  const name = (html.match(/<h1>([^<]+)<\/h1>/) || [])[1];
  const role = (html.match(/<span class="eyebrow">Meet the Team · ([^<]+)<\/span>/) || [])[1];
  const bio = (html.match(/<p style="font-size:18px;line-height:1.7;">([\s\S]*?)<\/p>/) || [])[1];
  const img = (html.match(/<div class="rabbi-portrait"><img src="([^"]+)"/) || [])[1];
  if (!name || !bio) return null;
  const person = rabbiPerson(id, name, role && decode(role), bio);
  if (img) person.image = `${SITE}/${img.replace(/^\//, '')}`;
  return person;
}

// Q&A on a page: Ask the Rabbi's "Q. / A." cards, and any card marked
// class="card faq-item" (an <h3> question followed by a <p> answer).
function pageFaq(html) {
  const qa = [...html.matchAll(/<strong>Q\.<\/strong>([\s\S]*?)<\/p>\s*<p[^>]*><strong>A\.<\/strong>([\s\S]*?)<\/p>/g)];
  const cards = [...html.matchAll(/<div class="card faq-item"[^>]*>\s*<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/g)];
  return [...qa, ...cards].map(([, q, a]) => ({ '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) } }));
}

// JSON-LD for one page: the organization, the site, the page, its breadcrumb,
// and whatever the page itself describes (a service, a glossary, people, Q&A).
export function jsonLd({ id, path, url, title, description, name, html, routes, names }) {
  const graph = [];
  graph.push(id === 'home' ? ORG : { '@type': 'NGO', '@id': ORG_ID, name: 'PUAH', url: SITE + '/' });
  if (id === 'home') graph.push({ '@type': 'WebSite', '@id': WEBSITE_ID, url: SITE + '/', name: 'PUAH', publisher: { '@id': ORG_ID }, inLanguage: 'en' });

  const page = { '@type': PAGE_TYPE[id] || 'WebPage', '@id': url + '#webpage', url, name: title, description, isPartOf: { '@id': WEBSITE_ID }, about: { '@id': ORG_ID }, inLanguage: 'en' };
  graph.push(page);

  if (path !== '/') {
    const parts = path.split('/').filter(Boolean);
    const items = [{ name: 'Home', item: SITE + '/' }];
    if (parts.length > 1 && PARENT[parts[0]]) items.push({ name: names(PARENT[parts[0]]), item: SITE + '/' + parts[0] });
    // Deeper pages (/about/team/<rabbi>): add each intermediate page that exists.
    for (let i = 2; i < parts.length; i++) {
      const sub = '/' + parts.slice(0, i).join('/');
      const subId = Object.keys(routes).find((k) => routes[k] === sub);
      if (subId) items.push({ name: names(subId), item: SITE + sub });
    }
    items.push({ name, item: url });
    graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, ...it })) });
    page.breadcrumb = { '@id': url + '#breadcrumb' };
  }

  if (SERVICES[id]) {
    graph.push({ '@type': 'Service', '@id': url + '#service', name: SERVICES[id], description, url, provider: { '@id': ORG_ID }, areaServed: 'Worldwide', audience: { '@type': 'Audience', audienceType: 'Jewish couples facing infertility' }, ...(id === 'svc-financial' ? {} : { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) });
    page.mainEntity = { '@id': url + '#service' };
  }
  if (id === 'services') {
    page.mainEntity = { '@type': 'ItemList', itemListElement: Object.entries(SERVICES).map(([sid, sname], i) => ({ '@type': 'ListItem', position: i + 1, name: sname, url: SITE + routes[sid] })) };
  }
  if (id === 'dictionary') {
    const terms = dictionaryTerms(html);
    if (terms.length) graph.push({ '@type': 'DefinedTermSet', '@id': url + '#terms', name: 'PUAH Fertility Dictionary', url, hasDefinedTerm: terms });
  }
  if (id === 'about-council') {
    const people = councilPeople(html);
    if (people.length) page.mainEntity = { '@type': 'ItemList', name: 'PUAH Medical Advisory Council', itemListElement: people.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: p })) };
  }
  // "Reviewed by" byline under the breadcrumb (topic and service pages).
  const byline = html.match(/<div class="byline"><div class="wrap">([\s\S]*?)<\/div><\/div>/);
  if (byline) {
    page.reviewedBy = [...byline[1].matchAll(/(?:<a class="link" (?:onclick="go\('|href="\/about\/team\/)(rabbi-[a-z-]+)['"][^>]*>)?((?:Rabbi|Dr\.) [A-Z][^<,.]*?)(?=<\/a>|,| and |\. )/g)]
      .map(([, rid, nm]) => (rid ? { '@id': `${SITE}/about/team/${rid}#person`, name: text(nm) } : { '@type': 'Person', name: text(nm) }));
    page.lastReviewed = '2026-12-17';
  }
  if (id.startsWith('rabbi-')) {
    const person = profilePerson(id, html);
    if (person) { page['@type'] = 'ProfilePage'; page.mainEntity = person; }
  }
  if (id === 'about-team') {
    const people = teamPeople(html);
    if (people.length) page.mainEntity = { '@type': 'ItemList', name: 'PUAH rabbinic team', itemListElement: people.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: p })) };
  }
  const faq = pageFaq(html);
  if (faq.length) graph.push({ '@type': 'FAQPage', '@id': url + '#faq', url, mainEntity: faq });
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

// llms.txt: a plain summary of PUAH and its pages for AI assistants (llmstxt.org).
export function llmsTxt(pages) {
  const line = (p) => `- [${p.name}](${p.url}): ${p.description}`;
  const group = (pred) => pages.filter(pred).map(line).join('\n');
  return `# PUAH

> ${ORG.description}

PUAH helps Jewish couples at every stage of the fertility journey, from the first questions to IVF, loss and genetic testing. Every service is free to families and completely confidential. Call 888.993.7824 (US) or use the contact form. Guidance is available in English, Hebrew, Spanish and French. PUAH is a 501(c)(3) nonprofit (EIN 11-3403453), P.O. Box 297185, Brooklyn, NY 11229.

## Services
${group((p) => p.id.startsWith('svc-') || p.id === 'services')}

## Help by situation
${group((p) => p.id.startsWith('topic-'))}

## About PUAH
${group((p) => p.id === 'home' || p.id.startsWith('about') || p.id === 'contact')}

## Resources
${group((p) => ['resources', 'dictionary', 'books'].includes(p.id))}
- [PUAH Digital Resource Library](https://www.puahlibrary.org/): more than 160 articles on fertility, Halacha and emotional health, reviewed by PUAH's rabbis and medical advisors.

## Optional
${group((p) => p.id.startsWith('pillar') || ['getinvolved', 'gi-volunteer', 'give'].includes(p.id))}
`;
}
