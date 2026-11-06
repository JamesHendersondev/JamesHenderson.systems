import type { en } from './en';

type DeepDictionary<T> = {
  readonly [K in keyof T]: T[K] extends readonly (infer U)[]
    ? U extends object
      ? readonly DeepDictionary<U>[]
      : readonly string[]
    : T[K] extends object
      ? DeepDictionary<T[K]>
      : string;
};

export type ContentDictionary = DeepDictionary<typeof en>;
