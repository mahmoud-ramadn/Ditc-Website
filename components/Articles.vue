<template>
  <div class="py-14 lg:pt-20 relative overflow-y-hidden">
    <div class="container flex flex-col gap-y-4 items-center text-center">
      <img
        src="~/assets/images/title/articles.svg"
        alt="rowad title"
        class="w-max max-w-full"
        height="46"
        width="242"
      />
      <p class="lg:w-1/2">
        استكشف مقالاتنا لتبقى على اطلاع بآخر التوجهات والأفكار في مجال
        التكنولوجيا والتحول الرقمي، حيث نشارك رؤى ونصائح تساعدكم على تحقيق
        النجاح في عالم الأعمال الرقمية
      </p>
    </div>

    <div class="container relative pt-14 lg:pt-20 ">
      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute end-6 -top-2/3 z-[-1] opacity-50 h-20"
      />
    </div>

    <div class="container">
      <swiper-wrapper
        :items="[{id: 1}, {id: 2}, {id: 3}, {id: 4}, {id: 5}]"
        :options="swiperOptions"
      >
        <div>
          <img
            src="~/assets/images/article-t.png"
            alt="article"
            class="w-full aspect-[3/2] object-fill rounded-2xl"
          />

          <div class="py-4">
            <p class="flex items-center gap-x-4 gap-y-2 flex-wrap text-xs">
              Abdelrahman Zaki
              <span class="font-medium">20 نوفمبر 2022</span>
            </p>
            <h4 class="font-bold md:text-lg mt-4">
              دور الذكاء الاصطناعي في تحسين تجربة العملاء وكيف تستفيد الشركات
              منه
            </h4>
          </div>
        </div>
      </swiper-wrapper>
    </div>

    <div class="container relative pt-14 lg:pt-20 relative">
      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute end-[10%] top-1/3 z-[-1] opacity-50 h-20"
      />

      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute start-1/2 top-1/4 z-[-1] opacity-50 h-20"
      />

      <img
        src="~/assets/images/textures/line.png"
        alt=""
        role="presentation"
        class="absolute start-[10%] top-2/3 z-[-1] opacity-50 h-20"
      />

      <img
        src="~/assets/images/textures/rectangle-small.webp"
        alt=""
        role="presentation"
        class="absolute end-0 top-0 z-[-1] bg-contain"
      />
    </div>

    <img
      src="~/assets/images/textures/line.png"
      alt=""
      role="presentation"
      class="absolute start-1/2 translate-x-1/2 top-0 z-[-1] h-20"
    />

    <img
      src="~/assets/images/textures/hero-bottom.webp"
      alt=""
      role="presentation"
      class="absolute start-0 top-0 z-[-1] bg-contain opacity-50 -scale-y-100"
    />
  </div>
</template>

<script lang="ts" setup>
const swiperOptions = {
  autoPlay: false,
  breakpoints: {
    1200: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    991: {
      slidesPerView: 2.5,
      spaceBetween: 20,
    },
    0: {
      slidesPerView: 1.2,
      spaceBetween: 15,
    },
  },
};
</script>
