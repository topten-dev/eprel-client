import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type AirConditioner = components['schemas']['AirConditioner'];
export type AirConditionerSearchParams = components['schemas']['AirConditionerSearchParams'];

const CATEGORY = 'airconditioners';

export class AirConditionersResource extends BaseResource {
  search(params?: AirConditionerSearchParams): Promise<Page<AirConditioner>> {
    return this.searchCategory<AirConditioner, AirConditionerSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<AirConditioner> {
    return this.getByIdInCategory<AirConditioner>(CATEGORY, id);
  }
}
