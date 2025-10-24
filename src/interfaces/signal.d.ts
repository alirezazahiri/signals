export interface ISignal<T> {
  update: (updateFn: (prev: T) => T) => void;
  set: (value: T) => void;
  get: () => T;
}
