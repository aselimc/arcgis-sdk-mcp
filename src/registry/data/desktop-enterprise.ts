/**
 * Registry data: desktop and Enterprise extensibility.
 */
import type { AdapterConfigMap, Product, SourceDef } from '../../core/types.js';
import { D, LATEST, apacheRepo, githubRepoProbe } from './builders.js';

const VERIFIED_ON = '2026-10-13';

/** A GitHub repository source; the licence is a hint that the adapter confirms at run time. */
function githubSource(
  id: string,
  title: string,
  config: AdapterConfigMap['github-repo'],
  extras: Partial<SourceDef<'github-repo'>> = {},
): SourceDef<'github-repo'> {
  return {
    id,
    title,
    kinds: ['sample'],
    adapter: 'github-repo',
    config,
    capability: 'github',
    license: 'apache-2.0',
    probe: githubRepoProbe(config.repo),
    ...extras,
  };
}

type Book = AdapterConfigMap['legacy-help']['books'][number];

/**
 * A help tree in the older page layout. `books` are `[path, table-of-contents script id]`
 * pairs: the script lives at `<base><path>/<id>.js`, with `latest` spelled as `version`.
 */
function legacyHelp(spec: {
  id: string;
  title: string;
  kinds: SourceDef['kinds'];
  host: string;
  base: string;
  /** The numbered directory that `latest` stands for in script paths. */
  version?: string;
  books: Array<[path: string, tocId: number]>;
  pages: number;
}): SourceDef<'legacy-help'> {
  const scriptBase =
    spec.version === undefined ? spec.base : spec.base.replace('/latest/', `/${spec.version}/`);
  const books: Book[] = spec.books.map(([path, tocId]) => ({
    path,
    tocScript: `${scriptBase}${path}/${tocId}.js`,
  }));
  const first = spec.books[0]?.[0] ?? '';
  return {
    id: spec.id,
    title: spec.title,
    kinds: spec.kinds,
    adapter: 'legacy-help',
    config: { host: spec.host, base: spec.base, books },
    capability: 'website',
    floor: true,
    pagesApprox: spec.pages,
    probe: {
      // Every book publishes its own sitemap.
      url: `https://${spec.host}${spec.base}${first}/sitemap.xml`,
      expect: 'xml',
      minRecords: 1,
      family: 'legacy-help',
    },
  };
}

const PRO_SDK_REPO = 'Esri/arcgis-pro-sdk';

/** Directories of the Pro SDK wiki repository that hold its pages. */
const PRO_SDK_WIKI_DIRECTORIES = [
  'Features/Framework',
  'Features/Editing',
  'Features/MapAuthoring',
  'Features/MapExploration',
  'Features/Geodatabase',
  'Features/Geometry',
  'Features/Content',
  'Features/Layouts',
  'Features/UtilityNetwork',
  'Features/Arcade',
  'Features/CoreHost',
  'Features/DataReviewer',
  'Features/Geoprocessing',
  'Features/KnowledgeGraph',
  'Features/ParcelFabric',
  'Features/Raster',
  'Features/Sharing',
  'Features/Tasks',
  'Features/WorkflowManager',
  'Reference',
  'AddInFundamentals',
];

/**
 * Wiki pages whose file name differs from their link in letter case (checked on
 * raw.githubusercontent.com): no guess from the link or its text reaches them.
 */
const PRO_SDK_WIKI_PATHS: Record<string, string> = {
  'ProGuide-Build-Your-First-Add-in': 'AddInFundamentals/ProGuide-Build-your-first-add-in',
};

const arcgisProSdk: Product = {
  id: 'arcgis-pro-sdk',
  name: 'ArcGIS Pro SDK for .NET',
  aliases: [
    'pro-sdk',
    'arcgis.desktop',
    'arcgis.core',
    'pro sdk',
    'arcgis pro sdk',
    'arcgis pro add-in',
    'pro add-in',
  ],
  category: 'desktop-enterprise',
  tier: 'developer',
  status: 'active',
  summary:
    'SDK for extending ArcGIS Pro with .NET add-ins and configurations: DAML, MVVM panes, editing, mapping, geodatabase.',
  keywords: [
    'add-in',
    'addin',
    'daml',
    'configuration',
    'dockpane',
    'ribbon',
    'map tool',
    'queuedtask',
    'mvvm',
    'wpf',
    'visual studio',
    'cim',
    'proconcepts',
    'proguide',
    'prosnippets',
    'arcgis pro',
    'desktop',
  ],
  languages: ['csharp'],
  homepage: `https://github.com/${PRO_SDK_REPO}/wiki`,
  // The NuGet ids of the SDK are not on the public flat container.
  packages: [],
  repos: [
    apacheRepo(PRO_SDK_REPO, 'docs', 'master'),
    apacheRepo('Esri/arcgis-pro-sdk-community-samples', 'samples', 'master'),
    apacheRepo('Esri/arcgis-pro-sdk-snippets', 'samples', 'main'),
  ],
  workspaceSignals: [
    {
      files: ['**/*.csproj', '**/Config.daml'],
      pattern: 'ArcGIS\\.Desktop\\.|Esri\\.ArcGISPro\\.Extensions|<ArcGIS\\s',
    },
  ],
  lines: [{ ...LATEST, label: 'Pro 3.x' }],
  sources: [
    githubSource(
      'wiki',
      'Concepts and guides (wiki)',
      // The wiki keeps its pages in directories, which its links do not name and GitHub does
      // not list: these are the directories a page is looked for in (verified on the raw host).
      {
        repo: PRO_SDK_REPO,
        preset: 'wiki',
        include: PRO_SDK_WIKI_DIRECTORIES,
        paths: PRO_SDK_WIKI_PATHS,
      },
      { kinds: ['guide'], floor: true },
    ),
    {
      id: 'api',
      title: 'API reference (IntelliSense XML)',
      kinds: ['api'],
      adapter: 'xmldoc',
      config: { repo: PRO_SDK_REPO, dir: 'References/ArcGIS Pro API', docUrlHost: 'doc.esri.com' },
      capability: 'github',
      license: 'apache-2.0',
      probe: githubRepoProbe(PRO_SDK_REPO),
    },
    githubSource(
      'samples',
      'Community samples',
      { repo: 'Esri/arcgis-pro-sdk-community-samples', preset: 'samples-readme' },
      { pagesApprox: 334 },
    ),
    githubSource('snippets', 'Code snippets', {
      repo: 'Esri/arcgis-pro-sdk-snippets',
      preset: 'snippets-region',
    }),
  ],
  oracles: [
    { type: 'github-release', options: { repo: PRO_SDK_REPO }, provides: ['installable'] },
    { type: 'docesri-sitemap', options: { slug: 'arcgis-pro' }, provides: ['documented'] },
  ],
  startHere: [
    { title: 'ArcGIS Pro SDK wiki', ref: `https://github.com/${PRO_SDK_REPO}/wiki` },
    { title: 'Repository README', ref: `https://github.com/${PRO_SDK_REPO}/blob/master/README.md` },
  ],
  pitfalls: [
    'Most API calls must run on the main CIM thread inside QueuedTask.Run; the member remarks say when.',
    'An add-in built for Pro 3.x does not load in 2.x and the reverse; rebuild against the target major version.',
    'Concept and API topic pages on doc.esri.com are readable by URL but are not enumerated here.',
  ],
  related: ['arcpy', 'dotnet-maps-sdk', 'cim-spec', 'arcgis-pro'],
  licenseTier: 'apache-2.0',
  verifiedOn: VERIFIED_ON,
};

/** A Java reference of the Enterprise SDK that a current javadoc generated (search indexes). */
function enterpriseJavadoc(id: string, title: string, directory: string): SourceDef<'javadoc'> {
  const base = `/enterprise-sdk/api-reference/${directory}/`;
  return {
    id,
    title,
    kinds: ['api'],
    adapter: 'javadoc',
    config: { base },
    capability: 'website',
    probe: {
      url: `${D}${base}type-search-index.js`,
      expect: 'text',
      mustContain: 'typeSearchIndex',
    },
  };
}

const enterpriseSdk: Product = {
  id: 'enterprise-sdk',
  name: 'ArcGIS Enterprise SDK',
  aliases: [
    'soe',
    'soi',
    'enterprise sdk',
    'server object extension',
    'server object interceptor',
    'custom data feeds',
    'cdf',
    'service interceptors',
    'arcobjects enterprise',
    'custom mcp tools',
  ],
  category: 'desktop-enterprise',
  tier: 'developer',
  status: 'active',
  summary:
    'SDK for extending ArcGIS Enterprise services: server object extensions and interceptors, service interceptors, custom data feeds, custom MCP tools.',
  keywords: [
    'server object extension',
    'server object interceptor',
    'service interceptor',
    'custom data feed',
    'custom data provider',
    'arcobjects',
    'map service',
    'arcgis server',
    'extend services',
    'koop',
    'custom mcp tool',
  ],
  languages: ['java', 'csharp', 'javascript'],
  homepage: `${D}/enterprise-sdk/`,
  packages: [],
  repos: [apacheRepo('Esri/arcgis-enterprise-sdk-resources', 'samples', 'master')],
  lines: [LATEST],
  sources: [
    {
      id: 'guide',
      title: 'Guide',
      kinds: ['guide', 'release-notes'],
      adapter: 'gatsby',
      config: {
        base: '/enterprise-sdk/',
        bodyFrom: 'auto',
        // The references are sites of their own since 12.2, one source each below.
        exclude: ['^api-reference/'],
      },
      capability: 'website',
      floor: true,
      pagesApprox: 234,
      probe: {
        url: `${D}/enterprise-sdk/sitemap-0.xml`,
        expect: 'xml',
        minRecords: 117,
        family: 'gatsby',
      },
    },
    {
      id: 'net-api',
      title: '.NET API reference',
      kinds: ['api'],
      adapter: 'docfx-net',
      // The xrefmap of this site is far above the size limit of an index file; its table of
      // contents lists every type. Members are read from the page of their type.
      config: { base: '/enterprise-sdk/api-reference/net/', xrefmaps: [], toc: 'api/toc.json' },
      capability: 'website',
      pagesApprox: 5669,
      probe: {
        url: `${D}/enterprise-sdk/api-reference/net/api/toc.json`,
        expect: 'json',
        minRecords: 2834,
        mustContain: 'topicUid',
      },
    },
    {
      id: 'java-api',
      title: 'Java API reference',
      kinds: ['api'],
      adapter: 'javadoc',
      // Generated by an old javadoc: a frame set with a class list instead of search indexes.
      config: { base: '/enterprise-sdk/api-reference/java/', legacy: true },
      capability: 'website',
      pagesApprox: 6214,
      probe: {
        url: `${D}/enterprise-sdk/api-reference/java/allclasses-noframe.html`,
        expect: 'html',
        family: 'javadoc-legacy',
        minChars: 10_000,
      },
    },
    enterpriseJavadoc(
      'service-interceptor-api',
      'Service interceptor API reference (Java)',
      'Service-Interceptor-api-reference',
    ),
    enterpriseJavadoc('mcp-api', 'Custom MCP tool API reference (Java)', 'mcp'),
    githubSource('samples', 'Samples', {
      repo: 'Esri/arcgis-enterprise-sdk-resources',
      preset: 'markdown-docs',
      exclude: ['**/bin/**', '**/obj/**', '**/target/**', '**/build/**', '**/node_modules/**'],
    }),
  ],
  oracles: [
    {
      type: 'page-regex',
      options: { url: `${D}/enterprise-sdk/` },
      provides: ['documented', 'released'],
    },
  ],
  // A release has a page per audience and none for all of them: server object extensions
  // and interceptors in .NET and Java (each with a page of API changes), service
  // interceptors and custom data feeds. The `variant` group names the audience and `part` the API-changes page, so the
  // two .NET pages of a release are labelled apart; every page of a release is listed, the
  // extensions first, since they are what the SDK is installed for.
  releaseNotes: {
    sitemapFilter: '/whats-new-',
    pattern:
      '/whats-new-(?:(?<part>api)-)?(?<version>\\d+(?:-\\d+)+)-(?<variant>net|java|service-interceptors|cdf)/$',
  },
  startHere: [{ title: 'ArcGIS Enterprise SDK', ref: `${D}/enterprise-sdk/` }],
  pitfalls: [
    'Extensions are built against one Enterprise version; the what-is-new pages are per version and per language.',
    'The Java reference is a frame-based Javadoc: open class pages by URL or through lookup, not through search.',
    'Service interceptors are not server object interceptors: they are Java-only, need no ArcObjects and have a reference of their own (source service-interceptor-api).',
    'Custom MCP tools (Java) run in MCP Services for ArcGIS Enterprise. This product has their API reference only; the server itself is documented under ai-agents.',
  ],
  related: ['rest-api', 'koop', 'arcgis-enterprise', 'ai-agents'],
  licenseTier: 'esri-website-terms',
  verifiedOn: '2026-12-24',
};

const cityengine: Product = {
  id: 'cityengine',
  name: 'ArcGIS CityEngine',
  aliases: ['cga', 'pyprt', 'procedural runtime', 'prt', 'city engine', 'cityengine sdk'],
  category: 'desktop-enterprise',
  tier: 'developer',
  status: 'active',
  summary:
    'Procedural 3D city modelling: CGA shape grammar, the Python scripting API, the Procedural Runtime SDK and PyPRT.',
  keywords: [
    'procedural',
    'procedural modeling',
    'cga rule',
    'shape grammar',
    'rule package',
    'rpk',
    '3d city',
    'urban design',
    'jython',
    'scripting',
  ],
  languages: ['cga', 'python', 'cpp'],
  homepage: 'https://doc.arcgis.com/en/cityengine/latest/get-started/',
  packages: [{ registry: 'pypi', name: 'pyprt', license: 'apache-2.0', primary: true }],
  repos: [
    apacheRepo('Esri/cityengine-sdk', 'source', 'main'),
    apacheRepo('Esri/pyprt', 'source', 'main'),
    apacheRepo('Esri/pyprt-examples', 'samples', 'main'),
  ],
  workspaceSignals: [
    {
      files: ['requirements*.txt', 'pyproject.toml', 'environment.yml'],
      pattern: '\\bpyprt\\b\\s*(?:[=~<>!]=*\\s*(\\d[\\w.]*))?',
      versionGroup: 1,
    },
  ],
  lines: [LATEST],
  sources: [
    legacyHelp({
      id: 'help',
      title: 'Help, CGA reference and Python reference',
      kinds: ['help', 'api', 'tutorial'],
      host: 'doc.arcgis.com',
      base: '/en/cityengine/latest/',
      version: '2026.0',
      books: [
        ['cga', 1787],
        ['get-started', 1752],
        ['help', 2295],
        ['install/linux', 1400],
        ['install/windows', 1415],
        ['python', 2296],
        ['tutorials', 1161],
        ['whats-new', 2433],
      ],
      pages: 642,
    }),
    {
      id: 'sdk',
      title: 'Procedural Runtime and PyPRT API references',
      kinds: ['api'],
      adapter: 'static',
      config: {
        entries: [
          {
            url: 'https://esri.github.io/cityengine-sdk/html/',
            title: 'CityEngine SDK: Procedural Runtime C++ API reference',
            kind: 'api',
          },
          {
            url: 'https://esri.github.io/pyprt/apidoc/',
            title: 'PyPRT API reference',
            kind: 'api',
          },
        ],
      },
      capability: 'website',
      license: 'apache-2.0',
      probe: {
        url: 'https://esri.github.io/cityengine-sdk/html/',
        expect: 'html',
        minChars: 500,
      },
    },
    githubSource('examples', 'CityEngine SDK examples', {
      repo: 'Esri/cityengine-sdk',
      preset: 'markdown-docs',
    }),
    githubSource('pyprt-examples', 'PyPRT example notebooks', {
      repo: 'Esri/pyprt-examples',
      preset: 'notebooks',
    }),
  ],
  oracles: [],
  releaseNotes: {
    current: 'https://doc.arcgis.com/en/cityengine/latest/whats-new/cityengine-whats-new.htm',
  },
  esearch: { site: 'arcgis_doc_col', products: ['city-engine'] },
  startHere: [
    {
      title: "What's new in CityEngine",
      ref: 'https://doc.arcgis.com/en/cityengine/latest/whats-new/cityengine-whats-new.htm',
    },
    {
      title: 'Procedural Runtime API reference',
      ref: 'https://esri.github.io/cityengine-sdk/html/',
    },
    { title: 'PyPRT API reference', ref: 'https://esri.github.io/pyprt/apidoc/' },
  ],
  pitfalls: [
    'The built-in Python API runs on Jython inside CityEngine; PyPRT is a separate CPython package without the application.',
    'Numbered help URLs redirect to latest, so only the current release is documented.',
  ],
  related: ['arcgis-urban', 'python-api'],
  licenseTier: 'esri-website-terms',
  verifiedOn: VERIFIED_ON,
};

const earthAutomationApi: Product = {
  id: 'earth-automation-api',
  name: 'ArcGIS Earth Automation API',
  aliases: ['arcgis earth api', 'earth automation', 'arcgisearth-automation-api'],
  category: 'desktop-enterprise',
  tier: 'developer',
  status: 'active',
  summary:
    'Local REST API of the ArcGIS Earth desktop app: control the camera, add layers and graphics, take snapshots.',
  keywords: ['arcgis earth', 'globe', 'camera', 'kml', 'localhost', 'automation', 'flight'],
  languages: ['rest'],
  homepage: 'https://doc.arcgis.com/en/arcgis-earth/automation-api/get-started.htm',
  packages: [],
  repos: [apacheRepo('Esri/arcgisearth-automation-api', 'samples', 'main')],
  lines: [LATEST],
  sources: [
    legacyHelp({
      id: 'api',
      title: 'Automation API reference',
      kinds: ['api', 'guide'],
      host: 'doc.arcgis.com',
      base: '/en/arcgis-earth/',
      books: [['automation-api', 2108]],
      pages: 31,
    }),
  ],
  oracles: [],
  esearch: { site: 'arcgis_doc_col', products: ['arcgis-earth'] },
  startHere: [
    {
      title: 'Automation API book',
      ref: 'https://doc.arcgis.com/en/arcgis-earth/automation-api/get-started.htm',
    },
  ],
  pitfalls: [
    'The API listens on localhost of the machine that runs ArcGIS Earth and must be enabled in the app settings.',
  ],
  related: ['arcgis-earth'],
  licenseTier: 'esri-website-terms',
  verifiedOn: VERIFIED_ON,
};

const autocadApi: Product = {
  id: 'autocad-api',
  name: 'ArcGIS for AutoCAD API',
  aliases: ['arcgis for autocad api', 'autocad api', 'autolisp'],
  category: 'desktop-enterprise',
  tier: 'developer',
  status: 'active',
  summary:
    'AutoLISP and .NET API and commands of the ArcGIS for AutoCAD plug-in: feature layers, attributes, map services.',
  keywords: ['autocad', 'autolisp', 'lisp', 'cad', 'dwg', 'commands', 'plug-in', 'civil 3d'],
  languages: ['autolisp', 'csharp'],
  homepage: 'https://doc.arcgis.com/en/arcgis-for-autocad/latest/commands-api/',
  packages: [],
  repos: [apacheRepo('Esri/ArcGIS-for-AutoCAD-API-Samples', 'samples', 'main')],
  lines: [LATEST],
  sources: [
    legacyHelp({
      id: 'api',
      title: 'Commands and API reference',
      kinds: ['api', 'help'],
      host: 'doc.arcgis.com',
      base: '/en/arcgis-for-autocad/latest/',
      books: [['commands-api', 3085]],
      pages: 220,
    }),
  ],
  oracles: [],
  esearch: { site: 'arcgis_doc_col', products: ['arcgis-for-autocad'] },
  startHere: [
    {
      title: 'Commands and API reference',
      ref: 'https://doc.arcgis.com/en/arcgis-for-autocad/latest/commands-api/',
    },
  ],
  pitfalls: [
    'Each API function is documented twice, once for AutoLISP and once for .NET; the page title names the language.',
  ],
  related: ['arcgis-for-autocad'],
  licenseTier: 'esri-website-terms',
  verifiedOn: VERIFIED_ON,
};

const geoeventServer: Product = {
  id: 'geoevent-server',
  name: 'ArcGIS GeoEvent Server',
  aliases: ['geoevent', 'geoevent processor', 'arcgis geoevent'],
  category: 'desktop-enterprise',
  tier: 'developer',
  status: 'deprecated',
  statusNote: 'The SDK and REST API documentation ship with the product, not on the web',
  successor: 'arcgis-velocity',
  summary:
    'Deprecated real-time event processing server of ArcGIS Enterprise: inputs, outputs, processors and filters.',
  keywords: [
    'real-time',
    'realtime',
    'streaming',
    'stream service',
    'connectors',
    'input',
    'output',
    'processor',
    'geofence',
    'iot',
  ],
  languages: ['java'],
  homepage: 'https://enterprise.arcgis.com/en/geoevent/latest/get-started/',
  packages: [],
  repos: [],
  lines: [LATEST],
  sources: [
    legacyHelp({
      id: 'help',
      title: 'Help',
      kinds: ['help'],
      host: 'enterprise.arcgis.com',
      base: '/en/geoevent/latest/',
      version: '12.1',
      books: [
        ['administer', 1334],
        ['analyze', 2577],
        ['deploy', 2585],
        ['disseminate-and-notify', 2578],
        ['geoevent-services', 2579],
        ['get-started', 1255],
        ['ingest', 2576],
        ['reference', 2580],
      ],
      pages: 164,
    }),
  ],
  oracles: [{ type: 'static', options: { version: '12.1' }, provides: ['documented'] }],
  startHere: [
    {
      title: 'GeoEvent Server help',
      ref: 'https://enterprise.arcgis.com/en/geoevent/latest/get-started/',
    },
  ],
  pitfalls: [
    'Deprecated: new real-time work belongs in ArcGIS Velocity.',
    'The GeoEvent SDK (custom connectors and processors) is documented only inside the product download.',
  ],
  related: ['arcgis-velocity', 'velocity-grpc', 'arcgis-enterprise'],
  licenseTier: 'esri-website-terms',
  verifiedOn: VERIFIED_ON,
};

/** The six products of design section 4.4. */
export const desktopEnterpriseProducts: readonly Product[] = [
  arcgisProSdk,
  enterpriseSdk,
  cityengine,
  earthAutomationApi,
  autocadApi,
  geoeventServer,
];
