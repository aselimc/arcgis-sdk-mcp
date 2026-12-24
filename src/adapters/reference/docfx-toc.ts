/**
 * The table of contents (`toc.json`) of a DocFX reference: namespaces, below them groups
 * such as "Classes" on newer sites, below those the types. It states the kind of every type,
 * which an xrefmap lacks, and is itself the catalogue of a site whose xrefmap is too large.
 */
import type { BoundSource } from '../../core/ports.js';
import type { CatalogRecord } from '../../core/types.js';
import { symbolRecord } from '../kit/index.js';

interface TocNode {
  name?: unknown;
  href?: unknown;
  topicUid?: unknown;
  type?: unknown;
  items?: unknown;
}

/** `QueryAsync<T>(String)` gives `QueryAsync`. */
export function bareName(name: string): string {
  return name.replace(/[(<[].*$/s, '');
}

/** Every node of a table of contents, parents before children and in document order. */
function* nodes(toc: unknown): Generator<TocNode> {
  const stack: unknown[] = [toc];
  for (let node = stack.pop(); node !== undefined; node = stack.pop()) {
    if (Array.isArray(node)) {
      stack.push(...(node as unknown[]).slice().reverse());
      continue;
    }
    if (typeof node !== 'object' || node === null) continue;
    yield node;
    if ((node as TocNode).items !== undefined) stack.push((node as TocNode).items);
  }
}

/** Kind of every topic a DocFX `toc.json` lists (`Class`, `Struct`, `Enum`, ... in lower case). */
export function tocKinds(toc: unknown): Map<string, string> {
  const kinds = new Map<string, string>();
  for (const { topicUid, type } of nodes(toc)) {
    if (typeof topicUid === 'string' && typeof type === 'string' && type !== '') {
      kinds.set(topicUid, type.toLowerCase());
    }
  }
  return kinds;
}

/**
 * Catalogue records of the namespaces and types a table of contents lists. Links are
 * relative to the file itself (`url`); a node without a uid, a kind or a page of this source
 * is a group heading or a link elsewhere and is skipped.
 */
export function tocRecords(src: BoundSource, toc: unknown, url: string): CatalogRecord[] {
  const base = src.url();
  const topics = [...nodes(toc)].filter(
    (node): node is TocNode & { topicUid: string; type: string; href: string } =>
      typeof node.topicUid === 'string' &&
      typeof node.type === 'string' &&
      node.type !== '' &&
      typeof node.href === 'string' &&
      URL.canParse(node.href, url),
  );
  const types = new Set(
    topics.filter((node) => node.type !== 'Namespace').map((node) => node.topicUid),
  );
  const records = new Map<string, CatalogRecord>();
  for (const { topicUid, type, href, name } of topics) {
    const ref = new URL(href, url).href;
    if (!ref.startsWith(base) || records.has(ref)) continue;
    const cut = topicUid.lastIndexOf('.');
    const container = cut < 0 ? '' : topicUid.slice(0, cut);
    const qualified = topicUid.replace(/`+\d+/g, '');
    const namespace = type === 'Namespace';
    // A nested type is a member of its outer type; the group headings do not say so.
    const parent = types.has(container) ? container.replace(/`+\d+/g, '') : undefined;
    const own = qualified.slice(qualified.lastIndexOf('.') + 1);
    records.set(
      ref,
      symbolRecord(src, ref, namespace ? topicUid : typeof name === 'string' ? name : own, {
        symbol: namespace ? topicUid : own,
        qualified,
        symbolKind: type.toLowerCase(),
        parent,
        breadcrumb: namespace || container === '' ? [] : [parent ?? container],
        locator: { uid: topicUid },
      }),
    );
  }
  return [...records.values()];
}

/** Number of topics in the text of a table of contents; undefined when it is not JSON. */
export function tocCount(text: string): number | undefined {
  try {
    return tocKinds(JSON.parse(text)).size;
  } catch {
    return undefined;
  }
}
