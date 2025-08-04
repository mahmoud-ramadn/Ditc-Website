export const useProjects = async () => {
  const { data } = await useAPI<ProjectsResponse>("projects", {
    server: false,
    lazy: true,
  });
  return { data };
};
