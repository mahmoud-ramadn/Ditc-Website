<template>
  <div class="py-14 lg:pt-20 relative">
    <div class="container flex flex-col gap-y-4 items-center text-center">
      <img
        src="~/assets/images/title/clients.svg"
        alt="rowad title"
        class="w-max max-w-full"
        height="46"
        width="242"
      />
      <p class="lg:w-1/2">
        آراء عملائنا شهادة على التزامنا بالجودة والابتكار، نفخر بتقديم تجارب
        مميزة تترك انطباعاً إيجابياً وتحقق نتائج ملموسة
      </p>
    </div>

    <div class="container relative pt-14 lg:pt-20 relative">
      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute start-6 -top-2/3 z-[-1] opacity-50 h-24"
      />

      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute end-6 -top-2/3 z-[-1] opacity-50 h-24"
      />
    </div>

    <swiper-wrapper
      :items="[{id: 1}, {id: 2}, {id: 3}, {id: 4}, {id: 5}]"
      :options="swiperOptions"
    >
      <client-card />
    </swiper-wrapper>

    <img
      src="~/assets/images/textures/line.png"
      alt=""
      role="presentation"
      class="absolute start-1/2 translate-x-1/2 -top-10 z-[-1] h-28"
    />

    <img
      src="~/assets/images/textures/hero-bottom.webp"
      alt=""
      role="presentation"
      class="absolute end-[16%] -top-1/4 z-[-1] bg-contain opacity-50"
    />
  </div>
</template>

<script lang="ts" setup>
const swiperOptions = {
    // autoPlay: true,
  breakpoints: {
    1200: {
      slidesPerView: 3.5,
      spaceBetween: 30,
    },
    991: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    0: {
      slidesPerView: 1.2,
      spaceBetween: 15,
    },
  },
};
</script>
