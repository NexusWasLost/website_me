import { renderProjects } from "./project_db.js";
import { setupStickers } from "./stickers.js";
import { setupRevealOnScroll } from "./reveal.js";
import { setupNavigation } from "./nav.js";
import { injectFooter } from "./footer.js";
import { smoothScroll } from "./scroll.js";

renderProjects();
setupStickers();
setupRevealOnScroll();
setupNavigation();
injectFooter();
requestAnimationFrame(smoothScroll); //butter scroll from Lenis
