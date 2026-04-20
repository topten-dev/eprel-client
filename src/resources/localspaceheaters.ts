import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type LocalSpaceHeater = components['schemas']['LocalSpaceHeater'];
export type LocalSpaceHeaterSearchParams = components['schemas']['LocalSpaceHeaterSearchParams'];

const CATEGORY = 'localspaceheaters';

export class LocalSpaceHeatersResource extends BaseResource {
  search(params?: LocalSpaceHeaterSearchParams): Promise<Page<LocalSpaceHeater>> {
    return this.searchCategory<LocalSpaceHeater, LocalSpaceHeaterSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<LocalSpaceHeater> {
    return this.getByIdInCategory<LocalSpaceHeater>(CATEGORY, id);
  }
}
