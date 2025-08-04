export const useAbout = async () => {
  const { data } = await useAPI<AboutResponse>("about", {
    server: false,
    lazy: true,
  });
  return { data };
};
