declare const __BUILD_VERSION__: string;
declare const __BUILD_DIRTY__: boolean;
declare const __STIMULI_VERSION__: string;

declare module "*.yaml" {
  const value: unknown;
  export default value;
}

interface Window {
  jatos?: {
    onLoad(cb: () => void): void;
    submitResultData(data: string): Promise<void>;
    endStudy(data?: string): Promise<void>;
  };
}
