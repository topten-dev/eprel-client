// Main client
export { EprelClient } from './client.js';
export type { EprelClientOptions } from './client.js';

// Errors
export {
  EprelError,
  EprelApiError,
  EprelAuthError,
  EprelRateLimitError,
  EprelNotFoundError,
  EprelTimeoutError,
} from './errors.js';

// Common TypeScript types (generics that cannot live in OpenAPI YAML)
export type { Page, BaseSearchParams } from './types/index.js';

// Per-category product and search-params types (generated from openapi.yaml)
export type {
  Dishwasher2019,
  Dishwasher2019SearchParams,
  WashingMachine2019,
  WashingMachine2019SearchParams,
  WasherDryer2019,
  WasherDryer2019SearchParams,
  RefrigeratingAppliance2019,
  RefrigeratingAppliance2019SearchParams,
  ElectronicDisplay,
  ElectronicDisplaySearchParams,
  LightSource,
  LightSourceSearchParams,
  Tyre,
  TyreSearchParams,
  AirConditioner,
  AirConditionerSearchParams,
  Television,
  TelevisionSearchParams,
  TumbleDryer2023,
  TumbleDryer2023SearchParams,
  SpaceHeater,
  SpaceHeaterSearchParams,
  WaterHeater,
  WaterHeaterSearchParams,
  DirectSalesRefrigerationAppliance,
  DirectSalesRefrigerationSearchParams,
  SmartphoneTablet,
  SmartphoneTabletSearchParams,
  ResidentialVentilationUnit,
  ResidentialVentilationUnitSearchParams,
  LocalSpaceHeater,
  LocalSpaceHeaterSearchParams,
} from './resources/index.js';

// Raw generated schema types — for consumers who need low-level access
export type { components, paths } from './generated/schema.js';
