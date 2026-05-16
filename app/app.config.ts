export default defineAppConfig({
  ui: {
    button: {
      slots: {
        base: [
          "rounded-md font-medium inline-flex items-center cursor-pointer disabled:cursor-not-allowed aria-disabled:cursor-not-allowed disabled:opacity-75 aria-disabled:opacity-75 courser-pointer",
          "transition-colors",
        ],
        label: "truncate",
        leadingIcon: "shrink-0",
        leadingAvatar: "shrink-0",
        leadingAvatarSize: "",
        trailingIcon: "shrink-0",
      },
      compoundVariants: [
        {
          color: "primary",
          variant: "solid",
          class:
            "text-white bg-primary hover:bg-primary/75 active:bg-primary/75 disabled:bg-primary aria-disabled:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        },
        {
          color: "primary",
          variant: "outline",
          class:
            "ring ring-inset ring-primary/50 text-primary hover:bg-primary/10 active:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        },
        {
          color: "primary",
          variant: "soft",
          class:
            "text-primary bg-primary/10 hover:bg-primary/15 active:bg-primary/15 focus:outline-none focus-visible:bg-primary/15 disabled:bg-primary/10 aria-disabled:bg-primary/10",
        },
        {
          color: "primary",
          variant: "subtle",
          class:
            "text-primary ring ring-inset ring-primary/25 bg-primary/10 hover:bg-primary/15 active:bg-primary/15 disabled:bg-primary/10 aria-disabled:bg-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        },
        {
          color: "primary",
          variant: "ghost",
          class:
            "text-primary hover:bg-primary/10 active:bg-primary/10 focus:outline-none focus-visible:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent",
        },
        {
          color: "primary",
          variant: "link",
          class:
            "text-primary hover:text-primary/75 active:text-primary/75 disabled:text-primary aria-disabled:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
        },
        {
          color: "neutral",
          variant: "solid",
          class:
            "text-inverted bg-inverted hover:bg-inverted/90 active:bg-inverted/90 disabled:bg-inverted aria-disabled:bg-inverted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverted",
        },
        {
          color: "neutral",
          variant: "outline",
          class:
            "text-dark-main bg-white border border-gray-300 hover:bg-neutral-100 active:bg-neutral-200 disabled:bg-gray-500 aria-disabled:bg-white focus:outline-none ring-0 focus-visible:ring-0",
        },
        {
          color: "neutral",
          variant: "soft",
          class:
            "text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 focus:outline-none focus-visible:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated",
        },
        {
          color: "neutral",
          variant: "subtle",
          class:
            "ring ring-inset ring-accented text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-inverted",
        },
        {
          color: "neutral",
          variant: "ghost",
          class:
            "text-default hover:bg-transparent active:transparent focus:outline-none focus-visible:bg-elevated hover:disabled:bg-transparent dark:hover:disabled:bg-transparent hover:aria-disabled:bg-transparent dark:hover:aria-disabled:bg-transparent",
        },
        {
          color: "neutral",
          variant: "link",
          class:
            "text-muted hover:text-default active:text-default disabled:text-muted aria-disabled:text-muted focus:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-inverted",
        },
        {
          size: "xs",
          square: true,
          class: "p-1",
        },
        {
          size: "sm",
          square: true,
          class: "p-1.5",
        },
        {
          size: "md",
          square: true,
          class: "p-1.5",
        },
        {
          size: "lg",
          square: true,
          class: "p-2",
        },
        {
          size: "xl",
          square: true,
          class: "p-2",
        },
        {
          loading: true,
          leading: true,
          class: {
            leadingIcon: "animate-spin",
          },
        },
        {
          loading: true,
          leading: false,
          trailing: true,
          class: {
            trailingIcon: "animate-spin",
          },
        },
      ],
      defaultVariants: {
        color: "primary",
        variant: "solid",
        size: "md",
      },
    },
    slideover: {
      slots: {
        overlay: "fixed inset-0 bg-elevated/75",
        content:
          "fixed bg-default divide-y divide-default sm:ring ring-default sm:shadow-lg flex flex-col focus:outline-none",
        header:
          "flex items-center gap-1.5 p-3 sm:px-6 min-h-(--ui-header-height)",
        wrapper: "",
        body: "flex-1 overflow-y-auto p-4 sm:p-6",
        footer: "flex items-center gap-1.5 p-3 sm:px-6",
        title: "text-highlighted font-semibold",
        description: "mt-1 text-muted text-sm",
        close: "absolute top-4 end-4",
      },
      variants: {
        side: {
          top: {
            content: "",
          },
          right: {
            content: "max-w-md",
          },
          bottom: {
            content: "",
          },
          left: {
            content: "max-w-md",
          },
        },
        inset: {
          true: {
            content: "rounded-lg",
          },
        },
        transition: {
          true: {
            overlay:
              "data-[state=open]:animate-[fade-in_200ms_ease-out] data-[state=closed]:animate-[fade-out_200ms_ease-in]",
          },
        },
      },
      compoundVariants: [
        {
          side: "top",
          inset: true,
          class: {
            content: "max-h-[calc(100%-2rem)] inset-x-4 top-4",
          },
        },
        {
          side: "top",
          inset: false,
          class: {
            content: "max-h-full inset-x-0 top-0",
          },
        },
        {
          side: "right",
          inset: true,
          class: {
            content: "w-[calc(100%-2rem)] inset-y-4 right-4",
          },
        },
        {
          side: "right",
          inset: false,
          class: {
            content: "w-full inset-y-0 right-0",
          },
        },
        {
          side: "bottom",
          inset: true,
          class: {
            content: "max-h-[calc(100%-2rem)] inset-x-4 bottom-4",
          },
        },
        {
          side: "bottom",
          inset: false,
          class: {
            content: "max-h-full inset-x-0 bottom-0",
          },
        },
        {
          side: "left",
          inset: true,
          class: {
            content: "w-[calc(100%-2rem)] inset-y-4 left-4",
          },
        },
        {
          side: "left",
          inset: false,
          class: {
            content: "w-full inset-y-0 left-0",
          },
        },
        {
          transition: true,
          side: "top",
          class: {
            content:
              "data-[state=open]:animate-[slide-in-from-top_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-top_200ms_ease-in-out]",
          },
        },
        {
          transition: true,
          side: "right",
          class: {
            content:
              "data-[state=open]:animate-[slide-in-from-right_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-right_200ms_ease-in-out]",
          },
        },
        {
          transition: true,
          side: "bottom",
          class: {
            content:
              "data-[state=open]:animate-[slide-in-from-bottom_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-bottom_200ms_ease-in-out]",
          },
        },
        {
          transition: true,
          side: "left",
          class: {
            content:
              "data-[state=open]:animate-[slide-in-from-left_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-left_200ms_ease-in-out]",
          },
        },
      ],
    },
  },
});
