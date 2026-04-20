import {
  EPREL_BASE_URL,
  DEFAULT_MAX_RETRIES,
  DEFAULT_RETRY_DELAY_MS,
  DEFAULT_TIMEOUT_MS,
} from './constants.js';
import type { ResourceConfig } from './resources/base.js';
import {
  AirConditionersResource,
  DirectSalesRefrigerationResource,
  Dishwashers2019Resource,
  ElectronicDisplaysResource,
  LightSourcesResource,
  LocalSpaceHeatersResource,
  RefrigeratingAppliances2019Resource,
  ResidentialVentilationUnitsResource,
  SmartphonesTabletsResource,
  SpaceHeatersResource,
  TelevisionsResource,
  TumbleDryers2023Resource,
  TyresResource,
  WasherDriers2019Resource,
  WashingMachines2019Resource,
  WaterHeatersResource,
} from './resources/index.js';

export interface EprelClientOptions {
  /**
   * EPREL Public API key. Request one at:
   * https://eprel.ec.europa.eu/screen/requestpublicapikey
   */
  apiKey: string;
  /**
   * Override the base API URL.
   * @default "https://eprel.ec.europa.eu/api"
   */
  baseUrl?: string;
  /**
   * Request timeout in milliseconds.
   * @default 30000
   */
  timeout?: number;
  /**
   * Maximum number of retry attempts for retryable errors (429, 5xx, timeout).
   * @default 3
   */
  maxRetries?: number;
  /**
   * Base delay in milliseconds between retries (doubles with each attempt).
   * @default 500
   */
  retryDelayMs?: number;
  /**
   * Custom fetch implementation. Defaults to globalThis.fetch.
   * Useful for Node.js < 18 or testing.
   */
  fetch?: typeof globalThis.fetch;
}

/**
 * EPREL API client.
 *
 * @example
 * ```ts
 * const client = new EprelClient({ apiKey: process.env.EPREL_API_KEY });
 * const results = await client.dishwashers2019.search({ energyClass: 'A', size: 10 });
 * ```
 */
export class EprelClient {
  readonly dishwashers2019: Dishwashers2019Resource;
  readonly washingMachines2019: WashingMachines2019Resource;
  readonly washerDriers2019: WasherDriers2019Resource;
  readonly refrigeratingAppliances2019: RefrigeratingAppliances2019Resource;
  readonly electronicDisplays: ElectronicDisplaysResource;
  readonly lightSources: LightSourcesResource;
  readonly tyres: TyresResource;
  readonly airConditioners: AirConditionersResource;
  readonly televisions: TelevisionsResource;
  readonly tumbleDryers2023: TumbleDryers2023Resource;
  readonly spaceHeaters: SpaceHeatersResource;
  readonly waterHeaters: WaterHeatersResource;
  readonly directSalesRefrigeration: DirectSalesRefrigerationResource;
  readonly smartphonesTablets: SmartphonesTabletsResource;
  readonly residentialVentilationUnits: ResidentialVentilationUnitsResource;
  readonly localSpaceHeaters: LocalSpaceHeatersResource;

  constructor(options: EprelClientOptions) {
    if (!options.apiKey || typeof options.apiKey !== 'string' || options.apiKey.trim() === '') {
      throw new TypeError('EprelClient: apiKey is required and must be a non-empty string');
    }

    const config: ResourceConfig = {
      apiKey: options.apiKey.trim(),
      baseUrl: options.baseUrl ?? EPREL_BASE_URL,
      timeout: options.timeout ?? DEFAULT_TIMEOUT_MS,
      maxRetries: options.maxRetries ?? DEFAULT_MAX_RETRIES,
      retryDelayMs: options.retryDelayMs ?? DEFAULT_RETRY_DELAY_MS,
      fetch: options.fetch ?? globalThis.fetch,
    };

    this.dishwashers2019 = new Dishwashers2019Resource(config);
    this.washingMachines2019 = new WashingMachines2019Resource(config);
    this.washerDriers2019 = new WasherDriers2019Resource(config);
    this.refrigeratingAppliances2019 = new RefrigeratingAppliances2019Resource(config);
    this.electronicDisplays = new ElectronicDisplaysResource(config);
    this.lightSources = new LightSourcesResource(config);
    this.tyres = new TyresResource(config);
    this.airConditioners = new AirConditionersResource(config);
    this.televisions = new TelevisionsResource(config);
    this.tumbleDryers2023 = new TumbleDryers2023Resource(config);
    this.spaceHeaters = new SpaceHeatersResource(config);
    this.waterHeaters = new WaterHeatersResource(config);
    this.directSalesRefrigeration = new DirectSalesRefrigerationResource(config);
    this.smartphonesTablets = new SmartphonesTabletsResource(config);
    this.residentialVentilationUnits = new ResidentialVentilationUnitsResource(config);
    this.localSpaceHeaters = new LocalSpaceHeatersResource(config);
  }
}
