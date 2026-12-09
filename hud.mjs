import hud from 'bottom-tip';
import buildErrors from './js-out/calcit.build-errors.mjs';

export default {
  success: () => hud('ok~', 'Ok'),
  error: () => hud('error', buildErrors),
};
