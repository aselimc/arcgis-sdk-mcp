---
title: ArcGIS agentic developer toolkit
verifiedOn: 2026-12-24
sources:
  - https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/
  - https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/mcp-server/
  - https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/agent-skills/
  - https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/get-started/install-and-set-up/
  - https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/faq/
  - https://github.com/Esri/esri-developer-agent-skills
---

# ArcGIS agentic developer toolkit

Esri's own [toolkit](https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/) for coding assistants, released in November 2026. It helps write ArcGIS code; it adds no AI feature to the finished app and calls no ArcGIS service ([FAQ](https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/faq/)).

## Two parts

- **[MCP server for developer documentation](https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/mcp-server/)**: `https://developers-mcp.arcgis.com/mcp`, Streamable HTTP, no sign-in, no stdio build. Tools: `fetch_esri_developer_focus_areas`, `search_esri_developer_docs`, `fetch_esri_developer_doc`.
- **[Agent skills](https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/agent-skills/)**: Apache-2.0 instructions in [`Esri/esri-developer-agent-skills`](https://github.com/Esri/esri-developer-agent-skills), one skill per SDK or library plus authentication and requirements gathering. Install with `npx skills add Esri/esri-developer-agent-skills`, or as a plugin that brings the MCP server along ([set up](https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/get-started/install-and-set-up/)).

## Next to this server

This server is unofficial, Esri's is the official one; both read public documentation and can be connected together. Use whichever answers the question:

| Need                                                                    | Use                                      |
| ----------------------------------------------------------------------- | ---------------------------------------- |
| Esri's recommended workflow for an SDK                                  | the agent skills                         |
| Open question across the developer site                                 | either documentation server              |
| One exact class, method, REST operation or geoprocessing tool           | `arcgis_docs_lookup_symbol`              |
| Version installed in the project against the documented and latest ones | `arcgis_docs_get_versions`               |
| Sample code pinned to a release                                         | `arcgis_docs_find_samples`               |
| Product help for ArcGIS Pro, Online or Enterprise                       | `arcgis_docs_search` with the product id |

The skills are readable here as `ai-agents/agent-skills`. If a skill and a reference page disagree, trust the reference page of the version in use.

## Do not confuse it with

- MCP for ArcGIS Location Services, which runs geocoding and routing: `brief:ai/mcp-location-services`.
- MCP for ArcGIS Enterprise, which reads a portal: `brief:ai/mcp-enterprise`.
