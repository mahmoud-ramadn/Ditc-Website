export const useServices = async () => {
  const { data } = await useAPI<{ data: TServices[] }>("services", {
    server: false,
    lazy: true,
  });
  return { data };
};
