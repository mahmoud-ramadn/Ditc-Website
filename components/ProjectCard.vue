<template>
  <div class="relative rounded-2xl overflow-hidden   bg-green-400 shadow-md   group">
    <img
      :src="props.Project.images[0].url"
      alt=""
      class="w-full aspect-square    "
    />

    <nuxt-link
      :to="`/project/${props.Project.id}`"
      class="bg-green-400/30 absolute top-0 start-0 w-full h-full flex flex-col items-start justify-end gap-y-2 py-6 px-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:text-white"
    >
      <h3 class="text-lg md:text-xl font-bold">{{ props.Project.title.ar }}</h3>
      <p class="flex items-center gap-x-2">
        عرض تفاصيل المشروع
        <svg-icon name="arrow-left-o" class="w-4 h-3 fill-white" />
      </p>
    </nuxt-link>
  </div>
</template>

<script setup lang="ts">
interface Props {
// eslint-disable-next-line vue/prop-name-casing
Project: Project;
}
const props = defineProps<Props>();
</script>
