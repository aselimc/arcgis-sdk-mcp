---
title: MCP for ArcGIS Location Services
verifiedOn: 2026-12-24
sources:
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/get-started/install-and-set-up/
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/tools/
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/prompts/
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/pricing/
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/faq/
  - https://developers.arcgis.com/ai/mcp-arcgis-location-services/release-notes/current-release/
---

# MCP for ArcGIS Location Services

A remote MCP server hosted by Esri that lets an AI client call ArcGIS Location Services. Generally available since November 2026 ([release notes](https://developers.arcgis.com/ai/mcp-arcgis-location-services/release-notes/current-release/)).

## Endpoint

`https://location-services-mcp.arcgis.com/v1/mcp`, Streamable HTTP only; there is no stdio build. Configurations with `/beta/mcp` date from the beta: change them.

## Authentication

- The token comes from an ArcGIS Location Platform account: API key credentials with selected privileges, or OAuth 2.0 ([set up](https://developers.arcgis.com/ai/mcp-arcgis-location-services/get-started/install-and-set-up/)).
- The server lists only the tools that the token's privileges allow ([FAQ](https://developers.arcgis.com/ai/mcp-arcgis-location-services/faq/)). A missing tool usually means a missing privilege.

## Tools and required privilege ([reference](https://developers.arcgis.com/ai/mcp-arcgis-location-services/tools/))

| Tools                                                 | Privilege                                       |
| ----------------------------------------------------- | ----------------------------------------------- |
| `find_address_candidates`, `reverse_geocode`          | Geocoding, stored (pay-as-you-go) or not stored |
| `solve_route`                                         | Routing, simple routing                         |
| `solve_service_area`                                  | Routing, service area                           |
| `elevation_at_locations`                              | Elevation                                       |
| `map_with_overlay` (PNG with points, lines, polygons) | Static maps                                     |
| `get_topic_fields`, then `describe_location`          | GeoEnrichment (pay-as-you-go only)              |
| `buffer` (around a point)                             | Allow beta access                               |

Basemap styles, places and static basemap tiles are not available through MCP. The server also offers [prompt templates](https://developers.arcgis.com/ai/mcp-arcgis-location-services/prompts/), for example a route between two addresses.

## Pricing rule

No MCP surcharge: every successful call to an underlying service is metered at that service's rate ([pricing](https://developers.arcgis.com/ai/mcp-arcgis-location-services/pricing/)). An agent loop that geocodes repeatedly costs money, so cache results and cap iterations.

## Not this server

- Content of an ArcGIS Enterprise portal: `brief:ai/mcp-enterprise`.
- Documentation for a coding assistant: `brief:ai/agentic-developer-toolkit`.
- An assistant inside a web app: `brief:ai/js-ai-components-constraints`.
