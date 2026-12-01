const site = {
  name: 'Aevum',
  mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="12" r="9.2"/><path d="M12 6.5V12l3.6 2.2"/></svg>',
  meta: {
    title: 'Aevum — Mechanical Watches',
    description: 'Aevum is an independent watchmaker producing a small number of mechanical watches each year. Designed in Geneva, assembled by hand.',
    home: 'Mechanical watches',
    about: 'The maison',
    services: 'Collections',
    work: 'The pieces',
    pricing: 'Ownership',
    journal: 'Journal',
    faq: 'Questions',
    contact: 'Contact',
    careers: 'Atelier',
  },
  nav: [
    { label: 'Collections', href: '/services' },
    { label: 'Pieces', href: '/work' },
    { label: 'Maison', href: '/about' },
    { label: 'Ownership', href: '/pricing' },
    { label: 'Journal', href: '/journal' },
  ],
  headerCta: { label: 'Book a viewing', href: '/contact' },
  contact: { email: 'atelier@aevum.example', phone: '+41 22 000 00 00', address: 'Rue du Rhône 42, 1204 Geneva', hours: 'Monday to Friday, 9:00 – 17:30' },
  footer: {
    blurb: 'An independent watchmaker. Four collections, one movement architecture, four hundred watches a year.',
    columns: [
      { title: 'Maison', links: [ { label: 'The maison', href: '/about' }, { label: 'Atelier', href: '/careers' }, { label: 'Journal', href: '/journal' }, { label: 'Contact', href: '/contact' } ] },
      { title: 'Collections', links: [ { label: 'Meridian', href: '/services/meridian' }, { label: 'Solstice', href: '/services/solstice' }, { label: 'Core', href: '/services/core' }, { label: 'Obscura', href: '/services/obscura' } ] },
      { title: 'Practical', links: [ { label: 'Ownership', href: '/pricing' }, { label: 'Questions', href: '/faq' }, { label: 'Pieces', href: '/work' } ] },
    ],
    legal: '© 2026 Aevum Manufacture. Demonstration website.',
    note: 'A fictional maison built as a frontend showcase.',
  },
  pages: {
    home: [
      { type: 'hero', scene: 'watch', variant: 'full', eyebrow: 'Geneva · Independent since 1998', title: 'Time, made by hand.', sub: 'Four hundred watches a year, assembled by six people in a workshop above the Rhône. No quartz, no shortcuts, no waiting lists longer than a year.', image: '/images/aevum-hero.jpg', imageAlt: 'Watch movement in macro', actions: [ { label: 'Explore collections', href: '/services' }, { label: 'Book a viewing', href: '/contact', style: 'ghost' } ], meta: ['Calibre AV-01', '400 pieces a year', 'Geneva'] },
      { type: 'stats', items: [ { value: '1998', label: 'Maison founded' }, { value: '400', label: 'Watches a year' }, { value: '6', label: 'Watchmakers' }, { value: '72h', label: 'Power reserve' } ] },
      { type: 'cards', eyebrow: 'Collections', title: 'Four ways to read the same movement.', text: 'Every Aevum shares one calibre architecture. What changes is the case, the dial and the way light behaves on it.', action: { label: 'All collections', href: '/services' }, cols: 4, items: [
        { num: '01', title: 'Meridian', text: 'A steel dive watch rated to 300 metres, with a bezel machined from one block.', href: '/services/meridian' },
        { num: '02', title: 'Solstice', text: 'A dress watch in rose gold, 7.8 mm thick, with a dial cut from a single piece of enamel.', href: '/services/solstice' },
        { num: '03', title: 'Core', text: 'The everyday piece: 38 mm steel, sapphire, and a dial you can read at a glance.', href: '/services/core' },
        { num: '04', title: 'Obscura', text: 'A moonphase in blackened titanium, produced in eighty pieces a year.', href: '/services/obscura' },
      ] },
      { type: 'split', eyebrow: 'The calibre', title: 'One movement, four hundred times.', body: ['Calibre AV-01 was drawn in 2004 and has been improved, never replaced. Sixty-eight jewels, a free-sprung balance, and a power reserve of seventy-two hours.', 'We finish it by hand: Côtes de Genève on the bridges, circular graining on the mainplate, black-polished screws. It takes eleven hours per movement, and you can see all of it through the caseback.'], bullets: ['In-house calibre, designed 2004', '72-hour power reserve', 'Hand-finished bridges and screws', 'Five-year service interval'], image: '/images/aevum-bench.jpg', imageAlt: 'Watchmaker bench', action: { label: 'Inside the atelier', href: '/about' } },
      { type: 'gallery', eyebrow: 'Details', title: 'What you see, and what you do not.', items: [ { src: '/images/aevum-wrist.jpg', alt: 'Watch on the wrist', span: 8 }, { src: '/images/aevum-case.jpg', alt: 'Caseback and movement', span: 4 }, { src: '/images/aevum-boutique.jpg', alt: 'Boutique interior', span: 12 } ] },
      { type: 'steps', eyebrow: 'Owning one', title: 'How a watch is ordered.', items: [
        { title: 'A viewing', text: 'One hour in the Geneva atelier or with a partner in your city. You wear the pieces; nothing is sold online.' },
        { title: 'Configuration', text: 'Case metal, dial, strap and engraving, chosen with the watchmaker who will build it.' },
        { title: 'A deposit and a date', text: 'Thirty per cent reserves a build slot. The wait is currently four to seven months, never longer.' },
        { title: 'Delivery and service', text: 'Delivered by hand or by courier, with a five-year service interval and a lifetime of regulation.' },
      ] },
      { type: 'statement', quote: 'A watch should outlive the hand that winds it.', cite: 'Henri Vaucher, founder' },
      { type: 'cta', title: 'See the collection in person.', text: 'Viewings are held in Geneva every week, and in Paris, London and Dubai once a month.', actions: [ { label: 'Book a viewing', href: '/contact' } ] },
    ],
    about: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Maison' } ], title: 'Six people above the Rhône.', text: 'Aevum was founded in 1998 by a watchmaker who had spent fourteen years finishing movements for other people\'s names.' },
      { type: 'split', eyebrow: 'The maison', title: 'One calibre, improved for twenty years.', body: ['Henri Vaucher left a large maison in 1997 with a drawing of a movement and a disagreement about how much hand-finishing a watch at this price should have. The answer, he decided, was all of it.', 'The workshop has moved twice and grown from one bench to six. It has never made more than four hundred watches in a year, and does not intend to.'], bullets: ['Founded 1998 in Geneva', 'Six watchmakers, one finishing room', 'Calibre AV-01, in production since 2004', 'Independent, family-owned'], image: '/images/aevum-bench.jpg', imageAlt: 'Watchmaker at the bench' },
      { type: 'cards', eyebrow: 'Principles', title: 'Four things we will not do.', cols: 2, items: [
        { num: '01', title: 'No quartz.', text: 'Every Aevum is mechanical. If that limits the collection, it is a limit we accept.' },
        { num: '02', title: 'No artificial scarcity.', text: 'We publish production numbers. If a piece is limited, you will know exactly how many exist and why.' },
        { num: '03', title: 'No outsourced finishing.', text: 'Bridges and screws are finished in the room where the watch is assembled.' },
        { num: '04', title: 'No selling online.', text: 'A mechanical watch should be chosen with it on your wrist, by someone who can answer questions.' },
      ] },
      { type: 'index', eyebrow: 'Timeline', title: 'Twenty-eight years.', items: [
        { title: '1998 — Founded', meta: 'One bench, Rue du Rhône', href: '/about' },
        { title: '2004 — Calibre AV-01', meta: 'First in-house movement', href: '/about' },
        { title: '2011 — Meridian', meta: 'First steel sports watch', href: '/services/meridian' },
        { title: '2019 — Obscura', meta: 'Moonphase in titanium', href: '/services/obscura' },
        { title: '2026 — Fourth collection', meta: 'Solstice in rose gold', href: '/services/solstice' },
      ] },
      { type: 'statement', quote: 'We are not trying to be the largest. We are trying to be the last owner\'s favourite.' },
      { type: 'cta', title: 'Visit the atelier.', text: 'The workshop is open to clients on Thursday afternoons. You will see your watch being assembled.', actions: [ { label: 'Arrange a visit', href: '/contact' } ] },
    ],
    services: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections' } ], title: 'Collections', text: 'Four collections, one calibre. Each page lists the case, the dial and the production numbers in full.' },
      { type: 'faq', eyebrow: 'Choosing', title: 'How to choose between them.', items: [
        { q: 'Which is the everyday piece?', a: 'Core. It is 38 mm, 9.6 mm thick, and reads clearly in any light. Most first-time clients choose it.' },
        { q: 'Which holds its value?', a: 'We do not sell watches as investments. Historically the Obscura has traded above retail on the secondary market because production is small, but we make no promise about that.' },
        { q: 'Can I mix a case and dial across collections?', a: 'Occasionally. Ask the watchmaker during your viewing; some combinations are possible and some are not.' },
      ] },
      { type: 'cta', title: 'See them together.', text: 'Photographs flatten a dial. A viewing is the only way to choose properly.', actions: [ { label: 'Book a viewing', href: '/contact' } ] },
    ],
    work: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces' } ], title: 'The pieces', text: 'Three watches from the archive, with the decisions behind them.' },
      { type: 'cta', title: 'Every piece is built to order.', text: 'Tell us the collection and the metal, and we will tell you the build date.', actions: [ { label: 'Enquire', href: '/contact' } ] },
    ],
    pricing: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Ownership' } ], title: 'Ownership', text: 'Prices, deposits and what servicing costs over twenty years. Published, because guessing is worse.' },
      { type: 'pricing', eyebrow: 'Collections', title: 'What each costs.', text: 'Prices in Swiss francs, including VAT. Deposits are 30% and fully refundable until the build begins.', items: [
        { name: 'Core', price: 'CHF 6,800', unit: '', text: 'Steel, 38 mm, sapphire.', features: ['Calibre AV-01', '72-hour power reserve', 'Steel bracelet or leather', 'Five-year service interval'], cta: 'Enquire' },
        { name: 'Meridian', price: 'CHF 9,400', unit: '', text: 'Steel dive watch, 300 m.', features: ['Unidirectional bezel', 'Screw-down crown', '300 m water resistance', 'Rubber and steel straps included'], featured: true, cta: 'Enquire' },
        { name: 'Solstice', price: 'CHF 24,500', unit: '', text: 'Rose gold, 7.8 mm.', features: ['18k rose gold case', 'Grand feu enamel dial', 'Alligator strap', 'Made to order'], cta: 'Enquire' },
      ] },
      { type: 'table', eyebrow: 'Cost of ownership', title: 'Twenty years, in numbers.', text: 'A mechanical watch costs money to keep. Here is what that looks like.', head: ['Item', 'When', 'Cost'], rows: [
        ['Full service', 'Every 5 years', 'CHF 480 – 720'],
        ['Strap, leather', 'Every 2 years', 'CHF 180'],
        ['Case polish', 'At service', 'Included'],
        ['Regulation', 'On request', 'Free, for life'],
        ['Parts', 'If needed', 'At cost, for 25 years'],
      ] },
      { type: 'faq', eyebrow: 'Buying', title: 'Practical questions.', items: [
        { q: 'Is the deposit refundable?', a: 'Fully, until we begin building your watch. After that it covers the materials ordered for your piece.' },
        { q: 'Can I pay in instalments?', a: 'Yes, over three payments across the build. Ask when you order.' },
        { q: 'Do you take trade-ins?', a: 'We do, on Aevum pieces only, valued against a service record.' },
      ] },
      { type: 'cta', title: 'Ask about a build slot.', text: 'The current wait is four to seven months, depending on collection.', actions: [ { label: 'Enquire', href: '/contact' } ] },
    ],
    journal: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal' } ], title: 'Journal', text: 'Notes from the bench. Movements, finishing, and the occasional argument about dials.' },
      { type: 'cta', title: 'Four notes a year.', text: 'We write when there is something worth saying, which is not often.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
    faq: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Questions' } ], title: 'Questions', text: 'Everything clients ask before ordering, answered without a brochure voice.' },
      { type: 'faq', eyebrow: 'The watches', title: 'Mechanical questions.', items: [
        { q: 'How accurate is Calibre AV-01?', a: 'Rated to −2/+4 seconds a day, which is chronometer standard. Most pieces run closer than that after regulation.' },
        { q: 'Do I need to wind it?', a: 'It is automatic, with a 72-hour reserve. If you leave it off for a weekend it will still be running on Monday.' },
        { q: 'Is it safe to swim in?', a: 'Core and Solstice are rated to 50 m, which means splashes and hand-washing, not swimming. Meridian is rated to 300 m.' },
        { q: 'Can it be serviced outside Geneva?', a: 'Through our partners in Paris, London, Dubai and Singapore. The movement goes back to Geneva for anything beyond regulation.' },
      ] },
      { type: 'faq', eyebrow: 'Buying', title: 'Ordering and delivery.', items: [
        { q: 'Do you ship internationally?', a: 'Yes, insured and duty-paid to most countries. Watches are never left unattended.' },
        { q: 'What is the warranty?', a: 'Five years on the movement, extended to eight if you service with us at year five.' },
        { q: 'Can I return a watch?', a: 'Within fourteen days of delivery, unworn, for a full refund. Custom engravings are excluded.' },
        { q: 'Do you have a waiting list?', a: 'A build queue, not a list. You get a date when you order, and we keep it.' },
      ] },
      { type: 'cta', title: 'Still deciding?', text: 'Come and wear one for an hour. It answers more than a page can.', actions: [ { label: 'Book a viewing', href: '/contact' } ] },
    ],
    contact: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Contact' } ], title: 'Book a viewing.', text: 'In the Geneva atelier, or with a partner in your city. One hour, no obligation, no sales script.' },
      { type: 'form', eyebrow: 'Viewings', title: 'Tell us what you are looking for.', body: ['We will confirm a time within two working days, and tell you which pieces will be available to try.', 'If you are travelling, mention the dates and we will find a slot.'], details: [
        { label: 'Atelier', value: 'Rue du Rhône 42, 1204 Geneva' },
        { label: 'Telephone', value: '+41 22 000 00 00' },
        { label: 'Email', value: 'atelier@aevum.example' },
        { label: 'Hours', value: 'Monday to Friday, 9:00 – 17:30' },
      ], fields: { label: 'Interest', options: ['Core', 'Meridian', 'Solstice', 'Obscura', 'Not sure yet'] } },
      { type: 'info', items: [
        { label: 'Geneva', lines: ['Rue du Rhône 42', 'Thursday afternoons for atelier visits'] },
        { label: 'Elsewhere', lines: ['Paris, London, Dubai — monthly', 'Singapore — quarterly'] },
        { label: 'Response', lines: ['Two working days', 'Same day for existing clients'] },
      ] },
    ],
    careers: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Atelier' } ], title: 'Atelier', text: 'Six benches, one finishing room, and a training programme that has produced three independent watchmakers.' },
      { type: 'split', eyebrow: 'Working here', title: 'Four years before you touch a client watch.', body: ['Every watchmaker who joins spends the first year on components, the second on assembly under supervision, and the third and fourth on finishing and regulation.', 'It is slow. It is also why the workshop has not had a returns problem in a decade.'], bullets: ['Structured four-year progression', 'One training day a week', 'Bench time protected from admin', 'Profit share after year three'], image: '/images/aevum-case.jpg', imageAlt: 'Movement detail' },
      { type: 'cards', eyebrow: 'Open roles', title: 'Two positions.', cols: 2, items: [
        { num: 'Full time', title: 'Watchmaker, assembly', text: 'Three years of movement assembly experience, or a watchmaking school diploma and the patience to learn our calibre.', href: '/contact', cta: 'Apply' },
        { num: 'Apprenticeship', title: 'Finishing apprentice', text: 'Two years, paid, working on bridges and screws under the finishing master.', href: '/contact', cta: 'Apply' },
      ] },
      { type: 'cta', title: 'No role open?', text: 'Write anyway. We keep portfolios of work, not CVs.', actions: [ { label: 'Write to us', href: '/contact' } ] },
    ],
  },
  services: [
    { slug: 'meridian', title: 'Meridian', summary: 'A steel dive watch, 300 metres, with a bezel machined from a single block.', cardImage: '/images/aevum-wrist.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Meridian' } ], title: 'Meridian', text: '40 mm of 316L steel, a bezel cut from one block, and a dial that stays legible at depth.' },
      { type: 'split', eyebrow: 'The design', title: 'Built for a use most owners will never test.', body: ['The Meridian is rated to 300 metres, which almost nobody needs and which makes every other part of the watch better: a screw-down crown, a thicker crystal, a caseback that seats on an O-ring rather than a thread.', 'The bezel is machined from a single block of steel and then bead-blasted. It has 120 clicks, no play, and can be operated with wet gloves.'], bullets: ['40 mm × 11.9 mm case', '300 m water resistance', 'Single-block machined bezel', 'Bracelet with micro-adjust clasp'], image: '/images/aevum-wrist.jpg', imageAlt: 'Meridian on the wrist' },
      { type: 'table', eyebrow: 'Specification', title: 'Meridian, in full.', head: ['', 'Detail'], rows: [ ['Case', '316L steel, 40 mm, 11.9 mm'], ['Movement', 'Calibre AV-01, automatic'], ['Reserve', '72 hours'], ['Crystal', 'Domed sapphire, AR coated'], ['Water resistance', '300 m'], ['Production', '160 pieces a year'], ['Price', 'CHF 9,400'] ] },
      { type: 'cta', title: 'Try one on.', text: 'The Meridian is available for viewing in Geneva and with all partners.', actions: [ { label: 'Book a viewing', href: '/contact' } ] },
    ] },
    { slug: 'solstice', title: 'Solstice', summary: 'A dress watch in rose gold, 7.8 mm thick, with a grand feu enamel dial.', cardImage: '/images/aevum-case.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Solstice' } ], title: 'Solstice', text: '18k rose gold, 7.8 mm, and a dial fired four times in an enamel kiln.' },
      { type: 'split', eyebrow: 'The dial', title: 'Enamel is a material you cannot rush.', body: ['Each dial is cut from a silver blank, coated in powdered glass and fired at 800°C. It is fired four times, and roughly one in three survives. The ones that do not are broken, not repaired.', 'The result is a surface that will not fade in a hundred years, and a depth of colour that paint cannot imitate.'], bullets: ['18k rose gold case, 38.5 mm', 'Grand feu enamel dial', '7.8 mm thick', 'Alligator strap, gold pin buckle'], image: '/images/aevum-case.jpg', imageAlt: 'Caseback and movement detail' },
      { type: 'table', eyebrow: 'Specification', title: 'Solstice, in full.', head: ['', 'Detail'], rows: [ ['Case', '18k rose gold, 38.5 mm, 7.8 mm'], ['Dial', 'Grand feu enamel, four firings'], ['Movement', 'Calibre AV-01, automatic'], ['Water resistance', '30 m'], ['Production', '60 pieces a year'], ['Price', 'CHF 24,500'] ] },
      { type: 'cta', title: 'Made to order.', text: 'Each Solstice is built for its owner, with an engraved caseback if you wish.', actions: [ { label: 'Enquire', href: '/contact' } ] },
    ] },
    { slug: 'core', title: 'Core', summary: 'The everyday piece: 38 mm steel, sapphire, and a dial you can read at a glance.', cardImage: '/images/aevum-boutique.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Core' } ], title: 'Core', text: 'The first Aevum most people buy, and the one they wear most.' },
      { type: 'split', eyebrow: 'The design', title: 'Nothing on the dial that does not earn its place.', body: ['Three hands, twelve applied markers, a date at three. The case is 38 mm and 9.6 mm thick, which fits under a shirt cuff and on most wrists.', 'It is the least expensive way into the calibre, and it gets the same finishing as the gold pieces.'], bullets: ['38 mm × 9.6 mm steel case', 'Applied steel markers', 'Date at three', 'Bracelet or leather, both included'], image: '/images/aevum-boutique.jpg', imageAlt: 'Boutique display' },
      { type: 'table', eyebrow: 'Specification', title: 'Core, in full.', head: ['', 'Detail'], rows: [ ['Case', '316L steel, 38 mm, 9.6 mm'], ['Movement', 'Calibre AV-01, automatic'], ['Reserve', '72 hours'], ['Water resistance', '50 m'], ['Production', '180 pieces a year'], ['Price', 'CHF 6,800'] ] },
      { type: 'cta', title: 'The place to start.', text: 'Core is usually in stock for immediate delivery.', actions: [ { label: 'Book a viewing', href: '/contact' } ] },
    ] },
    { slug: 'obscura', title: 'Obscura', summary: 'A moonphase in blackened titanium, eighty pieces a year.', cardImage: '/images/aevum-hero.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Collections', href: '/services' }, { label: 'Obscura' } ], title: 'Obscura', text: 'Grade 5 titanium, blackened by hand, with a moonphase accurate for 122 years.' },
      { type: 'split', eyebrow: 'The complication', title: 'A moon you set once a month.', body: ['The moonphase disc is made from a single piece of aventurine glass, which is why it looks like a night sky rather than a printed circle.', 'The gearing is accurate to one day in 122 years. In practice, you will reset it whenever the watch has been stopped for more than a day.'], bullets: ['Grade 5 titanium, blackened', 'Aventurine moonphase disc', '40 mm × 12.4 mm', '80 pieces a year'], image: '/images/aevum-hero.jpg', imageAlt: 'Movement and moonphase' },
      { type: 'table', eyebrow: 'Specification', title: 'Obscura, in full.', head: ['', 'Detail'], rows: [ ['Case', 'Blackened grade 5 titanium, 40 mm'], ['Complication', 'Moonphase, 122-year accuracy'], ['Dial', 'Aventurine glass disc'], ['Production', '80 pieces a year'], ['Price', 'CHF 18,900'] ] },
      { type: 'cta', title: 'Eighty pieces this year.', text: 'The 2026 allocation is nearly complete. Ask about 2027.', actions: [ { label: 'Enquire', href: '/contact' } ] },
    ] },
  ],
  work: [
    { slug: 'meridian-prototype', title: 'Meridian prototype, 2011', summary: 'The first steel case, machined in a rented workshop, now in the maison archive.', cardImage: '/images/aevum-wrist.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces', href: '/work' }, { label: 'Meridian prototype' } ], title: 'Meridian prototype, 2011', text: 'The watch that took Aevum from a dress-watch maison to one that could be worn every day.' },
      { type: 'gallery', items: [ { src: '/images/aevum-wrist.jpg', alt: 'Prototype on the wrist', span: 8 }, { src: '/images/aevum-case.jpg', alt: 'Caseback', span: 4 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'Why a sports watch' }, { type: 'p', text: 'By 2009, half of the maison\'s clients were asking for something they could wear without thinking about it. Henri Vaucher resisted for two years, then spent a year drawing a bezel.' }, { type: 'h2', text: 'The problem with the bezel' }, { type: 'p', text: 'The first three prototypes used a stamped bezel with an insert. All three failed a salt-spray test. The fourth was machined from one block, which cost four times as much and solved the problem permanently.' }, { type: 'h2', text: 'What survived' }, { type: 'p', text: 'The production Meridian is the fourth prototype with a different dial. The prototype itself sits in the archive and is worn once a year, on the founder\'s birthday.' } ] },
      { type: 'cta', title: 'See it in the archive.', text: 'Archive pieces are shown during Thursday atelier visits.', actions: [ { label: 'Arrange a visit', href: '/contact' } ] },
    ] },
    { slug: 'solstice-enamel', title: 'Solstice and the enamel problem', summary: 'Four firings, one in three dials surviving, and a kiln bought second-hand.', cardImage: '/images/aevum-case.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces', href: '/work' }, { label: 'Solstice' } ], title: 'Solstice and the enamel problem', text: 'How a dial that fails two times out of three became the centre of a collection.' },
      { type: 'gallery', items: [ { src: '/images/aevum-case.jpg', alt: 'Dial and case detail', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'The decision' }, { type: 'p', text: 'Enamel dials are expensive because they break. A supplier quoted a price per dial that assumed a 60% failure rate, which made the watch impossible at the intended price.' }, { type: 'h2', text: 'Bringing it in' }, { type: 'p', text: 'We bought a second-hand kiln and gave the work to a finisher who had never fired enamel. It took eleven months and about ninety ruined dials before the first acceptable one.' }, { type: 'h2', text: 'Where it landed' }, { type: 'p', text: 'Failure is now one in three, which is normal for grand feu. The dials that survive are numbered on the back of the case, so the owner knows which attempt theirs was.' } ] },
      { type: 'cta', title: 'Ask about a Solstice.', text: 'Sixty pieces a year, made to order.', actions: [ { label: 'Enquire', href: '/contact' } ] },
    ] },
    { slug: 'av-01-service', title: 'A calibre at twenty-two years', summary: 'What a 2004 movement looks like after two decades of daily wear, and what we changed.', cardImage: '/images/aevum-bench.jpg', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Pieces', href: '/work' }, { label: 'AV-01 at 22' } ], title: 'A calibre at twenty-two years', text: 'We serviced one of the first AV-01 movements in 2026. Here is what twenty-two years of daily wear does.' },
      { type: 'gallery', items: [ { src: '/images/aevum-bench.jpg', alt: 'Bench with movement', span: 12 } ] },
      { type: 'prose', blocks: [ { type: 'h2', text: 'Wear' }, { type: 'p', text: 'The pivot of the third wheel had ovalised, which is normal. Two jewels were replaced, the mainspring was changed, and the balance was re-staffed.' }, { type: 'h2', text: 'What we changed in the design' }, { type: 'p', text: 'The service revealed a lubrication point that dries out faster than the manual says. Since 2024, new movements use a different grease there, and older ones get it at service.' }, { type: 'h2', text: 'Cost' }, { type: 'p', text: 'CHF 640, which is within the published service range. The watch left running at +1 second a day.' } ] },
      { type: 'cta', title: 'Own an early piece?', text: 'We service every Aevum ever made, and we keep the parts.', actions: [ { label: 'Contact the atelier', href: '/contact' } ] },
    ] },
  ],
  posts: [
    { slug: 'why-we-finish-what-nobody-sees', title: 'Why we finish what nobody sees', date: '4 November 2026', excerpt: 'The bridges under the dial take eleven hours to finish. Here is the argument for spending them.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Finishing' } ], title: 'Why we finish what nobody sees', text: 'By Henri Vaucher · 4 November 2026 · 5 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'A movement has two audiences: the owner, who sees it through a sapphire caseback perhaps twice a year, and the watchmaker who services it, who sees it every five years and knows exactly what they are looking at.' }, { type: 'h2', text: 'The eleven hours' }, { type: 'p', text: 'Côtes de Genève on four bridges, circular graining on the mainplate, black polish on nine screws. Eleven hours per movement, most of it under a loupe.' }, { type: 'h2', text: 'The commercial argument' }, { type: 'p', text: 'Finishing does not make a watch more accurate. It makes it last longer, because polished surfaces hold less dirt and reveal wear earlier. It also means a serviced movement can be returned to a standard rather than a compromise.' }, { type: 'quote', text: 'You can tell how a watch was made by what happens when you open it.' } ] },
      { type: 'cta', title: 'See the finishing room.', text: 'Thursday afternoons, by appointment.', actions: [ { label: 'Arrange a visit', href: '/contact' } ] },
    ] },
    { slug: 'what-a-service-actually-does', title: 'What a service actually does', date: '12 September 2026', excerpt: 'Disassembly, cleaning, replacement, lubrication, regulation. What each step costs and why the interval matters.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Service' } ], title: 'What a service actually does', text: 'By Marthe Girard, head watchmaker · 12 September 2026 · 6 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'People treat a service like an oil change. It is closer to a rebuild: the movement comes apart completely, every part is inspected, and about a dozen small things are replaced whether or not they look worn.' }, { type: 'h2', text: 'The five steps' }, { type: 'ul', items: ['Disassembly and inspection under magnification.', 'Ultrasonic cleaning, three baths.', 'Replacement of gaskets, mainspring and worn jewels.', 'Lubrication at eleven points with four different greases.', 'Regulation over five positions, then a two-week timing test.'] }, { type: 'h2', text: 'Why five years' }, { type: 'p', text: 'Modern synthetic oils last longer than the old animal oils, but not forever. At seven or eight years they begin to migrate and the wear accelerates. Five years is the point where servicing is cheaper than the repair that follows neglect.' } ] },
      { type: 'cta', title: 'Book a service.', text: 'Bring the watch to the atelier, or send it insured through a partner.', actions: [ { label: 'Contact us', href: '/contact' } ] },
    ] },
    { slug: 'the-case-against-waiting-lists', title: 'The case against waiting lists', date: '2 August 2026', excerpt: 'We publish a build date instead of a queue position. It is a harder promise to keep, which is the point.', sections: [
      { type: 'pageHead', crumbs: [ { label: 'Home', href: '/' }, { label: 'Journal', href: '/journal' }, { label: 'Waiting lists' } ], title: 'The case against waiting lists', text: 'By Henri Vaucher · 2 August 2026 · 4 minute read' },
      { type: 'prose', blocks: [ { type: 'p', text: 'A waiting list is a queue with no date on it. It lets a brand collect deposits against production it has not planned, and it turns a watch into a lottery ticket.' }, { type: 'h2', text: 'What we do instead' }, { type: 'p', text: 'When you order, you get a build month. We plan production four quarters ahead and we do not oversell it. If we miss the month, the deposit is refunded in full and you keep your place.' }, { type: 'h2', text: 'The cost of that promise' }, { type: 'p', text: 'It means we turn away orders we could have taken, and we cannot grow as fast as demand would allow. That is the trade, and we have made it deliberately for twenty-eight years.' } ] },
      { type: 'cta', title: 'Ask for a build date.', text: 'We will tell you the month before you pay anything.', actions: [ { label: 'Enquire', href: '/contact' } ] },
    ] },
  ],
};

export default site;
