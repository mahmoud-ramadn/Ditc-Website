<template>
  <div class="py-14 lg:pt-20 relative">
    <div class="container flex flex-col gap-y-4 items-center text-center">
      <img
        src="~/assets/images/title/clients-feedback.svg"
        alt="rowad title"
        class="w-max max-w-full"
        height="46"
        width="242"
      />
      <p class="lg:w-1/2">
        آراء عملائنا هي انعكاس حقيقي لجودة خدماتنا. نستمع إليهم ونعمل على تجاوز
        توقعاتهم، لتكون تجاربهم مصدر إلهام لنا لتحقيق المزيد من النجاح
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

    <div class="feedback-content py-10">
      <swiper-wrapper
        :items="[{id: 1}, {id: 2}, {id: 3}, {id: 4}, {id: 5}]"
        :options="swiperOptions"
      >
        <client-card />
      </swiper-wrapper>
    </div>

    <img
      src="~/assets/images/textures/line.png"
      alt=""
      role="presentation"
      class="absolute start-1/2 translate-x-1/2 -top-10 z-[-1] h-28"
    />

    <div
      class="bg-blur w-[600px] h-[600px] rounded-full bg-white/5 absolute bottom-0 start-0 z-[-1]"
    ></div>
  </div>
</template>

<script lang="ts" setup>
const swiperOptions = {
  //   autoPlay: true,
  breakpoints: {
    1200: {
      slidesPerView: 3.5,
      spaceBetween: 20,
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

<style lang="postcss" scoped>
.feedback-content {
  background: linear-gradient(
    135deg,
    rgba(0, 60, 88, 0.7),
    rgba(2, 93, 116, 0.7)
  );
}

.bg-blur {
  filter: blur(50px);
}
</style>
