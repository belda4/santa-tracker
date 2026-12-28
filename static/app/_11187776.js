// Modified by belda4, 2026, from google/santa-tracker-web.
import { e as build } from './_7108bf0d.js';
const TILE_SIZE = 256;
const MAX_LAT = 85.05112878;
const EARTH_RADIUS = 6378137;
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const SVG_NS = 'http://www.w3.org/2000/svg';
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
function toLatLng(val) {
  if (!val) {
    return new LatLng(0, 0);
  }
  if (val instanceof LatLng) {
    return val;
  }
  const lat = typeof val.lat === 'function' ? val.lat() : Number(val.lat);
  const lng = typeof val.lng === 'function' ? val.lng() : Number(val.lng);
  return new LatLng(lat || 0, lng || 0);
}
function latLngToWorldPoint(latLng) {
  const ll = toLatLng(latLng);
  const lat = clamp(ll.lat(), -MAX_LAT, MAX_LAT);
  const sinLat = Math.sin(lat * DEG2RAD);
  const x = (ll.lng() + 180) / 360 * TILE_SIZE;
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * TILE_SIZE;
  return new Point(x, y);
}
function worldPointToLatLng(point) {
  const lng = point.x / TILE_SIZE * 360 - 180;
  const n = Math.PI - 2 * Math.PI * point.y / TILE_SIZE;
  const lat = RAD2DEG * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return new LatLng(clamp(lat, -MAX_LAT, MAX_LAT), lng);
}
function normalizeLng(lng) {
  return ((lng + 180) % 360 + 360) % 360 - 180;
}
class Point {
  constructor(x, y) {
    this.x = Number(x) || 0;
    this.y = Number(y) || 0;
  }
  equals(other) {
    return Boolean(other && this.x === other.x && this.y === other.y);
  }
}
class Size {
  constructor(width, height) {
    this.width = Number(width) || 0;
    this.height = Number(height) || 0;
  }
  equals(other) {
    return Boolean(other && this.width === other.width && this.height === other.height);
  }
}
class LatLng {
  constructor(lat, lng, noWrap) {
    this._lat = clamp(Number(lat) || 0, -90, 90);
    this._lng = noWrap ? Number(lng) || 0 : normalizeLng(Number(lng) || 0);
  }
  lat() {
    return this._lat;
  }
  lng() {
    return this._lng;
  }
  toJSON() {
    return {
      lat: this._lat,
      lng: this._lng
    };
  }
  equals(other) {
    if (!other) return false;
    const o = toLatLng(other);
    return Math.abs(this._lat - o.lat()) < 1e-9 && Math.abs(this._lng - o.lng()) < 1e-9;
  }
}
class LatLngBounds {
  constructor(sw, ne) {
    this._empty = true;
    this._south = 90;
    this._north = -90;
    this._west = 180;
    this._east = -180;
    if (sw && ne) {
      const southwest = toLatLng(sw);
      const northeast = toLatLng(ne);
      this._south = southwest.lat();
      this._west = southwest.lng();
      this._north = northeast.lat();
      this._east = northeast.lng();
      this._empty = false;
    } else if (sw) {
      this.extend(sw);
    } else if (ne) {
      this.extend(ne);
    }
  }
  isEmpty() {
    return this._empty;
  }
  extend(point) {
    const ll = toLatLng(point);
    const lat = ll.lat();
    const lng = ll.lng();
    if (this._empty) {
      this._empty = false;
      this._south = this._north = lat;
      this._west = this._east = lng;
      return this;
    }
    if (lat < this._south) this._south = lat;
    if (lat > this._north) this._north = lat;
    if (lng < this._west) this._west = lng;
    if (lng > this._east) this._east = lng;
    return this;
  }
  getSouthWest() {
    return new LatLng(this._south, this._west, true);
  }
  getNorthEast() {
    return new LatLng(this._north, this._east, true);
  }
  getCenter() {
    return new LatLng((this._south + this._north) / 2, this._west + this.toSpan().lng() / 2);
  }
  toSpan() {
    if (this._empty) {
      return new LatLng(0, 0);
    }
    const latSpan = Math.max(0, this._north - this._south);
    let lngSpan = this._east - this._west;
    if (lngSpan < 0) lngSpan += 360;
    return new LatLng(latSpan, lngSpan, true);
  }
  contains(latLng) {
    if (this._empty) return false;
    const ll = toLatLng(latLng);
    const lat = ll.lat();
    const lng = ll.lng();
    if (lat < this._south || lat > this._north) return false;
    if (this._west <= this._east) {
      return lng >= this._west && lng <= this._east;
    }
    return lng >= this._west || lng <= this._east;
  }
}
class MVCArray {
  constructor(array) {
    this._arr = Array.isArray(array) ? array.slice() : [];
  }
  getArray() {
    return this._arr;
  }
  getLength() {
    return this._arr.length;
  }
  getAt(i) {
    return this._arr[i];
  }
  setAt(i, val) {
    this._arr[i] = val;
  }
  push(val) {
    return this._arr.push(val);
  }
  forEach(fn) {
    this._arr.forEach(fn);
  }
}
class EventTargetMixin {
  constructor() {
    this._listeners = new Map();
  }
  addListener(eventName, handler) {
    if (!this._listeners.has(eventName)) {
      this._listeners.set(eventName, new Set());
    }
    const entry = {
      target: this,
      eventName,
      handler
    };
    this._listeners.get(eventName).add(entry);
    return entry;
  }
  _emit(eventName, ...args) {
    const set = this._listeners.get(eventName);
    if (!set) return;
    Array.from(set).forEach(entry => {
      try {
        entry.handler(...args);
      } catch (e) {
        console.error('maps shim listener error', eventName, e);
      }
    });
  }
}
const eventApi = {
  addListener(instance, eventName, handler) {
    if (instance && typeof instance.addListener === 'function') {
      return instance.addListener(eventName, handler);
    }
    return {
      target: null,
      eventName,
      handler
    };
  },
  addListenerOnce(instance, eventName, handler) {
    let token = null;
    token = eventApi.addListener(instance, eventName, (...args) => {
      eventApi.removeListener(token);
      handler(...args);
    });
    return token;
  },
  removeListener(token) {
    if (token && token.target && token.target._listeners) {
      const set = token.target._listeners.get(token.eventName);
      if (set) set.delete(token);
    }
  },
  trigger(instance, eventName, ...args) {
    if (instance && typeof instance._emit === 'function') {
      instance._emit(eventName, ...args);
    }
  }
};
const ControlPosition = {
  TOP_LEFT: 1,
  TOP_CENTER: 2,
  TOP_RIGHT: 3,
  LEFT_CENTER: 4,
  LEFT_TOP: 5,
  LEFT_BOTTOM: 6,
  RIGHT_TOP: 7,
  RIGHT_CENTER: 8,
  RIGHT_BOTTOM: 9,
  BOTTOM_LEFT: 10,
  BOTTOM_CENTER: 11,
  BOTTOM_RIGHT: 12
};
const MapTypeId = {
  ROADMAP: 'roadmap',
  SATELLITE: 'satellite',
  HYBRID: 'hybrid',
  TERRAIN: 'terrain'
};
function decodePolyline(encoded) {
  const path = [];
  let index = 0;
  let lat = 0;
  let lng = 0;
  while (index < encoded.length) {
    let b;
    let shift = 0;
    let result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;
    shift = 0;
    result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;
    path.push(new LatLng(lat / 1e5, lng / 1e5));
  }
  return path;
}
const sphericalApi = {
  computeDistanceBetween(from, to, radius = EARTH_RADIUS) {
    const a = toLatLng(from);
    const b = toLatLng(to);
    const lat1 = a.lat() * DEG2RAD;
    const lat2 = b.lat() * DEG2RAD;
    const dLat = lat2 - lat1;
    const dLng = (b.lng() - a.lng()) * DEG2RAD;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return 2 * radius * Math.asin(Math.min(1, Math.sqrt(h)));
  },
  computeHeading(from, to) {
    const a = toLatLng(from);
    const b = toLatLng(to);
    const lat1 = a.lat() * DEG2RAD;
    const lat2 = b.lat() * DEG2RAD;
    const dLng = (b.lng() - a.lng()) * DEG2RAD;
    const y = Math.sin(dLng) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
    return normalizeLng(Math.atan2(y, x) * RAD2DEG);
  },
  computeOffset(from, distance, heading, radius = EARTH_RADIUS) {
    const a = toLatLng(from);
    const dist = distance / radius;
    const head = heading * DEG2RAD;
    const lat1 = a.lat() * DEG2RAD;
    const lng1 = a.lng() * DEG2RAD;
    const sinLat1 = Math.sin(lat1);
    const cosLat1 = Math.cos(lat1);
    const sinDist = Math.sin(dist);
    const cosDist = Math.cos(dist);
    const sinLat2 = sinLat1 * cosDist + cosLat1 * sinDist * Math.cos(head);
    const lat2 = Math.asin(clamp(sinLat2, -1, 1));
    const lng2 = lng1 + Math.atan2(Math.sin(head) * sinDist * cosLat1, cosDist - sinLat1 * sinLat2);
    return new LatLng(lat2 * RAD2DEG, lng2 * RAD2DEG);
  }
};
function interpolateGeodesic(a, b) {
  const lat1 = a.lat() * DEG2RAD;
  const lng1 = a.lng() * DEG2RAD;
  const lat2 = b.lat() * DEG2RAD;
  const lng2 = b.lng() * DEG2RAD;
  const x1 = Math.cos(lat1) * Math.cos(lng1);
  const y1 = Math.cos(lat1) * Math.sin(lng1);
  const z1 = Math.sin(lat1);
  const x2 = Math.cos(lat2) * Math.cos(lng2);
  const y2 = Math.cos(lat2) * Math.sin(lng2);
  const z2 = Math.sin(lat2);
  const dot = clamp(x1 * x2 + y1 * y2 + z1 * z2, -1, 1);
  const omega = Math.acos(dot);
  if (omega < 1e-4) {
    return [a, b];
  }
  const steps = Math.max(4, Math.min(36, Math.ceil(omega * 36)));
  const sinOmega = Math.sin(omega);
  const out = [];
  for (let i = 0; i <= steps; ++i) {
    const t = i / steps;
    const k1 = Math.sin((1 - t) * omega) / sinOmega;
    const k2 = Math.sin(t * omega) / sinOmega;
    const x = k1 * x1 + k2 * x2;
    const y = k1 * y1 + k2 * y2;
    const z = k1 * z1 + k2 * z2;
    const lat = Math.atan2(z, Math.sqrt(x * x + y * y)) * RAD2DEG;
    const lng = Math.atan2(y, x) * RAD2DEG;
    out.push(new LatLng(lat, lng));
  }
  return out;
}
function isParchmentStyle(opts) {
  const bg = (opts.backgroundColor || '').toLowerCase();
  if (bg === '#f6efe2') return true;
  if (Array.isArray(opts.styles)) {
    return opts.styles.some(rule => rule && rule.featureType === 'water' && Array.isArray(rule.stylers) && rule.stylers.some(s => (s.color || '').toLowerCase() === '#f6efe2'));
  }
  return false;
}
class SantaMap extends EventTargetMixin {
  constructor(container, opts = {}) {
    super();
    this._container = container;
    this._minZoom = typeof opts.minZoom === 'number' ? opts.minZoom : 1;
    this._maxZoom = typeof opts.maxZoom === 'number' ? opts.maxZoom : 16;
    this._zoom = clamp(typeof opts.zoom === 'number' ? opts.zoom : 2, this._minZoom, this._maxZoom);
    this._center = toLatLng(opts.center || {
      lat: 0,
      lng: 0
    });
    this._gestureHandling = opts.gestureHandling || (opts.draggable === false ? 'none' : 'auto');
    this._draggable = opts.draggable !== false;
    this._scrollwheel = opts.scrollwheel !== false;
    this._zoomControl = Boolean(opts.zoomControl);
    this._parchment = isParchmentStyle(opts);
    this._tiles = new Map();
    this._markers = new Set();
    this._polylines = new Set();
    this._polygons = new Set();
    this._overlays = new Set();
    this._tilesLoadedFired = false;
    this._pendingTileLoads = 0;
    this._buildDom(opts);
    this._bindInteractions();
    this._setupResizeObserver();
    this._render();
    window.setTimeout(() => {
      if (!this._tilesLoadedFired) {
        this._tilesLoadedFired = true;
        this._emit('tilesloaded');
      }
      this._emit('idle');
    }, 50);
  }
  _buildDom(opts) {
    const root = this._container;
    root.innerHTML = '';
    if (window.getComputedStyle(root).position === 'static') {
      root.style.position = 'relative';
    }
    root.style.isolation = 'isolate';
    root.style.overflow = 'hidden';
    root.style.userSelect = 'none';
    root.style.webkitUserSelect = 'none';
    root.style.touchAction = this._allowsTouchDrag() ? 'none' : 'pan-y';
    if (this._parchment) {
      root.style.background = '#f0eadc';
    } else if ((opts.backgroundColor || '').toLowerCase() === '#8ee0dd') {
      root.style.background = '#a1e1df';
    } else {
      root.style.background = opts.backgroundColor || '#b9e3f5';
    }
    const makeLayer = (zIndex, pointerEvents = 'none') => {
      const div = document.createElement('div');
      div.style.position = 'absolute';
      div.style.left = '0';
      div.style.top = '0';
      div.style.width = '100%';
      div.style.height = '100%';
      div.style.zIndex = String(zIndex);
      div.style.pointerEvents = pointerEvents;
      div.style.overflow = 'visible';
      return div;
    };
    const makePane = (zIndex, pointerEvents = 'auto') => {
      const div = document.createElement('div');
      div.style.position = 'absolute';
      div.style.left = '0';
      div.style.top = '0';
      div.style.width = '0';
      div.style.height = '0';
      div.style.zIndex = String(zIndex);
      div.style.pointerEvents = pointerEvents;
      div.style.overflow = 'visible';
      return div;
    };
    this._tileLayer = makeLayer(1, 'none');
    if (this._parchment) {
      this._tileLayer.style.filter = 'sepia(0.28) brightness(1.04) contrast(0.95)';
    } else if ((opts.backgroundColor || '').toLowerCase() === '#8ee0dd') {
      this._tileLayer.style.filter = 'hue-rotate(-14deg) saturate(1.12)';
    }
    this._svgLayer = document.createElementNS(SVG_NS, 'svg');
    this._svgLayer.style.position = 'absolute';
    this._svgLayer.style.left = '0';
    this._svgLayer.style.top = '0';
    this._svgLayer.style.width = '100%';
    this._svgLayer.style.height = '100%';
    this._svgLayer.style.zIndex = '2';
    this._svgLayer.style.pointerEvents = 'none';
    this._svgLayer.style.overflow = 'visible';
    this._panes = {
      mapPane: makePane(2, 'none'),
      overlayLayer: makePane(3, 'none'),
      markerLayer: makePane(4, 'auto'),
      overlayImage: makePane(5, 'auto'),
      floatPane: makePane(6, 'auto'),
      overlayMouseTarget: makePane(7, 'auto')
    };
    this._rightCenterSlot = document.createElement('div');
    this._rightCenterSlot.style.position = 'absolute';
    this._rightCenterSlot.style.right = '10px';
    this._rightCenterSlot.style.bottom = '10px';
    this._rightCenterSlot.style.zIndex = '20';
    this._rightCenterSlot.style.display = 'flex';
    this._rightCenterSlot.style.flexDirection = 'column';
    this._rightCenterSlot.style.alignItems = 'flex-end';
    this._rightCenterSlot.style.pointerEvents = 'none';
    this._zoomBox = document.createElement('div');
    this._zoomBox.style.display = this._zoomControl ? 'flex' : 'none';
    this._zoomBox.style.flexDirection = 'column';
    this._zoomBox.style.background = '#ffffff';
    this._zoomBox.style.borderRadius = '2px';
    this._zoomBox.style.boxShadow = '0 1px 4px rgba(0,0,0,0.3)';
    this._zoomBox.style.marginBottom = '10px';
    this._zoomBox.style.pointerEvents = 'auto';
    this._zoomBox.style.overflow = 'hidden';
    const makeZoomBtn = (label, aria, delta) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = label;
      btn.setAttribute('aria-label', aria);
      btn.style.width = '40px';
      btn.style.height = '40px';
      btn.style.border = '0';
      btn.style.background = '#ffffff';
      btn.style.color = '#666666';
      btn.style.fontSize = '22px';
      btn.style.fontWeight = '400';
      btn.style.lineHeight = '40px';
      btn.style.padding = '0';
      btn.style.cursor = 'pointer';
      btn.style.display = 'flex';
      btn.style.alignItems = 'center';
      btn.style.justifyContent = 'center';
      btn.addEventListener('pointerdown', e => e.stopPropagation());
      btn.addEventListener('click', e => {
        e.stopPropagation();
        this.setZoom(this._zoom + delta);
      });
      return btn;
    };
    const zoomIn = makeZoomBtn('+', 'Zoom in', 1);
    const sep = document.createElement('div');
    sep.style.height = '1px';
    sep.style.width = '30px';
    sep.style.margin = '0 auto';
    sep.style.background = '#e6e6e6';
    const zoomOut = makeZoomBtn('\u2212', 'Zoom out', -1);
    this._zoomBox.append(zoomIn, sep, zoomOut);
    this._rightCenterSlot.append(this._zoomBox);
    const attribution = document.createElement('div');
    attribution.className = 'santa-map-attribution';
    attribution.textContent = this._parchment
      ? 'Powered by Esri · HERE, Garmin, © OpenStreetMap contributors, GIS User Community'
      : 'Powered by Esri · HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, Esri Japan, METI, Esri China (Hong Kong), Esri Korea, Esri (Thailand), NGCC, © OpenStreetMap contributors, GIS User Community';
    Object.assign(attribution.style, {
      position: 'absolute', left: '0', bottom: '0', zIndex: '21',
      maxWidth: '85%', padding: '2px 4px', background: '#fffd',
      color: '#222', font: '10px/1.2 Arial, sans-serif', pointerEvents: 'none'
    });
    root.append(this._tileLayer, this._svgLayer, this._panes.mapPane, this._panes.overlayLayer, this._panes.markerLayer, this._panes.overlayImage, this._panes.floatPane, this._panes.overlayMouseTarget, this._rightCenterSlot, attribution);
    this.controls = {};
    Object.values(ControlPosition).forEach(pos => {
      const slot = pos === ControlPosition.RIGHT_CENTER ? this._rightCenterSlot : null;
      this.controls[pos] = {
        push(el) {
          if (slot && el) {
            el.style.pointerEvents = 'none';
            slot.appendChild(el);
          }
        }
      };
    });
  }
  _isDraggable() {
    return this._draggable && this._gestureHandling !== 'none';
  }
  _allowsTouchDrag() {
    return this._isDraggable() && this._gestureHandling !== 'cooperative';
  }
  _bindInteractions() {
    let dragging = false;
    let pointerId = null;
    let lastX = 0;
    let lastY = 0;
    let moved = false;
    this._container.addEventListener('pointerdown', e => {
      if (dragging || !e.isPrimary || !this._isDraggable()) return;
      if (e.pointerType !== 'mouse' && !this._allowsTouchDrag()) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      moved = false;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      this._container.setPointerCapture(pointerId);
    });
    const onMove = e => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (!moved && Math.hypot(dx, dy) < 3) return;
      moved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      this._panByInternal(-dx, -dy, true);
    };
    const onUp = e => {
      if (dragging && e.pointerId === pointerId) {
        dragging = false;
        pointerId = null;
        if (moved) {
          this._emit('idle');
        }
      }
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    this._container.addEventListener('lostpointercapture', onUp);
    this._container.addEventListener('wheel', e => {
      if (!this._scrollwheel || this._gestureHandling === 'none') return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 1 : -1;
      this.setZoom(this._zoom + delta);
    }, {
      passive: false
    });
  }
  _setupResizeObserver() {
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this._render());
      this._ro.observe(this._container);
    }
    window.addEventListener('resize', () => this._render());
  }
  _viewportSize() {
    return {
      w: this._container.clientWidth || window.innerWidth || 1024,
      h: this._container.clientHeight || window.innerHeight || 600
    };
  }
  _worldScale() {
    return Math.pow(2, this._zoom);
  }
  _centerWorldPx() {
    const pt = latLngToWorldPoint(this._center);
    const scale = this._worldScale();
    return {
      x: pt.x * scale,
      y: pt.y * scale
    };
  }
  _latLngToDivPixel(latLng) {
    const {
      w,
      h
    } = this._viewportSize();
    const scale = this._worldScale();
    const worldSize = TILE_SIZE * scale;
    const centerPx = this._centerWorldPx();
    const pt = latLngToWorldPoint(latLng);
    const px = pt.x * scale;
    const py = pt.y * scale;
    let dx = px - centerPx.x;
    dx = (dx % worldSize + worldSize * 1.5) % worldSize - worldSize * 0.5;
    return new Point(w / 2 + dx, h / 2 + (py - centerPx.y));
  }
  _divPixelToLatLng(point) {
    const {
      w,
      h
    } = this._viewportSize();
    const scale = this._worldScale();
    const centerPx = this._centerWorldPx();
    const wx = (centerPx.x + (point.x - w / 2)) / scale;
    const wy = clamp((centerPx.y + (point.y - h / 2)) / scale, 0, TILE_SIZE);
    return worldPointToLatLng(new Point(wx, wy));
  }
  getProjection() {
    return {
      fromLatLngToPoint: latLngToWorldPoint,
      fromPointToLatLng: worldPointToLatLng
    };
  }
  _overlayProjection() {
    return {
      fromLatLngToDivPixel: ll => this._latLngToDivPixel(ll),
      fromDivPixelToLatLng: pt => this._divPixelToLatLng(pt)
    };
  }
  setOptions(opts = {}) {
    if (opts.gestureHandling !== undefined) {
      this._gestureHandling = opts.gestureHandling;
    }
    if (opts.draggable !== undefined) {
      this._draggable = Boolean(opts.draggable);
    }
    if (opts.scrollwheel !== undefined) {
      this._scrollwheel = Boolean(opts.scrollwheel);
    }
    if (opts.minZoom !== undefined) {
      this._minZoom = opts.minZoom;
    }
    if (opts.maxZoom !== undefined) {
      this._maxZoom = opts.maxZoom;
    }
    if (opts.zoomControl !== undefined) {
      this._zoomControl = Boolean(opts.zoomControl);
      this._zoomBox.style.display = this._zoomControl ? 'flex' : 'none';
    }
    this._container.style.touchAction = this._allowsTouchDrag() ? 'none' : 'pan-y';
  }
  getZoom() {
    return this._zoom;
  }
  setZoom(zoom) {
    const next = clamp(Math.round(Number(zoom) || 0), this._minZoom, this._maxZoom);
    if (next === this._zoom) {
      this._render();
      return;
    }
    this._zoom = next;
    this._render();
    this._emit('zoom_changed');
  }
  getCenter() {
    return this._center;
  }
  setCenter(latLng) {
    this._center = toLatLng(latLng);
    this._render();
    this._emit('center_changed');
  }
  _panByInternal(dx, dy, emitEvent) {
    const scale = this._worldScale();
    const centerPx = this._centerWorldPx();
    const worldSize = TILE_SIZE * scale;
    const nextX = (centerPx.x + dx) / scale;
    const nextY = clamp((centerPx.y + dy) / scale, 0, TILE_SIZE);
    this._center = worldPointToLatLng(new Point((nextX % TILE_SIZE + TILE_SIZE) % TILE_SIZE, nextY));
    if (worldSize > 0) {
      this._render();
    }
    if (emitEvent) {
      this._emit('center_changed');
    }
  }
  panBy(x, y) {
    this._panByInternal(Number(x) || 0, Number(y) || 0, true);
  }
  fitBounds(bounds) {
    if (!bounds || typeof bounds.isEmpty === 'function' && bounds.isEmpty()) {
      return;
    }
    const sw = bounds.getSouthWest();
    const ne = bounds.getNorthEast();
    const pSw = latLngToWorldPoint(sw);
    const pNe = latLngToWorldPoint(ne);
    const centerPt = new Point((pSw.x + pNe.x) / 2, (pSw.y + pNe.y) / 2);
    this._center = worldPointToLatLng(centerPt);
    const {
      w,
      h
    } = this._viewportSize();
    const dx = Math.abs(pNe.x - pSw.x);
    const dy = Math.abs(pSw.y - pNe.y);
    if (dx > 1e-6 || dy > 1e-6) {
      const padW = Math.max(64, w * 0.88);
      const padH = Math.max(64, h * 0.88);
      const zX = dx > 1e-6 ? Math.log2(padW / dx) : this._maxZoom;
      const zY = dy > 1e-6 ? Math.log2(padH / dy) : this._maxZoom;
      const targetZoom = clamp(Math.floor(Math.min(zX, zY)), this._minZoom, this._maxZoom);
      if (targetZoom !== this._zoom) {
        this._zoom = targetZoom;
        this._emit('zoom_changed');
      }
    }
    this._render();
    this._emit('center_changed');
  }
  getBounds() {
    const {
      w,
      h
    } = this._viewportSize();
    const sw = this._divPixelToLatLng(new Point(0, h));
    const ne = this._divPixelToLatLng(new Point(w, 0));
    if (w >= TILE_SIZE * this._worldScale()) {
      return new LatLngBounds(new LatLng(sw.lat(), -180, true), new LatLng(ne.lat(), 180, true));
    }
    return new LatLngBounds(sw, ne);
  }
  _tileUrl(z, x, y) {
    if (this._parchment) {
      return `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/${z}/${y}/${x}`;
    }
    return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${x}`;
  }
  _renderTiles() {
    const {
      w,
      h
    } = this._viewportSize();
    const z = clamp(Math.round(this._zoom), 0, 18);
    const numTiles = Math.pow(2, z);
    const centerPx = this._centerWorldPx();
    const originX = centerPx.x - w / 2;
    const originY = centerPx.y - h / 2;
    const minTx = Math.floor(originX / TILE_SIZE);
    const maxTx = Math.floor((originX + w) / TILE_SIZE);
    const minTy = Math.max(0, Math.floor(originY / TILE_SIZE));
    const maxTy = Math.min(numTiles - 1, Math.floor((originY + h) / TILE_SIZE));
    const visibleKeys = new Set();
    for (let tx = minTx; tx <= maxTx; ++tx) {
      const wrappedX = (tx % numTiles + numTiles) % numTiles;
      for (let ty = minTy; ty <= maxTy; ++ty) {
        const key = `${z}/${tx}/${ty}`;
        visibleKeys.add(key);
        let img = this._tiles.get(key);
        if (!img) {
          img = document.createElement('img');
          img.alt = '';
          img.draggable = false;
          img.decoding = 'async';
          img.style.position = 'absolute';
          img.style.width = `${TILE_SIZE}px`;
          img.style.height = `${TILE_SIZE}px`;
          img.style.pointerEvents = 'none';
          img.style.userSelect = 'none';
          this._pendingTileLoads++;
          const onDone = () => {
            this._pendingTileLoads = Math.max(0, this._pendingTileLoads - 1);
            if (!this._tilesLoadedFired && this._pendingTileLoads === 0) {
              this._tilesLoadedFired = true;
              this._emit('tilesloaded');
            }
          };
          img.addEventListener('load', onDone, {
            once: true
          });
          img.addEventListener('error', onDone, {
            once: true
          });
          img.src = this._tileUrl(z, wrappedX, ty);
          this._tileLayer.appendChild(img);
          this._tiles.set(key, img);
        }
        const left = Math.round(tx * TILE_SIZE - originX);
        const top = Math.round(ty * TILE_SIZE - originY);
        img.style.transform = `translate(${left}px, ${top}px)`;
      }
    }
    for (const [key, img] of this._tiles.entries()) {
      if (!visibleKeys.has(key)) {
        img.remove();
        this._tiles.delete(key);
      }
    }
  }
  _render() {
    this._renderTiles();
    this._polylines.forEach(p => p._draw());
    this._polygons.forEach(p => p._draw());
    this._markers.forEach(m => m._draw());
    this._overlays.forEach(o => {
      if (typeof o.draw === 'function') o.draw();
    });
  }
}
class OverlayView {
  constructor() {
    this._map = null;
  }
  setMap(map) {
    if (this._map === map) return;
    if (this._map) {
      this._map._overlays.delete(this);
      if (typeof this.onRemove === 'function') {
        this.onRemove();
      }
    }
    this._map = map || null;
    if (this._map) {
      this._map._overlays.add(this);
      if (typeof this.onAdd === 'function') {
        this.onAdd();
      }
      if (typeof this.draw === 'function') {
        this.draw();
      }
    }
  }
  getMap() {
    return this._map;
  }
  getPanes() {
    return this._map ? this._map._panes : null;
  }
  getProjection() {
    return this._map ? this._map._overlayProjection() : null;
  }
  onAdd() {}
  onRemove() {}
  draw() {}
}
class Marker extends EventTargetMixin {
  constructor(opts = {}) {
    super();
    this._position = opts.position ? toLatLng(opts.position) : null;
    this._visible = opts.visible !== false;
    this._icon = opts.icon || null;
    this._title = opts.title || '';
    this._zIndex = opts.zIndex || 0;
    this._map = null;
    this._el = document.createElement('div');
    this._el.style.position = 'absolute';
    this._el.style.left = '0';
    this._el.style.top = '0';
    this._el.style.cursor = 'pointer';
    this._el.style.pointerEvents = 'auto';
    if (this._title) {
      this._el.title = this._title;
    }
    this._el.addEventListener('pointerdown', e => e.stopPropagation());
    this._el.addEventListener('click', e => {
      e.stopPropagation();
      this._emit('click', {
        latLng: this._position
      });
    });
    this._applyIcon();
    if (opts.map) {
      this.setMap(opts.map);
    }
  }
  _applyIcon() {
    const icon = this._icon;
    this._anchorX = 0;
    this._anchorY = 0;
    if (!icon) {
      this._el.style.width = '14px';
      this._el.style.height = '14px';
      this._el.style.borderRadius = '50%';
      this._el.style.background = '#e53935';
      this._el.style.border = '2px solid #fff';
      this._anchorX = 7;
      this._anchorY = 7;
      return;
    }
    if (typeof icon === 'string') {
      this._el.style.width = '24px';
      this._el.style.height = '24px';
      this._el.style.backgroundImage = `url("${icon}")`;
      this._el.style.backgroundSize = 'contain';
      this._el.style.backgroundRepeat = 'no-repeat';
      this._anchorX = 12;
      this._anchorY = 24;
      return;
    }
    const hasOrigin = Boolean(icon.origin);
    const width = hasOrigin ? icon.size ? icon.size.width : icon.scaledSize ? icon.scaledSize.width : 24 : icon.scaledSize ? icon.scaledSize.width : icon.size ? icon.size.width : 24;
    const height = hasOrigin ? icon.size ? icon.size.height : icon.scaledSize ? icon.scaledSize.height : 24 : icon.scaledSize ? icon.scaledSize.height : icon.size ? icon.size.height : 24;
    this._el.style.width = `${width}px`;
    this._el.style.height = `${height}px`;
    this._el.style.backgroundImage = `url("${icon.url}")`;
    this._el.style.backgroundRepeat = 'no-repeat';
    if (hasOrigin && icon.scaledSize) {
      this._el.style.backgroundSize = `${icon.scaledSize.width}px ${icon.scaledSize.height}px`;
      this._el.style.backgroundPosition = `${-icon.origin.x}px ${-icon.origin.y}px`;
    } else if (hasOrigin) {
      this._el.style.backgroundSize = 'auto';
      this._el.style.backgroundPosition = `${-icon.origin.x}px ${-icon.origin.y}px`;
    } else {
      this._el.style.backgroundSize = `${width}px ${height}px`;
      this._el.style.backgroundPosition = '0 0';
    }
    if (icon.anchor) {
      this._anchorX = icon.anchor.x;
      this._anchorY = icon.anchor.y;
    } else {
      this._anchorX = width / 2;
      this._anchorY = height;
    }
  }
  setMap(map) {
    if (this._map === map) return;
    if (this._map) {
      this._map._markers.delete(this);
      this._el.remove();
    }
    this._map = map || null;
    if (this._map) {
      this._map._markers.add(this);
      this._map._panes.markerLayer.appendChild(this._el);
      this._draw();
    }
  }
  getMap() {
    return this._map;
  }
  setPosition(pos) {
    this._position = pos ? toLatLng(pos) : null;
    this._draw();
  }
  getPosition() {
    return this._position;
  }
  setVisible(visible) {
    this._visible = Boolean(visible);
    this._draw();
  }
  getVisible() {
    return this._visible;
  }
  setIcon(icon) {
    this._icon = icon;
    this._applyIcon();
    this._draw();
  }
  setZIndex(z) {
    this._zIndex = z || 0;
    this._el.style.zIndex = String(this._zIndex);
  }
  _draw() {
    if (!this._map || !this._position || !this._visible) {
      this._el.style.display = 'none';
      return;
    }
    const pt = this._map._latLngToDivPixel(this._position);
    this._el.style.display = 'block';
    this._el.style.transform = `translate(${pt.x - this._anchorX}px, ${pt.y - this._anchorY}px)`;
  }
}
class Polyline extends EventTargetMixin {
  constructor(opts = {}) {
    super();
    this._path = [];
    this._geodesic = Boolean(opts.geodesic);
    this._strokeColor = opts.strokeColor || '#000000';
    this._strokeWeight = opts.strokeWeight !== undefined ? opts.strokeWeight : 2;
    this._strokeOpacity = opts.strokeOpacity !== undefined ? opts.strokeOpacity : 1;
    this._map = null;
    this._el = document.createElementNS(SVG_NS, 'path');
    this._el.setAttribute('fill', 'none');
    this._el.setAttribute('stroke-linecap', 'round');
    this._el.setAttribute('stroke-linejoin', 'round');
    this._applyStyle();
    if (opts.path) {
      this.setPath(opts.path);
    }
    if (opts.map) {
      this.setMap(opts.map);
    }
  }
  _applyStyle() {
    this._el.setAttribute('stroke', this._strokeColor);
    this._el.setAttribute('stroke-width', String(this._strokeWeight));
    this._el.setAttribute('stroke-opacity', String(this._strokeOpacity));
  }
  setPath(path) {
    const arr = path instanceof MVCArray ? path.getArray() : Array.isArray(path) ? path : [];
    this._path = arr.map(toLatLng);
    this._draw();
  }
  getPath() {
    return new MVCArray(this._path);
  }
  setOptions(opts = {}) {
    if (opts.strokeColor !== undefined) this._strokeColor = opts.strokeColor;
    if (opts.strokeWeight !== undefined) this._strokeWeight = opts.strokeWeight;
    if (opts.strokeOpacity !== undefined) this._strokeOpacity = opts.strokeOpacity;
    if (opts.geodesic !== undefined) this._geodesic = Boolean(opts.geodesic);
    this._applyStyle();
    if (opts.path !== undefined) this.setPath(opts.path);
    if (opts.map !== undefined) this.setMap(opts.map);
  }
  setMap(map) {
    if (this._map === map) return;
    if (this._map) {
      this._map._polylines.delete(this);
      this._el.remove();
    }
    this._map = map || null;
    if (this._map) {
      this._map._polylines.add(this);
      this._map._svgLayer.appendChild(this._el);
      this._draw();
    }
  }
  _draw() {
    if (!this._map || this._path.length < 2) {
      this._el.setAttribute('d', '');
      return;
    }
    const worldSize = TILE_SIZE * this._map._worldScale();
    const wrapBreak = worldSize * 0.4;
    let d = '';
    for (let i = 0; i < this._path.length - 1; ++i) {
      const seg = this._geodesic ? interpolateGeodesic(this._path[i], this._path[i + 1]) : [this._path[i], this._path[i + 1]];
      let prevPt = null;
      for (let j = 0; j < seg.length; ++j) {
        const pt = this._map._latLngToDivPixel(seg[j]);
        if (!prevPt || Math.abs(pt.x - prevPt.x) > wrapBreak) {
          d += `M${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
        } else {
          d += `L${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
        }
        prevPt = pt;
      }
    }
    this._el.setAttribute('d', d);
  }
}
class Polygon extends EventTargetMixin {
  constructor(opts = {}) {
    super();
    this._paths = [];
    this._strokeColor = opts.strokeColor || '#000000';
    this._strokeWeight = opts.strokeWeight !== undefined ? opts.strokeWeight : 1;
    this._strokeOpacity = opts.strokeOpacity !== undefined ? opts.strokeOpacity : 1;
    this._fillColor = opts.fillColor || '#000000';
    this._fillOpacity = opts.fillOpacity !== undefined ? opts.fillOpacity : 0.5;
    this._draggable = Boolean(opts.draggable);
    this._clickable = opts.clickable !== false;
    this._geodesic = Boolean(opts.geodesic);
    this._zIndex = opts.zIndex || 0;
    this._map = null;
    this._el = document.createElementNS(SVG_NS, 'path');
    this._applyStyle();
    this._bindDrag();
    if (opts.paths) {
      this.setPaths(opts.paths);
    }
    if (opts.map) {
      this.setMap(opts.map);
    }
  }
  _applyStyle() {
    this._el.setAttribute('stroke', this._strokeColor);
    this._el.setAttribute('stroke-width', String(this._strokeWeight));
    this._el.setAttribute('stroke-opacity', String(this._strokeOpacity));
    this._el.setAttribute('fill', this._fillColor);
    this._el.setAttribute('fill-opacity', String(this._fillOpacity));
    this._el.style.pointerEvents = this._clickable || this._draggable ? 'auto' : 'none';
    this._el.style.cursor = this._draggable ? 'grab' : 'default';
  }
  _bindDrag() {
    let active = false;
    let pointerId = null;
    let lastX = 0;
    let lastY = 0;
    this._el.addEventListener('pointerdown', e => {
      if (active || !e.isPrimary || e.button !== 0 || !this._draggable || !this._map) return;
      e.stopPropagation();
      active = true;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      this._el.setPointerCapture(pointerId);
      this._el.style.cursor = 'grabbing';
      this._emit('dragstart');
    });
    window.addEventListener('pointermove', e => {
      if (!active || e.pointerId !== pointerId || !this._map) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const scale = this._map._worldScale();
      this._paths = this._paths.map(ring => ring.map(ll => {
        const p = latLngToWorldPoint(ll);
        const nx = p.x + dx / scale;
        const ny = clamp(p.y + dy / scale, 0, TILE_SIZE);
        return worldPointToLatLng(new Point(nx, ny));
      }));
      this._draw();
    });
    const onUp = e => {
      if (!active || e.pointerId !== pointerId) return;
      active = false;
      pointerId = null;
      this._el.style.cursor = this._draggable ? 'grab' : 'default';
      this._emit('dragend');
    };
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    this._el.addEventListener('lostpointercapture', onUp);
  }
  setPaths(paths) {
    const outer = paths instanceof MVCArray ? paths.getArray() : Array.isArray(paths) ? paths : [];
    if (outer.length && !(outer[0] instanceof MVCArray) && !Array.isArray(outer[0])) {
      this._paths = [outer.map(toLatLng)];
    } else {
      this._paths = outer.map(ring => {
        const arr = ring instanceof MVCArray ? ring.getArray() : ring;
        return (arr || []).map(toLatLng);
      });
    }
    this._draw();
  }
  getPaths() {
    return new MVCArray(this._paths.map(ring => new MVCArray(ring)));
  }
  setOptions(opts = {}) {
    if (opts.strokeColor !== undefined) this._strokeColor = opts.strokeColor;
    if (opts.strokeWeight !== undefined) this._strokeWeight = opts.strokeWeight;
    if (opts.strokeOpacity !== undefined) this._strokeOpacity = opts.strokeOpacity;
    if (opts.fillColor !== undefined) this._fillColor = opts.fillColor;
    if (opts.fillOpacity !== undefined) this._fillOpacity = opts.fillOpacity;
    if (opts.draggable !== undefined) this._draggable = Boolean(opts.draggable);
    if (opts.clickable !== undefined) this._clickable = Boolean(opts.clickable);
    if (opts.geodesic !== undefined) this._geodesic = Boolean(opts.geodesic);
    if (opts.zIndex !== undefined) this._zIndex = opts.zIndex;
    this._applyStyle();
    if (opts.paths !== undefined) this.setPaths(opts.paths);
    if (opts.map !== undefined) this.setMap(opts.map);
  }
  setMap(map) {
    if (this._map === map) return;
    if (this._map) {
      this._map._polygons.delete(this);
      this._el.remove();
    }
    this._map = map || null;
    if (this._map) {
      this._map._polygons.add(this);
      this._map._svgLayer.appendChild(this._el);
      this._draw();
    }
  }
  _draw() {
    if (!this._map || !this._paths.length) {
      this._el.setAttribute('d', '');
      return;
    }
    let d = '';
    for (const ring of this._paths) {
      if (!ring.length) continue;
      ring.forEach((ll, idx) => {
        const pt = this._map._latLngToDivPixel(ll);
        d += `${idx === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      });
      d += 'Z';
    }
    this._el.setAttribute('d', d);
  }
}
class Rectangle extends Polygon {
  constructor(opts = {}) {
    const b = opts.bounds;
    const paths = b ? [[b.getSouthWest(), new LatLng(b.getNorthEast().lat(), b.getSouthWest().lng()), b.getNorthEast(), new LatLng(b.getSouthWest().lat(), b.getNorthEast().lng())]] : [];
    super(Object.assign({
      fillOpacity: 0.1,
      strokeWeight: 1
    }, opts, {
      paths
    }));
  }
}
function installMapsShim() {
  const maps = {
    Map: SantaMap,
    LatLng,
    LatLngBounds,
    Point,
    Size,
    MVCArray,
    OverlayView,
    Marker,
    Polyline,
    Polygon,
    Rectangle,
    ControlPosition,
    MapTypeId,
    event: eventApi,
    geometry: {
      encoding: {
        decodePath: decodePolyline
      },
      spherical: sphericalApi
    }
  };
  window['google'] = window['google'] || {};
  window['google']['maps'] = maps;
  return maps;
}
const apiKey = 'AIzaSyCOEXDJAUuz6VHrOu7YEvsb_ol6RhlqgZA';
const hostedApiKey = 'AIzaSyCla6WNRonV4O3slNePPyA1t7joeblH9z0';
const hostedHosts = new Set(['belda4.github.io']);
const mapsApiURLBase = 'https://maps.googleapis.com/maps/api/js';
const callbackName = '__$global_santa_maps_callback_' + Math.random().toString(16).slice(2);
function activeApiKey() {
  if (window.location.hostname === 'santatracker.google.com') {
    return apiKey;
  }
  if (hostedHosts.has(window.location.hostname) && hostedApiKey && !hostedApiKey.includes('__HOSTED_')) {
    return hostedApiKey;
  }
  return '';
}
function mapsApiURL(key) {
  const lang = document.documentElement.lang || 'it';
  const params = {
    'callback': callbackName,
    'key': key,
    'v': 'quarterly',
    'libraries': 'geometry',
    'language': lang,
    'region': lang.toUpperCase() === 'IT' ? 'IT' : 'US'
  };
  return mapsApiURLBase + build(params);
}
const fallbackStorageKey = 'santa-maps-fallback';
const fallbackCooldownMs = 15 * 60 * 1000;
function mapsHost() {
  for (const host of [window.top, window.parent]) {
    try {
      if (host.location.origin === window.location.origin) return host;
    } catch (e) {}
  }
  return window;
}
function isFallbackActive() {
  if (new URLSearchParams(mapsHost().location.search).has('esri')) {
    return true;
  }
  try {
    const raw = window.sessionStorage.getItem(fallbackStorageKey);
    if (!raw) {
      return false;
    }
    const ts = Number(raw);
    if (Number.isFinite(ts) && Date.now() - ts < fallbackCooldownMs) {
      return true;
    }
    window.sessionStorage.removeItem(fallbackStorageKey);
  } catch (e) {}
  return false;
}
function markFallbackActive() {
  try {
    window.sessionStorage.setItem(fallbackStorageKey, String(Date.now()));
    return true;
  } catch (e) {}
  return false;
}
let mapsPromise = null;
function load() {
  if (mapsPromise === null) {
    mapsPromise = internalLoad();
  }
  return mapsPromise;
}
async function internalLoad() {
  const key = activeApiKey();
  if (!key || isFallbackActive()) {
    return installMapsShim();
  }
  let resolved = false;
  let rejectLoad = null;
  window['gm_authFailure'] = () => {
    const persisted = markFallbackActive();
    if (!resolved && rejectLoad) {
      rejectLoad(new Error('gm_authFailure'));
      return;
    }
    const host = mapsHost();
    if (persisted) {
      host.location.reload();
    } else {
      const url = new URL(host.location.href);
      url.searchParams.set('esri', '1');
      host.location.replace(url);
    }
  };
  const p = new Promise((resolve, reject) => {
    rejectLoad = reject;
    window[callbackName] = resolve;
    const script = document.createElement('script');
    script.src = mapsApiURL(key);
    script.onerror = () => reject(new Error('maps-script-error'));
    document.head.appendChild(script);
    window.setTimeout(() => reject(new Error('maps-script-timeout')), 8000);
  });
  try {
    await p;
    resolved = true;
    if (window['google'] && window['google']['maps']) {
      return window['google']['maps'];
    }
  } catch (err) {
    markFallbackActive();
    return installMapsShim();
  } finally {
    delete window[callbackName];
  }
  markFallbackActive();
  return installMapsShim();
}
export { load as l };
