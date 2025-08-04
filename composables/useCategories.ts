export const useCategories = async () => {
  const { data } = await useAPI<{ data: Category[] }>("categories", {
      server: true,
      lazy: true,
    });
  return { data };
};
