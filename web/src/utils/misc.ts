export const isEnvBrowser = (): boolean => !('invokeNative' in window);

// Basic no operation function
export const noop = () => {};