<template>
  <div class="view-toggle">
    <div class="inline-flex rounded-lg border border-gray-200">
      <button
        type="button"
        :class="buttonClass('list')"
        @click="setViewMode('list')"
      >
        List
      </button>
      <button
        type="button"
        :class="buttonClass('grid')"
        @click="setViewMode('grid')"
      >
        Grid
      </button>
      <button
        type="button"
        :class="buttonClass('map')"
        @click="setViewMode('map')"
      >
        Map
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// Props
interface Props {
  viewMode?: 'list' | 'grid' | 'map';
}

const props = withDefaults(defineProps<Props>(), {
  viewMode: 'list',
});

// Emits
const emit = defineEmits<{
  'update:viewMode': [mode: 'list' | 'grid' | 'map'];
}>();

// Methods
const setViewMode = (mode: 'list' | 'grid' | 'map') => {
  emit('update:viewMode', mode);
};

const buttonClass = (mode: 'list' | 'grid' | 'map') => {
  const baseClasses = 'px-4 py-2 text-sm font-medium focus:outline-none';
  return props.viewMode === mode
    ? `${baseClasses} bg-blue-50 text-blue-700 border-blue-200`
    : `${baseClasses} text-gray-700 hover:text-gray-900 hover:bg-gray-50`;
};
</script>
