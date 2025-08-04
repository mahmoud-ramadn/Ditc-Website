<!-- eslint-disable vue/first-attribute-linebreak -->
<template>
  <div class="container pt-20 lg:pt-32 relative">
    <div class="flex flex-col gap-y-4 items-center text-center">
      <img
        src="~/assets/images/title/services.svg"
        alt="rowad title"
        class="w-max max-w-full"
        height="46"
        width="242"
      />
      <div
        class="lg:w-1/2"
        v-html="TextsSections?.data.services_section.description.ar"
      ></div>
    </div>

    <div class="pt-14 lg:pt-20 relative">
      <img
        src="~/assets/images/textures/rectangle-small.webp"
        alt=""
        role="presentation"
        class="absolute start-20 top-0 z-[-1] bg-cover"
      />

      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute start-6 -top-1/2 z-[-1] bg-cover opacity-50"
      />

      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute end-6 -top-1/2 z-[-1] bg-cover opacity-50"
      />

      <div class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <nuxt-link
          v-for="(service, index) in data?.data"
          :key="index"
          :to="`new/${service.id}`"
          class="flex items-center justify-center cursor-pointer gap-x-3 py-6 px-6 md:px-10 rounded-xl border border-green-400/50 bg-white/20 text-lg font-medium"
        >
          <img
            :src="service.image"
            :alt="service.title.ar"
            class="w-8 h-8 object-contain"
            width="32"
            loading="lazy"
            height="32"
          />
          {{ service.title.ar }}
        </nuxt-link>
      </div>
    </div>

    <img
      src="~/assets/images/textures/line.png"
      alt=""
      role="presentation"
      class="absolute start-1/2 translate-x-1/2 -top-1/4 z-[-1] bg-cover"
    />
  </div>
</template>

<script setup lang="ts">
const { TextsSections } = useTextsState();
const { data } = await useServices();
</script>
