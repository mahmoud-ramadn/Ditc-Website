type AboutResponse = {
  status: number;
  message: string;
  data: {
    id: number;
    profile_file: string;
    video: string;
    images: {
      url: string;
    }[];
    description: {
      ar: string;
      en: string;
    };
  };
};
