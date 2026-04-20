import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type WashingMachine2019 = components['schemas']['WashingMachine2019'];
export type WashingMachine2019SearchParams = components['schemas']['WashingMachine2019SearchParams'];

const CATEGORY = 'washingmachines2019';

export class WashingMachines2019Resource extends BaseResource {
  search(params?: WashingMachine2019SearchParams): Promise<Page<WashingMachine2019>> {
    return this.searchCategory<WashingMachine2019, WashingMachine2019SearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<WashingMachine2019> {
    return this.getByIdInCategory<WashingMachine2019>(CATEGORY, id);
  }
}
