import type { ISignal } from "@/interfaces/signal";
import { stateManager } from "./state-manager";
import { generateId } from "@/utils";

export class Signal<T> implements ISignal<T> {
  private _signalValue: T;
  private _effects: Set<Fn> = new Set();

  constructor(readonly initialValue: T) {
    this._signalValue = initialValue;
  }

  private triggerEffects() {
    this._effects.forEach((effect) => {
      effect();
    });
  }

  addEffect(effect: Fn) {
    this._effects.add(effect);
  }

  set(value: T) {
    this._signalValue = value;
    this.triggerEffects();
  }

  update(updateFn: (prev: T) => T) {
    this._signalValue = updateFn(this._signalValue);
    this.triggerEffects();
  }

  get() {
    const effect = stateManager.getCurrentEffect();
    if (effect) {
      this._effects.add(effect);
    }
    return this._signalValue;
  }
}

type SignalGetter<T> = {
  (): T;
  set: (value: T) => void;
  update: (updateFn: (prev: T) => T) => void;
};

export const signal = function <T extends any>(
  initialValue: T
): SignalGetter<T> {
  const id = generateId();

  const createdSignal = new Signal<T>(initialValue);

  stateManager.addSignal(id, createdSignal);

  const getter = (() => createdSignal.get()) as SignalGetter<T>;
  getter.set = (value: T) => createdSignal.set(value);
  getter.update = (updateFn: (prev: T) => T) => createdSignal.update(updateFn);

  return getter;
};
