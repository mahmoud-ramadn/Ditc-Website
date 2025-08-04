<template>
  <div class="container overflow-hidden">
    <div class="flex flex-col gap-y-4 items-center text-center">
      <img
        src="~/assets/images/title/rowad.svg"
        alt="rowad title"
        class="w-max max-w-full"
        height="46"
        width="242"
      />
      <p class="lg:w-1/2">
        نقدم حلول برمجية مبتكرة ترتكز على فهم عميق لاحتياجات عملائنا ونلتزم
        بمعايير جودة صارمة
      </p>
    </div>

    <div class="grid lg:grid-cols-2 gap-6 mt-14 md:mt-20">
      <div class="relative flex flex-col gap-y-6 py-10 lg:py-20 lg:w-[560px]">
        <p
          v-for="i in data?.data"
          :key="i?.id"
          class="flex items-center gap-x-3 text-sm"
        >
          <svg-icon name="checked" class="w-6 h-6 shrink-0" />
          {{ i.description.ar }}
        </p>

        <img
          src="~/assets/images/textures/rowad-start.webp"
          alt=""
          role="presentation"
          class="absolute start-1/2 translate-x-1/2 bottom-0 z-[-1] bg-cover w-max"
        />
      </div>
      <div>
        <about-us-video />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { data } = await useSlides();
</script>
