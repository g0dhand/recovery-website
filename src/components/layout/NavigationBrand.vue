<template>
  <div class="nav-brand">
    <a :href="config.homeUrl" class="brand-link" :title="config.homeTitle">
      <OptimizedImage
        :src="config.logo.src"
        :alt="config.logo.alt"
        class="brand-logo"
        loading="eager"
        fetchpriority="high"
      />
      <span class="brand-text">{{ config.text }}</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import OptimizedImage from '../common/OptimizedImage.vue';
import type { BrandConfig } from '../../data/navigationData';

interface Props {
  config: BrandConfig;
}

defineProps<Props>();
</script>

<style scoped>
.nav-brand {
  flex-shrink: 0;
}

.brand-link {
  text-decoration: none;
  color: var(--color-text-primary, #1f2937);
  font-weight: 700;
  font-size: 1.25rem;
  transition: color 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-link:hover {
  color: var(--color-accent-primary, #3b82f6);
}

.brand-logo {
  height: 2.5rem;
  width: auto;
  object-fit: contain;
}

.brand-text {
  font-family:
    'Bricolage Grotesque',
    system-ui,
    -apple-system,
    sans-serif;
}

/* Mobile styles */
@media (max-width: 768px) {
  .brand-logo {
    height: 2rem;
  }

  .brand-text {
    font-size: 1.1rem;
  }
}
</style>
