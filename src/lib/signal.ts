import type { ISignal } from "@/interfaces/signal";
import { stateManager } from "./state-manager";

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
