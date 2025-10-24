import { stateManager } from "./state-manager";

export const effect = function (cb: Fn) {
  stateManager.setCurrentEffect(cb);
  cb();
  stateManager.setCurrentEffect(null);
};
