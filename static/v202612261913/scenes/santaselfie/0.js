import { s as sceneApi } from '../../_8bd78be3.js';
import '../../_7108bf0d.js';
var _globalExport;
(function () {
  var c = {};
  c.utils = function () {
    var b = {};
    return {
      distance: function (a, b) {
        return Math.sqrt(a * a + b * b);
      },
      randomLoop: function (a, b, d) {
        window.setTimeout(function () {
          a();
          c.utils.randomLoop(a, b, d);
        }, Math.max(b, Math.random() * d));
      },
      triggerStart: function (a) {
        b[a] || (window.santaApp.fire("sound-trigger", a + "_start"), b[a] = !0);
      },
      triggerStop: function (a) {
        b[a] && (window.santaApp.fire("sound-trigger", a + "_stop"), b[a] = !1);
      },
      triggerOnce: function (a) {
        b[a] || (window.santaApp.fire("sound-trigger", a), b[a] = !0);
      },
      triggerReset: function (a) {
        b[a] = !1;
      }
    };
  }();
  c.Face = function (b, a) {
    this.game_ = b;
    this.eyes = a.find(".eye");
    this.eyebrows = a.find(".eyebrow");
    this.nose = a.find(".nose");
    this.face = a.find(".Face");
  };
  c.Face.prototype.start = function () {
    c.utils.randomLoop(function () {
      this.eyes.each(function (b, a) {
        $(a).addClass("eye--blink");
        window.setTimeout(function () {
          $(a).removeClass("eye--blink");
        }, 200);
      }, this);
    }.bind(this), 1E3, 8E3);
  };
  c.Face.prototype.mouseChanged = function (b, a) {
    function e(a, b, d) {
      a.css({
        transform: "translate3d(" + b + "em, " + d + "em, 0)"
      });
    }
    function d(b) {
      var d = this.nose[0].getBoundingClientRect(),
        e = a.x - (d.left + d.right) / 2;
      d = a.y - 86 - (d.top + d.bottom) / 2;
      return Math.sqrt(e * e + d * d) < b;
    }
    if (b !== this.game_.mouse) throw Error("unexpected mouse callback");
    e(this.eyes, 10 * a.relX, 5 * a.relY);
    e(this.eyebrows, 0, 5 * b.relY);
    e(this.face, 10 * a.relX, 5 * a.relY);
    b = this.game_.tools;
    this.face.toggleClass("Face--hairdryerLeft", b.hairdryer.isSelected && a.down && -.3 > a.relX);
    this.face.toggleClass("Face--hairdryerRight", b.hairdryer.isSelected && a.down && .3 < a.relX);
    this.face.toggleClass("Face--hairdryerCenter", b.hairdryer.isSelected && a.down && .3 > Math.abs(a.relX));
    this.face.toggleClass("Face--alarmed", b.clipper.isSelected);
    this.face.toggleClass("Face--shaving", b.clipper.isSelected && a.down && d.call(this, 120));
    this.face.toggleClass("Face--decorating", !!(b.selectedTool && b.selectedTool.decoration && a.down && this.game_.cloth.isPlacingDecor));
  };
  c.Constants = {
    CANVAS_WIDTH: 1200,
    CANVAS_HEIGHT: 1400,
    CLOTH_HEIGHT: 25,
    CLOTH_WIDTH: 22,
    START_Y: 670,
    SPACING: 20,
    TIME_STEP: 16,
    PHYSICS_DELTA: .001024,
    PHYSICS_ACCURACY: 3,
    MOUSE_INFLUENCE: 20,
    MOUSE_CUT: 20,
    GRAVITY: 2E3,
    TEAR_DISTANCE: 80,
    ADD_DISTANCE: 100,
    DAMPING: .8,
    HAIRDRYER_FORCE: 5500,
    NEAR_SANTA_DIM: 230,
    DECORATION_SCALE: .8,
    DEFAULT_CUSTOM_COLOR: "a0522d",
    MAX_CUSTOM_COLORS: 12,
    INTERACTION_URL_DELAY: 250
  };
  c.Point = function (b, a) {
    this.game_ = b;
    this.options = a;
    this.x = a.x;
    this.y = a.y;
    this.px = this.x;
    this.py = this.y;
    this.vy = this.vx = 0;
    this.pinned = a.pinned || !1;
    this.rotation = a.rotation || 2 * Math.random() * Math.PI;
    this.constraints = a.constraints || [];
    this.draw = a.hasOwnProperty("draw") ? a.draw : !0;
    this.constrain = a.hasOwnProperty("constrain") ? a.constrain : !0;
    this.decoration = this.pattern = this.spray = null;
    this.decorOffsetY = this.decorOffsetX = 0;
    b = Math.abs(43758.5453 * Math.sin(12.9898 * this.x + 78.233 * this.y)) % 1;
    a = Math.abs(58392.1947 * Math.sin(73.1592 * this.x + 91.357 * this.y)) % 1;
    this.dotOffsetX = 12 * (Math.abs(24634.6345 * Math.sin(39.3456 * this.x + 11.789 * this.y)) % 1 - .5);
    this.dotOffsetY = 12 * (a - .5);
    this.dotRadius = 12 + 4 * b;
    this.triangleRotation = 2 * Math.random() * Math.PI;
    this.waveStrokes = [0];
  };
  c.Point.prototype.reset = function () {
    if (this.draw) {
      var b = this.decoration,
        a = this.spray,
        e = this.pattern;
      var d = new c.Point(this.game_, this.options);
      d.decoration = b;
      d.decorOffsetX = this.decorOffsetX;
      d.decorOffsetY = this.decorOffsetY;
      d.spray = a;
      d.pattern = e;
      d.triangleRotation = this.triangleRotation;
      d.waveStrokes = this.waveStrokes;
    } else d = new c.Point(this.game_, this.options);
    d.draw = !0;
    d.constrain = !0;
    return d;
  };
  c.Point.prototype.update = function (b) {
    var a = c.Constants.MOUSE_CUT,
      e = c.Constants.MOUSE_INFLUENCE,
      d = c.Constants.GRAVITY,
      f = c.Constants.DAMPING,
      g = c.Constants.HAIRDRYER_FORCE,
      k = c.Constants.PHYSICS_DELTA,
      h = this.game_.tools.selectedTool,
      l = this.game_.mouse.scaleFactor,
      n = this.x * l - b.x;
    l = c.utils.distance(n, this.y * l - b.y);
    b.down && (this.game_.tools.clipper.isSelected && l < a && (this.game_.interactionDone(), this.removeConstraint()), this.game_.tools.hairdryer.isSelected && this.addForce(n / Math.abs(n) * g, 0), !h && l < e && (this.px = this.x - (b.x - b.px), this.py = this.y - (b.y - b.py)));
    this.addForce(0, d);
    b = this.x + (this.x - this.px) * f + this.vx / 2 * k;
    f = this.y + (this.y - this.py) * f + this.vy / 2 * k;
    this.px = this.x;
    this.py = this.y;
    this.x = b;
    this.y = f;
    this.vy = this.vx = 0;
  };
  c.Point.prototype.drawHair = function (b, a, e) {
    if (this.draw) {
      var d = Math.sin(this.rotation),
        f = Math.cos(this.rotation),
        g = b.width,
        k = b.height;
      a.save();
      a.setTransform(f, d, -d, f, this.x * e, this.y * e);
      a.drawImage(b, -g / 2, -k / 2, g, k);
      a.restore();
    }
  };
  c.Point.prototype.drawSpray = function (b, a) {
    this.spray && this.draw && b.drawImage(this.spray, (this.x - this.spray.width / 2) * a, (this.y - this.spray.height / 2) * a, this.spray.width * a, this.spray.height * a);
  };
  c.Point.prototype.drawPattern = function (b, a, e) {
    if (this.pattern && !this.decoration && this.draw) if ("spray--triangle" === this.pattern.id) {
      var d = this.x * a,
        f = this.y * a,
        g = 55 * a,
        k = g / Math.sqrt(3);
      b.save();
      b.translate(d, f);
      b.rotate(this.triangleRotation);
      b.strokeStyle = e;
      b.lineWidth = 5 * a;
      b.lineCap = "round";
      b.lineJoin = "round";
      b.beginPath();
      b.moveTo(0, -k);
      b.lineTo(g / 2, k / 2);
      b.lineTo(-g / 2, k / 2);
      b.closePath();
      b.stroke();
      b.restore();
    } else "spray--whitedots" === this.pattern.id && (d = (this.x + this.dotOffsetX) * a, f = (this.y + this.dotOffsetY) * a, a *= this.dotRadius, b.fillStyle = e, b.beginPath(), b.arc(d, f, a, 0, 2 * Math.PI), b.fill());
  };
  c.Point.prototype.drawDecoration = function (b, a) {
    if (this.decoration && this.draw) {
      var e = this.decoration.width * c.Constants.DECORATION_SCALE,
        d = this.decoration.height * c.Constants.DECORATION_SCALE;
      b.drawImage(this.decoration, (this.x + this.decorOffsetX - e / 2) * a, (this.y + this.decorOffsetY - d / 2) * a, e * a, d * a);
    }
  };
  c.Point.prototype.resolveConstraints = function (b) {
    if (this.pinned) this.x = this.px, this.y = this.py;else {
      for (var a = this.constraints.length; a--;) this.resolveConstraint(b[this.constraints[a]]);
      b = c.Constants.CANVAS_WIDTH - 1;
      a = c.Constants.CANVAS_HEIGHT - 1;
      this.x > b ? this.x = 2 * b - this.x : 1 > this.x && (this.x = 2 - this.x);
      1 > this.y ? this.y = 2 - this.y : this.y > a && (this.y = a, this.draw = !1);
    }
  };
  c.Point.prototype.removeConstraint = function () {
    this.pinned = this.constrain = !1;
  };
  c.Point.prototype.addForce = function (b, a) {
    this.vx += b;
    this.vy += a;
  };
  c.Point.prototype.pin = function () {
    this.pinned = !0;
  };
  c.Point.prototype.resolveConstraint = function (b) {
    if (this.constrain) {
      var a = c.Constants.TEAR_DISTANCE,
        e = c.Constants.SPACING,
        d = this.x - b.x,
        f = this.y - b.y,
        g = c.utils.distance(d, f);
      e = (e - g) / g;
      this.game_.tools.clipper.isSelected && f > a && this.removeConstraint();
      a = d * e * .5;
      f = f * e * .5;
      this.x += a;
      this.y += f;
      b.x -= a;
      b.y -= f;
    }
  };
  c.encoding = {
    LETTERS: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    MAX_STATES: 1378,
    encode: function (b) {
      for (var a = "", e = 1, d = 0; d < b.length; d++) b[d] === b[d + 1] ? e++ : (a += e + c.encoding.stateToLetters_(b[d]), e = 1);
      return a;
    },
    decode: function (b, a) {
      for (var e = c.encoding.LETTERS, d = /([0-9]+)([A-Z]|[a-z][A-Za-z])/g, f = [], g; f.length < a && (g = d.exec(b));) for (var k = 1 === g[2].length ? e.indexOf(g[2]) : 26 + 52 * (e.indexOf(g[2][0]) - 26) + e.indexOf(g[2][1]), h = Number(g[1]); 0 < h && f.length < a; h--) f.push(k);
      return f;
    },
    stateToLetters_: function (b) {
      var a = c.encoding.LETTERS;
      return b >= c.encoding.MAX_STATES ? (console.error("[SantaSelfie] Beard point state " + b + " is too large to encode"), a[0]) : 26 > b ? a[b] : a[26 + Math.floor((b - 26) / 52)] + a[(b - 26) % 52];
    }
  };
  c.Cloth = function (b, a) {
    this.canvas = a;
    this.ctx = this.canvas.getContext("2d");
    this.hairCanvas = document.createElement("canvas");
    this.game_ = b;
    this.mouse = {
      down: !1,
      x: 0,
      y: 0,
      px: 0,
      py: 0
    };
    this.canPlaceDecoration = !0;
    this.lastPatternPoint = null;
    this.waveStarts = new Set();
    this.waveStroke = 0;
    this.isPlacingDecor = this.nearBeard = !1;
  };
  c.Cloth.prototype.start = function () {
    this.hairShape = this.drawHairShape_();
    this.points = this.drawInitialCloth();
    $(this.canvas).on("click.santaselfie touchend.santaselfie", this.addHair_.bind(this));
    $(window).on("resize.santaselfie", function () {
      this.hairShape = this.drawHairShape_();
    }.bind(this));
  };
  c.Cloth.prototype.resetCloth = function () {
    this.points = this.drawInitialCloth();
    this.waveStarts.clear();
    this.game_.tools.updateCustomSpraySoldOut(!1);
    this.game_.interactionDone();
  };
  c.Cloth.prototype.mouseChanged = function (b, a) {
    if (b !== this.game_.mouse) throw Error("unexpected mouse callback");
    var e = !1,
      d = this.game_.tools,
      f = this.canvas.getBoundingClientRect(),
      g = b.transformCoordinates(b.x, b.y, f);
    f = this.mouse.down;
    this.mouse.px = this.mouse.x;
    this.mouse.py = this.mouse.y;
    this.mouse.x = g.x;
    this.mouse.y = g.y;
    this.mouse.down = g.down;
    this.canPlaceDecoration || (this.canPlaceDecoration = !a.down);
    a.down || (this.lastPatternPoint = null);
    if (this.mouse.down && d.selectedTool && (d.selectedTool.spray || d.hairclean.isSelected || d.selectedTool.decoration || d.clipper.isSelected)) {
      b = b.scaleFactor;
      g = !1;
      for (var k = null, h = Infinity, l = this.points.length; l--;) if (this.points[l].draw) {
        var n = c.utils.distance(this.points[l].x * b - this.mouse.x, this.points[l].y * b - this.mouse.y);
        c.utils.distance(this.points[l].options.x * b - this.mouse.x, this.points[l].options.y * b - this.mouse.y) < c.Constants.SPACING * b && (d.clipper.isSelected && (g = this.nearBeard = !0), d.selectedTool.spray && !d.selectedTool.isPattern && (this.points[l].spray = d.selectedTool.spray, e = !0), d.hairclean.isSelected && (this.points[l].spray = null, this.points[l].pattern = null, this.points[l].decoration = null, this.points[l].decorOffsetX = 0, this.points[l].decorOffsetY = 0, e = !0));
        d.selectedTool.decoration && n < 70 * b && (this.isPlacingDecor = !0, this.canPlaceDecoration && n < h && (h = n, k = this.points[l]));
      }
      k && this.canPlaceDecoration && (k.decoration = d.selectedTool.decoration, k.decorOffsetX = this.mouse.x / b - k.x, k.decorOffsetY = this.mouse.y / b - k.y, window.santaApp.fire("sound-trigger", "selfie_item"), this.canPlaceDecoration = !1, e = !0);
      d.selectedTool.isPattern && this.sprayPatternStroke_(d.selectedTool, f ? this.mouse.px : this.mouse.x, f ? this.mouse.py : this.mouse.y, b) && (e = !0);
      g || (this.nearBeard = !1);
    }
    a.down || (this.isPlacingDecor = !1);
    d.selectedTool && d.selectedTool.spray && a.down && a.x > c.Constants.NEAR_SANTA_DIM ? c.utils.triggerStart("selfie_color") : a.down || c.utils.triggerStop("selfie_color");
    this.nearBeard && d.clipper.isSelected && a.down ? c.utils.triggerStart("selfie_shave_cutting") : this.nearBeard && a.down || c.utils.triggerStop("selfie_shave_cutting");
    e && this.game_.interactionDone();
  };
  c.Cloth.prototype.sprayPatternStroke_ = function (b, a, e, d) {
    const f = this.mouse.x - a,
      g = this.mouse.y - e,
      k = Math.max(1, Math.ceil(c.utils.distance(f, g) / (c.Constants.SPACING * d / 2))),
      h = "wave" === b.patternType;
    let l = !1;
    for (let n = 1; n <= k; n++) {
      const p = a + f * n / k,
        m = e + g * n / k,
        q = this.closestPoint_(p, m, 70 * d, d),
        r = this.lastPatternPoint;
      if (q && q !== r) {
        if (h) {
          if (r && c.utils.distance(p - r.options.x * d, m - r.options.y * d) < .75 * c.Constants.SPACING * d) continue;
          r || (this.waveStarts.add(this.points.indexOf(q)), this.waveStroke++);
          q.waveStrokes = q.pattern === b.spray ? q.waveStrokes.concat(this.waveStroke) : [this.waveStroke];
        } else if (r && c.utils.distance(q.options.x - r.options.x, q.options.y - r.options.y) < b.patternSpacing) continue;
        q.pattern = b.spray;
        "triangle" === b.patternType && (q.triangleRotation = 2 * Math.random() * Math.PI);
        this.lastPatternPoint = q;
        l = !0;
      }
    }
    return l;
  };
  c.Cloth.prototype.closestPoint_ = function (b, a, e, d) {
    let f = null;
    for (const g of this.points) {
      if (!g.draw) continue;
      const k = c.utils.distance(g.options.x * d - b, g.options.y * d - a);
      k < e && (e = k, f = g);
    }
    return f;
  };
  c.Cloth.prototype.drawInitialCloth = function () {
    function b(a, b) {
      a = n({
        x: l + a * g,
        y: k - b * g,
        pinned: !0
      });
      h.push(a);
    }
    function a(a, b) {
      a = n({
        x: l + 60 + a * g,
        y: k - 165 - b * g,
        pinned: !0
      });
      h.push(a);
    }
    for (var e = c.Constants.CANVAS_WIDTH, d = c.Constants.CLOTH_WIDTH, f = c.Constants.CLOTH_HEIGHT, g = c.Constants.SPACING, k = c.Constants.START_Y, h = [], l = e / 2 - d * g / 2, n = function (a) {
        return new c.Point(this.game_, a);
      }.bind(this), p = 0; p <= f; p++) for (var m = 0; m <= d; m++) {
      var q = [];
      0 < m && q.push(h.length - 1);
      0 < p && q.push(m + (p - 1) * (d + 1));
      var r = l + m * g,
        v = k + p * g,
        u = 5 > v || c.utils.distance(r - e / 2, v - k - 30) < (d + 2) * g / 2,
        t = d / 2;
      q = n({
        x: r,
        y: v,
        pinned: u,
        constraints: q,
        draw: p > f - t ? (m - t) * (m - t) + (p - (f - t)) * (p - (f - t)) < t * t : !0
      });
      h.push(q);
    }
    for (p = 1; 5 > p; p++) for (m = 0; 2 > m; m++) b(m, p), b(m + d - 1, p);
    for (m = 3; 11 > m; m++) a(m, 3);
    for (m = 3; 12 > m; m++) a(m, 2);
    for (m = 4; 12 > m; m++) a(m, 1);
    for (m = 5; 11 > m; m++) a(m, 0);
    return h;
  };
  c.Cloth.prototype.drawHairShape_ = function () {
    var b = this.hairCanvas.getContext("2d"),
      a = this.game_.mouse.scaleFactor;
    this.hairCanvas.width = 53 * a;
    this.hairCanvas.height = 52 * a;
    b.scale(a, a);
    b.fillStyle = "#ffffff";
    b.beginPath();
    b.moveTo(47, 30);
    b.bezierCurveTo(46, 28, 49, 25, 49, 23);
    b.bezierCurveTo(48, 20, 47, 18, 46, 15);
    b.bezierCurveTo(44, 15, 46, 18, 40, 19);
    b.bezierCurveTo(41, 12, 34, 7, 34, 0);
    b.bezierCurveTo(31, 5, 30, 11, 31, 17);
    b.bezierCurveTo(28, 13, 23, 10, 22, 4);
    b.bezierCurveTo(19, 9, 19, 13, 18, 18);
    b.bezierCurveTo(13, 14, 6, 14, 0, 17);
    b.bezierCurveTo(4, 18, 9, 19, 11, 23);
    b.bezierCurveTo(9, 21, 2, 21, 0, 22);
    b.bezierCurveTo(9, 26, 10, 38, 17, 43);
    b.bezierCurveTo(17, 44, 12, 48, 11, 46);
    b.bezierCurveTo(13, 49, 19, 48, 22, 48);
    b.bezierCurveTo(23, 49, 26, 50, 27, 50);
    b.bezierCurveTo(32, 52, 28, 44, 33, 52);
    b.bezierCurveTo(33, 46, 37, 47, 39, 50);
    b.bezierCurveTo(39, 48, 38, 46, 37, 44);
    b.bezierCurveTo(42, 44, 46, 41, 49, 38);
    b.bezierCurveTo(47, 39, 44, 39, 43, 37);
    b.bezierCurveTo(44, 39, 53, 31, 53, 29);
    b.bezierCurveTo(51, 31, 49, 31, 47, 30);
    b.bezierCurveTo(47, 29, 48, 31, 47, 30);
    b.closePath();
    b.fill();
    return this.hairCanvas;
  };
  c.Cloth.prototype.update = function () {
    for (var b = c.Constants.PHYSICS_ACCURACY; b--;) for (var a = this.points.length; a--;) this.points[a].resolveConstraints(this.points);
    for (b = this.points.length; b--;) this.points[b].update(this.mouse);
  };
  c.Cloth.prototype.draw = function () {
    var b = this.game_.mouse.scaleFactor;
    this.canvas.width = c.Constants.CANVAS_WIDTH * b;
    this.canvas.height = c.Constants.CANVAS_HEIGHT * b;
    for (var a = this.points.length; a--;) this.points[a].drawHair(this.hairShape, this.ctx, b);
    this.ctx.globalCompositeOperation = "source-atop";
    for (a = this.points.length; a--;) this.points[a].drawSpray(this.ctx, b);
    const e = this.patternColors_();
    for (a = this.points.length; a--;) this.points[a].drawPattern(this.ctx, b, e[a]);
    this.drawWaves_(b, e);
    this.ctx.globalCompositeOperation = "source-over";
    for (a = this.points.length; a--;) this.points[a].drawDecoration(this.ctx, b);
  };
  c.Cloth.prototype.waveChains_ = function () {
    const b = c.Constants.SPACING,
      a = this.points,
      e = this.game_.tools.sprayWave.spray,
      d = new Map(),
      f = a => [Math.round(a.options.x / b), Math.round(a.options.y / b)];
    a.forEach((a, b) => {
      if (a.draw && a.pattern === e) for (const e of a.waveStrokes) d.has(e) || d.set(e, new Map()), d.get(e).set(f(a).join(), b);
    });
    const g = a.indexOf(this.lastPatternPoint),
      k = a => this.waveStarts.has(a) ? 0 : a === g ? 2 : 1,
      h = [];
    for (const e of d.values()) {
      const d = new Map();
      for (const g of e.values()) {
        const [k, h] = f(a[g]);
        var l = [];
        for (const [d, f] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
          var n = e.get([k + d, h + f].join());
          void 0 === n || d && f && (e.has([k + d, h].join()) || e.has([k, h + f].join())) || c.utils.distance(a[g].x - a[n].x, a[g].y - a[n].y) > 3 * b || l.push(n);
        }
        d.set(g, l);
      }
      const g = new Set();
      l = (a, b) => {
        const e = [a];
        let f = a;
        for (;;) {
          g.add(f + "-" + b).add(b + "-" + f);
          e.push(b);
          if (b === a || 2 !== d.get(b).length) break;
          const k = d.get(b).find(a => a !== f);
          f = b;
          b = k;
        }
        h.push({
          path: e,
          taper: b === a || 2 < d.get(b).length
        });
      };
      n = Array.from(d.keys()).filter(a => 2 !== d.get(a).length);
      n.sort((a, b) => k(a) - k(b));
      for (const a of n) {
        d.get(a).length || h.push({
          path: [a],
          taper: !1
        });
        for (const b of d.get(a)) g.has(a + "-" + b) || l(a, b);
      }
      for (const [a, b] of d) 2 !== b.length || g.has(a + "-" + b[0]) || l(a, b[0]);
    }
    return h;
  };
  c.Cloth.prototype.patternColors_ = function () {
    const b = this.game_.tools,
      a = [b.sprayWhiteDots, b.sprayWave, b.sprayTriangle],
      e = this.points.filter(a => a.draw && a.spray);
    return this.points.map(b => {
      if (b.draw && b.pattern) return e.some(a => c.utils.distance(a.options.x - b.options.x, a.options.y - b.options.y) <= c.Constants.SPACING) ? "#ffffff" : a.find(a => a.spray === b.pattern).patternColor;
    });
  };
  c.Cloth.prototype.drawWaves_ = function (b, a) {
    const e = this.ctx;
    e.lineWidth = 5 * b;
    e.lineCap = "round";
    e.lineJoin = "round";
    for (const k of this.waveChains_()) {
      let h = k.path.map(a => ({
          x: this.points[a].x,
          y: this.points[a].y
        })),
        l = k.path.map(b => a[b]);
      1 === h.length && (h = [{
        x: h[0].x - 30,
        y: h[0].y
      }, {
        x: h[0].x + 30,
        y: h[0].y
      }], l = [l[0], l[0]]);
      for (var d = 0; 2 > d; d++) h = h.map((a, b) => 0 === b || b === h.length - 1 ? a : {
        x: (h[b - 1].x + 2 * a.x + h[b + 1].x) / 4,
        y: (h[b - 1].y + 2 * a.y + h[b + 1].y) / 4
      });
      d = h.slice(1).map((a, b) => c.utils.distance(a.x - h[b].x, a.y - h[b].y));
      const n = d.reduce((a, b) => a + b, 0);
      let p = 0,
        m = 0,
        q = null;
      for (let a = 0;; a = Math.min(a + 2, n)) {
        for (; p < d.length - 1 && a > m + d[p];) m += d[p++];
        var f = h[p];
        const r = h[p + 1],
          u = Math.max(d[p], 1E-6);
        var g = (a - m) / u;
        const t = 7 * Math.sin(2 * Math.PI * a / 30) * (k.taper ? Math.min(1, (n - a) / 10) : 1),
          x = f.x + (r.x - f.x) * g - (r.y - f.y) / u * t;
        f = f.y + (r.y - f.y) * g + (r.x - f.x) / u * t;
        g = l[.5 > g ? p : p + 1];
        q && e.lineTo(x * b, f * b);
        g !== q && (q && e.stroke(), q = g, e.strokeStyle = q, e.beginPath(), e.moveTo(x * b, f * b));
        if (a >= n) break;
      }
      e.stroke();
    }
  };
  c.Cloth.prototype.addHair_ = function () {
    if (this.game_.tools.hairgrow.isSelected) {
      for (var b = this.game_.mouse.scaleFactor, a = this.points.length, e = !1; a--;) c.utils.distance(this.points[a].options.x * b - this.mouse.x, this.points[a].options.y * b - this.mouse.y) < c.Constants.ADD_DISTANCE && (this.points[a] = this.points[a].reset(), e = !0);
      e && this.game_.interactionDone();
    }
  };
  c.Cloth.prototype.save = function () {
    var b = this.game_.tools,
      a = b.sprays.concat(b.usedCustomSprays()),
      e = b.patterns,
      d = b.decorations,
      f = d.length + 1,
      g = a.length + 1;
    return c.encoding.encode(this.points.map(function (b) {
      var h = 0;
      b.draw && b.constrain && (h += 1);
      b.draw && b.spray && (h += a.indexOf(b.spray) + 1);
      b.draw && b.decoration && (h += (d.indexOf(b.decoration) + 1) * g);
      b.draw && b.pattern && (h += (e.indexOf(b.pattern) + 1) * g * f);
      return h;
    }));
  };
  c.Cloth.prototype.restore = function (b, a) {
    var e = this.game_.tools.allSprays(),
      d = this.game_.tools.patterns,
      f = this.game_.tools.decorations,
      g = f.length + 1;
    a = this.game_.tools.sprays.length + a + 1;
    var k = this.drawInitialCloth();
    b = c.encoding.decode(b, k.length);
    for (var h = 0; h < k.length; h++) {
      k[h].draw = k[h].constrain = 0 < b[h];
      var l = b[h] - 1;
      if (0 <= l) {
        var n = l % a;
        l = Math.floor(l / a);
        var p = l % g;
        l = Math.floor(l / g);
        k[h].decoration = 0 < p ? f[p - 1] : void 0;
        k[h].spray = 0 < n ? e[n - 1] : void 0;
        k[h].pattern = 0 < l ? d[l - 1] : void 0;
      }
    }
    this.points = k;
    this.waveStarts.clear();
    this.game_.tools.updateCustomSpraySoldOut(!1);
  };
  c.Mouse = function (b) {
    this.$elem = b;
    this.elem = b[0];
    this.rect = this.elem.getBoundingClientRect();
    this.down = !1;
    this.relY = this.relX = this.y = this.x = 0;
    this.subscribers = [];
    $(window).on("resize.santaselfie orientationchange.santaselfie", function () {
      this.calculateScale_();
      this.update();
    }.bind(this));
    this.calculateScale_();
    b.on("mousemove", function (a) {
      this.x = a.clientX;
      this.y = a.clientY;
      a.preventDefault();
    }.bind(this));
    b.on("touchstart touchmove", function (a) {
      this.x = a.originalEvent.touches[0].clientX;
      this.y = a.originalEvent.touches[0].clientY;
      a.preventDefault();
    }.bind(this));
    b.on("mousedown touchstart", function (a) {
      $(a.target).closest(".Tools, button").length || (this.down = !0, a.preventDefault());
    }.bind(this));
    b.on("mouseup mouseleave touchend touchleave", function (a) {
      this.down = !1;
      a.cancelable && a.preventDefault();
    }.bind(this));
    $(window).on("mouseup.santaselfie touchend.santaselfie", function () {
      this.down = !1;
    }.bind(this));
  };
  c.Mouse.prototype.calculateScale_ = function () {
    var b = $(window).width(),
      a = $(window).height() - window.santaApp.headerSize;
    b = Math.min((b + 1420) / 3340, a / 985);
    this.$elem.css({
      "font-size": b
    });
    this.rect = this.elem.getBoundingClientRect();
    this.scaleFactor = b;
  };
  c.Mouse.prototype.subscribe = function (b, a) {
    this.subscribers.push({
      callback: b,
      context: a
    });
  };
  c.Mouse.prototype.update = function () {
    var b = this.coordinates();
    this.subscribers.forEach(function (a) {
      a.callback.call(a.context, this, b);
    }, this);
  };
  c.Mouse.prototype.coordinates = function () {
    return this.transformCoordinates(this.x, this.y, this.rect);
  };
  c.Mouse.prototype.transformCoordinates = function (b, a, e) {
    return {
      x: b - e.left,
      y: a - e.top,
      relX: 2 * b / e.width - 1,
      relY: 2 * a / e.height - 1,
      down: this.down,
      scale: this.scaleFactor
    };
  };
  c.ColorPicker = function (b, a) {
    this.el = b.find(".ColorPicker");
    this.field = this.el.find(".ColorPicker-field");
    this.marker = this.el.find(".ColorPicker-marker");
    this.isOpen = !1;
    this.drawField_();
    this.el.on("click touchend", b => {
      b.preventDefault();
      b.stopPropagation();
      var d = b.originalEvent.changedTouches ? b.originalEvent.changedTouches[0] : b.originalEvent;
      const e = this.field[0].getBoundingClientRect();
      b = (d.clientX - e.left) / e.width;
      d = (d.clientY - e.top) / e.height;
      0 <= b && 1 > b && 0 <= d && 1 >= d && (this.marker.css({
        left: 100 * b + "%",
        top: 100 * d + "%"
      }).addClass("is-visible"), a(c.ColorPicker.colorAt(b, d)));
    });
  };
  c.ColorPicker.GREY_WIDTH = .1;
  c.ColorPicker.LIGHTEST = .92;
  c.ColorPicker.DARKEST = .12;
  c.ColorPicker.colorAt = function (b, a) {
    if (b < c.ColorPicker.GREY_WIDTH) b = [1 - a, 1 - a, 1 - a];else {
      var e = c.ColorPicker.LIGHTEST - a * (c.ColorPicker.LIGHTEST - c.ColorPicker.DARKEST),
        d = (b - c.ColorPicker.GREY_WIDTH) / (1 - c.ColorPicker.GREY_WIDTH) * 6;
      b = [0, 4, 2].map(function (a) {
        a = Math.min(1, Math.max(0, Math.abs((d + a) % 6 - 3) - 1));
        return .5 <= e ? a + (1 - a) * (2 * e - 1) : 2 * a * e;
      });
    }
    return b.map(function (a) {
      return ("0" + Math.round(255 * a).toString(16)).slice(-2);
    }).join("");
  };
  c.ColorPicker.prototype.drawField_ = function () {
    for (var b = this.field[0], a = b.getContext("2d"), e = (c.ColorPicker.LIGHTEST - .5) / (c.ColorPicker.LIGHTEST - c.ColorPicker.DARKEST), d = 0; d < b.width; d++) {
      var f = (d + .5) / b.width,
        g = a.createLinearGradient(0, 0, 0, b.height);
      g.addColorStop(0, "#" + c.ColorPicker.colorAt(f, 0));
      g.addColorStop(e, "#" + c.ColorPicker.colorAt(f, e));
      g.addColorStop(1, "#" + c.ColorPicker.colorAt(f, 1));
      a.fillStyle = g;
      a.fillRect(d, 0, 1, b.height);
    }
  };
  c.ColorPicker.prototype.open = function () {
    this.isOpen = !0;
    this.el.addClass("is-open");
  };
  c.ColorPicker.prototype.close = function () {
    this.isOpen = !1;
    this.el.removeClass("is-open");
  };
  c.shared = {};
  c.shared.utils = function () {
    class b {
      constructor(a) {
        this.value = a;
      }
      change(a) {
        const b = this.value !== a;
        this.value = a;
        return b;
      }
      moveToTarget(a, b) {
        let d = +this.value;
        if (this.value !== d) throw new TypeError("SmartValue does not contain a number");
        d < a ? d = Math.min(a, d + b) : d > a && (d = Math.max(a, d - b));
        this.value = d;
        return this;
      }
    }
    return {
      animWithClass: function (a, b, d) {
        a.length || (a = [a]);
        a = Array.prototype.slice.call(a);
        a.forEach(a => {
          a.classList.add(b);
          const e = () => {
            a.classList.remove(b);
            a.removeEventListener("animationend", e);
            a.removeEventListener("transitionend", e);
            d && (d(), d = null);
          };
          a.addEventListener("animationend", e);
          a.addEventListener("transitionend", e);
        });
      },
      unwrapElement: function (a) {
        return a instanceof Node ? a : a[0] || null;
      },
      computedTransform: function (a) {
        const b = window.getComputedStyle(a);
        let d;
        ["", "-webkit-", "-moz-", "-ms-", "-o-"].some(a => {
          a = b.getPropertyValue(a + "transform");
          if (!a) return !1;
          d = a;
          return !0;
        });
        if ("none" === d) return {
          x: 0,
          y: 0,
          rotate: 0
        };
        let f;
        try {
          f = d.split("(")[1].split(")")[0].split(",").map(a => +a);
        } catch (g) {
          throw new TypeError("Couldn't split transform, expected matrix(...)");
        }
        return {
          x: f[4],
          y: f[5],
          rotate: 180 / Math.PI * Math.atan2(f[1], f[0])
        };
      },
      onWebAnimationFinished: function (a, b) {
        const d = a.finished;
        d && d.then ? d.then(b) : a.addEventListener("finish", b, !1);
      },
      playerFinished: function (a) {
        return !a || "finished" === a.playState;
      },
      get touchEnabled() {
        return "standalone" in navigator || window.matchMedia("(pointer: coarse)").matches ? !0 : window.matchMedia("(pointer: fine)").matches ? !1 : "ontouchstart" in window || window.DocumentTouch && document instanceof window.DocumentTouch;
      },
      SmartValue: b
    };
  }();
  function w(b, a) {
    b.prototype = Object.create(a.prototype);
    b.prototype.constructor = b;
    Object.setPrototypeOf(b, a);
  }
  c.Tool = function (b, a, e) {
    this.elem = b;
    this.el = this.elem.find(".Tool-" + a);
    this.container = this.el.closest(".Tool-container");
    this.isSelected = !1;
    this.mouseOffset = e || {
      x: 0,
      y: 0
    };
    this.animationEl = null;
    this.animateInfinitely = !1;
    this.animationPlayer = null;
    this.isAnimating = !1;
    this.initAnimation_();
  };
  c.Tool.prototype.select = function (b) {
    this.isSelected = !0;
    this.elem.append(this.el);
    this.el.addClass("Tool--selected");
    this.width = this.el.width();
    c.shared.utils.touchEnabled ? this.elem.css({
      "background-size": 0
    }) : this.elem.css({
      cursor: "none"
    });
    this.move(b);
    window.santaApp.fire("sound-trigger", "selfie_click");
  };
  c.Tool.prototype.deselect = function () {
    this.isSelected = !1;
    this.el.removeClass("Tool--selected Tool--left Tool--right Tool-hairdryer--center");
    this.el.css({
      top: "",
      left: ""
    });
    this.container.append(this.el);
    this.elem.css({
      cursor: ""
    });
  };
  c.Tool.prototype.isLeftRightTool_ = function () {
    return !1;
  };
  c.Tool.prototype.move = function (b) {
    var a = this.mouseOffset.x;
    0 < b.relX && this.isLeftRightTool_() && (a = this.width - this.mouseOffset.x);
    this.el.css({
      left: b.x - a * b.scale,
      top: b.y - this.mouseOffset.y * b.scale + window.santaApp.headerSize
    });
    b = this.shouldAnimate_(b);
    b !== this.isAnimating && ((this.isAnimating = b) ? (this.animationEl.show(), this.animationPlayer.currentTime = 0, this.animationPlayer.play()) : this.animateInfinitely && (this.animationEl.hide(), this.animationPlayer.pause()));
  };
  c.Tool.prototype.initAnimation_ = function () {
    this.el.find(".Tool-animation").length && (this.animationEl = this.el.find(".Tool-animation"));
    var b = this.createAnimation_();
    b && (this.animateInfinitely = Infinity === b.timing.iterations, this.animationPlayer = document.timeline.play(b), this.animationPlayer.pause());
  };
  c.Tool.prototype.createAnimation_ = function () {
    return null;
  };
  c.Tool.prototype.shouldAnimate_ = function (b) {
    return this.animationPlayer ? b.down && b.x > c.Constants.NEAR_SANTA_DIM : !1;
  };
  c.Clipper = function (b, a) {
    c.Tool.call(this, b, "clipper", {
      x: 40,
      y: 0
    });
    this.cloth_ = a;
  };
  w(c.Clipper, c.Tool);
  c.Clipper.prototype.createAnimation_ = function () {
    return new KeyframeEffect(this.animationEl[0], [{
      backgroundPosition: "0 0px"
    }, {
      backgroundPosition: "0 -2100px"
    }], {
      duration: 460,
      easing: "steps(14, end)",
      iterations: Infinity
    });
  };
  c.Clipper.prototype.shouldAnimate_ = function (b) {
    return b.down && b.x > c.Constants.NEAR_SANTA_DIM && this.cloth_.nearBeard;
  };
  c.Clipper.prototype.select = function (b) {
    c.Tool.prototype.select.call(this, b);
    window.santaApp.fire("sound-trigger", "selfie_concerned");
  };
  c.Clipper.prototype.deselect = function () {
    c.Tool.prototype.deselect.call(this);
    window.santaApp.fire("sound-trigger", "selfie_happy");
  };
  c.Hairgrow = function (b) {
    c.Tool.call(this, b, "hairgrow", {
      x: 110,
      y: 25
    });
  };
  w(c.Hairgrow, c.Tool);
  c.Hairgrow.prototype.createAnimation_ = function () {
    return new KeyframeEffect(this.animationEl[0], [{
      backgroundPosition: "0 350px"
    }, {
      backgroundPosition: "0 -2450px"
    }], {
      duration: 230,
      easing: "steps(8, end)"
    });
  };
  c.Hairgrow.prototype.isLeftRightTool_ = function () {
    return !0;
  };
  c.Hairclean = function (b) {
    c.Tool.call(this, b, "hairclean", {
      x: 120,
      y: 10
    });
  };
  w(c.Hairclean, c.Tool);
  c.Hairclean.prototype.createAnimation_ = function () {
    return new KeyframeEffect(this.animationEl[0], [{
      backgroundPosition: "0 0px"
    }, {
      backgroundPosition: "0 -2100px"
    }], {
      duration: 460,
      easing: "steps(14, end)",
      iterations: Infinity
    });
  };
  c.Hairclean.prototype.isLeftRightTool_ = function () {
    return !0;
  };
  c.Spray = function (b, a) {
    c.Tool.call(this, b, "spray--" + a, {
      x: 47,
      y: 0
    });
    this.spray = this.elem.find("#spray--" + a)[0];
  };
  c.Spray.prototype = Object.create(c.Tool.prototype);
  c.CustomSpray = function (b, a) {
    c.Tool.call(this, b, "spray--custom", {
      x: 47,
      y: 0
    });
    this.picker = new c.ColorPicker(b, a);
    this.spray = null;
    this.color = "";
    this.isSoldOut = !1;
  };
  c.CustomSpray.prototype = Object.create(c.Tool.prototype);
  c.CustomSpray.prototype.select = function (b) {
    c.Tool.prototype.select.call(this, b);
    this.picker.open();
  };
  c.CustomSpray.prototype.deselect = function () {
    c.Tool.prototype.deselect.call(this);
    this.picker.close();
  };
  c.CustomSpray.prototype.setSpray = function (b, a) {
    this.spray = b;
    this.color = a;
    this.updateBottle_();
  };
  c.CustomSpray.prototype.setSoldOut = function (b) {
    this.isSoldOut !== b && (this.isSoldOut = b, this.container.toggleClass("is-soldOut", b), this.updateBottle_());
  };
  c.CustomSpray.prototype.updateBottle_ = function () {
    this.color && this.el.add(this.container).css("background-image", 'url("data:image/svg+xml,' + encodeURIComponent(c.CustomSpray.bottleSvg_(this.color, this.isSoldOut)) + '")');
  };
  c.CustomSpray.bottleSvg_ = function (b, a) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 93 196"><g opacity=".25"><path d="M45 16.6h5v12.7h-5z"/><path d="M30.2 23h34.7v13.9H30.2z"/><path d="M61.2 28H33c-8.3 0-15.8 4.1-20.5 10.9-5.2 7.5-8 16.7-7.4 26.6 1.2 21.7 19 39.2 40.7 40C70 106.4 90 87 90 63c0-8.6-2.6-16.7-7-23.4C78.3 32.5 69.8 28 61.2 28z"/><path d="M5 50h85v143.4H5z"/><path d="M2.1 48.1H93V52H2.1z"/><path d="M2.1 191H92v4.9H2.1z"/><path d="M39 2h17v19H39z"/></g><g' + (a ? ' opacity=".35"' : "") + '><path fill="#546E7A" d="M43 14.6h5v12.7h-5z"/><path fill="#546E7A" d="M37 0h17v19H37z"/><path fill="#373D40" d="M28.2 21h34.7v13.9H28.2z"/><path fill="#8B8B8B" d="M59.2 26H31c-8.3 0-15.8 4.1-20.5 10.9-5.2 7.5-8 16.7-7.4 26.6 1.2 21.7 19 39.2 40.7 40C68 104.4 88 85 88 61c0-8.6-2.6-16.7-7-23.4C76.3 30.5 67.8 26 59.2 26z"/><path fill="#E53935" d="M3 48h85v24H3z"/><path fill="#FB8C00" d="M3 72h85v24H3z"/><path fill="#FDD835" d="M3 96h85v24H3z"/><path fill="#43A047" d="M3 120h85v24H3z"/><path fill="#1E88E5" d="M3 144h85v24H3z"/><path fill="#8E24AA" d="M3 168h85v23.4H3z"/><path opacity=".2" fill="#1A242A" d="M52.1 48H88v143.4H52.1z"/><path fill="#373D40" d="M.1 46.1H91V50H.1z"/><path fill="#373D40" d="M.1 189H90v4.9H.1z"/><circle fill="#fff" cx="45.1" cy="116.6" r="27"/><circle fill="#' + b + '" stroke="#373D40" stroke-width="2" cx="45.1" cy="116.6" r="20"/></g></svg>';
  };
  c.Decoration = function (b, a, e, d) {
    c.Tool.call(this, b, "decoration--" + a, e);
    this.decoration = d;
  };
  c.Decoration.prototype = Object.create(c.Tool.prototype);
  c.Decoration.prototype.select = function (b) {
    c.Tool.prototype.select.call(this, b);
    this.el.css("transform", "scale(" + c.Constants.DECORATION_SCALE + ")");
  };
  c.Decoration.prototype.deselect = function () {
    c.Tool.prototype.deselect.call(this);
    this.el.css("transform", "");
  };
  c.Tools = function (b, a) {
    this.game_ = b;
    this.elem = a.find(".Tools");
    this.clipper = new c.Clipper(a, b.cloth);
    this.hairdryer = new c.Tool(a, "hairdryer", {
      x: 100,
      y: 0
    });
    this.hairgrow = new c.Hairgrow(a);
    this.hairclean = new c.Hairclean(a);
    this.sprayRed = new c.Spray(a, "red");
    this.sprayOrange = new c.Spray(a, "orange");
    this.sprayYellow = new c.Spray(a, "yellow");
    this.sprayGreen = new c.Spray(a, "green");
    this.sprayCyan = new c.Spray(a, "cyan");
    this.sprayPurple = new c.Spray(a, "purple");
    this.sprayPink = new c.Spray(a, "pink");
    this.sprayBlue = new c.Spray(a, "blue");
    this.sprayCustom = new c.CustomSpray(a, this.pickCustomColor.bind(this));
    this.sprayWhiteDots = new c.Spray(a, "whitedots");
    this.sprayWhiteDots.isPattern = !0;
    this.sprayWhiteDots.patternType = "dots";
    this.sprayWhiteDots.patternColor = "#3399ff";
    this.sprayWhiteDots.patternSpacing = 40;
    this.sprayWave = new c.Spray(a, "wave");
    this.sprayWave.isPattern = !0;
    this.sprayWave.patternType = "wave";
    this.sprayWave.patternColor = "#ff3333";
    this.sprayTriangle = new c.Spray(a, "triangle");
    this.sprayTriangle.isPattern = !0;
    this.sprayTriangle.patternType = "triangle";
    this.sprayTriangle.patternColor = "#32a658";
    this.sprayTriangle.patternSpacing = 80;
    this.decorationCandycane = new c.Decoration(a, "candycane", {
      x: 34,
      y: 69
    }, a.find("#candycane")[0]);
    this.decorationGingerbread = new c.Decoration(a, "gingerbread", {
      x: 50,
      y: 50
    }, a.find("#gingerbread")[0]);
    this.decorationStar = new c.Decoration(a, "star", {
      x: 55,
      y: 55
    }, a.find("#star")[0]);
    this.decorationTeddybear = new c.Decoration(a, "teddybear", {
      x: 48,
      y: 57
    }, a.find("#teddybear")[0]);
    this.decorationSnowman = new c.Decoration(a, "snowman", {
      x: 42,
      y: 69
    }, a.find("#snowman")[0]);
    this.decorationBauble = new c.Decoration(a, "bauble", {
      x: 38,
      y: 50
    }, a.find("#bauble")[0]);
    this.decorationBow = new c.Decoration(a, "bow", {
      x: 64,
      y: 47
    }, a.find("#bow")[0]);
    this.decorationHolly = new c.Decoration(a, "holly", {
      x: 60,
      y: 69
    }, a.find("#holly")[0]);
    this.decorationLightbulb = new c.Decoration(a, "lightbulb", {
      x: 36,
      y: 57
    }, a.find("#lightbulb")[0]);
    this.decorationSnowflake = new c.Decoration(a, "snowflake", {
      x: 50,
      y: 55
    }, a.find("#snowflake")[0]);
    this.decorationGift = new c.Decoration(a, "gift", {
      x: 45,
      y: 55
    }, a.find("#gift")[0]);
    this.decorationBell = new c.Decoration(a, "bell", {
      x: 50,
      y: 55
    }, a.find("#bell")[0]);
    this.decorationTree = new c.Decoration(a, "tree", {
      x: 47,
      y: 58
    }, a.find("#tree")[0]);
    this.decorationWreath = new c.Decoration(a, "wreath", {
      x: 52,
      y: 62
    }, a.find("#wreath")[0]);
    this.tools = [this.clipper, this.hairdryer, this.hairgrow, this.hairclean, this.sprayRed, this.sprayOrange, this.sprayYellow, this.sprayGreen, this.sprayCyan, this.sprayPurple, this.sprayPink, this.sprayBlue, this.sprayCustom, this.sprayWhiteDots, this.sprayWave, this.sprayTriangle, this.decorationCandycane, this.decorationGingerbread, this.decorationStar, this.decorationTeddybear, this.decorationSnowman, this.decorationBauble, this.decorationBow, this.decorationHolly, this.decorationLightbulb, this.decorationSnowflake, this.decorationGift, this.decorationBell, this.decorationTree, this.decorationWreath];
    this.sprays = [this.sprayRed.spray, this.sprayOrange.spray, this.sprayYellow.spray, this.sprayGreen.spray, this.sprayCyan.spray, this.sprayPurple.spray, this.sprayPink.spray, this.sprayBlue.spray];
    this.customSprays = [];
    this.customColors_ = [];
    this.pickCustomColor(c.Constants.DEFAULT_CUSTOM_COLOR);
    this.patterns = [this.sprayWhiteDots.spray, this.sprayWave.spray, this.sprayTriangle.spray];
    this.decorations = [this.decorationCandycane.decoration, this.decorationGingerbread.decoration, this.decorationStar.decoration, this.decorationTeddybear.decoration, this.decorationSnowman.decoration, this.decorationBauble.decoration, this.decorationBow.decoration, this.decorationHolly.decoration, this.decorationLightbulb.decoration, this.decorationSnowflake.decoration, this.decorationGift.decoration, this.decorationBell.decoration, this.decorationTree.decoration, this.decorationWreath.decoration];
    a.find(".Tools-tabs").on("click touchend", ".Tools-tab", a => {
      this.switchTab(String($(a.currentTarget).data("tab")));
    });
  };
  c.Tools.prototype.pickCustomColor = function (b) {
    var a = this.customColors_.indexOf(b);
    if (-1 === a) {
      var e = this.usedCustomSprays();
      if (e.length >= c.Constants.MAX_CUSTOM_COLORS) return;
      a = this.customSprays.findIndex(function (a) {
        return -1 === e.indexOf(a);
      });
      -1 === a && (a = this.customSprays.push(c.Tools.createCanvas_()) - 1);
      this.setCustomColor_(a, b);
    }
    this.sprayCustom.setSpray(this.customSprays[a], b);
    this.sprayCustom.picker.close();
  };
  c.Tools.prototype.updateCustomSpraySoldOut = function (b) {
    var a = this.usedCustomSprays().length >= c.Constants.MAX_CUSTOM_COLORS;
    this.sprayCustom.setSoldOut(a);
    a && this.sprayCustom.isSelected && !b && this.deselect();
  };
  c.Tools.prototype.usedCustomSprays = function () {
    var b = this.game_.cloth.points || [];
    return this.customSprays.filter(function (a) {
      return b.some(function (b) {
        return b.draw && b.spray === a;
      });
    });
  };
  c.Tools.createCanvas_ = function () {
    return document.createElement("canvas");
  };
  c.Tools.prototype.setCustomColor_ = function (b, a) {
    var e = this.customSprays[b];
    e.width = e.height = 128;
    e = e.getContext("2d");
    var d = [0, 2, 4].map(function (b) {
        return parseInt(a.substr(b, 2), 16);
      }).join(","),
      f = e.createRadialGradient(64, 64, 0, 64, 64, 64);
    [.94, .87, .74, .54, .31, .15, .07, .03, 0].forEach(function (a, b) {
      f.addColorStop(b / 8, "rgba(" + d + "," + a + ")");
    });
    e.fillStyle = f;
    e.fillRect(0, 0, 128, 128);
    this.customColors_[b] = a;
  };
  c.Tools.prototype.customColors = function () {
    return this.usedCustomSprays().map(function (b) {
      return this.customColors_[this.customSprays.indexOf(b)];
    }, this).join(".");
  };
  c.Tools.prototype.setCustomColors = function (b) {
    if (!/^[0-9a-f]{6}(\.[0-9a-f]{6})*$/.test(b)) return console.error("[SantaSelfie] Ignoring custom colours that are not rrggbb: " + b), 0;
    b = b.split(".").slice(0, c.Constants.MAX_CUSTOM_COLORS);
    this.customSprays.length = this.customColors_.length = 0;
    b.forEach(function (a, b) {
      this.customSprays.push(c.Tools.createCanvas_());
      this.setCustomColor_(b, a);
    }, this);
    this.sprayCustom.setSpray(this.customSprays[0], this.customColors_[0]);
    return b.length;
  };
  c.Tools.prototype.allSprays = function () {
    return this.sprays.concat(this.customSprays);
  };
  c.Tools.prototype.switchTab = function (b) {
    this.elem.find(".Tools-tab").removeClass("is-active");
    this.elem.find(".Tools-tab--" + b).addClass("is-active");
    this.elem.find(".Tools-page").removeClass("is-active");
    this.elem.find(".Tools-page--" + b).addClass("is-active");
  };
  c.Tools.prototype.start = function () {
    function b(a, b) {
      this.isSelected && (0 < b.relX ? (this.el.addClass("Tool--right"), this.el.removeClass("Tool--left")) : (this.el.addClass("Tool--left"), this.el.removeClass("Tool--right")));
    }
    this.selectTool_ = this.selectTool_.bind(this);
    this.elem.on("click touchend", this.selectTool_);
    var a = this.game_.mouse;
    a.subscribe(function (a, b) {
      this.isSelected && (.3 >= Math.abs(b.relX) ? this.el.addClass("Tool-hairdryer--center") : this.el.removeClass("Tool-hairdryer--center"), -.3 > b.relX ? this.el.addClass("Tool--left") : this.el.removeClass("Tool--left"), .3 < b.relX ? this.el.addClass("Tool--right") : this.el.removeClass("Tool--right"));
    }, this.hairdryer);
    a.subscribe(b, this.hairclean);
    a.subscribe(b, this.hairgrow);
  };
  c.Tools.prototype.mouseChanged = function (b, a) {
    this.selectedTool && this.selectedTool.move(a);
    a.down && this.sprayCustom.picker.isOpen && this.sprayCustom.picker.close();
    this.updateCustomSpraySoldOut(a.down);
    this.hairdryer.isSelected && a.down && a.x > c.Constants.NEAR_SANTA_DIM ? c.utils.triggerStart("selfie_dryer") : a.down || c.utils.triggerStop("selfie_dryer");
    this.clipper.isSelected && a.down && a.x > c.Constants.NEAR_SANTA_DIM ? c.utils.triggerStart("selfie_shave") : a.down || c.utils.triggerStop("selfie_shave");
    this.hairgrow.isSelected && a.down && a.x > c.Constants.NEAR_SANTA_DIM ? c.utils.triggerOnce("selfie_spray_small") : a.down || c.utils.triggerReset("selfie_spray_small");
    this.hairclean.isSelected && a.down && a.x > c.Constants.NEAR_SANTA_DIM ? c.utils.triggerOnce("selfie_spray_big") : a.down || c.utils.triggerReset("selfie_spray_big");
  };
  c.Tools.prototype.deselect = function () {
    this.selectedTool && this.selectedTool.deselect();
    this.selectedTool = null;
  };
  c.Tools.prototype.selectTool_ = function (b) {
    if (!this.sprayCustom.isSoldOut || !$(b.target).closest(this.sprayCustom.container).length) if (this.sprayCustom.isSelected && !this.sprayCustom.picker.isOpen && $(b.target).closest(this.sprayCustom.container).length) this.sprayCustom.picker.open();else {
      var a = this.selectedTool;
      if (this.selectedTool = this.tools.filter(function (a) {
        if ($(b.target).closest(a.container).length && !a.isSelected) return a;
      })[0]) {
        var e = this.game_.mouse.coordinates();
        this.selectedTool.select(e);
      }
      a && a.deselect();
    }
  };
  c.Game = function (b, a) {
    this.elem = $(b);
    this.gameStartTime = null;
    this.sceneElem = this.elem.find(".scene");
    this.callback_ = a;
    b = this.sceneElem.find("#beard")[0];
    this.mouse = new c.Mouse(this.sceneElem);
    this.cloth = new c.Cloth(this, b);
    this.face = new c.Face(this, this.sceneElem);
    this.tools = new c.Tools(this, this.sceneElem);
    this.onFrame_ = this.onFrame_.bind(this);
    this.interactionDoneTimeout_ = this.accumulator = 0;
    this.initialBeard_ = "";
  };
  c.Game.prototype.start = function (b) {
    this.tools.start();
    this.cloth.start();
    this.face.start();
    this.mouse.subscribe(this.tools.mouseChanged, this.tools);
    this.mouse.subscribe(this.cloth.mouseChanged, this.cloth);
    this.mouse.subscribe(this.face.mouseChanged, this.face);
    this.elem.find("#share-button, #share-button-toolbox").on("click.santaselfie touchend.santaselfie", this.showShareOverlay.bind(this));
    this.elem.find("#reset-button, #reset-button-toolbox").on("click.santaselfie touchend.santaselfie", this.resetBeard_.bind(this));
    this.restart();
    this.initialBeard_ = this.cloth.save();
    if (b && b.beard) try {
      this.cloth.restore(b.beard, b.colors ? this.tools.setCustomColors(b.colors) : 0);
    } catch (a) {
      console.warn("[SantaSelfie] Could not restore beard from URL data:", a), this.cloth.resetCloth();
    }
  };
  c.Game.prototype.resetBeard_ = function () {
    this.cloth.resetCloth();
    this.updateUrlState_();
  };
  c.Game.prototype.restart = function () {
    this.paused = !1;
    this.unfreezeGame();
    window.santaApp.fire("analytics-track-game-start", {
      gameid: "santaselfie"
    });
    this.gameStartTime = +new Date();
  };
  c.Game.prototype.update = function (b) {
    if (this.isPlaying) for (this.mouse.update(), this.accumulator += b; this.accumulator > c.Constants.TIME_STEP;) this.cloth.update(), this.accumulator -= c.Constants.TIME_STEP;
  };
  c.Game.prototype.showShareOverlay = function () {
    this.tools.deselect();
    window.clearTimeout(this.interactionDoneTimeout_);
    this.updateUrlState_();
    window.santaApp.fire("game-stop", {
      share: !0
    });
  };
  c.Game.prototype.interactionDone = function () {
    window.clearTimeout(this.interactionDoneTimeout_);
    this.interactionDoneTimeout_ = window.setTimeout(() => this.updateUrlState_(), c.Constants.INTERACTION_URL_DELAY);
  };
  c.Game.prototype.updateUrlState_ = function () {
    const b = this.cloth.save();
    if (b === this.initialBeard_) this.callback_(null);else {
      var a = this.tools.customColors();
      this.callback_(a ? {
        beard: b,
        colors: a
      } : {
        beard: b
      });
    }
  };
  c.Game.prototype.freezeGame = function () {
    this.isPlaying = !1;
    this.elem.addClass("frozen");
  };
  c.Game.prototype.unfreezeGame = function () {
    this.isPlaying || (this.elem.removeClass("frozen"), this.isPlaying = !0, this.lastFrame = +new Date(), this.requestId = window.requestAnimationFrame(this.onFrame_));
  };
  c.Game.prototype.onFrame_ = function () {
    if (this.isPlaying) {
      var b = +new Date(),
        a = Math.min(1E3, b - this.lastFrame);
      this.lastFrame = b;
      this.update(a);
      this.cloth.draw();
      this.requestId = window.requestAnimationFrame(this.onFrame_);
    }
  };
  c.Game.prototype.pause = function () {
    this.paused = !0;
    this.freezeGame();
  };
  c.Game.prototype.resume = function () {
    this.paused = !1;
    this.unfreezeGame();
  };
  c.Game.prototype.dispose = function () {
    this.isPlaying && window.santaApp.fire("analytics-track-game-quit", {
      gameid: "santaselfie",
      timePlayed: new Date() - this.gameStartTime,
      level: 1
    });
    this.freezeGame();
    window.cancelAnimationFrame(this.requestId);
    $(window).off(".santaselfie");
    $(document).off(".santaselfie");
  };
  _globalExport = c.Game;
}).call(self);
var Game = _globalExport;
sceneApi.preload.sounds('selfie_load_sounds');
sceneApi.preload.images('img/background/chair.svg', 'img/background/mirror.svg', 'img/background/photos.svg', 'img/background/pole--background.svg', 'img/background/pole--foreground.svg', 'img/background/pole--stripes.svg', 'img/face/eye--blink.svg', 'img/face/eye--closed.svg', 'img/face/eye.svg', 'img/face/mouth--breath.svg', 'img/face/mouth--smile.svg', 'img/face/nose.svg', 'img/icons/reset.svg', 'img/loading.svg', 'img/pole.svg', 'img/santa/body.svg', 'img/santa/face.svg', 'img/share.svg', 'img/icons/bell.svg', 'img/sprites/clipper.png', 'img/sprites/hairclean.png', 'img/sprites/hairgrow.png', 'img/tools/clipper.svg', 'img/tools/decorations/bauble.svg', 'img/tools/decorations/bell.svg', 'img/tools/decorations/bow.svg', 'img/tools/decorations/candycane.svg', 'img/tools/decorations/gift.svg', 'img/tools/decorations/gingerbread.svg', 'img/tools/decorations/holly.svg', 'img/tools/decorations/lightbulb.svg', 'img/tools/decorations/snowflake.svg', 'img/tools/decorations/snowman.svg', 'img/tools/decorations/star.svg', 'img/tools/decorations/teddybear.svg', 'img/tools/decorations/tree.svg', 'img/tools/decorations/wreath.svg', 'img/tools/hairclean.svg', 'img/tools/hairdryer--center.svg', 'img/tools/hairdryer--left.svg', 'img/tools/hairdryer--right.svg', 'img/tools/hairgrow.svg', 'img/tools/shadows/bauble.svg', 'img/tools/shadows/bell.svg', 'img/tools/shadows/bow.svg', 'img/tools/shadows/candycane.svg', 'img/tools/shadows/clipper.svg', 'img/tools/shadows/gift.svg', 'img/tools/shadows/gingerbread.svg', 'img/tools/shadows/hairclean.svg', 'img/tools/shadows/hairdryer.svg', 'img/tools/shadows/hairgrow.svg', 'img/tools/shadows/holly.svg', 'img/tools/shadows/lightbulb.svg', 'img/tools/shadows/snowflake.svg', 'img/tools/shadows/snowman.svg', 'img/tools/shadows/spray.svg', 'img/tools/shadows/star.svg', 'img/tools/shadows/teddybear.svg', 'img/tools/shadows/tree.svg', 'img/tools/shadows/wreath.svg', 'img/tools/spray--blue.svg', 'img/tools/spray--cyan.svg', 'img/tools/spray--green.svg', 'img/tools/spray--orange.svg', 'img/tools/spray--pink.svg', 'img/tools/spray--purple.svg', 'img/tools/spray--red.svg', 'img/tools/spray--yellow.svg', 'img/tools/spray--whitedots.svg', 'img/tools/spray--wave.svg', 'img/tools/spray--triangle.svg', 'img/tools/sprays/blue.png', 'img/tools/sprays/cyan.png', 'img/tools/sprays/green.png', 'img/tools/sprays/orange.png', 'img/tools/sprays/pink.png', 'img/tools/sprays/purple.png', 'img/tools/sprays/red.png', 'img/tools/sprays/yellow.png', 'img/tools/sprays/whitedots.png', 'img/tools/sprays/wave.png', 'img/tools/sprays/triangle.png', 'img/tray_lg.svg', 'img/tray_ornament_lg.svg');
const game = new Game(document.getElementById('module-santaselfie'), data => sceneApi.data(data));
sceneApi.config({
  sound: ['music_start_ingame', 'selfie_start']
});
sceneApi.ready(async data => {
  game.start(data);
});