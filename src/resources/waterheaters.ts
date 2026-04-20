import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type WaterHeater = components['schemas']['WaterHeater'];
export type WaterHeaterSearchParams = components['schemas']['WaterHeaterSearchParams'];

const CATEGORY = 'waterheaters';

export class WaterHeatersResource extends BaseResource {
  search(params?: WaterHeaterSearchParams): Promise<Page<WaterHeater>> {
    return this.searchCategory<WaterHeater, WaterHeaterSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<WaterHeater> {
    return this.getByIdInCategory<WaterHeater>(CATEGORY, id);
  }
}
