<template>
    <div class="flex flex-col h-screen bg-[var(--ui-bg)] text-[var(--ui-text)] font-sans" style="width: 100%;">
      <header class="p-4 flex items-center justify-between sticky top-0 z-10 bg-[var(--ui-bg)]/80 backdrop-blur border-b border-[var(--ui-border)]">
        <h1 class="text-xl font-semibold">AI</h1>
        <UButton icon="i-lucide-settings" variant="ghost" color="neutral" aria-label="Settings" />
      </header>
  
      <main 
        class="flex-1 w-full max-w-3xl mx-auto p-4 md:p-8 flex flex-col"
        :class="messages.length === 0 ? 'justify-center' : 'justify-between'"
      >
        <div v-if="messages.length === 0" class="text-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 class="text-3xl md:text-4xl font-semibold mb-3">What can I help with?</h2>
          <p class="text-[var(--ui-text-muted)]">Ask me anything to get started.</p>
        </div>
  
        <div v-else class="flex-1 overflow-y-auto mb-6 pr-2">
          <UChatMessages :messages="messages" />
          
          <div v-if="isLoading" class="flex gap-2 items-center p-4 text-[var(--ui-text-muted)]">
            <UIcon name="i-lucide-loader-2" class="animate-spin w-5 h-5" />
            <span class="text-sm">Thinking...</span>
          </div>
        </div>
  
        <div class="w-full shrink-0">
          <UChatPrompt 
            v-model="input"
            placeholder="Message the AI..."
            @submit.prevent="onSubmit"
            :disabled="isLoading"
            autofocus
          />
          <p class="text-xs text-center text-[var(--ui-text-muted)] mt-3">
            AI can make mistakes. Consider verifying important information.
          </p>
        </div>
      </main>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue'
  
  const input = ref('')
  const isLoading = ref(false)


    const config = useRuntimeConfig();
    const apiUrl = config.public.apiUrl;
  
  // Start with an empty array to trigger the centered layout
  const messages = ref([]) 
  
  const onSubmit = async () => {
    if (!input.value.trim() || isLoading.value) return
  
    const userText = input.value
    input.value = ''
    
    // 1. Add user message (this instantly changes the layout to bottom-docked)
    messages.value.push({
      id: Date.now().toString(),
      role: 'user',
      content: userText
    })
  
    // 2. Set loading state
    isLoading.value = true
  
    try {
      // Simulate an API call to an AI service
      const responses = await $fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        body: {
            context: messages.value.map(msg => ({ role: msg.role, content: msg.content }))
        }
      });

      responses.messages.forEach((msg) => {
        messages.value.push({
          id: (Date.now() + Math.random()).toString(),
          role: msg.role,
          content: msg.content
        });
      });

      isLoading.value = false;
    } catch (error) {
      // Handle error (e.g., show a toast)
      console.error('AI request failed:', error)
      isLoading.value = false
      return
    }
    // 3. Simulate an AI network request
    /*
    setTimeout(() => {
      messages.value.push({
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Look at that! The input smoothly docked to the bottom and the layout shifted exactly like a real AI app.'
      })
      isLoading.value = false
    }, 1000)
    */
  }
  </script>