<template>
  <div class="overflow-x-hidden">
    <div class="relative">
      <div class="relative container pb-20">
        <div
          class="hero bg-white/10 p-6 rounded-2xl mt-10 flex flex-col lg:flex-row items-start lg:items-center gap-6"
        >
          <div class="w-[323px] max-w-full aspect-square shrink-0">
            <img
              src="~/assets/images/project-image.png"
              alt=""
              class="w-full h-full"
            />
          </div>

          <div>
            <h2 class="text-2xl md:text-3xl">{{ data?.data?.title.ar }}</h2>
            <p class="mt-4 md:text-lg">
              {{ data?.data?.description.ar }}
            </p>

            <div class="flex flex-wrap gap-2 mt-5">
              <a
                href="#"
                target="_blank"
                class="font-medium flex items-center bg-white/50 gap-x-4 rounded-2xl py-4 px-6 hover:text-white"
              >
                <svg-icon name="apple" class="w-6 h-6 fill-white" />
                رابط التطبيق علي جوجل بلاي
              </a>
              <a
                href="#"
                target="_blank"
                class="font-medium flex items-center bg-white/50 gap-x-4 rounded-2xl py-4 px-6 hover:text-white"
              >
                <svg-icon name="google-play" class="w-6 h-6 fill-white" />
                رابط التطبيق علي ابل ستور
              </a>
              <a
                href="#"
                target="_blank"
                class="font-medium flex items-center bg-white/50 gap-x-4 rounded-2xl py-4 px-6 hover:text-white"
              >
                <svg-icon name="figma" class="w-6 h-6 fill-white" />
                رابط تصميم الواجهات
              </a>
              <a
                href="#"
                target="_blank"
                class="font-medium flex items-center bg-white/50 gap-x-4 rounded-2xl py-4 px-6 hover:text-white"
              >
                <svg-icon name="copy" class="w-6 h-6 fill-white" />
                رابط الموقع
              </a>
            </div>
          </div>

          <img
            src="~/assets/images/textures/rectangle-small.webp"
            alt=""
            role="presentation"
            class="absolute start-10 bottom-0 z-[-1] bg-cover"
          />

          <div
            class="w-32 h-32 rounded-2xl bg-white/5 absolute -top-10 end-0 z-[-1]"
          ></div>
        </div>
      </div>
    </div>
    <clients-feedback />
  </div>
</template>

<script setup lang="ts">
const { slug } = useRoute().params as { slug: string };
const { data } = await useProjectDetails(slug);
</script>

<style lang="postcss" scoped>
.hero {
  background: linear-gradient(
    135deg,
    rgba(0, 60, 88, 0.8),
    rgba(2, 93, 116, 0.85)
  );
}
</style>
