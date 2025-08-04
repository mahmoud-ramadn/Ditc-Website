export const useFaqs = async () => {
  const { data } = await useAPI<{ data: FAQItem[] }>("faqs", {
    server: true,
    lazy: true,
  });
  return { data };
};
