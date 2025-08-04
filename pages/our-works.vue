<!-- eslint-disable vue/attribute-hyphenation -->
<template>
  <div class="md:h-[80vh]">
    <div class="works-hero relative bg-white/10 py-16 md:py-20">
      <div
        class="bg-blur w-full h-3/4 rounded-b-full bg-green-400/10 absolute top-0 start-0 z-[-1]"
      ></div>

      <div class="container relative flex flex-col items-center gap-y-4">
        <h2 class="text-xl md:text-2xl font-bold">
          أعمالنا إبداع يلبي احتياجاتك
        </h2>
        <p class="lg:w-2/3 mx-auto text-center text-sm md:text-base">
          نفتخر بتقديم تطبيقات ومواقع إلكترونية مصممة بعناية لتلبية تطلعات
          عملائنا. أعمالنا تعكس شغفنا بالإبداع والتزامنا بتوفير حلول مبتكرة تسهم
          في نجاح الأعمال الرقمية
        </p>

        <img
          src="~/assets/images/textures/rectangle-small.webp"
          alt=""
          role="presentation"
          class="absolute start-10 top-1/3 z-[-1] bg-cover"
        />

        <img
          src="~/assets/images/textures/rectangle-big.webp"
          alt=""
          role="presentation"
          class="absolute end-0 -top-6 z-[-1] bg-cover"
        />
      </div>
    </div>

    <div class="relative py-3 bg-green-400/40">
      <div class="container flex items-center justify-center gap-y-1 flex-wrap">
        <button
          v-for="category in categories"
          :key="category.id"
          :class="{
            'text-green-400': activeCategoryId === category.id,
            'text-white': activeCategoryId !== category.id,
          }"
          class="relative px-5 py-1 text-sm md:text-base font-medium transition-colors duration-200"
          @click="selectCategory(category.id)"
        >
          <svg-icon
            v-if="activeCategoryId === category.id"
            name="arrow-left"
            class="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-0 fill-green-400"
          />
          {{ category.name.ar }}
        </button>
      </div>
    </div>
    <div class="relative">
      <div
        class="container grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-14 md:py-20"
      >
        <template v-if="pending">
          <div
            v-for="n in 8"
            :key="n"
            class="relative rounded-2xl overflow-hidden bg-green-400/25 shadow-md"
          >
            <div
              class="w-full aspect-square bg-gray-400/50 animate-pulse"
            ></div>
            <div
              class="absolute top-0 start-0 w-full h-full flex flex-col items-start justify-end gap-y-2 py-6 px-4"
            >
              <div class="h-6 w-3/4 bg-gray-300/50 rounded animate-pulse"></div>
              <div class="flex items-center gap-x-2 mt-2">
                <div
                  class="h-4 w-32 bg-gray-300/50 rounded animate-pulse"
                ></div>
                <div class="w-4 h-3 bg-gray-300/50 rounded animate-pulse"></div>
              </div>
            </div>
          </div>
        </template>
        <template v-else>
          <ProjectCard
            v-for="project in Gallayerdata"
            :key="project.id"
            :Project="project"
          />
        </template>
        <div
          v-if="!Gallayerdata?.length"
          class="col-span-full text-center py-10 text-white font-bold text-2xl"
        >
          لا توجد مشاريع متاحة لهذه الفئة
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { data: categoriesResponse } = await useCategories();

const activeCategoryId = ref<number | null>(null);
const initialLoad = ref(true);

watchEffect(() => {
  if (categoriesResponse.value?.data?.length && initialLoad.value) {
    activeCategoryId.value = categoriesResponse.value.data[0].id;
    initialLoad.value = false;
  }
});

const filter = computed(() => ({
  category_id: activeCategoryId.value ?? undefined,
}));

const {
  data: projectsData,
  refresh: refreshProjects,
  pending,
} = await useGallery(filter);

const selectCategory = async (categoryId: number) => {
  activeCategoryId.value = categoryId;
  await refreshProjects();
};
const categories = computed(() => categoriesResponse.value?.data || []);

const Gallayerdata = computed(() => {
  return projectsData.value?.data;
});
</script>

<style lang="postcss" scoped>
.bg-blur {
  filter: blur(50px);
}

button {
  transition: all 0.3s ease;
}

button:hover {
  transform: translateY(-2px);
}
</style>
