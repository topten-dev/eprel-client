import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type Tyre = components['schemas']['Tyre'];
export type TyreSearchParams = components['schemas']['TyreSearchParams'];

const CATEGORY = 'tyres';

export class TyresResource extends BaseResource {
  search(params?: TyreSearchParams): Promise<Page<Tyre>> {
    return this.searchCategory<Tyre, TyreSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<Tyre> {
    return this.getByIdInCategory<Tyre>(CATEGORY, id);
  }
}
