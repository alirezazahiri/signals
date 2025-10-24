import type { ISignal } from "@/interfaces/signal";

class StateManager {
  private signals = new Map<string, ISignal<any>>();
  private effects = new Map<string, CallbackRunner>();
  private static instance: StateManager;
  private currentEffect: Fn | null = null;

  constructor() {}

  public static getInstance() {
    if (!!StateManager.instance) {
      return StateManager.instance;
    }
    StateManager.instance = new StateManager();
    return StateManager.instance;
  }

  addSignal<T>(id: string, signal: ISignal<T>) {
    this.signals.set(id, signal);
  }

  addEffect(id: string, cbr: CallbackRunner) {
    this.effects.set(id, cbr);
  }

  getSignal(id: string) {
    return this.signals.get(id);
  }

  setCurrentEffect(effect: Fn | null) {
    this.currentEffect = effect;
  }

  getCurrentEffect() {
    return this.currentEffect;
  }
}

export const stateManager = StateManager.getInstance();
