<template>
  <div class="relative md:px-24 overflow-hidden lg:w-[550px] max-w-full mx-auto group">
    <div
      class="lg:w-[350px] w-full aspect-square mx-auto rounded-[24px] overflow-hidden cursor-pointer relative"
      @click="openVideo"
    >
      <img
        src="/assets/images/video bg.webp"
        alt="Video thumbnail"
        class="w-full h-full object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
      />

      <div class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 transition-opacity duration-300 group-hover:bg-opacity-40">
        <div class="relative w-20 h-20">
          <img
            src="@/assets/images/play.webp"
            alt="Play video"
            class="z-20 absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 transition-transform duration-300  group-hover:scale-105"
          />
          <img
            src="@/assets/images/ring.webp"
            alt=""
            class="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-full h-full animate-pulse "
          />
        </div>
      </div>
    </div>

    <img
      src="~/assets/images/video-texture.webp"
      alt=""
      class="absolute top-10 start-6 rotate-[10deg] z-[-1] hidden lg:block opacity-70"
    />
    <img
      src="~/assets/images/video-texture.webp"
      alt=""
      class="absolute top-10 end-4 -scale-x-100 rotate-[-10deg] z-[-1] hidden lg:block opacity-70"
    />
    <ClientOnly>
      <Dialog :open="isVideoOpen" @update:open="setIsVideoOpen">
        <DialogContent
          class="lg:max-w-[1000px] w-[90%] rounded-2xl overflow-hidden border-none p-0 bg-black"
        >
          <video
            ref="videoPlayer"
            autoplay
            controls
            class="w-full h-full  rounded-2xl   border-green-400 border "
            @click.stop
          >
            <source
              :src="data.data.video_file"
              type="video/mp4"
            />
          </video>
        </DialogContent>
      </Dialog>
    </ClientOnly>
  </div>
</template>

<script setup>
const {data} = await useAbout()

const isVideoOpen = ref(false);
const videoPlayer = ref(null);

const openVideo = () => {
  isVideoOpen.value = true;
};

const setIsVideoOpen = (open) => {
  isVideoOpen.value = open;
  if (!open && videoPlayer.value) {
    videoPlayer.value.pause();
    videoPlayer.value.currentTime = 0;
  }
};
</script>
