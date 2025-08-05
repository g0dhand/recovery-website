export interface QuizAccessibilityConfig {
  modal: {
    backdrop: {
      role: string;
      ariaLabel: string;
    };
    content: {
      role: string;
      ariaLabelledby: string;
      ariaDescribedby: string;
    };
    closeButton: {
      ariaLabel: string;
      type: string;
    };
  };
  progressBar: {
    role: string;
    ariaLabel: string;
    ariaValueNow: string;
    ariaValueMin: string;
    ariaValueMax: string;
  };
  completionMessage: {
    role: string;
    ariaLive: string;
  };
}

export class QuizContainerAccessibilityBuilder {
  private static readonly config: QuizAccessibilityConfig = {
    modal: {
      backdrop: {
        role: 'dialog',
        ariaLabel: 'Warning message',
      },
      content: {
        role: 'document',
        ariaLabelledby: 'modal-title',
        ariaDescribedby: 'modal-description',
      },
      closeButton: {
        ariaLabel: 'Close warning message',
        type: 'button',
      },
    },
    progressBar: {
      role: 'progressbar',
      ariaLabel: 'Quiz completion progress',
      ariaValueNow: '',
      ariaValueMin: '0',
      ariaValueMax: '100',
    },
    completionMessage: {
      role: 'status',
      ariaLive: 'polite',
    },
  };

  static getModalBackdropAttributes(): Record<string, string> {
    return {
      role: this.config.modal.backdrop.role,
      'aria-label': this.config.modal.backdrop.ariaLabel,
    };
  }

  static getModalContentAttributes(): Record<string, string> {
    return {
      role: this.config.modal.content.role,
      'aria-labelledby': this.config.modal.content.ariaLabelledby,
      'aria-describedby': this.config.modal.content.ariaDescribedby,
    };
  }

  static getModalCloseButtonAttributes(): Record<string, string> {
    return {
      type: this.config.modal.closeButton.type,
      'aria-label': this.config.modal.closeButton.ariaLabel,
    };
  }

  static getProgressBarAttributes(progress: number): Record<string, string> {
    return {
      role: this.config.progressBar.role,
      'aria-label': this.config.progressBar.ariaLabel,
      'aria-valuenow': progress.toString(),
      'aria-valuemin': this.config.progressBar.ariaValueMin,
      'aria-valuemax': this.config.progressBar.ariaValueMax,
    };
  }

  static getCompletionMessageAttributes(): Record<string, string> {
    return {
      role: this.config.completionMessage.role,
      'aria-live': this.config.completionMessage.ariaLive,
    };
  }

  static getModalTitleId(): string {
    return 'modal-title';
  }

  static getModalDescriptionId(): string {
    return 'modal-description';
  }
}
