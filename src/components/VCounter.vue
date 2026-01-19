<template>
  <section>
    <h3>Counter: {{ counter }}</h3>
    <h3>Square: {{ squareCounter }}</h3>

    <div>
      <button class="btn" @click="counter++">+1</button>
      <button class="btn" @click="counter--">-1</button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useCounter } from '@/composables/useCounter';
interface Props {
  value: number;
}
const props = defineProps<Props>();
const { counter, squareCounter } = useCounter(props.value);
</script>
<style scoped>
@reference "@/styles.css";
.btn {
  @apply px-2 py-1 bg-blue-500 text-white rounded;
}
</style>
