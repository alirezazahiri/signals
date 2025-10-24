import { generateId } from "@/utils";
import { stateManager } from "./state-manager";
import { Signal } from "./signal";
import type { ISignal } from "@/interfaces/signal";

export const signal = function <T extends any>(
  initialValue: T
): () => ISignal<T> {
  const id = generateId();

  const createdSignal = new Signal<T>(initialValue);

  stateManager.addSignal(id, createdSignal);

  return () => {
    return stateManager.getSignal(id)!;
  };
};

export const effect = function (cb: Fn) {
  const id = generateId();

  const anonymousFn = function () {
    stateManager.setCurrentEffect(anonymousFn);
    try {
      return cb();
    } finally {
      stateManager.setCurrentEffect(null);
    }
  };

  const registeredCallback = anonymousFn.bind({
    effectId: id,
  });

  stateManager.addEffect(id, registeredCallback);

  anonymousFn();
};
