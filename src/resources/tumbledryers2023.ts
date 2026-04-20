import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type TumbleDryer2023 = components['schemas']['TumbleDryer2023'];
export type TumbleDryer2023SearchParams = components['schemas']['TumbleDryer2023SearchParams'];

const CATEGORY = 'tumbledryers20232534';

export class TumbleDryers2023Resource extends BaseResource {
  search(params?: TumbleDryer2023SearchParams): Promise<Page<TumbleDryer2023>> {
    return this.searchCategory<TumbleDryer2023, TumbleDryer2023SearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<TumbleDryer2023> {
    return this.getByIdInCategory<TumbleDryer2023>(CATEGORY, id);
  }
}
