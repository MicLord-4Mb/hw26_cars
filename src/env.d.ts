declare namespace NodeJS {
  interface ProcessEnv {
    DATA_SOURCE?: string;
    API_URL?: string;
  }
}

declare var process: {
  env: NodeJS.ProcessEnv;
};
