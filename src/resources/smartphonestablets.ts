import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type SmartphoneTablet = components['schemas']['SmartphoneTablet'];
export type SmartphoneTabletSearchParams = components['schemas']['SmartphoneTabletSearchParams'];

const CATEGORY = 'smartphonestablets20231669';

export class SmartphonesTabletsResource extends BaseResource {
  search(params?: SmartphoneTabletSearchParams): Promise<Page<SmartphoneTablet>> {
    return this.searchCategory<SmartphoneTablet, SmartphoneTabletSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<SmartphoneTablet> {
    return this.getByIdInCategory<SmartphoneTablet>(CATEGORY, id);
  }
}
