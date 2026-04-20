import type { components } from '../generated/schema.js';
import type { Page } from '../types/index.js';
import { BaseResource } from './base.js';

export type DirectSalesRefrigerationAppliance = components['schemas']['DirectSalesRefrigeration'];
export type DirectSalesRefrigerationSearchParams = components['schemas']['DirectSalesRefrigerationSearchParams'];

const CATEGORY = 'refrigeratingappliancesdirectsalesfunction';

export class DirectSalesRefrigerationResource extends BaseResource {
  search(params?: DirectSalesRefrigerationSearchParams): Promise<Page<DirectSalesRefrigerationAppliance>> {
    return this.searchCategory<DirectSalesRefrigerationAppliance, DirectSalesRefrigerationSearchParams>(CATEGORY, params);
  }

  getById(id: number): Promise<DirectSalesRefrigerationAppliance> {
    return this.getByIdInCategory<DirectSalesRefrigerationAppliance>(CATEGORY, id);
  }
}
