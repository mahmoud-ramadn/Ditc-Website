export const useProjectDetails = async (id: string) => {
  const { data } = await useAPI<{ data: ProjectData }>(`projects/${id}`, {
    server: false,
    lazy: true,
  });
  return { data };
};
