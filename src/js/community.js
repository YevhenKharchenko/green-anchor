import Swiper from 'swiper';
import { A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/a11y';

new Swiper('.community-stats', {
  modules: [A11y, Keyboard],
  slidesPerView: 'auto',
  spaceBetween: 16,
  speed: 500,
  grabCursor: true,
  watchOverflow: true,
  keyboard: { enabled: true },
  breakpoints: {
    1440: {
      slidesPerView: 4,
      spaceBetween: 32,
      allowTouchMove: false,
      grabCursor: false,
    },
  },
});
