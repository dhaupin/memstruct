/**
 * site.config.js - THE site identity, authored once, read everywhere.
 *
 * This is the one file that carries the site's identity. Everything else
 * derives from it: the JS surfaces import it directly (no generation, no
 * drift), and `npm run sync` fans the non-JS surfaces out of it
 * (web/ssr.config.js, docs/freestruct.config.yml, docs/_config.yml,
 * web/public/robots.txt, web/public/site.webmanifest).
 *
 * Named site.config.js, not memstruct.config.js, on purpose: the config is
 * named for the CONCERN (the site), never the tool. prestruct reads
 * web/ssr.config.js and freestruct discovers docs/freestruct.config.yml - both
 * engine-owned, both DERIVED here. The dependency points from shell to
 * engines, never the reverse.
 *
 * The docs identity (docs/_config.yml, freestruct.config.yml) and the landing
 * identity (ssr.config.js, robots, webmanifest) come from ONE block below, so
 * the two sites cannot disagree about who they are.
 */
import pkg from './package.json' with { type: 'json' }

export default {
  // --- identity -----------------------------------------------------------
  name: 'memstruct',
  wordmark: { accent: 'mem', rest: 'struct' },
  // The badge DERIVES from package.json (the one version truth), so it can
  // never drift on a cut. test/version-truth.mjs holds the line.
  badge: 'v' + pkg.version,
  tagline: 'One record format, one merge contract.',
  description:
    'A memory standard for all: one record format and one merge contract, so any two memory systems exchange memory without a rewrite.',
  url: 'https://memstruct.creadev.org',
  docsOnly: false,
  npm: 'https://www.npmjs.com/package/memstruct',
  repo: 'https://github.com/dhaupin/memstruct',
  author: 'dhaupin',
  license: 'MIT',
  keywords:
    'memstruct, memory, standard, spec, interchange, merge, last-write-wins, tombstone, crdt, mcp, sync, agent',

  // The maker line + org (footer + the docs layout's provenance row).
  maker: { label: 'Creadev.org', url: 'https://creadev.org' },
  org: { name: 'Creadev.org', url: 'https://creadev.org' },

  // --- docs ---------------------------------------------------------------
  // docsUrl is the full public docs URL; docsHost is the Jekyll `url` (the
  // freestruct layer reads host + path separately).
  docs: {
    title: 'memstruct docs',
    url: 'https://docs.creadev.org/memstruct',
    host: 'https://docs.creadev.org',
    baseurl: '/memstruct',
  },

  // --- theme --------------------------------------------------------------
  // The two axes as data. themeKey/schemeKey are protocol constants shared by
  // the pre-paint bootstrap, both switches, and the docs layout - they are NOT
  // brand, so they stay stable across rebrands.
  theme: {
    pack: 'default',
    themeKey: 'site-theme',
    schemeKey: 'site-paint-scheme',
    defaultMode: 'light',
    defaultScheme: 'petrol',
  },

  // --- nav vocabulary -----------------------------------------------------
  // ONE list the header, the burger sidebar, and the footer all render from.
  // 'site' = internal route (NavLink-active); 'out' = external surface (the
  // header GitHub icon replaces this entry's label there; the footer still
  // renders the text link).
  nav: [
    { label: 'Home', to: '/', end: true, group: 'site' },
    { label: 'Start', to: '/start', group: 'site' },
    { label: 'Why', to: '/why', group: 'site' },
    { label: 'What', to: '/what', group: 'site' },
    { label: 'About', to: '/about', group: 'site', header: false },
    { label: 'Status', to: '/status', group: 'site' },
    { label: 'Docs', href: 'https://docs.creadev.org/memstruct/', group: 'out' },
    { label: 'npm', href: 'https://www.npmjs.com/package/memstruct', group: 'out' },
    { label: 'GitHub', href: 'https://github.com/dhaupin/memstruct', group: 'out' },
  ],
  // Footer-only extras (legal + provenance). Keep legal labels smaller than
  // the nav; provenance links belong in the footer, not the header.
  footerExtras: [
    { label: 'Terms', href: '/terms' },
    { label: 'Privacy', href: '/privacy' },
  ],

  apps: [
    { id: "vant", name: "Vant", url: "https://vant.creadev.org", blurb: "The agent OS that remembers its own work: a git-backed brain served over MCP, governed like any member." },
    { id: "coreforge", name: "Coreforge", url: "https://coreforge.creadev.org", blurb: "The site rig: one config file, four verbs, two surfaces, zero hand-editing of brand data." },
    { id: "monoforge", name: "Monoforge", url: "https://monoforge.creadev.org", blurb: "The stamp: new, cut, doctor, and lock, so a repo is born from proven blocks with its truth slots filled." },
    { id: "crashtest", name: "Crashtest", url: "https://crashtest.creadev.org", blurb: "Adversarial in-process QA: seeded campaigns whose verdicts refuse new exploits by name." },
    { id: "eyestruct", name: "Eyestruct", url: "https://eyestruct.creadev.org", blurb: "Deterministic look and diff over the rendered surface, with committed visual memory in labs/.eyes/." },
    { id: "poststruct", name: "Poststruct", url: "https://poststruct.creadev.org", blurb: "Audit over what shipped: baked HTML, links, i18n, and feeds, plus the family voice module." },
    { id: "govstruct", name: "Govstruct", url: "https://govstruct.creadev.org", blurb: "The controller layer: one manifest of members, one render surface per shape, one doctor that verifies suite truth." },
    { id: "memstruct", name: "Memstruct", url: "https://memstruct.creadev.org", blurb: "The memory interchange: one record format and one merge contract, so any two memory systems exchange memory without a rewrite." },
    { id: "gamestruct", name: "Gamestruct", url: "https://gamestruct.creadev.org", blurb: "One semantic tree, two lanes: the same named, role-tagged nodes serve a human on a screen reader and a machine agent, with one event stream." },
    { id: "prestruct", name: "Prestruct", url: "https://prestruct.creadev.org", blurb: "Build-time prerendering and structured-data injection: one index.html per route, one sitemap." },
    { id: "freestruct", name: "Freestruct", url: "https://freestruct.creadev.org", blurb: "The after-build SEO layer: runs and injects over the baked output, basePath aware." },
    { id: "gistory", name: "Gistory", url: "https://gistory.creadev.org", blurb: "The prompt keeper and the prototype factory: staging trees plus the ferry that lands proven blocks." },
    { id: "stegoframe", name: "Stegoframe", url: "https://stegoframe.creadev.org", blurb: "A steganography frame for carrying payloads inside images." },
    { id: "audithole", name: "Audithole", url: "https://audithole.creadev.org", blurb: "A hole to drop an audit through: inspect what a build shipped." },
    { id: "migrare", name: "Migrare", url: "https://migrare.creadev.org", blurb: "A migration tool, parked: the work is on hold and the rebrand is deferred, so it stays a status, not a removal." },
    { id: "packstruct", name: "Packstruct", url: "https://packstruct.creadev.org", blurb: "The shared /packs spec and its zero-dependency lint CLI; one manifest, entry, and lifecycle contract." },
    { id: "creadev", name: "Creadev.org", url: "https://creadev.org", blurb: "The shop and the home site: the reference deployment every other member is proven against." },
    { id: "synmergia", name: "Synmergia", url: "https://synmergia.com", blurb: "The reference deployment: 55 families, 344 edges; the runtime loader, the authoring baseline and the public Codex all read the declaration." },
    { id: "tresridge", name: "Tresridge", url: "https://tresridge.creadev.org", blurb: "The .tres relation standard: one edge grammar, one resolution contract, many hosts. Speaks packstruct v1 as both host and producer." },
    { id: "railyard", name: "Railyard", url: "https://railyard.creadev.org", blurb: "The composer and the real factory: declares the suite, holds the mount registry, dispatches work across it." },
  ],

  // --- routes -------------------------------------------------------------
  // One entry per Route in web/src/AppLayout.jsx; drives the sitemap, the
  // prerender list, and the per-page meta. `title`/`description` are the
  // canonical per-route meta; the page component may override via usePageMeta.
  routes: [
    {
      path: '/',
      priority: '1.0',
      changefreq: 'monthly',
      meta: {
        title: 'memstruct - the memory standard',
        description:
          'One record format and one merge contract, so any two memory systems exchange memory without a rewrite. A language-neutral standard with a CLI and a conformance lane.',
      },
    },
    {
      path: '/start',
      priority: '0.9',
      changefreq: 'monthly',
      meta: {
        title: 'Start here | memstruct',
        description:
          'New to memstruct? Write a store, lint it, merge two, and grade the merge against the conformance lane - the five-minute on-ramp, no prior knowledge assumed.',
      },
    },
    {
      path: '/why',
      priority: '0.7',
      changefreq: 'monthly',
      meta: {
        title: 'Why | memstruct',
        description:
          'Every memory system invents its own shape and its own merge, so interop is a rewrite every time. Why a small frozen interchange and a normative merge end it.',
      },
    },
    {
      path: '/what',
      priority: '0.7',
      changefreq: 'monthly',
      meta: {
        title: 'What | memstruct',
        description:
          'One record format, one merge contract, three verbs, zero dependencies. What ships in the box and the smallest surface two memory systems share.',
      },
    },
    {
      path: '/about',
      priority: '0.5',
      changefreq: 'monthly',
      meta: {
        title: 'About | memstruct',
        description:
          'Who builds memstruct, the struct family it belongs to, the MIT license, and the provenance terms.',
      },
    },
    {
      path: '/terms',
      priority: '0.3',
      changefreq: 'yearly',
      meta: {
        title: 'Terms | memstruct',
        description: 'Plain terms for the memstruct standard, CLI, and this site: they ship as is under MIT, and you run the tool on your own stores.',
      },
    },
    {
      path: '/privacy',
      priority: '0.3',
      changefreq: 'yearly',
      meta: {
        title: 'Privacy | memstruct',
        description: 'What the memstruct CLI and this site collect: nothing hidden, no tracking states to find.',
      },
    },
    {
      path: '/status',
      priority: '0.4',
      changefreq: 'daily',
      meta: {
        title: 'Family status | memstruct',
        description: 'The family-status@1 dialect: every struct-family member serves its committed verdicts at /status.json and reads the others with the same schema.',
      },
    },
  ],

  // The static 404 the host serves every miss; the shape + copy match
  // pages/NotFound.jsx so the host-not-found and the hydrate-not-found read
  // as one page, not two.
  notFound: {
    heading: '404',
    body: 'That page does not exist here.',
    primaryCta: { label: 'Back home', href: '/' },
  },
  robots: { aeo: { aiBots: 'allow' } },

  // The maker line + org (footer + the docs layout's provenance row).
  profile: '',
  mount: {
    path: '/',
    mode: 'root',
  },
  layout: {
    kit: '',
  },
  build: {
    prebuild: [],
    check: [],
    verify: [],
  },

  // --- performance budget (gzip KB) ----------------------------------------
  performance: {
    jsKb: 200,
    cssKb: 30,
  },

  // --- nav vocabulary -----------------------------------------------------
  // ONE list the header, the burger sidebar, and the footer all render from.
  // 'site' = internal route (NavLink-active); 'out' = external surface (the
  // header GitHub icon replaces this entry's label there; the footer still
  // renders the text link).
}
