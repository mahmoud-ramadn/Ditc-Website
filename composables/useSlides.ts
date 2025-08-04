export const useSlides = async () => {
  const { data } = await useAPI<{ data: SlideItem[] }>("slides", {
    server: false,
    lazy: true,
  });
  return { data };
};
