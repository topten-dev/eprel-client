import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type SpaceHeater = components['schemas']['SpaceHeater'];
export type SpaceHeaterSearchParams = components['schemas']['SpaceHeaterSearchParams'];

const CATEGORY = 'spaceheaters';

export class SpaceHeatersResource extends BaseResource {
  search(params?: SpaceHeaterSearchParams): Promise<Page<SpaceHeater>> {
    return this.searchCategory<SpaceHeater, SpaceHeaterSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<SpaceHeater> {
    return this.getByIdInCategory<SpaceHeater>(CATEGORY, id);
  }
}
