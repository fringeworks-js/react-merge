import type { CSSProperties } from 'react';

export type StyleValue =
  | StyleArray
  | CSSProperties
  | ((currentResult: CSSProperties) => CSSProperties)
  | boolean
  | null
  | undefined;

export type StyleArray = Array<StyleValue>;
