class Joystick {
  constructor(container, player, multiplayer) {
    const right = player === 'b';
    const side = right ? 'right' : 'left';
    const base = document.createElement('div');
    base.className = `buildandbolt-joystick buildandbolt-joystick--${player}`;
    base.setAttribute('aria-hidden', 'true');
    base.hidden = true;
    Object.assign(base.style, {
      position: 'absolute',
      [side]: `calc(12px + env(safe-area-inset-${side}, 0px))`,
      bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
      width: 'clamp(72px, 26vh, 112px)',
      aspectRatio: '1',
      boxSizing: 'border-box',
      border: '3px solid white',
      borderRadius: '50%',
      background: 'rgba(0, 0, 0, 0.28)',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.35)',
      touchAction: 'none',
      zIndex: '99'
    });

    const knob = document.createElement('div');
    Object.assign(knob.style, {
      position: 'absolute',
      left: '50%',
      top: '50%',
      width: '36%',
      aspectRatio: '1',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 30%, white 50%, #dce4eb)',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.35)',
      pointerEvents: 'none'
    });
    base.append(knob);
    if (multiplayer) {
      const badge = document.createElement('img');
      badge.src = new URL(`img/players/${player}/head.svg`, import.meta.url);
      badge.alt = '';
      Object.assign(badge.style, {
        position: 'absolute',
        left: '50%',
        bottom: '100%',
        width: '30px',
        marginBottom: '4px',
        transform: 'translateX(-50%)',
        pointerEvents: 'none'
      });
      base.append(badge);
    }
    container.append(base);

    this.base = base;
    this.knob = knob;
    this.pointerId = null;
    this.reset();
    base.addEventListener('pointerdown', event => {
      if (this.pointerId !== null || event.button !== 0) return;
      this.pointerId = event.pointerId;
      base.setPointerCapture(event.pointerId);
      this.move(event);
    });
    base.addEventListener('pointermove', event => {
      if (event.pointerId === this.pointerId) this.move(event);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      base.addEventListener(type, event => {
        if (event.pointerId === this.pointerId) this.reset();
      });
    }
  }

  move(event) {
    const rect = this.base.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const radius = rect.width * 0.30;
    const length = Math.hypot(x, y);
    const scale = Math.min(1, radius / length);
    const deadZone = radius * 0.25;
    const travel = Math.max(0, (Math.min(length, radius) - deadZone) / (radius - deadZone));
    this.speed = travel ** 2;
    this.x = travel > 0 ? x / length : 0;
    this.y = travel > 0 ? y / length : 0;
    this.knob.style.transform = `translate(-50%, -50%) translate(${x * scale}px, ${y * scale}px)`;
  }

  reset() {
    this.x = 0;
    this.y = 0;
    this.speed = 0;
    this.knob.style.transform = 'translate(-50%, -50%)';
    const pointerId = this.pointerId;
    this.pointerId = null;
    if (pointerId !== null && this.base.hasPointerCapture(pointerId)) {
      this.base.releasePointerCapture(pointerId);
    }
  }
}

export class Controls {
  constructor() {
    this.keys = new Set();
    this.joysticks = new Map();
  }

  init(container, players, isTouch) {
    this.isTouch = isTouch;
    if (isTouch) {
      for (const player of players) {
        this.joysticks.set(player.id, new Joystick(container, player.id, players.length > 1));
      }
    }
    window.addEventListener('keydown', event => this.keys.add(event.code));
    window.addEventListener('keyup', event => this.keys.delete(event.code));
    window.addEventListener('blur', () => {
      this.keys.clear();
      for (const joystick of this.joysticks.values()) joystick.reset();
    });
  }

  isKeyControlActive(keys) {
    return keys.some(key => this.keys.has(key));
  }

  getMovementDirections(player) {
    const joystick = this.joysticks.get(player.id);
    if (joystick && joystick.pointerId !== null) {
      return {
        left: Math.max(0, -joystick.x),
        right: Math.max(0, joystick.x),
        up: Math.max(0, -joystick.y),
        down: Math.max(0, joystick.y),
        speed: joystick.speed
      };
    }
    const left = Number(this.isKeyControlActive(player.controls.left));
    const right = Number(this.isKeyControlActive(player.controls.right));
    const up = Number(this.isKeyControlActive(player.controls.up));
    const down = Number(this.isKeyControlActive(player.controls.down));
    const total = left + right + up + down || 1;
    return {
      left: left / total,
      right: right / total,
      up: up / total,
      down: down / total
    };
  }

  setPlaying(playing) {
    for (const joystick of this.joysticks.values()) {
      if (!playing) joystick.reset();
      joystick.base.hidden = !playing;
    }
  }
}
