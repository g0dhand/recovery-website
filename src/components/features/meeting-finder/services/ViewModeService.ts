import type { IViewModeService, ViewMode } from '../interfaces';

export class ViewModeService implements IViewModeService {
  getAvailableViewModes(): ViewMode[] {
    return [
      { id: 'list', label: 'List View', icon: 'list' },
      { id: 'grid', label: 'Grid View', icon: 'grid' },
      { id: 'map', label: 'Map View', icon: 'map' },
    ];
  }

  validateViewMode(mode: string): boolean {
    const validModes = this.getAvailableViewModes().map((vm) => vm.id);
    return validModes.includes(mode as ViewMode['id']);
  }
}
