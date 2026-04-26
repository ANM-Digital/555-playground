export type ExecutionContext = {
  iframe: HTMLIFrameElement;
  files: Record<string, string>;
  entry: string;
};

export type LanguageHandler = {
  extensions: string[];
  run: (ctx: ExecutionContext) => Promise<void>;
};