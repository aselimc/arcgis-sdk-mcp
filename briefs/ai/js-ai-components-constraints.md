---
title: JavaScript AI components - hard constraints
verifiedOn: 2026-12-24
sources:
  - https://developers.arcgis.com/javascript/latest/agentic-apps/ai-faq/
  - https://developers.arcgis.com/javascript/latest/agentic-apps/ai-introduction/
  - https://developers.arcgis.com/javascript/latest/agentic-apps/ai-webmap-setup/
  - https://developers.arcgis.com/javascript/latest/agentic-apps/ai-custom-agents/
  - https://developers.arcgis.com/javascript/latest/agentic-apps/ai-custom-agents-skills/
  - https://developers.arcgis.com/javascript/latest/release-notes/
  - https://github.com/Esri/jsapi-resources/tree/main/templates
---

# JavaScript AI components - hard constraints

`@arcgis/ai-components` (`arcgis-assistant` and its agents) is beta. Sources: the [FAQ](https://developers.arcgis.com/javascript/latest/agentic-apps/ai-faq/) and the [introduction](https://developers.arcgis.com/javascript/latest/agentic-apps/ai-introduction/).

## Who can use the app

1. Every end user signs in as a named member of an ArcGIS Online organization or, from 12.2, an ArcGIS Enterprise portal. Public and trial accounts do not qualify, and sign-in is required even for a public web map.
2. API keys cannot enable the components: no anonymous public app.
3. The organization has AI enabled, does not block beta apps, and the user's role includes the privilege.
4. ArcGIS Enterprise works from 12.2 (beta) and only when the portal is linked to an ArcGIS Online organization that allows AI: every model request goes there.
5. Free during the beta; usage-based cost may follow.

## Fixed by Esri

6. The model behind the Esri agents and the orchestrator cannot be changed. Agents built with the agent utilities cannot bring their own model; a LangGraph agent can, with your own backend.
7. `arcgis-assistant` has no capability of its own: register at least one agent.

## Contract changes in minor releases

8. 5.1 made the orchestrator-to-agent contract structured: an agent receives an execution context and returns a result with a status; plain-message agents from 5.0 may stop working.
9. 5.2 can require changes to import paths, agent construction, schemas, middleware and state helpers. Read the [release notes](https://developers.arcgis.com/javascript/latest/release-notes/) and verify types with `arcgis_docs_lookup_symbol`.

## Web map embeddings

Needed only by the web-map-based Esri agents ([setup](https://developers.arcgis.com/javascript/latest/agentic-apps/ai-webmap-setup/)):

- They describe layer titles and field metadata, are stored on the web map item, and are generated in the item settings by its owner or an administrator.
- Agents see feature layers only. Use few layers with descriptive names, field aliases and descriptions; missing descriptions are model-generated and cannot be reviewed.

## Custom agents

Three routes ([guide](https://developers.arcgis.com/javascript/latest/agentic-apps/ai-custom-agents/)): a [skill agent](https://developers.arcgis.com/javascript/latest/agentic-apps/ai-custom-agents-skills/) (`SkillAgent`, new at 5.2) that picks its next step at run time; a graph agent (`FunctionAgent`, `LLMAgent`, `WorkflowAgent`) with steps you define; or LangGraph. Start from the `ai-components-*` [templates](https://github.com/Esri/jsapi-resources/tree/main/templates). Never install `@arcgis/ai-orchestrator` or `@arcgis/ai-agents` (`brief:legacy/do-not-use`).
