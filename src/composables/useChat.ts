import { sleep } from '@/helpers/sleep';
import type { ChatMessage } from '@/interfaces/chat-message.interface';
import type { YesNotResponse } from '@/interfaces/yes-not.response';
import { ref } from 'vue';

export const useChat = () => {
  const messages = ref<ChatMessage[]>([]);

  const getHerResponse = async (): Promise<YesNotResponse> => {
    const resp = await fetch(' https://yes-no-wtf.vercel.app/api');
    const data = (await resp.json()) as YesNotResponse;
    return data;
  };

  const onMessage = async (text: string) => {
    if (text.length === 0) return;
    messages.value.push({
      id: new Date().getTime(),
      itsMine: true,
      message: text,
    });

    if (!text.endsWith('?')) return;
    await sleep(1.5);
    const { answer, image } = await getHerResponse();

    messages.value.push({
      id: new Date().getTime(),
      itsMine: false,
      message: answer,
      image: image,
    });
  };

  return {
    messages,
    onMessage,
  };
};
