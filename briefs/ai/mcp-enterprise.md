---
title: MCP for ArcGIS Enterprise
verifiedOn: 2026-12-24
sources:
  - https://doc.esri.com/en/mcp-arcgis-enterprise/latest/introduction/faq.html
  - https://doc.esri.com/en/mcp-arcgis-enterprise/latest/introduction/mcp-catalogs.html
  - https://doc.esri.com/en/mcp-arcgis-enterprise/latest/plan/connect-from-mcp-clients.html
  - https://doc.esri.com/en/mcp-arcgis-enterprise/latest/plan/select-authentication-technique.html
  - https://doc.esri.com/en/mcp-arcgis-enterprise/latest/administer/enable-mcp.html
  - https://developers.arcgis.com/enterprise-sdk/api-reference/mcp/
---

# MCP for ArcGIS Enterprise

An MCP server that an organization installs in its own deployment ("MCP Services for ArcGIS Enterprise", on the hosting server). It gives an MCP client the portal's own content and services; it contains no model. The Early Adopter sandbox is history: ignore its endpoint pattern.

## Requirements

- ArcGIS Enterprise 11.1, 11.3, 11.5, 12.1 or 12.2. It has its own release cycle, separate from the platform's.
- From 12.2 an administrator must also switch on access for external AI clients ([enable](https://doc.esri.com/en/mcp-arcgis-enterprise/latest/administer/enable-mcp.html)).
- The client speaks Streamable HTTP and can reach the deployment.

## Endpoints ([connect](https://doc.esri.com/en/mcp-arcgis-enterprise/latest/plan/connect-from-mcp-clients.html))

- Default catalog: `https://<domain>/<server-context>/mcp/default`.
- Custom catalog, a portal item with a chosen set of tools: `.../mcp/<item-id>`, 12.2 or later ([catalogs](https://doc.esri.com/en/mcp-arcgis-enterprise/latest/introduction/mcp-catalogs.html)).

## Authentication ([compare](https://doc.esri.com/en/mcp-arcgis-enterprise/latest/plan/select-authentication-technique.html))

| Technique                      | Fits                    | Limit                                      |
| ------------------------------ | ----------------------- | ------------------------------------------ |
| API key                        | shared, scoped access   | Enterprise 11.5 or later in practice       |
| OAuth 2.0, configured manually | each user as themselves | no Dynamic Client Registration             |
| Portal token                   | a short test            | issued by the portal, not by ArcGIS Server |

A connection or a shared catalog never adds permissions: the caller still needs access to each item and layer.

## Built-in tools

`search_portal_content`, `describe_item`, `describe_layer`, `query_data`, `get_map_image`, `find_address_candidates`, `reverse_geocode`, `solve_route`, `get_gp_task_definition`, `get_gp_task_job_status`.

Custom tools are published geoprocessing services (web tools) or, from 12.2, Java classes written with the Enterprise SDK ([reference](https://developers.arcgis.com/enterprise-sdk/api-reference/mcp/), source `enterprise-sdk/mcp-api`). The tool list therefore differs per catalog.

## Rules for an agent

1. Call `describe_layer` before `query_data`: the query needs real field names and types.
2. Find the item first (`search_portal_content`, then `describe_item`) instead of assuming a layer URL.
3. Asynchronous geoprocessing returns a job: poll `get_gp_task_job_status`.

More: `arcgis_docs_search` with product `ai-agents/mcp-enterprise`. For Esri-hosted geocoding, routing and enrichment read `brief:ai/mcp-location-services`.
