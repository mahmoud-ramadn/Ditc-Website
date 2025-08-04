<template>
  <div>
    <nuxt-layout>
      <NuxtLoadingIndicator class="bg-gradient-to-t from-white via-sky-400 to-green-400" :height="5" width="100%" />
      <nuxt-page />
    </nuxt-layout>
  </div>
</template>

<script setup>
 await useTexts();
 useHead({
  htmlAttrs: () => ({
    dir: "rtl",
    lang: "ar",
  }),
  meta: [
    {property: "og:title", content: "DITC"},
    {property: "og:description", content: "DITC"},
    {property: "og:image", content: "/og-image.png"},
  ],
});
</script>
