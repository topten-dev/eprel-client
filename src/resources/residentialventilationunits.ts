import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type ResidentialVentilationUnit = components['schemas']['ResidentialVentilationUnit'];
export type ResidentialVentilationUnitSearchParams = components['schemas']['ResidentialVentilationUnitSearchParams'];

const CATEGORY = 'residentialventilationunits';

export class ResidentialVentilationUnitsResource extends BaseResource {
  search(params?: ResidentialVentilationUnitSearchParams): Promise<Page<ResidentialVentilationUnit>> {
    return this.searchCategory<ResidentialVentilationUnit, ResidentialVentilationUnitSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<ResidentialVentilationUnit> {
    return this.getByIdInCategory<ResidentialVentilationUnit>(CATEGORY, id);
  }
}
