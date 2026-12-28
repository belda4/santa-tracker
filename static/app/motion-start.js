// Shared start screen for games that ask for motion access on a user gesture.
export function startMotionGame(scene, game, requestPermission) {
  const button = document.getElementById('motion-start');
  const denied = document.getElementById('motion-denied');
  const sensors = [window.DeviceOrientationEvent, window.DeviceMotionEvent]
    .filter(sensor => typeof sensor?.requestPermission === 'function');
  const touchDevice = navigator.maxTouchPoints > 0 || matchMedia('(any-pointer: coarse)').matches;
  let started = false;
  let paused = false;

  scene.addEventListener('pause', () => {
    paused = true;
    if (started) game.pause();
  });
  scene.addEventListener('resume', () => {
    paused = false;
    if (started) game.resume();
  });
  scene.addEventListener('restart', () => {
    if (started) game.restart();
  });

  function start() {
    button.hidden = true;
    started = true;
    game.start();
    if (paused) game.pause();
  }

  scene.ready(() => {
    if (!touchDevice) {
      start();
      return;
    }
    button.hidden = false;
    button.addEventListener('click', async () => {
      button.disabled = true;
      if (sensors.length) {
        let result = 'denied';
        try {
          result = await requestPermission(sensors);
        } catch (err) {
          console.warn('Motion permission request failed', err);
        }
        if (denied && result !== 'granted') denied.hidden = false;
      }
      start();
    }, {once: true});
  });
}
