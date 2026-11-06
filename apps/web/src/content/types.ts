import type { en } from './en';

type DeepDictionary<T> = {
  readonly [K in keyof T]: T[K] extends readonly (infer U)[]
    ? U extends object
      ? readonly DeepDictionary<U>[]
      : readonly string[]
    : T[K] extends object
      ? DeepDictionary<T[K]>
      : T[K] extends boolean
        ? boolean
        : T[K] extends number
          ? number
          : string;
};

export type ContentDictionary = DeepDictionary<typeof en>;
