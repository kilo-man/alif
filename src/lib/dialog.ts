// Native <dialog> helpers: plain DOM calls inside event handlers, no React hooks.
const find = (id: string) => document.getElementById(id) as HTMLDialogElement | null;
export const openDialog = (id: string) => find(id)?.showModal();
export const closeDialog = (id: string) => find(id)?.close();
