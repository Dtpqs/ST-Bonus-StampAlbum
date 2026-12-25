<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ name: string; size?: number | string }>();

const PATHS: Record<string, string> = {
  stamp:
    '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1" stroke-dasharray="2 1.5"/><circle cx="10.2" cy="10.2" r="1.2"/><path d="M8 15.4 10.8 12.6l2 2 1.4-1.4 1.8 2.2"/>',
  book:
    '<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v17H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 18.5A2.5 2.5 0 0 1 7 16h12.5"/><path d="M9.5 7.5h6M9.5 11h4"/>',
  chart:
    '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="6" rx="0.8"/><rect x="10.5" y="8" width="3" height="10" rx="0.8"/><rect x="15" y="5" width="3" height="13" rx="0.8"/>',
  palette:
    '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 1.4-2.2-.6-1.3.2-2.3 1.6-2.3h1.5a4 4 0 0 0 4-4C20.5 7.3 16.7 3.5 12 3.5z"/><circle cx="8" cy="9.5" r="1.1"/><circle cx="12" cy="7.5" r="1.1"/><circle cx="16" cy="9.5" r="1.1"/>',
  scan:
    '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M7 12h10"/>',
  eye:
    '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  'eye-off':
    '<path d="M4 4l16 16"/><path d="M9.6 5.8A8.6 8.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a15.8 15.8 0 0 1-3.3 3.9"/><path d="M6.3 8.1A15.9 15.9 0 0 0 2.5 12S6 18.5 12 18.5a8.5 8.5 0 0 0 3.2-.6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.6"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/>',
  users:
    '<circle cx="9" cy="8" r="3"/><path d="M3.5 19.5c0-3 2.4-5 5.5-5s5.5 2 5.5 5"/><path d="M16 5.6a3 3 0 0 1 0 4.8"/><path d="M17 14.8c2.3.5 3.9 2.3 3.9 4.7"/>',
  search: '<circle cx="11" cy="11" r="6.8"/><path d="M20.5 20.5l-4.2-4.2"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  'chevron-left': '<path d="M15 6l-6 6 6 6"/>',
  'chevron-right': '<path d="M9 6l6 6-6 6"/>',
  'chevron-down': '<path d="M6 9l6 6 6-6"/>',
  maximize:
    '<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',
  minimize:
    '<path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4"/>',
  'book-open':
    '<path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h5.5a2.5 2.5 0 0 1 1.5.5A2.5 2.5 0 0 1 13.5 3H19a2.5 2.5 0 0 1 2.5 2.5V19a1.5 1.5 0 0 1-1.5 1.5h-6.5A2.5 2.5 0 0 0 12 21a2.5 2.5 0 0 0-1.5-.5H4A1.5 1.5 0 0 1 2.5 19V5.5z"/><path d="M12 3.5V21"/>',
  grid9:
    '<rect x="3.5" y="3.5" width="4.5" height="4.5" rx="0.8"/><rect x="9.75" y="3.5" width="4.5" height="4.5" rx="0.8"/><rect x="16" y="3.5" width="4.5" height="4.5" rx="0.8"/><rect x="3.5" y="9.75" width="4.5" height="4.5" rx="0.8"/><rect x="9.75" y="9.75" width="4.5" height="4.5" rx="0.8"/><rect x="16" y="9.75" width="4.5" height="4.5" rx="0.8"/><rect x="3.5" y="16" width="4.5" height="4.5" rx="0.8"/><rect x="9.75" y="16" width="4.5" height="4.5" rx="0.8"/><rect x="16" y="16" width="4.5" height="4.5" rx="0.8"/>',
  grid24:
    '<rect x="3" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="3" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="3" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="3" y="18.5" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="18.5" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="18.5" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="18.5" width="3.5" height="3.5" rx="0.6"/>',
  flip: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
  crown: '<path d="M4 18h16l-1.5-10-4.2 4L12 6l-2.3 6-4.2-4L4 18z"/>',
  download: '<path d="M12 4v11"/><path d="M8 11l4 4 4-4"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  upload: '<path d="M12 15V4"/><path d="M8 8l4-4 4 4"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  'send-studio':
    '<path d="M13 4.5H5.2A1.7 1.7 0 0 0 3.5 6.2v8.6a1.7 1.7 0 0 0 1.7 1.7h13.6a1.7 1.7 0 0 0 1.7-1.7V11"/><path d="M8.5 20h7M12 16.5V20"/><path d="M18.5 3.5v5M16 6h5"/>',
  brush:
    '<path d="M18.5 3.5a2.1 2.1 0 0 1 2.1 2.1c0 .6-.2 1.1-.6 1.5L11 16.1l-3.6.9.9-3.6L17 4.1c.4-.4.9-.6 1.5-.6z"/><path d="M5.5 19.5c1.5 0 2.5-.8 2.5-2.1 0-.9-.7-1.6-1.6-1.6-.9 0-1.6.7-1.6 1.6 0 .9-.6 1.5-1.3 1.6.5.3 1.2.5 2 .5z"/>',
  copy: '<rect x="8" y="8" width="11" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v10A1.5 1.5 0 0 0 5.5 17H8"/>',
  sparkles:
    '<path d="M12 3.5c.6 3.6 1.7 4.7 5.3 5.3-3.6.6-4.7 1.7-5.3 5.3-.6-3.6-1.7-4.7-5.3-5.3 3.6-.6 4.7-1.7 5.3-5.3z"/><path d="M18.5 14c.3 1.5.7 1.9 2.2 2.2-1.5.3-1.9.7-2.2 2.2-.3-1.5-.7-1.9-2.2-2.2 1.5-.3 1.9-.7 2.2-2.2z"/>',
  trash: '<path d="M4.5 6.5h15M9.5 6.5v-2h5v2M6.8 6.5l.8 13h8.8l.8-13"/>',
  gift:
    '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/><path d="M12 8.5v12"/><path d="M12 8.5H8.5a2 2 0 1 1 0-4C10.8 4.5 12 8.5 12 8.5z"/><path d="M12 8.5h3.5a2 2 0 1 0 0-4C13.2 4.5 12 8.5 12 8.5z"/>',
  check: '<path d="M5 12.5 10 17.5 19 7"/>',
  sort: '<path d="M8 5v14M8 5 5 8M8 5l3 3M16 19V5M16 19l-3-3M16 19l3-3"/>',
  image:
    '<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17.5 10 12l4 4 3-3 3.5 3.5"/>',
};

const inner = computed(() => PATHS[props.name] ?? '');
const dim = computed(() => (props.size ? (typeof props.size === 'number' ? `${props.size}px` : props.size) : '1em'));
</script>

<template>
  <svg
    class="bsa-icon"
    :style="{ width: dim, height: dim }"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="inner"
  />
</template>

<style scoped>
.bsa-icon {
  display: inline-block;
  flex: 0 0 auto;
  vertical-align: -0.15em;
}
</style>
