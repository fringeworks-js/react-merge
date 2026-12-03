export type HandlerValue =
  HandlerArray | HandlerFunction | boolean | null | undefined;

export type HandlerArray = Array<HandlerValue>;

/**
 * ハンドラー\
 * 引数の型を問わずにまとめられるよう、引数は any にしている
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type HandlerFunction = (...args: any[]) => unknown;
