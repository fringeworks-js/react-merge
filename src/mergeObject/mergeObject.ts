import { createStringMatcher } from '@fringeworks/utils/string/createStringMatcher';
import { isFunction, isPlainObject } from 'remeda';
import mergeValue from '../mergeValue';
import type {
  MergeCondition,
  MergeObjectOptions,
  MergeStrategyItem,
} from './types';

/**
 * オブジェクトのプロパティ値のマージを行う汎用的な関数\
 * オブジェクトは、プロパティごとに条件に合う strategy でマージする。
 * 関数は、それまでの結果を引数に呼び出し、戻り値で結果を置き換える
 * @param objectList 処理対象の値
 * @param strategies マージ処理
 * @param options オプション
 * @returns
 */
export default function mergeObject<O, R>(
  objectList: readonly O[],
  strategies: readonly MergeStrategyItem[],
  options: MergeObjectOptions<R> = {},
): R {
  const { initialValue = () => ({}) as R, excludeUnmatched = false } = options;
  // 条件を判定する関数は、プロパティごとではなく呼び出しごとに1回だけ作る
  const predicates = strategies.map(({ condition }) =>
    createKeyPredicate(condition),
  );
  return mergeValue<O, R>(
    objectList,
    (currentResult, value) => {
      if (isFunction(value)) {
        return (value as (currentResult: R) => R)(currentResult);
      } else if (isPlainObject(value)) {
        return mergeProperties(
          currentResult,
          value,
          strategies,
          predicates,
          excludeUnmatched,
        );
      }
      return undefined;
    },
    { initialValue },
  );
}

function mergeProperties<R>(
  currentResult: R,
  object: Readonly<Record<string, unknown>>,
  strategies: readonly MergeStrategyItem[],
  predicates: readonly KeyPredicate[],
  excludeUnmatched: boolean,
): R {
  // 初期値や関数の戻り値として渡されたオブジェクトを書き換えないよう、複製してから書き込む
  const result: Record<string, unknown> = { ...(currentResult as object) };
  for (const [key, value] of Object.entries(object)) {
    const item =
      strategies[predicates.findIndex((predicate) => predicate(key, value))];
    if (item) {
      const { initialValue, strategy } = item;
      let currentValue = result[key];
      if (currentValue === undefined) {
        currentValue = isFunction(initialValue)
          ? (initialValue as () => unknown)()
          : initialValue;
      }
      const strategyResult = strategy(currentValue, value, key);
      if (strategyResult !== undefined) {
        result[key] = strategyResult;
      }
    } else if (!excludeUnmatched) {
      result[key] = value;
    }
  }
  return result as R;
}

type KeyPredicate = (key: string, value: unknown) => boolean;

/**
 * 条件から、プロパティを処理するかを判定する関数を作る\
 * 関数以外の条件は、utils の createStringMatcher の規則でキーと比べる
 */
function createKeyPredicate(
  condition: MergeCondition | undefined,
): KeyPredicate {
  if (condition === undefined) {
    return () => true;
  } else if (typeof condition === 'function') {
    return condition;
  } else if (typeof condition === 'string') {
    // よく使う完全一致は、createStringMatcher を通さずに比べる
    return (key) => key === condition;
  }
  const matcher = createStringMatcher(condition);
  return (key) => matcher(key);
}
