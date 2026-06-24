import { Fancybox } from "@fancyapps/ui";

export const useFancybox = () => {
  const bind = (selector: string) => {
    if (import.meta.client) {
      Fancybox.bind(selector, {
        animated: true,
        dragToClose: true,
        Toolbar: {
          display: {
            left: ["infobar"],
            middle: [],
            right: ["close"],
          },
        },
      });
    }
  };

  const unbind = (selector: string) => {
    if (import.meta.client) {
      Fancybox.unbind(selector);
      Fancybox.close();
    }
  };

  return { bind, unbind };
};
