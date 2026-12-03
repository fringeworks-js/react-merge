export type ClassNameValue =
  | ClassNameArray
  | string
  | ((currentResult: string) => string)
  | boolean
  | null
  | undefined;

export type ClassNameArray = Array<ClassNameValue>;
