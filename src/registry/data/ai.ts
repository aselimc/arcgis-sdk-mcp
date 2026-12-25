/**
 * Registry data: AI, agents and MCP across ArcGIS.
 *
 * `ai-agents` owns only what has no other home: this project's `ai/*` briefs, Esri's
 * documentation of its three MCP servers (location services, ArcGIS Enterprise, developer
 * documentation), its agent skills, and the Location Platform page on agentic AI. The JavaScript AI components stay with `js-maps-sdk`; this product points at
 * them through `related` and `startHere`.
 */
import type { Product } from '../../core/types.js';
import { D, githubRepoProbe } from './builders.js';

const MCP_DOCS = `${D}/ai/mcp-arcgis-location-services/`;
const TOOLKIT_DOCS = `${D}/ai/arcgis-agentic-developer-toolkit/`;
const ENTERPRISE_MCP_DOCS = 'https://doc.esri.com/en/mcp-arcgis-enterprise/latest/';
const SKILLS_REPO = 'Esri/esri-developer-agent-skills';
const AGENTIC_AI_HELP = 'https://location.arcgis.com/help/agentic-ai/';

const aiAgents: Product = {
  id: 'ai-agents',
  name: 'AI, agents and MCP across ArcGIS',
  // `ai-components` and `arcgis-assistant` are aliases of `js-maps-sdk`; the router adds this
  // product as a second candidate for queries that contain them.
  aliases: [
    'mcp',
    'mcp-location-services',
    'mcp-enterprise',
    'mcp-arcgis-enterprise',
    'agentic-ai',
    'esri-mcp',
    'agentic-developer-toolkit',
    'agent-skills',
  ],
  category: 'ai',
  tier: 'developer',
  status: 'beta',
  statusNote:
    'Mixed: the MCP servers and the developer toolkit are released, the JavaScript AI components are beta; check the status of each item.',
  summary:
    "Esri's AI surface for developers: AI components, MCP servers for location services, ArcGIS Enterprise and documentation, and agent skills.",
  keywords: [
    'ai',
    'agent',
    'agentic',
    'mcp',
    'model context protocol',
    'llm',
    'assistant',
    'ai components',
    'embeddings',
    'tool calling',
    'copilot',
    'agent skills',
    'mcp server',
  ],
  languages: ['javascript', 'typescript', 'python'],
  homepage: MCP_DOCS,
  packages: [],
  repos: [
    // The `templates/ai-components-*` directories are read through `js-maps-sdk/templates`.
    {
      repo: 'Esri/jsapi-resources',
      role: 'templates',
      license: 'apache-2.0',
      defaultBranch: 'main',
    },
    { repo: SKILLS_REPO, role: 'docs', license: 'apache-2.0', defaultBranch: 'main' },
  ],
  lines: [{ id: 'latest', label: 'Current', current: true, access: 'live', vars: {} }],
  sources: [
    {
      id: 'briefs',
      title: 'Curated briefs on AI and agents',
      kinds: ['brief'],
      adapter: 'brief',
      config: { slugs: ['ai/*'] },
      license: 'project',
      floor: true,
      pagesApprox: 5,
      // Briefs are bundled, so the adapter's probe checks the embedded text and requests
      // nothing. A probe needs an https URL: this is the page the briefs start from.
      probe: { url: MCP_DOCS, expect: 'text', minChars: 200 },
    },
    {
      // Absent from the global sitemap index and from the site search; its own sitemap exists.
      id: 'mcp-location-services',
      title: 'MCP for ArcGIS Location Services (Esri documentation)',
      kinds: ['guide', 'release-notes'],
      adapter: 'astro',
      config: {
        base: '/ai/mcp-arcgis-location-services/',
        sitemap: 'sitemap-0.xml',
        searchIndexes: [{ url: '__starship-mdx/search/mdxPages.json', role: 'guide' }],
        // A placeholder URL that the sitemap lists.
        exclude: ['^old/path/url/'],
        classify: [['^release-notes/', 'release-notes']],
      },
      capability: 'website',
      pagesApprox: 27,
      probe: { url: `${MCP_DOCS}sitemap-0.xml`, expect: 'xml', minRecords: 13, family: 'astro' },
    },
    {
      // Not in the global sitemap index either.
      id: 'developer-toolkit',
      title: 'ArcGIS agentic developer toolkit (Esri documentation)',
      kinds: ['guide', 'tutorial', 'release-notes'],
      adapter: 'astro',
      config: {
        base: '/ai/arcgis-agentic-developer-toolkit/',
        sitemap: 'sitemap-0.xml',
        searchIndexes: [{ url: '__starship-mdx/search/mdxPages.json', role: 'guide' }],
        classify: [
          ['^release-notes/', 'release-notes'],
          ['^tutorials/', 'tutorial'],
        ],
      },
      capability: 'website',
      pagesApprox: 22,
      probe: {
        url: `${TOOLKIT_DOCS}sitemap-0.xml`,
        expect: 'xml',
        minRecords: 11,
        family: 'astro',
      },
    },
    {
      id: 'agent-skills',
      title: 'Esri developer agent skills',
      kinds: ['guide'],
      adapter: 'github-repo',
      config: { repo: SKILLS_REPO, preset: 'markdown-docs', include: ['skills/**'] },
      capability: 'github',
      license: 'apache-2.0',
      pagesApprox: 38,
      probe: githubRepoProbe(SKILLS_REPO),
    },
    {
      id: 'mcp-enterprise',
      title: 'MCP for ArcGIS Enterprise (Esri documentation)',
      kinds: ['guide'],
      adapter: 'docfx-esri',
      config: {
        slug: 'mcp-arcgis-enterprise',
        sections: ['introduction', 'plan', 'deploy', 'administer', 'tools'],
      },
      capability: 'website',
      pagesApprox: 30,
      probe: { url: `${ENTERPRISE_MCP_DOCS}sitemap.xml`, expect: 'xml', minRecords: 15 },
    },
    {
      id: 'location-platform-agentic',
      title: 'Agentic AI with ArcGIS Location Platform',
      kinds: ['guide'],
      adapter: 'static',
      config: {
        entries: [
          {
            url: AGENTIC_AI_HELP,
            title: 'Agentic AI with ArcGIS Location Platform',
            kind: 'guide',
          },
        ],
      },
      capability: 'website',
      pagesApprox: 1,
      probe: { url: AGENTIC_AI_HELP, expect: 'html', family: 'gatsby', minChars: 500 },
    },
  ],
  oracles: [],
  startHere: [
    { title: "Overview of Esri's AI surface", ref: 'brief:ai/overview' },
    { title: 'MCP for ArcGIS Location Services', ref: MCP_DOCS },
    {
      title: 'MCP for ArcGIS Enterprise',
      ref: `${ENTERPRISE_MCP_DOCS}introduction/introduction.html`,
    },
    { title: 'ArcGIS agentic developer toolkit', ref: TOOLKIT_DOCS },
    {
      title: 'Agentic apps (Maps SDK for JavaScript)',
      // The section has no index page: its first page is the entry.
      ref: `${D}/javascript/latest/agentic-apps/ai-introduction/`,
    },
    {
      title: 'AI-assisted development (Maps SDK for JavaScript)',
      ref: `${D}/javascript/latest/ai-assisted-development/`,
    },
  ],
  pitfalls: [
    'The JavaScript AI components need named users of ArcGIS Online, or of ArcGIS Enterprise 12.2 linked to ArcGIS Online: no API keys. Read brief:ai/js-ai-components-constraints before designing.',
    'Esri has three MCP servers: location services (geocoding, routing), ArcGIS Enterprise (your portal) and developer documentation (agentic developer toolkit). Read brief:ai/overview.',
    'Package names and contracts in this area change between releases: verify every symbol with arcgis_docs_lookup_symbol.',
  ],
  related: ['js-maps-sdk', 'enterprise-sdk', 'python-api', 'arcgis-pro-sdk', 'experience-builder'],
  licenseTier: 'esri-website-terms',
  verifiedOn: '2026-12-24',
};

/** The AI product, one id. */
export const aiProducts: readonly Product[] = [aiAgents];
