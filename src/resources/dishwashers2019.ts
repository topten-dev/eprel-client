import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type Dishwasher2019 = components['schemas']['Dishwasher2019'];
export type Dishwasher2019SearchParams = components['schemas']['Dishwasher2019SearchParams'];

const CATEGORY = 'dishwashers2019';

export class Dishwashers2019Resource extends BaseResource {
  search(params?: Dishwasher2019SearchParams): Promise<Page<Dishwasher2019>> {
    return this.searchCategory<Dishwasher2019, Dishwasher2019SearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<Dishwasher2019> {
    return this.getByIdInCategory<Dishwasher2019>(CATEGORY, id);
  }
}
