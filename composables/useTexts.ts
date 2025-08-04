export const useTextsState = () => {
  const TextsSections = useState<ApiResponse | null>("TextsState", () => null);
  const setTextsSections = (data: any) => {
    TextsSections.value = data;
  };
  return { setTextsSections, TextsSections };
};

export const useTexts = () => {
  const { setTextsSections } = useTextsState();

  return useAsyncData("texts", async () => {
    const { data } = await useAPI<ApiResponse>("texts", {
      server: true,
      lazy: true,
    });
    if (data.value) {
      setTextsSections(data.value);
    }
    return data.value;
  });
};
