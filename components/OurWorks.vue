// eslint-disable-next-line vue/attribute-hyphenation
<template>
  <div class="py-14 lg:pt-20 relative">
    <div class="container flex flex-col gap-y-4 items-center text-center">
      <img
        src="~/assets/images/title/our-works.svg"
        alt="rowad title"
        class="w-max max-w-full"
        height="46"
        width="242"
      />
      <div
        class="lg:w-1/2"
        v-html="TextsSections?.data.projects_section.description.ar"
      ></div>
    </div>

    <div class="container relative pt-14 lg:pt-20">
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

    <swiper-wrapper :items="data?.data ?? []" :options="swiperOptions">
      <template #default="{ item }">
        <nuxt-link
          :key="item?.id"
          :to="`project/${item.id}`"
          class="bg-white/20 rounded-2xl hover:bg-green-400/20 hover:transition-color hover:duration-300 p-4 flex flex-col md:flex-row md:items-center gap-x-6 gap-y-5"
        >
          <div class="w-36 h-36 rounded-2xl overflow-hidden shrink-0">
            <img
              :src="item.image"
              alt="our works"
              class="w-full aspect-square object-fill"
            />
          </div>

          <div>
            <h3 class="text-lg md:text-xl font-bold text-green-400">
              {{ item.title.ar }}
            </h3>
            <p class="mt-3 text-sm text-white line-clamp-2">
              {{ item.description.ar }}
            </p>

            <div class="flex gap-2 flex-wrap mt-3">
              <a
                href="#"
                class="w-10 h-10 rounded-xl bg-white/30 text-white flex items-center justify-center"
              >
                <svg-icon name="apple" class="w-5 h-5 fill-white" />
              </a>
              <a
                href="#"
                class="w-10 h-10 rounded-xl bg-white/30 flex items-center justify-center"
              >
                <svg-icon name="google-play" class="w-5 h-5 fill-white" />
              </a>
              <button
                type="button"
                class="w-10 h-10 rounded-xl bg-white/30 flex items-center justify-center"
              >
                <svg-icon name="copy" class="w-5 h-5 fill-white" />
              </button>
              <a
                href="#"
                class="w-10 h-10 rounded-xl bg-white/30 flex items-center justify-center"
              >
                <svg-icon name="figma" class="w-5 h-5 fill-white" />
              </a>
            </div>
          </div>
        </nuxt-link>
      </template>
    </swiper-wrapper>

    <nuxt-link
      to="/our-works"
      class="btn lg:w-[340px] w-max block mx-auto mt-10"
    >
      تصفح جميع الأعمال
    </nuxt-link>

    <img
      src="~/assets/images/textures/line.png"
      alt=""
      role="presentation"
      class="absolute start-1/2 translate-x-1/2 -top-1/4 z-[-1] h-28"
    />

    <img
      src="~/assets/images/textures/rectangle-small.webp"
      alt=""
      role="presentation"
      class="absolute end-1/4 top-0 z-[-1] bg-contain"
    />
  </div>
</template>

<script lang="ts" setup>
const { data } = await useProjects();

const { TextsSections } = useTextsState();

const swiperOptions = {
  loop: true,
  autoPlay: true,
  breakpoints: {
    1700: {
      slidesPerView: 2.5,
      centeredSlides: true,
      spaceBetween: 30,
    },
    1200: {
      slidesPerView: 2,
      centeredSlides: true,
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
  pagination: true,
};
</script>
