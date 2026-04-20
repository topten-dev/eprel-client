import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type Television = components['schemas']['Television'];
export type TelevisionSearchParams = components['schemas']['TelevisionSearchParams'];

const CATEGORY = 'televisions';

export class TelevisionsResource extends BaseResource {
  search(params?: TelevisionSearchParams): Promise<Page<Television>> {
    return this.searchCategory<Television, TelevisionSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<Television> {
    return this.getByIdInCategory<Television>(CATEGORY, id);
  }
}
