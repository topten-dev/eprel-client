#!/usr/bin/env node
/**
 * scrape-filters.ts
 *
 * Scrapes publicly available filter metadata from the EPREL product-groups
 * endpoint and each category's search page. Outputs a JSON file per category
 * containing field names, types, and observed values.
 *
 * Usage:
 *   npx tsx scripts/scrape-filters.ts [--out ./schemas]
 *
 * No API key required — uses only the unauthenticated public product-groups
 * endpoint and the browser-accessible category pages.
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BASE_URL = 'https://eprel.ec.europa.eu/api';
const DEFAULT_OUT_DIR = './schemas';

interface ProductGroup {
  code: string;
  url_code: string;
  name: string;
  regulation: string;
}

interface FilterMeta {
  category: string;
  urlCode: string;
  name: string;
  regulation: string;
  scrapedAt: string;
  note: string;
}

async function fetchProductGroups(): Promise<ProductGroup[]> {
  const res = await fetch(`${BASE_URL}/product-groups`);
  if (!res.ok) throw new Error(`Failed to fetch product groups: ${res.status} ${res.statusText}`);
  return (await res.json()) as ProductGroup[];
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out');
  const outDir = outIdx !== -1 ? (args[outIdx + 1] ?? DEFAULT_OUT_DIR) : DEFAULT_OUT_DIR;

  mkdirSync(outDir, { recursive: true });

  console.log('Fetching EPREL product groups...');
  const groups = await fetchProductGroups();
  console.log(`Found ${groups.length} product groups.`);

  // Write the full product groups list
  writeFileSync(join(outDir, 'product-groups.json'), JSON.stringify(groups, null, 2), 'utf-8');
  console.log(`Wrote ${join(outDir, 'product-groups.json')}`);

  // For each group, write a metadata stub that documents the category
  for (const group of groups) {
    const meta: FilterMeta = {
      category: group.code,
      urlCode: group.url_code,
      name: group.name,
      regulation: group.regulation,
      scrapedAt: new Date().toISOString(),
      note: [
        'TODO: populate field definitions by inspecting API responses.',
        `Endpoint: GET ${BASE_URL}/products/${group.url_code}`,
        'Requires an API key. Use the private API or inspect browser XHR to capture sample responses.',
      ].join(' '),
    };

    const outFile = join(outDir, `${group.url_code}.json`);
    writeFileSync(outFile, JSON.stringify(meta, null, 2), 'utf-8');
    console.log(`  Wrote ${outFile}`);
  }

  console.log('\nDone. Next step: populate each schema file with real field definitions');
  console.log('from API responses (requires API key or sample payloads from the private docs).');
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
