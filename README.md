# EPREL JS API Client

[![CI](https://github.com/topten-dev/eprel-client/actions/workflows/ci.yml/badge.svg)](https://github.com/topten-dev/eprel-client/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/eprel-client)](https://www.npmjs.com/package/eprel-client)
[![Node.js >=24](https://img.shields.io/badge/node-%3E%3D24-brightgreen)](https://nodejs.org)
[![License: MIT](https://img.shields.io/npm/l/eprel-client)](./LICENSE)

Modern, type-safe TypeScript client for the [EPREL (European Product Registry for Energy Labelling)](https://eprel.ec.europa.eu) public API.

> **Note:** This library is under active development. Schemas are manually generated so mistakes may exist. Please report any issues or missing features.

## Features

- Full TypeScript support with types generated directly from the OpenAPI schema
- Covers all 16 product categories available in the EPREL API
- Automatic retries with exponential backoff on `429` and `5xx` responses
- Configurable request timeout
- ESM and CommonJS builds included
- Zero runtime dependencies — uses the native `fetch` API

## Requirements

- Node.js >= 24
- An EPREL public API key — [request one here](https://eprel.ec.europa.eu/screen/requestpublicapikey)

## Installation

```sh
npm install eprel-client
```

## Usage

```ts
import { EprelClient } from 'eprel-client';

const client = new EprelClient({ apiKey: process.env.EPREL_API_KEY });

// Search for A-rated dishwashers, first page of 10
const results = await client.dishwashers2019.search({ energyClass: 'A', size: 10 });
console.log(results.data); // Dishwasher2019[]

// Fetch a single product by its EPREL registration number
const product = await client.televisions.getById(123456);
```

### Client options

| Option | Type | Default | Description |
|---|---|---|---|
| `apiKey` | `string` | — | **Required.** Your EPREL public API key. |
| `baseUrl` | `string` | `https://eprel.ec.europa.eu/api` | Override the base URL. |
| `timeout` | `number` | `30000` | Request timeout in milliseconds. |
| `maxRetries` | `number` | `3` | Maximum retry attempts for `429` / `5xx` / timeout errors. |
| `retryDelayMs` | `number` | `500` | Base delay between retries (doubles on each attempt). |
| `fetch` | `typeof fetch` | `globalThis.fetch` | Custom fetch implementation. |

## Supported product categories

| Client property | Category |
|---|---|
| `dishwashers2019` | Dishwashers (2019 regulation) |
| `washingMachines2019` | Washing machines (2019) |
| `washerDriers2019` | Washer-driers (2019) |
| `refrigeratingAppliances2019` | Refrigerating appliances (2019) |
| `electronicDisplays` | Electronic displays |
| `lightSources` | Light sources |
| `tyres` | Tyres |
| `airConditioners` | Air conditioners |
| `televisions` | Televisions |
| `tumbleDryers2023` | Tumble dryers (2023) |
| `spaceHeaters` | Space heaters |
| `localSpaceHeaters` | Local space heaters |
| `waterHeaters` | Water heaters |
| `directSalesRefrigeration` | Direct sales refrigeration appliances |
| `smartphonesTablets` | Smartphones & tablets |
| `residentialVentilationUnits` | Residential ventilation units |

Each resource exposes two methods:

- `search(params?)` — returns a paginated `Page<T>` result
- `getById(id)` — returns a single product by its EPREL registration number

## Error handling

All errors extend `EprelError`. Import specific classes to handle them:

```ts
import {
  EprelAuthError,
  EprelNotFoundError,
  EprelRateLimitError,
  EprelTimeoutError,
} from 'eprel-client';

try {
  const product = await client.tyres.getById(999999);
} catch (err) {
  if (err instanceof EprelNotFoundError) {
    console.error('Product not found');
  } else if (err instanceof EprelRateLimitError) {
    console.error('Rate limited, retry after:', err.retryAfter);
  } else if (err instanceof EprelAuthError) {
    console.error('Invalid API key');
  }
}
```

## Development

```sh
# Install dependencies
npm install

# Regenerate types from OpenAPI schema
npm run codegen

# Type-check
npm run typecheck

# Lint
npm run lint

# Run tests
npm test

# Build
npm run build
```

## License

MIT
