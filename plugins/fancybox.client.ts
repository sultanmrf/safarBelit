import { Fancybox } from "@fancyapps/ui";

export default defineNuxtPlugin(() => {
  Fancybox.defaults.animated = true;
  Fancybox.defaults.dragToClose = false;

  return {
    provide: {
      fancybox: Fancybox,
    },
  };
});
