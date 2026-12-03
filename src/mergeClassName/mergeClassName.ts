import mergeValue from '../mergeValue';
import { classNameInitialValue, classNameStrategy } from './_params';
import type { ClassNameValue } from './types';

/**
 * クラスのマージを行う関数
 * @param classNameList
 * @returns
 */
export default function mergeClassName(
  ...classNameList: ClassNameValue[]
): string {
  return mergeValue<ClassNameValue, string>(classNameList, classNameStrategy, {
    initialValue: classNameInitialValue,
  });
}
