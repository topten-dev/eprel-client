import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type WasherDryer2019 = components['schemas']['WasherDrier2019'];
export type WasherDryer2019SearchParams = components['schemas']['WasherDrier2019SearchParams'];

const CATEGORY = 'washerdriers2019';

export class WasherDriers2019Resource extends BaseResource {
  search(params?: WasherDryer2019SearchParams): Promise<Page<WasherDryer2019>> {
    return this.searchCategory<WasherDryer2019, WasherDryer2019SearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<WasherDryer2019> {
    return this.getByIdInCategory<WasherDryer2019>(CATEGORY, id);
  }
}
