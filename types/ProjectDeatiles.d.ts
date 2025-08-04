interface LocalizedText {
  ar: string;
  en: string;
}

interface ProjectImage {
  id: number;
  url: string;
}

interface ProjectCategory {
  id: number;
  image: string;
  name: LocalizedText;
}

interface ProjectData {
  id: number;
  category_id: number;
  title: LocalizedText;
  description: LocalizedText;
  logo: string;
  cover: string;
  date: string;
  client_name: string | null;
  client_testimony: string | null;
  provided_services: LocalizedText;
}

type Project = {
  id: number;
  category_id: number;
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  provided_services: {
    ar: string;
    en: string;
  };
  client_name: string;
  client_testimony: string;
  date: string;
  cover: string;
  logo: string;
  images: {
    id: number;
    url: string;
  }[];
  category: {
    id: number;
    image: string;
    name: {
      ar: string;
      en: string;
    };
  };
};

type ProjectsResponse = {
  status: number;
  message: string;
  data: Project[];
};
