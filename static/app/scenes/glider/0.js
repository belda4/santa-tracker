import { s as sceneApi } from '../../_476cd1e2.js';
import '../../_7108bf0d.js';
var _globalExport;
(function () {
  var b = {
    INITIAL_COUNTDOWN: 60,
    TOTAL_LEVELS: 10,
    COUNTDOWN_FLASH: 10,
    BASE_FONT_SIZE: 10,
    MAX_SCALE: .9,
    TOTAL_BUILDINGS: 26,
    BUILDING_START_SPEED: 13,
    BUILDING_SPEED_PER_LEVEL: 5,
    BUILDING_SPAWN_INTERVAL: 2.7,
    BUILDING_SPAWN_VARIANCE: 1,
    BUILDING_SPAWN_MULTIPLY_EACH_LEVEL: .7,
    BUILDING_SPAWN_BASE: .5,
    ITEM_SPAWN_INTERVAL: 7,
    ITEM_SPAWN_VARIANCE: 2,
    ITEM_SPAWN_MULTIPLY_EACH_LEVEL: .95,
    ITEM_SPEED_MULTIPLY_EACH_LEVEL: 1.15,
    ITEM_SPEED_NORMAL: 7.5,
    ITEM_SPEED_FAST: 15,
    ITEM_SCORE_NORMAL: 50,
    ITEM_SCORE_FAST: 75,
    ITEM_TIME_NORMAL: 1,
    ITEM_TIME_FAST: 2,
    OBSTACLE_SPAWN_INTERVAL: 7,
    OBSTACLE_SPAWN_VARIANCE: 2,
    OBSTACLE_SPAWN_MULTIPLY_EACH_LEVEL: .95,
    OBSTACLE_SPEED_MULTIPLY_EACH_LEVEL: 1.25,
    OBSTACLE_SPEED_NORMAL: 75,
    OBSTACLE_SPEED_FAST: 150,
    PLAYER: {
      width: 10,
      height: 4
    },
    PLAYER_MAX_SPEED: 90,
    PLAYER_ACCELERATION: 3,
    PLAYER_MAX_ROTATION: 25,
    PLAYER_PULSE_TIME: 3,
    PLAYER_PRESENT_X: 9,
    PLAYER_PRESENT_Y: 8.5,
    TOTAL_PRESENTS: 8,
    PRESENT_INITIAL_VELOCITY: 0,
    PRESENT_GRAVITY: 200,
    PRESENT: {
      width: 2.5,
      height: 2.5
    },
    TIME_BETWEEN_PRESENTS: .5,
    CLOUD_SPAWN_INTERVAL: 4.5,
    CLOUD_SPAWN_VARIANCE: 2.5,
    LEVEL_DURATION: 14,
    BUILDINGS: [{
      width: 26,
      height: 12,
      originalwidth: 31.9,
      xgap: 3,
      ygap: 5,
      chimneys: [{
        type: 100,
        xpos: 22.9,
        ypos: .1
      }]
    }, {
      width: 21,
      height: 12,
      originalwidth: 26.5,
      xgap: 3,
      ygap: 5,
      chimneys: [{
        type: 200,
        xpos: 18.8,
        ypos: .5
      }]
    }, {
      width: 25,
      height: 12,
      originalwidth: 31.6,
      xgap: 3,
      ygap: 4,
      chimneys: [{
        type: 100,
        xpos: 18.7,
        ypos: .1
      }]
    }, {
      width: 27,
      height: 11,
      originalwidth: 32.9,
      xgap: 3,
      ygap: 6,
      chimneys: [{
        type: 200,
        xpos: 3.5,
        ypos: 1.2
      }]
    }, {
      width: 24,
      height: 20,
      originalwidth: 31.8,
      xgap: 4,
      ygap: 2,
      chimneys: [{
        type: 100,
        xpos: 4,
        ypos: .1
      }]
    }, {
      width: 24,
      height: 9,
      originalwidth: 31.6,
      xgap: 4,
      ygap: 7,
      chimneys: [{
        type: 100,
        xpos: 5.4,
        ypos: .2
      }]
    }, {
      width: 24,
      height: 9,
      originalwidth: 32,
      xgap: 4,
      ygap: 6,
      chimneys: [{
        type: 300,
        xpos: 4.5,
        ypos: .2
      }]
    }, {
      width: 26,
      height: 14,
      originalwidth: 32.2,
      xgap: 3,
      ygap: 7,
      chimneys: [{
        type: 100,
        xpos: 4.1,
        ypos: .1
      }]
    }, {
      width: 24,
      height: 13,
      originalwidth: 31.9,
      xgap: 4,
      ygap: 5,
      chimneys: [{
        type: 300,
        xpos: 6.3,
        ypos: 2.2
      }, {
        type: 200,
        xpos: 21.8,
        ypos: .2
      }]
    }, {
      width: 25,
      height: 34,
      originalwidth: 31.8,
      xgap: 3,
      ygap: 9,
      chimneys: [{
        type: 200,
        xpos: 13.8,
        ypos: 2.5
      }, {
        type: 300,
        xpos: 25,
        ypos: .1
      }]
    }, {
      width: 27,
      height: 15,
      originalwidth: 34.5,
      xgap: 4,
      ygap: 10,
      chimneys: [{
        type: 300,
        xpos: 7.1,
        ypos: 3.5
      }, {
        type: 200,
        xpos: 23.8,
        ypos: 0
      }]
    }, {
      width: 25,
      height: 9,
      originalwidth: 32.4,
      xgap: 4,
      ygap: 10,
      chimneys: [{
        type: 100,
        xpos: 13.7,
        ypos: .1
      }]
    }, {
      width: 27,
      height: 10,
      originalwidth: 33,
      xgap: 3,
      ygap: 6,
      chimneys: [{
        type: 200,
        xpos: 3.7,
        ypos: .7
      }]
    }, {
      width: 25,
      height: 45,
      originalwidth: 31.7,
      xgap: 3,
      ygap: 8,
      chimneys: [{
        type: 200,
        xpos: 4.9,
        ypos: 1.8
      }, {
        type: 300,
        xpos: 19.4,
        ypos: .2
      }, {
        type: 300,
        xpos: 25,
        ypos: .2
      }]
    }, {
      width: 26,
      height: 16,
      originalwidth: 31.8,
      xgap: 3,
      ygap: 5,
      chimneys: [{
        type: 200,
        xpos: 7.8,
        ypos: .1
      }]
    }, {
      width: 26,
      height: 13,
      originalwidth: 32.7,
      xgap: 3,
      ygap: 5,
      chimneys: [{
        type: 100,
        xpos: 13.6,
        ypos: .1
      }]
    }, {
      width: 25,
      height: 34,
      originalwidth: 31.5,
      xgap: 3,
      ygap: 14,
      chimneys: [{
        type: 300,
        xpos: 16.6,
        ypos: 10.2
      }, {
        type: 200,
        xpos: 23,
        ypos: 8.8
      }]
    }, {
      width: 26,
      height: 9,
      originalwidth: 31.9,
      xgap: 3,
      ygap: 7,
      chimneys: [{
        type: 100,
        xpos: 23,
        ypos: .2
      }]
    }, {
      width: 26,
      height: 9,
      originalwidth: 32.3,
      xgap: 3,
      ygap: 6,
      chimneys: [{
        type: 300,
        xpos: 25,
        ypos: 1
      }]
    }, {
      width: 26,
      height: 4,
      originalwidth: 32,
      xgap: 3,
      ygap: 7,
      chimneys: [{
        type: 100,
        xpos: 23,
        ypos: .2
      }]
    }, {
      width: 25,
      height: 34,
      originalwidth: 31.2,
      xgap: 3,
      ygap: 7,
      chimneys: [{
        type: 200,
        xpos: 3.8,
        ypos: .2
      }, {
        type: 200,
        xpos: 10.1,
        ypos: .2
      }, {
        type: 300,
        xpos: 16.4,
        ypos: 4
      }]
    }, {
      width: 26,
      height: 12,
      originalwidth: 32.3,
      xgap: 3,
      ygap: 6,
      chimneys: [{
        type: 200,
        xpos: 9.2,
        ypos: .1
      }]
    }, {
      width: 26,
      height: 9,
      originalwidth: 32.3,
      xgap: 3,
      ygap: 6,
      chimneys: [{
        type: 100,
        xpos: 23.3,
        ypos: 1.1
      }]
    }, {
      width: 26,
      height: 16,
      originalwidth: 32,
      xgap: 3,
      ygap: 8,
      chimneys: [{
        type: 100,
        xpos: 22.2,
        ypos: .2
      }]
    }, {
      width: 9,
      height: 32,
      originalwidth: 16.7,
      xgap: 4,
      ygap: 0,
      chimneys: []
    }, {
      width: 7,
      height: 26,
      originalwidth: 16.6,
      xgap: 5,
      ygap: 0,
      chimneys: []
    }],
    CHIMNEY_TYPES: {
      100: {
        width: 5
      },
      200: {
        width: 4
      },
      300: {
        width: 3
      }
    },
    OBSTACLE_TYPES: [{
      css: "animated balloon",
      points: 100,
      presents: 10,
      yVariance: 20,
      fast: !1,
      width: 5,
      height: 8,
      xgap: 2,
      ygap: 0
    }, {
      css: "beam",
      points: 500,
      presents: 30,
      yVariance: 20,
      fast: !0,
      width: 7,
      height: 63,
      xgap: 2,
      ygap: 0,
      margintop: -63
    }, {
      css: "box",
      points: 600,
      presents: 30,
      yVariance: 20,
      fast: !1,
      width: 7,
      height: 75.5,
      xgap: 2,
      ygap: 0,
      margintop: -75.5
    }, {
      css: "animated bird",
      points: 100,
      presents: 10,
      yVariance: 20,
      fast: !1,
      width: 9,
      height: 5,
      xgap: 0,
      ygap: 3
    }, {
      css: "animated frisbee",
      points: 200,
      presents: 20,
      yVariance: 30,
      fast: !0,
      width: 9,
      height: 4,
      xgap: 0,
      ygap: 0
    }],
    ITEM_TYPES: [{
      css: "candy",
      weight: 6,
      fast: !1,
      score: 200,
      time: 0,
      width: 6,
      height: 6,
      xgap: 0,
      ygap: 0
    }, {
      css: "time",
      weight: 4,
      fast: !0,
      score: 0,
      time: 5,
      width: 6,
      height: 6,
      xgap: 0,
      ygap: 0
    }]
  };
  var e = {
    Entity: function () {
      this.children = [];
      this.parent = null;
      this.y = this.x = this.screenY = this.screenX = 0;
    }
  };
  e.Entity.prototype.walk = function (a) {
    a(this);
    for (var c = 0, d; d = this.children[c]; c++) d.walk(a);
  };
  e.Entity.prototype.addChild = function (a) {
    a.parent = this;
    this.children.push(a);
    a.updateScreenPos_();
  };
  e.Entity.prototype.removeChild = function (a) {
    var c = this.children.indexOf(a);
    0 <= c && (this.children.splice(c, 1), a.parent = null, a.updateScreenPos_());
  };
  e.Entity.prototype.setPos = function (a, c) {
    this.x = a;
    this.y = c;
    this.updateScreenPos_();
  };
  e.Entity.prototype.setX = function (a) {
    this.setPos(a, this.y);
  };
  e.Entity.prototype.setY = function (a) {
    this.setPos(this.x, a);
  };
  e.Entity.prototype.updateScreenPos_ = function () {
    this.parent ? (this.screenX = this.parent.screenX + this.x, this.screenY = this.parent.screenY + this.y) : (this.screenX = this.x, this.screenY = this.y);
    for (var a = 0, c; c = this.children[a]; a++) c.updateScreenPos_();
  };
  e.Entity.prototype.onFrame = function () {};
  e.shared = {};
  e.shared.pools = function () {
    const a = [];
    return {
      mixin(c, d) {
        function f(a) {
          d.fixed || 0 !== c.pool_.length || c.pool(a);
        }
        function g(a, c) {
          a && a.onInit.apply(a, Array.prototype.slice.call(c, 1));
          return a || null;
        }
        d = d || {};
        c.pool_ = [];
        a.push(c);
        c.pop = function (a) {
          f(a);
          const d = c.pool_.shift();
          return g(d, arguments);
        };
        c.popRandom = function (a) {
          f(a);
          const d = Math.floor(Math.random() * c.pool_.length),
            l = c.pool_[d],
            m = c.pool_.pop();
          m && l !== m && (c.pool_[d] = m);
          return g(l, arguments);
        };
        c.pool = function (a) {
          a = new c(a);
          c.pool_.push(a);
        };
        c.push = function (a) {
          if (a.onDispose) a.onDispose();
          c.pool_.push(a);
        };
        c.prototype.remove = function () {
          c.push(this);
        };
        c.prototype.onInit = c.prototype.onInit || function () {};
        c.prototype.onDispose = c.prototype.onDispose || function () {};
      },
      empty() {
        for (let c = 0; c < a.length; c++) a[c].pool_ = [];
      }
    };
  }();
  e.shared.pools.PoolType = function () {};
  e.shared.pools.PoolType.onInit = function () {};
  e.shared.pools.PoolType.onDispose = function () {};
  e.shared.pools.PoolType.remove = function () {};
  e.Chimney = function (a, c, d, f) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $('<div class="chimney">');
    this.elem.addClass("position-" + d);
    this.elem.addClass("chimney-" + f);
    this.scoreElem = $('<div class="score score-' + f + ' hidden">');
    this.scoreElem.appendTo(this.elem);
    this.type = f;
    this.width = b.CHIMNEY_TYPES[String(this.type)].width;
    this.height = 1;
    this.isHit = this.dead = !1;
    this.elem.appendTo(c);
  };
  e.Chimney.prototype = Object.create(e.Entity.prototype);
  e.shared.pools.mixin(e.Chimney);
  e.Chimney.prototype.onInit = function () {
    this.elem.removeClass("hidden");
    this.scoreElem.removeClass("pop");
    this.scoreElem.addClass("hidden");
    this.isHit = this.dead = !1;
  };
  e.Chimney.prototype.onDispose = function () {
    this.dead = !0;
  };
  e.Chimney.prototype.onFrame = function () {};
  e.Chimney.prototype.hit = function () {
    this.isHit || (this.isHit = !0, this.scoreElem.removeClass("hidden"), this.scoreElem.addClass("pop"), this.game.caughtItem(this.type * (this.game.level + 1), 0), window.santaApp.fire("sound-trigger", "glider_chimney_hit"));
  };
  e.Building = function (a) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $('<div class="building hidden"></div>').css("left", 0);
    this.chimneysElem = $('<div class="chimneys">').appendTo(this.elem);
    this.type = Math.floor(Math.random() * b.TOTAL_BUILDINGS);
    this.info = b.BUILDINGS[this.type];
    this.width = this.info.width;
    this.height = this.info.height;
    this.originalwidth = this.info.originalwidth;
    this.xgap = this.info.xgap;
    this.ygap = this.info.ygap;
    this.createChimneys_();
    this.elem.addClass("building-" + (this.type + 1));
    this.game.buildingsElem.append(this.elem);
    this.setPos(this.game.sceneSize.width, this.game.sceneSize.height - this.height);
  };
  e.Building.prototype = Object.create(e.Entity.prototype);
  e.shared.pools.mixin(e.Building);
  e.Building.prototype.onInit = function () {
    this.elem.removeClass("hidden");
    this.dead = !1;
    this.children.forEach(function (a) {
      a.onInit();
    });
    this.setPos(this.game.sceneSize.width, this.game.sceneSize.height - this.height);
  };
  e.Building.prototype.onFrame = function (a) {
    this.previousScreenX = this.screenX;
    this.setPos(this.x - this.game.buildingSpeed * a, this.game.sceneSize.height - this.height);
    this.screenX > -this.originalwidth ? this.elem.css("transform", "translate3d(" + this.x + "em, 0, 0)") : this.remove();
  };
  e.Building.prototype.hit = function () {
    this.game.player.hit();
    window.santaApp.fire("sound-trigger", "glider_hit");
  };
  e.Building.prototype.onDispose = function () {
    this.elem.css("transform", "");
    this.elem.addClass("hidden");
    this.dead = !0;
  };
  e.Building.VISUAL_HEIGHTS_ = [17, 17, 16, 17, 27, 15, 16, 21, 18, 43, 25, 19, 16, 53, 21, 18, 48, 16, 15, 16, 41, 18, 15, 24, 32, 26];
  e.Building.prototype.createChimneys_ = function () {
    if (0 < this.info.chimneys.length) for (var a = (e.Building.VISUAL_HEIGHTS_[this.type] || this.height) - this.height, c = this.info.chimneys, d = 0, f = c.length; d < f; d++) {
      var g = new e.Chimney(this.game, this.chimneysElem, d, c[d].type);
      g.setPos(c[d].xpos, c[d].ypos - a);
      this.addChild(g);
    }
  };
  e.Cloud = function (a) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $('<div class="cloud hidden"></div>');
    this.dead = !1;
    this.size = 1;
    this.speed = 60;
    this.setPos(-200, 0);
    this.game.cloudsElem.append(this.elem);
  };
  e.Cloud.prototype = Object.create(e.Entity.prototype);
  e.shared.pools.mixin(e.Cloud);
  e.Cloud.prototype.onInit = function () {
    this.elem.removeClass("hidden");
    this.dead = !1;
    var a = Math.floor(3 * Math.random());
    this.size = 1 - .25 * a;
    this.speed = 120 - 30 * a;
    this.setPos(this.game.sceneSize.width, Math.random() * this.game.sceneSize.height * .6);
    this.elem.css("top", this.y + "em");
  };
  e.Cloud.prototype.onFrame = function (a) {
    this.setX(this.x - this.speed / 10 * a);
    -18 < this.screenX ? this.elem.css("transform", "translate3d(" + this.x + "em, 0, 0) scale(" + this.size + ")") : this.remove();
  };
  e.Cloud.prototype.onDispose = function () {
    this.elem.css("transform", "");
    this.elem.addClass("hidden");
    this.dead = !0;
  };
  e.Collision = function (a) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $('<div class="collision hidden" />');
    this.animationElem = $('<div class="hit-cloud" />');
    this.animationElem.appendTo(this.elem);
    a.collisionsElem.append(this.elem);
  };
  e.Collision.prototype = Object.create(e.Entity.prototype);
  e.shared.pools.mixin(e.Collision);
  e.Collision.prototype.onInit = function (a, c) {
    var d = this;
    this.elem.removeClass("hidden");
    this.setPos(a + 5, c + 2);
    this.elem.css("transform", "translate3d(" + this.x + "em, " + this.y + "em, 0)");
    this.animationElem.addClass("active");
    this.animationElem.off();
    this.animationElem.one("animationend webkitAnimationEnd MSAnimationEnd oAnimationEnd", function () {
      d.animationElem.removeClass("active");
      d.remove();
    });
    this.dead = !1;
  };
  e.Collision.prototype.remove = function () {
    e.Collision.push(this);
  };
  e.Collision.prototype.onDispose = function () {
    this.elem.addClass("hidden");
    this.dead = !0;
  };
  e.Collision.prototype.onFrame = function () {};
  e.shared.utils = function () {
    class a {
      constructor(a) {
        this.value = a;
      }
      change(a) {
        const c = this.value !== a;
        this.value = a;
        return c;
      }
      moveToTarget(a, d) {
        let c = +this.value;
        if (this.value !== c) throw new TypeError("SmartValue does not contain a number");
        c < a ? c = Math.min(a, c + d) : c > a && (c = Math.max(a, c - d));
        this.value = c;
        return this;
      }
    }
    return {
      animWithClass: function (a, d, f) {
        a.length || (a = [a]);
        a = Array.prototype.slice.call(a);
        a.forEach(a => {
          a.classList.add(d);
          const c = () => {
            a.classList.remove(d);
            a.removeEventListener("animationend", c);
            a.removeEventListener("transitionend", c);
            f && (f(), f = null);
          };
          a.addEventListener("animationend", c);
          a.addEventListener("transitionend", c);
        });
      },
      unwrapElement: function (a) {
        return a instanceof Node ? a : a[0] || null;
      },
      computedTransform: function (a) {
        const c = window.getComputedStyle(a);
        let f;
        ["", "-webkit-", "-moz-", "-ms-", "-o-"].some(a => {
          a = c.getPropertyValue(a + "transform");
          if (!a) return !1;
          f = a;
          return !0;
        });
        if ("none" === f) return {
          x: 0,
          y: 0,
          rotate: 0
        };
        let g;
        try {
          g = f.split("(")[1].split(")")[0].split(",").map(a => +a);
        } catch (l) {
          throw new TypeError("Couldn't split transform, expected matrix(...)");
        }
        return {
          x: g[4],
          y: g[5],
          rotate: 180 / Math.PI * Math.atan2(g[1], g[0])
        };
      },
      onWebAnimationFinished: function (a, d) {
        const c = a.finished;
        c && c.then ? c.then(d) : a.addEventListener("finish", d, !1);
      },
      playerFinished: function (a) {
        return !a || "finished" === a.playState;
      },
      get touchEnabled() {
        return navigator.maxTouchPoints > 0 || window.matchMedia("(any-pointer: coarse)").matches;
      },
      SmartValue: a
    };
  }();
  e.Controls = function (a) {
    this.game = a;
    this.player = this.game.player;
    this.tutorial = this.game.tutorial;
    this.keys = {};
    this.reset();
    const handle = this.handle.bind(this);
    $(window).on("keydown.glider keyup.glider deviceorientation.glider devicemotion.glider", handle);
    $(window).on("blur.glider", () => this.clearInput_());
    $(window).on("click.glider", this.ensureIosPermission_.bind(this));
    this.game.elem.css("touch-action", "none").on(
      "pointerdown.glider pointermove.glider pointerup.glider pointercancel.glider lostpointercapture.glider", handle
    );
  };
  e.Controls.prototype.ensureIosPermission_ = function () {
    if (!this.game.isMobile || this.iosPermissionRequested_) return;
    const sensors = [window.DeviceOrientationEvent, window.DeviceMotionEvent]
      .filter(sensor => typeof sensor?.requestPermission === "function");
    if (!sensors.length) return;
    this.iosPermissionRequested_ = !0;
    try {
      const host = window.parent.santaApp;
      const request = host?.requestTiltPermission
        ? host.requestTiltPermission()
        : Promise.all(sensors.map(sensor => sensor.requestPermission()));
      request.catch(() => this.iosPermissionRequested_ = !1);
    } catch (err) {
      this.iosPermissionRequested_ = !1;
    }
  };
  e.Controls.prototype.handle = function (a) {
    if (this.game.isPlaying) this["on" + a.type[0].toUpperCase() + a.type.slice(1)](a);
  };
  e.Controls.prototype.arrowPressed_ = !1;
  e.Controls.prototype.spacePressed_ = !1;
  e.Controls.prototype.tilt = 0;
  e.Controls.prototype.getScreenAngle_ = function (a) {
    if ("number" === typeof a && !isNaN(a)) return (Math.round(a) % 360 + 360) % 360;
    a = 0;
    var c = window.screen && window.screen.orientation;
    c && "number" === typeof c.angle ? a = c.angle : "number" === typeof window.orientation ? a = window.orientation : window.innerWidth > window.innerHeight && (a = 90);
    return (Math.round(a) % 360 + 360) % 360;
  };
  e.Controls.prototype.onDeviceorientation = function (a) {
    a = a.originalEvent || a;
    if (null != a.gamma && null != a.beta) {
      var c = !1 === a.isTrusted || "undefined" !== typeof CustomEvent && a instanceof CustomEvent;
      if (this.game.isMobile || c) {
        var d = Date.now();
        if (!c) this.lastNativeOrientMs_ = d;else if (this.lastNativeOrientMs_ && 250 > d - this.lastNativeOrientMs_) return;
        c = Math.PI / 180;
        var f = Number(a.beta) * c,
          g = Number(a.gamma) * c;
        c = Math.sin(g) * Math.cos(f);
        d = -Math.sin(f);
        f = -Math.cos(g) * Math.cos(f);
        const angle = this.getScreenAngle_(a.screenAngle);
        g = 270 === angle ? -1 : 1;
        f = 180 * Math.atan2(90 === angle || 270 === angle ? -c * g : 180 === angle ? d : -d, -f) / Math.PI - 45;
        a = 180 / Math.PI * Math.asin(Math.max(-1, Math.min(1, 90 === angle || 270 === angle ? -d * g : 180 === angle ? -c : c)));
        this.tilt = Number(a.toFixed(1));
        if (!this.calibrated_ || this.orientationAngle_ !== angle) {
          this.baseX_ = a;
          this.baseY_ = f;
          this.orientationAngle_ = angle;
          this.calibrated_ = !0;
        }
        a -= this.baseX_;
        f -= this.baseY_;
        this.orientX_ = a;
        this.orientY_ = f;
        this.hasOrient_ = !0;
        !this.tiltStarted && (4 < Math.abs(a) || 8 < Math.abs(f)) && (this.tutorial.off("device-tilt"), this.tiltStarted = !0);
      }
    }
  };
  e.Controls.prototype.onDevicemotion = function (a) {
    const event = a.originalEvent || a;
    const acceleration = event.accelerationIncludingGravity;
    if (!acceleration || !Number.isFinite(acceleration.x) || !Number.isFinite(acceleration.y)) return;
    const angle = this.getScreenAngle_(event.screenAngle);
    if (!this.motionBaseline_ || this.motionBaseline_.angle !== angle) {
      this.motionBaseline_ = { x: acceleration.x, y: acceleration.y, angle };
    }
    const x = acceleration.x - this.motionBaseline_.x;
    const y = acceleration.y - this.motionBaseline_.y;
    const axis = {
      0: [x, -y],
      90: [-y, -x],
      180: [-x, y],
      270: [y, x]
    }[angle] || [x, -y];
    this.motionX_ = axis[0];
    this.motionY_ = axis[1];
  };
  e.Controls.prototype.clearInput_ = function () {
    this.keys = {};
    this.pointer = null;
  };
  e.Controls.prototype.reset = function () {
    this.clearInput_();
    this.calibrated_ = this.hasOrient_ = !1;
    this.lastNativeOrientMs_ = 0;
    this.motionBaseline_ = null;
    this.motionX_ = this.motionY_ = 0;
  };
  e.Controls.prototype.onFrame = function () {
    let x = 0;
    let y = 0;
    const keys = this.keys;
    if (keys.space) this.player.dropPresent();
    if (keys.left || keys.right || keys.up || keys.down) {
      x = (Number(Boolean(keys.right)) - Number(Boolean(keys.left))) * .6;
      y = (Number(Boolean(keys.down)) - Number(Boolean(keys.up))) * .6;
    } else if (this.pointer?.dragging) {
      x = e.Controls.axis_(this.pointer.dx, 0, 45);
      y = e.Controls.axis_(this.pointer.dy, 0, 45);
    } else if (this.hasOrient_) {
      x = e.Controls.axis_(this.orientX_, 5, 25);
      y = -e.Controls.axis_(this.orientY_, 7, 25);
    } else {
      x = e.Controls.axis_(this.motionX_, 1.2, 5);
      y = e.Controls.axis_(this.motionY_, 1.2, 5);
    }
    this.player.inputVector.x = x;
    this.player.inputVector.y = y;
  };
  e.Controls.axis_ = function (value, deadzone, range) {
    return Math.abs(value) > deadzone ? Math.max(-.6, Math.min(.6, value / range * .6)) : 0;
  };
  e.Controls.prototype.onPointerdown = function (a) {
    const event = a.originalEvent || a;
    if (!event.isPrimary || event.button !== 0 || event.target.closest?.("button, a")) return;
    this.pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    this.game.elem[0].setPointerCapture(event.pointerId);
  };
  e.Controls.prototype.onPointermove = function (a) {
    const event = a.originalEvent || a;
    const pointer = this.pointer;
    if (!pointer || event.pointerId !== pointer.id) return;
    pointer.dx = event.clientX - pointer.x;
    pointer.dy = event.clientY - pointer.y;
    pointer.dragging ||= Math.hypot(pointer.dx, pointer.dy) > 8;
  };
  e.Controls.prototype.onPointerup = function (a) {
    this.onPointermove(a);
    const event = a.originalEvent || a;
    if (!this.pointer || event.pointerId !== this.pointer.id) return;
    if (!this.pointer.dragging) this.player.dropPresent();
    this.pointer = null;
  };
  e.Controls.prototype.onPointercancel = function (a) {
    if ((a.originalEvent || a).pointerId === this.pointer?.id) this.pointer = null;
  };
  e.Controls.prototype.onLostpointercapture = e.Controls.prototype.onPointercancel;
  e.Controls.prototype.onKeydown = function (a) {
    const event = a.originalEvent || a;
    const key = e.Controls.KEYS_[event.key] || e.Controls.KEY_CODES_[event.keyCode];
    if (!key || event.target?.closest?.("button, a, input, textarea, select, [contenteditable]")) return;
    a.preventDefault();
    this.keys[key] = !0;
    !this.arrowPressed_ && (this.keys.left || this.keys.right || this.keys.up || this.keys.down) && (this.game.tutorial.off("keys-arrows"), this.game.tutorial.off("spacenav-arrows"), this.arrowPressed_ = !0);
    !this.spacePressed_ && this.keys.space && (this.game.tutorial.off("keys-space"), this.game.tutorial.off("spacenav-space"), this.spacePressed_ = !0);
  };
  e.Controls.prototype.onKeyup = function (a) {
    const event = a.originalEvent || a;
    const key = e.Controls.KEYS_[event.key] || e.Controls.KEY_CODES_[event.keyCode];
    if (key) this.keys[key] = !1;
  };
  e.Controls.KEYS_ = {
    ArrowLeft: "left", ArrowUp: "up", ArrowRight: "right", ArrowDown: "down",
    Left: "left", Up: "up", Right: "right", Down: "down",
    " ": "space", Spacebar: "space"
  };
  e.Controls.KEY_CODES_ = {
    32: "space",
    37: "left",
    38: "up",
    39: "right",
    40: "down"
  };
  e.Item = function (a) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $('<div class="item hidden">');
    this.scoreElem = $('<div class="item-text">').appendTo(this.elem);
    this.subElem = $('<div class="item-orb">').appendTo(this.elem);
    $('<div class="item-back">').appendTo(this.subElem);
    $('<div class="item-front">').appendTo(this.subElem);
    this.isHit = this.dead = !1;
    this.type = null;
    this.speed = 0;
    this.game.itemsElem.append(this.elem);
  };
  e.Item.prototype = Object.create(e.Entity.prototype);
  e.shared.pools.mixin(e.Item);
  e.Item.prototype.onInit = function () {
    this.elem.removeClass("hidden");
    this.subElem.show();
    this.scoreElem.attr("class", "item-text");
    this.scoreElem[0].textContent = "";
    this.isHit = this.dead = !1;
    this.type = e.Item.pickRandomType();
    this.width = this.type.width;
    this.height = this.type.height;
    this.xgap = this.type.xgap;
    this.ygap = this.type.ygap;
    this.elem.attr("class", "item " + this.type.css);
    this.speed = this.type.fast ? b.ITEM_SPEED_FAST : b.ITEM_SPEED_NORMAL;
    this.speed *= Math.pow(b.ITEM_SPEED_MULTIPLY_EACH_LEVEL, this.game.level);
    this.setPos(this.game.sceneSize.width, Math.random() * this.game.sceneSize.height * .4);
    this.elem.css("top", this.y + "em");
  };
  e.Item.prototype.onDispose = function () {
    this.elem.addClass("hidden");
    this.dead = !0;
  };
  e.Item.prototype.onFrame = function (a) {
    this.setX(this.x - this.speed * a);
    this.screenX > -this.width ? this.elem.css("transform", "translate3d(" + this.x + "em, 0, 0)") : this.remove();
  };
  e.Item.prototype.hit = function () {
    this.isHit = !0;
    this.game.caughtItem(this.type.score * (this.game.level + 1), this.type.time);
    if (0 < this.type.time && 0 === this.type.score) {
      window.santaApp.fire("sound-trigger", "glider_clock");
      var a = 10 <= this.type.time ? "+00:" + this.type.time : "+00:0" + this.type.time;
    } else window.santaApp.fire("sound-trigger", "generic_score"), a = this.type.score;
    this.subElem.hide();
    this.scoreElem.attr("class", "item-score")[0].textContent = a;
  };
  e.Item.calculateScore_ = function (a, c) {
    return (c.fast ? b.ITEM_SCORE_FAST : b.ITEM_SCORE_NORMAL) * (a + 1);
  };
  e.Item.calculateTime_ = function (a, c) {
    return c.fast ? b.ITEM_TIME_FAST : b.ITEM_TIME_NORMAL;
  };
  e.Item.pickRandomType = function () {
    for (var a = Math.random() * e.Item.TOTAL_ITEM_WEIGHT_, c = 0, d; (d = b.ITEM_TYPES[c]) && !(a -= d.weight, 0 > a); c++);
    return d;
  };
  e.Item.TOTAL_ITEM_WEIGHT_ = b.ITEM_TYPES.reduce(function (a, c) {
    return a + c.weight;
  }, 0);
  e.Obstacle = function (a) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $('<div class="obstacle hidden">');
    this.subElem = $("<div>").appendTo(this.elem);
    this.dead = !1;
    this.type = null;
    this.speed = 0;
    this.animateBack = !1;
    this.game.obstaclesElem.append(this.elem);
  };
  e.Obstacle.prototype = Object.create(e.Entity.prototype);
  e.shared.pools.mixin(e.Obstacle);
  e.Obstacle.prototype.onInit = function () {
    this.elem.removeClass("hidden");
    this.subElem[0].textContent = "";
    this.dead = !1;
    this.type = e.Obstacle.pickRandomType();
    this.width = this.type.width;
    this.height = this.type.height;
    this.xgap = this.type.xgap;
    this.ygap = this.type.ygap;
    this.marginTop = 0;
    this.type.margintop && (this.marginTop = this.type.margintop);
    this.elem.attr("class", "obstacle " + this.type.css);
    this.speed = this.type.fast ? b.ITEM_SPEED_FAST : b.ITEM_SPEED_NORMAL;
    this.speed *= Math.pow(b.OBSTACLE_SPEED_MULTIPLY_EACH_LEVEL, this.game.level);
    this.setPos(this.game.sceneSize.width, Math.random() * this.game.sceneSize.height * .4 + this.marginTop);
    this.yVariance = 0;
    this.elem.css("top", this.y + "em");
  };
  e.Obstacle.prototype.onDispose = function () {
    this.elem.addClass("hidden");
    this.dead = !0;
  };
  e.Obstacle.prototype.onFrame = function (a) {
    this.setX(this.x - this.speed * a);
    this.animateBack ? (this.yVariance -= this.speed * a, 0 >= this.yVariance && (this.animateBack = !1)) : (this.yVariance += this.speed * a, this.yVariance >= this.type.yVariance && (this.animateBack = !0));
    this.screenX > -this.type.width ? this.elem.css("transform", "translate3d(" + this.x + "em, " + this.yVariance + "em, 0)") : (this.elem.css("transform", ""), this.remove());
  };
  e.Obstacle.prototype.hit = function () {
    var a = this;
    e.Item.calculateScore_(this.game.level, this.type);
    this.game.player.hit();
    window.santaApp.fire("sound-trigger", "glider_hit");
    "animated balloon" == this.type.css && (this.elem.addClass("pop"), setTimeout(function () {
      a.elem.removeClass("pop");
      a.elem.css("transform", "");
      a.remove();
    }, 500));
  };
  e.Obstacle.calculateScore_ = function (a, c) {
    return (c.fast ? b.ITEM_SCORE_FAST : b.ITEM_SCORE_NORMAL) * (a + 1);
  };
  e.Obstacle.pickRandomType = function () {
    return b.OBSTACLE_TYPES[Math.floor(Math.random() * b.OBSTACLE_TYPES.length)];
  };
  e.utils = {};
  e.utils.restartAnimation = function (a) {
    a.find(".animated").addClass("resizing");
    setTimeout(function () {
      a.find(".animated").removeClass("resizing");
    }, 100);
  };
  e.Player = function (a, c) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $(c).css({
      left: "0",
      top: "0"
    });
    this.inputVector = {
      x: 0,
      y: 0
    };
    this.velocity = {
      x: new e.shared.utils.SmartValue(),
      y: new e.shared.utils.SmartValue()
    };
    this.hasPresent = !0;
    this.isHit = !1;
    this.elem.addClass("animated");
    this.reset();
  };
  e.Player.prototype = Object.create(e.Entity.prototype);
  e.Player.prototype.reset = function () {
    this.setPos(0, .5 * this.game.sceneSize.height);
    this.velocity.x.value = 0;
    this.shake = this.velocity.y.value = 0;
    this.hasPresent = !0;
    e.utils.restartAnimation(this.elem.parent());
    this.onFrame(0);
  };
  e.Player.prototype.onFrame = function (a) {
    var c = this.inputVector.x,
      d = this.inputVector.y,
      f = this.game.sceneSize.height - b.PLAYER.height,
      g = this.game.sceneSize.width - b.PLAYER.width;
    0 > this.screenY ? d = 1 : this.screenY > f && (d = -1);
    0 > this.screenX ? c = 1 : this.screenX > g && (c = -1);
    this.velocity.x.moveToTarget(c, a * b.PLAYER_ACCELERATION);
    this.velocity.y.moveToTarget(d, a * b.PLAYER_ACCELERATION);
    c = this.velocity.x.value * b.PLAYER_MAX_SPEED * a;
    d = this.velocity.y.value * b.PLAYER_MAX_SPEED * a;
    this.shake += a;
    this.setPos(this.x + c + Math.sin(3 * this.shake) * a, this.y + d + Math.sin(4 * this.shake) * a);
    this.elem.css("transform", "translate3D(" + this.x + "em, " + this.y + "em, 0) rotate(" + this.velocity.y.value * b.PLAYER_MAX_ROTATION + "deg)");
    this.checkCollisions_();
  };
  e.Player.prototype.hit = function () {
    if (!this.isHit) {
      var a = this,
        c = this.elem;
      this.isHit = !0;
      c.addClass("pulse crash");
      this.game.createCollision(this.screenX, this.screenY);
      setTimeout(function () {
        c.removeClass("crash");
      }, 700);
      setTimeout(function () {
        a.isHit = !1;
        c.removeClass("pulse");
      }, 1E3 * b.PLAYER_PULSE_TIME);
    }
  };
  e.Player.prototype.checkCollisions_ = function () {
    if (!this.isHit) {
      var a = this.screenX + 5,
        c = this.screenY + 5;
      this.game.forEachCollidable(function (d) {
        d.yVariance = d.yVariance || 0;
        a < d.screenX + d.xgap + d.width && a + b.PLAYER.width > d.screenX + d.xgap && c < d.screenY + d.ygap + d.yVariance + d.height && b.PLAYER.height + c > d.screenY + d.ygap + d.yVariance && d.hit();
      });
    }
  };
  e.Player.prototype.dropPresent = function () {
    if (this.hasPresent) {
      var a = this.elem,
        c = this;
      this.hasPresent = !1;
      a.addClass("drop");
      window.santaApp.fire("sound-trigger", "glider_presentdrop");
      setTimeout(function () {
        a.removeClass("drop");
        c.game.createPresent(c.screenX + b.PLAYER_PRESENT_X, c.screenY + b.PLAYER_PRESENT_Y);
      }, 200);
      setTimeout(function () {
        c.hasPresent = !0;
      }, 1E3 * b.TIME_BETWEEN_PRESENTS);
    }
  };
  e.Present = function (a) {
    e.Entity.call(this);
    this.game = a;
    this.elem = $('<div class="present hidden" />');
    this.elem.addClass("present-" + Math.ceil(Math.random() * b.TOTAL_PRESENTS));
    a.presentsElem.append(this.elem);
  };
  e.Present.prototype = Object.create(e.Entity.prototype);
  e.shared.pools.mixin(e.Present);
  e.Present.prototype.onInit = function (a, c) {
    this.elem.removeClass("hidden");
    this.setPos(a, c);
    this.elem.css("transform", "translate3d(" + this.x + "em, " + this.y + "em, 0)");
    this.dead = !1;
    this.velocity = b.PRESENT_INITIAL_VELOCITY;
  };
  e.Present.prototype.remove = function () {
    this.elem.addClass("hidden");
    e.Present.push(this);
  };
  e.Present.prototype.onDispose = function () {
    this.elem.addClass("hidden");
    this.dead = !0;
  };
  e.Present.prototype.onFrame = function (a) {
    if (!this.dead) {
      var c = this.screenY;
      a = Math.min(a, .05);
      this.screenY < this.game.sceneSize.height ? (this.velocity += b.PRESENT_GRAVITY * a, this.setY(this.y + this.velocity * a), this.elem.css("transform", "translate3d(" + this.x + "em, " + this.y + "em, 0)"), this.checkCollisions_(c)) : this.remove();
    }
  };
  e.Present.prototype.checkCollisions_ = function (a) {
    const previousTop = a;
    const previousBottom = previousTop + b.PRESENT.height;
    const currentBottom = this.screenY + b.PRESENT.height;
    const fall = this.screenY - previousTop;
    this.game.forEachActiveChimney(chimney => {
      if (this.dead) return;
      const top = chimney.screenY;
      const bottom = top + chimney.height;
      if (currentBottom < top || previousTop > bottom) return;

      // Only count horizontal overlap while the gift is passing the chimney mouth.
      const enter = fall > 0 ? Math.max(0, (top - previousBottom) / fall) : 0;
      const leave = fall > 0 ? Math.min(1, (bottom - previousTop) / fall) : 1;
      const travel = chimney.parent.screenX - chimney.parent.previousScreenX;
      const leftAtStart = chimney.screenX - travel * (1 - enter);
      const leftAtEnd = chimney.screenX - travel * (1 - leave);
      const edgeTolerance = .65;
      const left = Math.min(leftAtStart, leftAtEnd) - edgeTolerance;
      const right = Math.max(leftAtStart, leftAtEnd) + chimney.width + edgeTolerance;
      if (this.screenX <= right && this.screenX + b.PRESENT.width >= left) {
        this.remove();
        chimney.hit();
      }
    });
  };
  e.shared.Gameover = class {
    constructor(a, c = !1) {
      this.game = a;
      this._hasPlayExtra = "boolean" === typeof c && c;
    }
    show(a, c) {
      window.santaApp.fire("game-stop", {
        score: a || this.game && this.game.scoreboard && this.game.scoreboard.score || 0,
        level: c || 0,
        hasPlayExtra: this._hasPlayExtra
      });
    }
  };
  e.shared.Scoreboard = h;
  function n(a, c) {
    a = b ? b[a] : void 0;
    return +a === a ? a : c;
  }
  function h(a, c, d) {
    this.game = a;
    this.initialCountdown_ = n("INITIAL_COUNTDOWN", 60);
    this.levels = d || 0;
    this.score = this.level = 0;
    this.countdown = this.initialCountdown_;
    this.losing = !1;
    this.lastSeconds = NaN;
    this.announceTimeout_ = 0;
  }
  h.prototype.reset = function () {
    this.restart();
    this.score = this.level = 0;
  };
  h.prototype.restart = function () {
    this.lastSeconds = NaN;
    this.countdown = this.initialCountdown_;
    this.losing = !1;
    this.announce_();
  };
  h.prototype.onFrame = function (a) {
    this.countdown -= a;
    const c = Math.ceil(this.countdown);
    c !== this.lastSeconds && (this.lastSeconds = c, 0 < a && (0 > this.countdown && (this.countdown = 0, this.game.gameover()), a = n("COUNTDOWN_FLASH", 10), a = c <= a && 0 !== c, this.losing !== a && (this.losing = a, 0 < c && window.santaApp.fire("sound-trigger", a ? "game_hurry_up" : "game_hurry_up_end"))), this.announce_());
  };
  h.prototype.addScore = function (a) {
    a && (this.score += a, this.announce_());
  };
  h.prototype.setLevel = function (a) {
    this.level !== a && (this.level = a, this.announce_());
  };
  h.prototype.addTime = function (a) {
    a && (this.countdown += a, this.announce_());
  };
  h.prototype.announce_ = function () {
    window.clearTimeout(this.announceTimeout_);
    this.announceTimeout_ = window.setTimeout(() => {
      window.santaApp.fire("game-score", {
        score: this.score,
        level: this.level + 1,
        maxLevel: this.levels,
        time: this.lastSeconds || this.countdown
      });
    }, 1);
  };
  function p(a) {
    "string" === typeof a && (a = a.split(/\s+/g));
    return a.filter(Boolean);
  }
  e.shared.Tutorial = class {
    constructor(a) {
      this._tutorials = p(a);
      this._dismissed = new Set();
    }
    start() {
      window.santaApp.fire("tutorial-queue", this._tutorials);
    }
    off(a, ...c) {
      a = p(a).concat(c).filter(a => {
        if (this._dismissed.has(a)) return !1;
        this._dismissed.add(a);
        return !0;
      });
      a.length && window.santaApp.fire("tutorial-dismiss", a);
    }
    dispose() {}
  };
  e.Game = function (a) {
    this.root = new e.Entity();
    this.elem = $(a);
    this.itemsElem = this.elem.find(".items");
    this.bgElem = this.elem.find(".bg");
    this.sceneElem = this.elem.find(".scene");
    this.cloudsElem = this.elem.find(".clouds");
    this.buildingsElem = this.elem.find(".buildings");
    this.obstaclesElem = this.elem.find(".obstacles");
    this.presentsElem = this.elem.find(".presents");
    this.collisionsElem = this.elem.find(".collisions");
    this.sceneSize = {
      width: 0,
      height: 0
    };
    this.hidden = this.paused = this.isPlaying = !1;
    this.isMobile = e.shared.utils.touchEnabled;
    this.scale = 1;
    this.pixelMultiplier = 1 / b.BASE_FONT_SIZE;
    this.watchSceneSize_();
    this.gameStartTime = +new Date();
    this.player = new e.Player(this, this.elem.find(".player"));
    this.scoreboard = new e.shared.Scoreboard(this, this.elem.find(".board"), b.TOTAL_LEVELS);
    this.gameoverView = new e.shared.Gameover(this, this.elem.find(".gameover"));
    this.tutorial = new e.shared.Tutorial("device-tilt keys-arrows keys-space spacenav-arrows spacenav-space");
    this.controls = new e.Controls(this);
    this.bgElem.addClass("frozen");
    this.player.elem.addClass("frozen");
    this.onFrame = this.onFrame.bind(this);
    this.preloadPools_();
  };
  e.Game.prototype.preloadPools_ = function () {
    e.Present.pool(this);
    e.Present.pool(this);
    e.Collision.pool(this);
    e.Collision.pool(this);
    for (var a = 0; 5 > a; a++) e.Item.pool(this);
    for (a = 0; 12 > a; a++) e.Obstacle.pool(this);
    for (a = 0; 20 > a; a++) e.Building.pool(this);
    for (a = 0; 20 > a; a++) e.Cloud.pool(this);
  };
  e.Game.prototype.start = function () {
    this.restart();
    this.tutorial.start();
  };
  e.Game.prototype.restart = function () {
    this.root.children.forEach(function (a) {
      a.remove();
    });
    this.root.children = [];
    this.bgElem.removeClass("frozen");
    this.player.elem.removeClass("frozen");
    this.bgElem.find(".sky").remove();
    this.bgElem.find(".mountains").remove();
    this.bgElem.find(".trees").remove();
    this.bgElem.prepend('<div class="sky"></div><div class="mountains"></div><div class="trees"></div>');
    this.level = 0;
    this.nextLevel = b.LEVEL_DURATION;
    this.buildingSpeed = b.BUILDING_START_SPEED;
    this.paused = !1;
    this.nextBuilding = this.nextCloud = this.nextObstacle = this.nextItem = 0;
    this.scoreboard.reset();
    this.controls.reset();
    this.player.reset();
    window.santaApp.fire("sound-ambient", "music_start_ingame");
    window.santaApp.fire("sound-ambient", "glider_start");
    window.santaApp.fire("analytics-track-game-start", {
      gameid: "glider"
    });
    this.unfreezeGame();
  };
  e.Game.prototype.onFrame = function () {
    if (this.isPlaying) {
      var a = +new Date() / 1E3,
        c = a - this.lastFrame;
      this.lastFrame = a;
      this.controls.onFrame(c);
      this.player.onFrame(c);
      this.scoreboard.onFrame(c);
      this.updateItems_(c);
      this.updateObstacles_(c);
      this.updateBuildings_(c);
      this.updateClouds_(c);
      this.updateLevel_(c);
      const dead = [];
      const presents = [];
      this.root.walk(entity => {
        if (entity instanceof e.Present) {
          presents.push(entity);
        } else {
          entity.onFrame(c);
          if (entity.dead) dead.push(entity);
        }
      });
      for (const present of presents) {
        present.onFrame(c);
        if (present.dead) dead.push(present);
      }
      for (const entity of dead) entity.parent.removeChild(entity);
      this.requestId = window.requestAnimationFrame(this.onFrame);
    }
  };
  e.Game.prototype.setScale = function (a) {
    var c = b.BASE_FONT_SIZE * a;
    this.scale = a;
    this.pixelMultiplier = 1 / c;
    this.elem.css("font-size", c + "px");
    e.utils.restartAnimation(this.elem);
  };
  e.Game.prototype.updateItems_ = function (a) {
    this.nextItem -= a;
    0 < this.nextItem || (a = e.Item.pop(this), this.root.addChild(a), a = b.ITEM_SPAWN_VARIANCE * Math.pow(b.ITEM_SPAWN_MULTIPLY_EACH_LEVEL, this.level), this.nextItem = b.ITEM_SPAWN_INTERVAL * Math.pow(b.ITEM_SPAWN_MULTIPLY_EACH_LEVEL, this.level) - a / 2 + Math.random() * a);
  };
  e.Game.prototype.createPresent = function (a, c) {
    a = e.Present.pop(this, a, c);
    this.root.addChild(a);
  };
  e.Game.prototype.createCollision = function () {
    var a = e.Collision.pop(this, this.player.screenX, this.player.screenY);
    this.root.addChild(a);
  };
  e.Game.prototype.updateObstacles_ = function (a) {
    this.nextObstacle -= a;
    0 < this.nextObstacle || (a = e.Obstacle.pop(this), this.root.addChild(a), a = b.OBSTACLE_SPAWN_VARIANCE * Math.pow(b.OBSTACLE_SPAWN_MULTIPLY_EACH_LEVEL, this.level), this.nextObstacle = b.OBSTACLE_SPAWN_INTERVAL * Math.pow(b.OBSTACLE_SPAWN_MULTIPLY_EACH_LEVEL, this.level) - a / 2 + Math.random() * a);
  };
  e.Game.prototype.updateClouds_ = function (a) {
    this.nextCloud -= a;
    0 < this.nextCloud || (a = e.Cloud.pop(this), this.root.addChild(a), a = b.CLOUD_SPAWN_VARIANCE, this.nextCloud = b.CLOUD_SPAWN_INTERVAL - a / 2 + Math.random() * a);
  };
  e.Game.prototype.updateBuildings_ = function (a) {
    this.nextBuilding -= a;
    0 < this.nextBuilding || (a = e.Building.pop(this), this.root.addChild(a), this.nextBuilding = b.BUILDING_SPAWN_BASE + b.BUILDING_SPAWN_INTERVAL * Math.pow(b.BUILDING_SPAWN_MULTIPLY_EACH_LEVEL, this.level));
  };
  e.Game.prototype.updateLevel_ = function (a) {
    this.nextLevel -= a;
    0 < this.nextLevel || (this.level++, this.scoreboard.setLevel(this.level), this.buildingSpeed += b.BUILDING_SPEED_PER_LEVEL, this.nextLevel = b.LEVEL_DURATION);
  };
  e.Game.prototype.forEachCollidable = function (a) {
    this.root.walk(function (c) {
      (c instanceof e.Item && !c.isHit || c instanceof e.Obstacle || c instanceof e.Building) && a(c);
    });
  };
  e.Game.prototype.forEachActiveChimney = function (a) {
    this.root.walk(function (c) {
      c instanceof e.Chimney && !c.isHit && !c.parent.dead && a(c);
    });
  };
  e.Game.prototype.caughtItem = function (a, c) {
    this.scoreboard.addScore(a);
    this.scoreboard.addTime(c);
  };
  e.Game.prototype.freezeGame = function () {
    this.isPlaying = !1;
    window.cancelAnimationFrame(this.requestId);
    this.controls.clearInput_();
    this.elem.addClass("frozen");
  };
  e.Game.prototype.unfreezeGame = function () {
    this.isPlaying || (this.isPlaying = !0, this.elem.removeClass("frozen"), this.lastFrame = +new Date() / 1E3, this.requestId = window.requestAnimationFrame(this.onFrame));
  };
  e.Game.prototype.gameover = function () {
    this.freezeGame();
    this.gameoverView.show();
    window.santaApp.fire("sound-trigger", "glider_game_over");
    window.santaApp.fire("sound-trigger", "music_ingame_gameover");
    window.santaApp.fire("analytics-track-game-over", {
      gameid: "glider",
      score: this.scoreboard.score,
      level: this.level,
      timePlayed: new Date() - this.gameStartTime
    });
  };
  e.Game.prototype.pause = function () {
    this.paused = !0;
    this.freezeGame();
  };
  e.Game.prototype.resume = function () {
    this.paused = !1;
    this.unfreezeGame();
  };
  e.Game.prototype.watchSceneSize_ = function () {
    const resize = () => {
      const width = this.bgElem.width();
      const height = this.bgElem.height();
      if (!width || !height) return;
      // Keep enough of the world visible on short screens and large desktops alike.
      this.setScale(Math.min(width / 1400, height / 1150, b.MAX_SCALE));
      this.sceneSize.width = this.px2em(width);
      this.sceneSize.height = this.px2em(height);
    };
    resize();
    $(window).on("resize.glider", resize);
  };
  e.Game.prototype.px2em = function (a) {
    return a * this.pixelMultiplier;
  };
  e.Game.prototype.dispose = function () {
    this.isPlaying && window.santaApp.fire("analytics-track-game-quit", {
      gameid: "glider",
      timePlayed: new Date() - this.gameStartTime,
      level: this.level
    });
    this.freezeGame();
    window.cancelAnimationFrame(this.requestId);
    $(window).off(".glider");
    $(document).off(".glider");
    this.elem.off(".glider");
    this.tutorial.dispose();
    e.Cloud.pool_ = [];
    e.Item.pool_ = [];
    e.Obstacle.pool_ = [];
    e.Building.pool_ = [];
  };
  _globalExport = e.Game;
}).call(self);
var Game = _globalExport;
sceneApi.preload.sounds('glider_load_sounds');
sceneApi.preload.images('img/bg-mountains.svg', 'img/bg-tile-trees.svg', 'img/cloud.svg', 'img/hit-beam.svg', 'img/hit-box.svg', 'img/hit-fireworks-center.svg', 'img/hit-fireworks-spark.svg', 'img/hit-house-01.svg', 'img/hit-house-02.svg', 'img/hit-house-03.svg', 'img/hit-house-04.svg', 'img/hit-house-05.svg', 'img/hit-house-06.svg', 'img/hit-house-07.svg', 'img/hit-house-08.svg', 'img/hit-house-09.svg', 'img/hit-house-10.svg', 'img/hit-house-11.svg', 'img/hit-house-12.svg', 'img/hit-house-13.svg', 'img/hit-house-14.svg', 'img/hit-house-15.svg', 'img/hit-house-16.svg', 'img/hit-house-17.svg', 'img/hit-house-18.svg', 'img/hit-house-19.svg', 'img/hit-house-20.svg', 'img/hit-house-21.svg', 'img/hit-house-22.svg', 'img/hit-house-23.svg', 'img/hit-house-23.svg', 'img/hit-tree-1.svg', 'img/hit-tree-2.svg', 'img/logo.svg', 'img/orb-santa-back.svg', 'img/orb-santa-front.svg', 'img/orb-snow-back.svg', 'img/orb-snow-front.svg', 'img/orb-time-back.svg', 'img/orb-time-front.svg', 'img/pin-elf-glider.svg', 'img/points-100.svg', 'img/points-200.svg', 'img/points-300.svg', 'img/present-01.svg', 'img/present-02.svg', 'img/present-03.svg', 'img/present-04.svg', 'img/present-05.svg', 'img/present-06.svg', 'img/present-07.svg', 'img/present-08.svg', 'img/stars-tile.svg', 'img/treat-candy.svg');
const game = new Game(document.getElementById('module-glider'));
sceneApi.addEventListener('pause', ev => game.pause());
sceneApi.addEventListener('resume', ev => game.resume());
sceneApi.addEventListener('restart', ev => game.restart());
sceneApi.config({
  pause: true,
  sound: [],
  tilt: true,
  tiltStartPaused: false,
  keyboard: true
});
sceneApi.ready(async () => {
  game.start();
});
