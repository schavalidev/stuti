/* No text is built into the app; stuti-corpus.ts fetches them. These keep the
   names the screens call. Written by tools/codemod/fix-no-bundled-texts.mjs. */
export const bundledHas = (_h: any) => false;
export const loadFor = (_h: any): Promise<void> => Promise.resolve();
export const loadAllBundled = (): Promise<void> => Promise.resolve();
export function installBundled() {}
export function useBundledText(_h: any) { return 0; }
export function useBundledTick() { return 0; }
