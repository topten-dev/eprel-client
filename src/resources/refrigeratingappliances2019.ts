import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type RefrigeratingAppliance2019 = components['schemas']['RefrigeratingAppliance2019'];
export type RefrigeratingAppliance2019SearchParams = components['schemas']['RefrigeratingAppliance2019SearchParams'];

const CATEGORY = 'refrigeratingappliances2019';

export class RefrigeratingAppliances2019Resource extends BaseResource {
  search(params?: RefrigeratingAppliance2019SearchParams): Promise<Page<RefrigeratingAppliance2019>> {
    return this.searchCategory<RefrigeratingAppliance2019, RefrigeratingAppliance2019SearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<RefrigeratingAppliance2019> {
    return this.getByIdInCategory<RefrigeratingAppliance2019>(CATEGORY, id);
  }
}
