<template>
  <div class="c-ui-demo">
    <ClientOnly>
      <CDrawingBoard v-model:is-show="show" />
    </ClientOnly>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
export default defineComponent({
  name: 'CDrawingBoardDemo'
});
</script>

<script lang="ts" setup>
import { CDrawingBoard } from '@simple/ui';
import { ref } from 'vue';

const show = ref(true);
</script>

<style scoped lang="less">
.c-ui-demo {
  position: relative;
  width: 100%;
  height: 400px;
}
</style>