<!-- eslint-disable vue/no-parsing-error -->
<script setup lang="ts">
const { data } = await useFaqs();
</script>

<template>
  <div class="container px-4 sm:px-6 lg:px-8 py-16 md:min-h-[70vh]">
    <div class="flex justify-center items-center gap-4 text-center mb-12">
      <h1
        class="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-sky-400 via-green-400 to-emerald-500 bg-clip-text text-transparent"
      >
        الأسئلة الشائعة
      </h1>
      <img
        src="/assets/images/MainSections-icon.webp"
        alt="icons-sections"
      />
    </div>

    <ClientOnly>
      <div class="max-w-3xl mx-auto mb-24 space-y-4">
        <Accordion type="single" collapsible class="space-y-4">
          <AccordionItem
            v-for="item in data?.data"
            :key="item.id"
            :value="item.id.toString()"
            class="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <AccordionTrigger
              class="p-5 bg-gray-50 dark:bg-gray-800/40 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors text-lg font-semibold text-gray-900 dark:text-white"
            >
              {{ item?.question }}
            </AccordionTrigger>
            <AccordionContent
              class="bg-white dark:bg-gray-900  text-gray-600 dark:text-green-400 p-5 text-base sm:text-lg font-normal leading-relaxed"
            >
              {{ item?.answer }}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </ClientOnly>
  </div>
</template>
