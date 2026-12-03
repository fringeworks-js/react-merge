import mergeValue from '../mergeValue';
import { handlerStrategy } from './_params';
import type { HandlerFunction, HandlerValue } from './types';

/**
 * ハンドラーのマージを行う関数
 * @param handlerList
 * @returns 渡したハンドラーを順に呼び出す関数。ハンドラーが無ければ undefined
 */
export default function mergeHandler(
  ...handlerList: HandlerValue[]
): HandlerFunction | undefined {
  return mergeValue<HandlerValue, HandlerFunction>(
    handlerList,
    handlerStrategy,
  );
}
