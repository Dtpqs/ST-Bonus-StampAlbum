declare global {
  const __BSA_VERSION__: string;
  const toastr: {
    info: (msg: string, title?: string) => void;
    success: (msg: string, title?: string) => void;
    warning: (msg: string, title?: string) => void;
    error: (msg: string, title?: string) => void;
  };
  const $: (selector: unknown) => {
    ready?: (fn: () => void) => void;
    on?: (event: string, fn: () => void) => void;
  };
}

export {};
