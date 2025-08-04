export const useGallery = (filter: { category_id?: number }) => {
  const { data, status, refresh, pending} = useAPI<ProjectsResponse>("/projects", {
    server: true,
    lazy: true,
    query: filter,
  });
  return { data, status, refresh, pending };
};
