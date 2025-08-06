# Quiz Component Organization

## Overview

The quiz/self-assessment components have been organized into a dedicated folder structure for better maintainability and organization, following the same pattern as the meeting-finder components.

## Folder Structure

```text
src/components/quiz/
├── index.ts                      # Centralized exports
├── QuizContainerResponsive.vue   # Responsive quiz container (main component)
└── QuizElementResponsive.vue     # Responsive quiz question element
```

## Components

### QuizContainerResponsive.vue

**Main component** for the self-assessment quiz with full responsive design.

**Features:**

- Responsive layout for mobile/tablet/desktop
- Progress tracking and visualization
- Results modal with personalized recommendations
- Accessibility features (ARIA labels, keyboard navigation)
- Animation and state management

**Usage:**

```vue
<QuizContainerResponsive
  client:load
  :title="quiz.title"
  :description="quiz.description"
  :questions="quiz.questions"
  :results="quiz.results"
/>
```

### QuizElementResponsive.vue

Individual quiz question component with responsive design.

**Features:**

- Yes/No question format
- Visual feedback for selections
- Responsive button layouts
- Accessibility support

## Import Methods

### Method 1: Named Import (Recommended)

```astro
---
import { QuizContainerResponsive } from '../components/quiz';
---
```

### Method 2: Direct Import

```astro
---
import QuizContainerResponsive from '../components/quiz/QuizContainerResponsive.vue';
---
```

### Method 3: Import with Types

```astro
---
import { QuizContainerResponsive, type QuizContainerProps } from '../components/quiz';
---
```

## Related Files

### Types

- `src/types/QuizContainerProps.ts` - Quiz container properties and interfaces
- `src/types/QuizElementProps.ts` - Quiz question properties and interfaces

### Utilities

- `src/utils/quizContainerStyles.ts` - Quiz styling utilities
- `src/utils/quizContainerAccessibility.ts` - Accessibility helper functions

### Composables

- `src/composables/useQuizContainer.ts` - Quiz state management logic

### Content

- `src/content/self-assessment/quizData.json` - Quiz questions and configuration
- `src/content/self-assessment/quizHeroCopy.json` - Hero section content

## Page Integration

The self-assessment page uses the quiz components:

```astro
---
import { QuizContainerResponsive } from '../components/quiz';
import quizData from '../content/self-assessment/quizData.json';
---

<Layout>
  <QuizContainerResponsive
    client:load
    {...quizData}
  />
</Layout>
```

## Benefits of This Organization

1. **Clarity**: All quiz-related components in one place
2. **Maintainability**: Easy to find and update quiz functionality
3. **Reusability**: Clean import paths and organized exports
4. **Scalability**: Easy to add new quiz-related components
5. **Consistency**: Matches the meeting-finder folder structure

## Migration Notes

All import paths have been updated automatically. The components maintain the same API and functionality as before the reorganization.
