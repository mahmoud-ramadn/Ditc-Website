<template>
  <div class="pt-14 md:pt-28">
    <div class="container relative pb-14">
      <img
        src="~/assets/images/title/similar-projects.svg"
        alt="similar projects title"
        class="w-max max-w-full mx-auto"
        height="46"
        width="242"
      />

      <swiper-wrapper
        class="mt-14"
        :items="[{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }]"
        :options="swiperOptions"
      >
        <!-- <project-card /> -->
        <div class="relative rounded-2xl overflow-hidden shadow-md group">
          <img
            src="/assets/images/project-image.png"
            alt=""
            class="w-full aspect-square"
          />

          <nuxt-link
            to="`/project/1`"
            class="bg-green-400/80 absolute top-0 start-0 w-full h-full flex flex-col items-start justify-end gap-y-2 py-6 px-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:text-white"
          >
            <h3 class="text-lg md:text-xl font-bold">تطبيق تضمين</h3>
            <p class="flex items-center gap-x-2">
              عرض تفاصيل المشروع
              <svg-icon name="arrow-left-o" class="w-4 h-3 fill-white" />
            </p>
          </nuxt-link>
        </div>
      </swiper-wrapper>

      <img
        src="~/assets/images/textures/rectangle-small.webp"
        alt=""
        role="presentation"
        class="absolute start-0 -bottom-6 z-[-1] bg-cover"
      />

      <img
        src="~/assets/images/textures/rectangle-big.webp"
        alt=""
        role="presentation"
        class="absolute end-0 -top-24 z-[-1] bg-cover"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
const swiperOptions = {
  autoPlay: false,
  breakpoints: {
    1200: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
    991: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    767: {
      slidesPerView: 2.5,
      spaceBetween: 15,
    },
    0: {
      slidesPerView: 1.2,
      spaceBetween: 15,
    },
  },
};
</script>
