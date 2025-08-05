export interface QuizContainerAnimationConfig {
  container: {
    base: string;
  };
  progressBar: {
    container: string;
    background: string;
    fill: string;
    text: string;
  };
  questions: {
    container: string;
  };
  completionMessage: {
    normal: string;
    warning: string;
  };
  modal: {
    backdrop: string;
    content: string;
    closeButton: string;
    body: string;
  };
}

export class QuizContainerStyleBuilder {
  private static readonly config: QuizContainerAnimationConfig = {
    container: {
      base: 'quiz-container max-w-5xl mx-auto',
    },
    progressBar: {
      container:
        'sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200 py-4 mb-8',
      background: 'w-full bg-gray-200 rounded-full h-3',
      fill: 'bg-gradient-to-r from-teal-500 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out shadow-sm',
      text: 'text-sm font-medium text-gray-700',
    },
    questions: {
      container: 'space-y-6 px-4',
    },
    completionMessage: {
      normal:
        'mt-8 mx-4 p-4 bg-green-50 border border-green-200 rounded-lg text-center',
      warning:
        'p-6 pr-16 bg-gradient-to-r from-red-50 to-yellow-50 border-l-4 border-red-400 rounded-lg',
    },
    modal: {
      backdrop:
        'fixed inset-0 z-50 bg-gray-900/50 flex items-center justify-center p-4',
      content:
        'relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto',
      closeButton:
        'absolute top-4 right-4 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-full p-2',
      body: 'text-gray-800 space-y-4 text-left',
    },
  };

  static getContainerClasses(): string {
    return this.config.container.base;
  }

  static getProgressBarContainerClasses(): string {
    return this.config.progressBar.container;
  }

  static getProgressBarBackgroundClasses(): string {
    return this.config.progressBar.background;
  }

  static getProgressBarFillClasses(): string {
    return this.config.progressBar.fill;
  }

  static getProgressBarTextClasses(): string {
    return this.config.progressBar.text;
  }

  static getQuestionsContainerClasses(): string {
    return this.config.questions.container;
  }

  static getNormalCompletionMessageClasses(): string {
    return this.config.completionMessage.normal;
  }

  static getWarningCompletionMessageClasses(): string {
    return this.config.completionMessage.warning;
  }

  static getModalBackdropClasses(): string {
    return this.config.modal.backdrop;
  }

  static getModalContentClasses(): string {
    return this.config.modal.content;
  }

  static getModalCloseButtonClasses(): string {
    return this.config.modal.closeButton;
  }

  static getModalBodyClasses(): string {
    return this.config.modal.body;
  }

  static getHeaderClasses(): string {
    return 'mb-8 text-center px-4';
  }

  static getHeaderTitleClasses(): string {
    return 'text-2xl font-bold text-gray-900 mb-2';
  }

  static getHeaderDescriptionClasses(): string {
    return 'text-gray-600';
  }

  static getProgressContainerClasses(): string {
    return 'max-w-5xl mx-auto px-4';
  }

  static getProgressRowClasses(): string {
    return 'flex justify-between items-center mb-2';
  }

  static getWarningTitleClasses(): string {
    return 'text-xl font-bold text-red-800 mb-4';
  }

  static getWarningStepTitleClasses(): string {
    return 'font-semibold text-gray-900 mb-3';
  }

  static getWarningStepDescriptionClasses(): string {
    return 'mb-4';
  }

  static getWarningStepsContainerClasses(): string {
    return 'mt-6';
  }

  static getNormalCompletionTextClasses(): string {
    return 'text-green-800 font-medium';
  }
}
