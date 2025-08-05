// Service Factory - Implements Dependency Inversion Principle
import { MeetingDataService } from '../services/MeetingDataService';
import { MeetingFilterService } from '../services/MeetingFilterService';
import { MeetingSortService } from '../services/MeetingSortService';
import { PaginationService } from '../services/PaginationService';
import { ViewModeService } from '../services/ViewModeService';
import type {
  IMeetingDataService,
  IMeetingFilterService,
  IMeetingSortService,
  IPaginationService,
  IViewModeService,
} from '../interfaces';

export class ServiceFactory {
  private static dataService: IMeetingDataService | null = null;
  private static filterService: IMeetingFilterService | null = null;
  private static sortService: IMeetingSortService | null = null;
  private static paginationService: IPaginationService | null = null;
  private static viewModeService: IViewModeService | null = null;

  static getMeetingDataService(): IMeetingDataService {
    if (!this.dataService) {
      this.dataService = new MeetingDataService();
    }
    return this.dataService;
  }

  static getMeetingFilterService(): IMeetingFilterService {
    if (!this.filterService) {
      this.filterService = new MeetingFilterService();
    }
    return this.filterService;
  }

  static getMeetingSortService(): IMeetingSortService {
    if (!this.sortService) {
      this.sortService = new MeetingSortService();
    }
    return this.sortService;
  }

  static getPaginationService(): IPaginationService {
    if (!this.paginationService) {
      this.paginationService = new PaginationService();
    }
    return this.paginationService;
  }

  static getViewModeService(): IViewModeService {
    if (!this.viewModeService) {
      this.viewModeService = new ViewModeService();
    }
    return this.viewModeService;
  }

  // For testing - allows injecting mock services
  static setServices(services: {
    dataService?: IMeetingDataService;
    filterService?: IMeetingFilterService;
    sortService?: IMeetingSortService;
    paginationService?: IPaginationService;
    viewModeService?: IViewModeService;
  }): void {
    if (services.dataService) this.dataService = services.dataService;
    if (services.filterService) this.filterService = services.filterService;
    if (services.sortService) this.sortService = services.sortService;
    if (services.paginationService) {
      this.paginationService = services.paginationService;
    }
    if (services.viewModeService) {
      this.viewModeService = services.viewModeService;
    }
  }

  // Reset all services (useful for testing)
  static reset(): void {
    this.dataService = null;
    this.filterService = null;
    this.sortService = null;
    this.paginationService = null;
    this.viewModeService = null;
  }
}
