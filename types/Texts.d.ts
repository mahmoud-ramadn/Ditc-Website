interface LocaleText {
  ar: string;
  en: string;
}

interface SectionContent {
  title: LocaleText;
  description: LocaleText;
}

interface AppContent {
  services_section: SectionContent;
  projects_section: SectionContent;
  gallery_section: SectionContent;
}

interface ApiResponse {
  data: AppContent;
}
