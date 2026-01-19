<template>
  <div class="flex-1 overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <ChatBubble v-for="message in messages" :key="message.id" v-bind="message" />
      <!-- :its-mine="message.itsMine"
        :message="message.message"
        :image="message?.image" -->
      <!-- <ChatBubble
        :its-mine="false"
        message="Not too bad, just a bit busy. How about you?"
        image="https://yesno.wtf/assets/yes/4-c53643ecec77153eefb461e053fb4947.gif"
      /> -->
    </div>
  </div>
</template>
<script setup lang="ts">
import type { ChatMessage } from '@/interfaces/chat-message.interface';
import { ref, watch } from 'vue';
import ChatBubble from './ChatBubble.vue';
/** code */
interface Props {
  messages: ChatMessage[];
}
const { messages } = defineProps<Props>();

const chatRef = ref<HTMLDivElement | null>(null);
watch(messages, () => {
  setTimeout(() => {
    chatRef.value?.scrollTo({ top: chatRef.value.scrollHeight, behavior: 'smooth' });
  }, 100);
});
</script>
