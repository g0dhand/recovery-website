export interface ModalElementProps {
  isVisible: boolean;
  onClose: () => void;
  backdropClasses?: string;
  contentClasses?: string;
  closeButtonClasses?: string;
  bodyClasses?: string;
  backdropAttributes?: Record<string, string | number | boolean>;
  contentAttributes?: Record<string, string | number | boolean>;
  closeButtonAttributes?: Record<string, string | number | boolean>;
  titleId?: string;
  descriptionId?: string;
  showCloseButton?: boolean;
  disableTransition?: boolean;
}
