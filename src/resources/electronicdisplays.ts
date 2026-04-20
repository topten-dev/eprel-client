import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type ElectronicDisplay = components['schemas']['ElectronicDisplay'];
export type ElectronicDisplaySearchParams = components['schemas']['ElectronicDisplaySearchParams'];

const CATEGORY = 'electronicdisplays';

export class ElectronicDisplaysResource extends BaseResource {
  search(params?: ElectronicDisplaySearchParams): Promise<Page<ElectronicDisplay>> {
    return this.searchCategory<ElectronicDisplay, ElectronicDisplaySearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<ElectronicDisplay> {
    return this.getByIdInCategory<ElectronicDisplay>(CATEGORY, id);
  }
}
