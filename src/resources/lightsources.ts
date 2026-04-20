import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type LightSource = components['schemas']['LightSource'];
export type LightSourceSearchParams = components['schemas']['LightSourceSearchParams'];

const CATEGORY = 'lightsources';

export class LightSourcesResource extends BaseResource {
  search(params?: LightSourceSearchParams): Promise<Page<LightSource>> {
    return this.searchCategory<LightSource, LightSourceSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<LightSource> {
    return this.getByIdInCategory<LightSource>(CATEGORY, id);
  }
}
