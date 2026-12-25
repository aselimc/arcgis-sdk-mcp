---
title: Esri AI surface for developers
verifiedOn: 2026-12-24
sources:
  - https://developers.arcgis.com/javascript/latest/agentic-apps/ai-introduction/
  - https://developers.arcgis.com/javascript/latest/ai-assisted-development/
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/
  - https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/
  - https://doc.esri.com/en/mcp-arcgis-enterprise/latest/introduction/faq.html
  - https://doc.esri.com/en/arcgis-online/latest/administer/configure-ai.html
  - https://doc.esri.com/en/arcgis-enterprise/latest/administer/configure-ai.html
  - https://developers.arcgis.com/python/latest/guide/introduction-to-ai-powered-services/
---

# Esri AI surface for developers

Three layers, each with its own authentication and maturity. Identify the layer before reading further.

## AI inside your app

- **JavaScript AI components** (`@arcgis/ai-components`: `arcgis-assistant` and agents): beta. End users must be signed-in members of an ArcGIS Online organization, or of ArcGIS Enterprise 12.2 linked to one, with AI enabled; API keys do not work. Read `brief:ai/js-ai-components-constraints`, then the [introduction](https://developers.arcgis.com/javascript/latest/agentic-apps/ai-introduction/).
- **Python `arcgis.ai`** (translate, analyze text, analyze image): generally available; needs a `GIS` connection to such an organization and consumes ArcGIS Online credits ([guide](https://developers.arcgis.com/python/latest/guide/introduction-to-ai-powered-services/)).

## AI reaching ArcGIS: Esri's MCP servers

- **MCP for ArcGIS Location Services**: generally available, hosted by Esri. Geocoding, routing, elevation, static maps and enrichment with an ArcGIS Location Platform token. Read `brief:ai/mcp-location-services`; [docs](https://developers.arcgis.com/ai/mcp-arcgis-location-services/).
- **MCP for ArcGIS Enterprise**: installed by an organization in its own deployment; portal content, queries, custom tools. Read `brief:ai/mcp-enterprise`; [FAQ](https://doc.esri.com/en/mcp-arcgis-enterprise/latest/introduction/faq.html).

## AI helping you write ArcGIS code

- **[ArcGIS agentic developer toolkit](https://developers.arcgis.com/ai/arcgis-agentic-developer-toolkit/)**: Esri's documentation MCP server and agent skills. Read `brief:ai/agentic-developer-toolkit`.
- JavaScript: the [AI-assisted development guides](https://developers.arcgis.com/javascript/latest/ai-assisted-development/) provide project instructions, prompts and a validation checklist.
- ArcGIS Pro SDK: Esri documents GitHub Copilot workflows and publishes `Esri/arcgis-pro-sdk-snippets` as reference code for assistants.
- Experience Builder: `Esri/arcgis-experience-builder-sdk-resources` contains a widget-development skill.

## The gate behind most of it

AI is opt-in per organization: an administrator enables it, must not block beta apps for the beta features, and custom roles need the privilege ([Online](https://doc.esri.com/en/arcgis-online/latest/administer/configure-ai.html), [Enterprise](https://doc.esri.com/en/arcgis-enterprise/latest/administer/configure-ai.html)). On Enterprise, prompts and data are processed in the linked ArcGIS Online organization. State both in every design.

Beta items change without notice: read the item's release notes before relying on a name or parameter.
