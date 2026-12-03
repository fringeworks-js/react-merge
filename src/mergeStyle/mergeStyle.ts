import type { CSSProperties } from 'react';
import mergeValue from '../mergeValue';
import { styleInitialValue, styleStrategy } from './_params';
import type { StyleValue } from './types';

/**
 * スタイルのマージを行う関数
 * @param styleList
 * @returns
 */
export default function mergeStyle(...styleList: StyleValue[]): CSSProperties {
  return mergeValue<StyleValue, CSSProperties>(styleList, styleStrategy, {
    initialValue: styleInitialValue,
  });
}
