const PROJECT_IMAGE_BY_NAME: Record<string, string> = {
  acledauiclone: "/assets/images/projects/ACELEDA-UI.png",
  aceledaui: "/assets/images/projects/ACELEDA-UI.png",
  aitrader: "/assets/images/projects/AI Trader.jpg",
  derlengapp: "/assets/images/projects/Derleng App.jpg",
  ecommerceflutter: "/assets/images/projects/Ecommerce Flutter.jpg",
  fluttermovieapp: "/assets/images/projects/Flutter Movie App.jpg",
  khdrivingruleapp: "/assets/images/projects/KH Driving Rule App.jpg",
  khmerportfolio: "/assets/images/projects/Khmer Portfolio.png",
  laravelblogapi: "/assets/images/projects/Laravel Blog API.jpg",
  librarianmobile: "/assets/images/projects/Librarian Mobile.jpg",
  librarianwebadmin: "/assets/images/projects/Web Admin.jpg",
  nextgenacademycodelearning: "/assets/images/projects/NextGenAcademy CodeLearning.jpg",
  recipeadmin: "/assets/images/projects/Web Admin.jpg",
  recipeweb: "/assets/images/projects/Web Admin.jpg",
  siemreaptourapp: "/assets/images/projects/Siem Reap Tour App.jpg",
  vstudio: "/assets/images/projects/V-Studio.jpg",
  vtube: "/assets/images/projects/V-Tube.jpg",
  webadmin: "/assets/images/projects/Web Admin.jpg",
  weddingweb: "/assets/images/projects/Wedding Web.jpg",
};

function normalizeProjectKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/**
 * Resolve a project's image by matching its title against known files in
 * frontend/public/assets/images/projects/, falling back to the provided path.
 */
export function resolveProjectAssetImage(title: string, fallbackImage: string): string {
  const matched = PROJECT_IMAGE_BY_NAME[normalizeProjectKey(title)];
  return encodeURI(matched ?? fallbackImage);
}
