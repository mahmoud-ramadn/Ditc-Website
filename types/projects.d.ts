type TranslatedText = {
  ar?: string;
  en?: string;
};

type ProjectImage = {
  id?: number;
  url?: string;
};

type Category = {
  id?: number;
  image?: string;
  title?: TranslatedText;
};

type ProjectItem = {
  id?: number;
  category_id?: number;
  category?: Category;
  title?: TranslatedText;
  description?: TranslatedText;
  provided_services?: TranslatedText;
  client_name?: string;
  client_testimony?: string;
  cover?: string;
  logo?: string;
  date?: string;
  images?: ProjectImage[];
};

type ProjectsResponse = {
  status?: number;
  message?: string;
  data?: ProjectItem[];
};
