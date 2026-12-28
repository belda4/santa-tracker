// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_zh-TW.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_zh-TW.js";
import '../../_ccf4b423.js';
function installAdjustHandler(handler) {
  let rAF = 0;
  let resize = false;
  const run = () => {
    rAF = 0;
    handler(resize);
    resize = false;
  };
  const dedup = () => {
    if (rAF === 0) {
      rAF = window.requestAnimationFrame(run);
    }
  };
  window.addEventListener('scroll', () => dedup());
  window.addEventListener('resize', () => {
    resize = true;
    dedup();
  });
}
function mobileAndTabletCheck() {
  if ('standalone' in navigator) {
    return true;
  }
  var check = false;
  (function (a) {
    if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true;
  })(navigator.userAgent || navigator.vendor || window.opera);
  return check;
}
const animationSoundTriggers = {
  wrapping: {
    1: [{
      sound: "village_wrapping_elfslide",
      time: 35,
      played: 0
    }, {
      sound: "village_wrapping_package1",
      time: 25,
      played: 0
    }, {
      sound: "village_wrapping_package1",
      time: 38,
      played: 0
    }, {
      sound: "village_wrapping_package2",
      time: 53,
      played: 0
    }, {
      sound: "village_wrapping_package2",
      time: 63,
      played: 0
    }, {
      sound: "village_wrapping_package2",
      time: 68,
      played: 0
    }, {
      sound: "village_wrapping_package2",
      time: 88,
      played: 0
    }, {
      sound: "village_wrapping_package1",
      time: 95,
      played: 0
    }, {
      sound: "village_wrapping_elfslide",
      time: 110,
      played: 0
    }],
    2: [{
      sound: "village_wrapping_press",
      time: 33.5,
      played: 0
    }]
  },
  gym: {
    1: [{
      sound: "village_gym_pushup",
      time: 1,
      played: 0
    }]
  },
  kitchen: {
    1: [{
      sound: "village_kitchen_fire",
      time: 20,
      played: 0
    }],
    4: [{
      sound: "village_kitchen_pancake",
      time: 48,
      played: 0
    }]
  },
  nursery: {
    1: [{
      sound: "village_reindeerdaycare_clap",
      time: 45,
      played: 0
    }, {
      sound: "village_reindeerdaycare_clap",
      time: 65,
      played: 0
    }, {
      sound: "village_reindeerdaycare_clap",
      time: 80,
      played: 0
    }]
  },
  android: {
    1: [{
      sound: "village_android_laugh",
      time: 40,
      played: 0
    }]
  },
  greenhouse: {
    2: [{
      sound: "village_greenhouse_swing",
      time: 25,
      played: 0
    }]
  },
  toymaking: {
    2: [{
      sound: "village_toy_making_snowman",
      time: 38,
      played: 0
    }, {
      sound: "village_toy_making_jump",
      time: 74,
      played: 0
    }]
  },
  sciencelab: {
    1: [{
      sound: "village_science_drip",
      time: 28,
      played: 0
    }]
  },
  transithub: {
    1: [{
      sound: "village_transithub_lift_up",
      time: 0,
      played: 0
    }, {
      sound: "village_transithub_lift_down",
      time: 50,
      played: 0
    }, {
      sound: "village_transithub_lift_up",
      time: 75,
      played: 0
    }, {
      sound: "village_transithub_lift_down",
      time: 125,
      played: 0
    }, {
      sound: "village_transithub_lift_up",
      time: 155,
      played: 0
    }, {
      sound: "village_transithub_lift_down",
      time: 200,
      played: 0
    }]
  }
};
const EARTH_RADIUS = 6378137;
const PI_BY_180 = Math.PI / 180;
function mod(x, m) {
  return (x % m + m) % m;
}
function wrap(value, min, max) {
  return mod(value - min, max - min) + min;
}
function degreesToRadians(deg) {
  return deg * PI_BY_180;
}
function radiansToDegrees(rad) {
  return rad / PI_BY_180;
}
function computeHeading(from, to) {
  const fromLat = degreesToRadians(from.lat);
  const fromLng = degreesToRadians(from.lng);
  const toLat = degreesToRadians(to.lat);
  const toLng = degreesToRadians(to.lng);
  const dLng = toLng - fromLng;
  const heading = Math.atan2(Math.sin(dLng) * Math.cos(toLat), Math.cos(fromLat) * Math.sin(toLat) - Math.sin(fromLat) * Math.cos(toLat) * Math.cos(dLng));
  return wrap(radiansToDegrees(heading), -180, 180);
}
function interpolate(from, to, fraction) {
  const fromLat = degreesToRadians(from.lat);
  const fromLng = degreesToRadians(from.lng);
  const toLat = degreesToRadians(to.lat);
  const toLng = degreesToRadians(to.lng);
  const cosFromLat = Math.cos(fromLat);
  const cosToLat = Math.cos(toLat);
  const angle = computeAngleBetween(from, to);
  const sinAngle = Math.sin(angle);
  if (sinAngle < 1E-6) {
    return from;
  }
  const a = Math.sin((1 - fraction) * angle) / sinAngle;
  const b = Math.sin(fraction * angle) / sinAngle;
  const x = a * cosFromLat * Math.cos(fromLng) + b * cosToLat * Math.cos(toLng);
  const y = a * cosFromLat * Math.sin(fromLng) + b * cosToLat * Math.sin(toLng);
  const z = a * Math.sin(fromLat) + b * Math.sin(toLat);
  const lat = Math.atan2(z, Math.sqrt(x * x + y * y));
  const lng = Math.atan2(y, x);
  return {
    lat: radiansToDegrees(lat),
    lng: radiansToDegrees(lng)
  };
}
function computeAngleBetween(from, to) {
  const fromLat = degreesToRadians(from.lat);
  const fromLng = degreesToRadians(from.lng);
  const toLat = degreesToRadians(to.lat);
  const toLng = degreesToRadians(to.lng);
  const dLat = fromLat - toLat;
  const dLng = fromLng - toLng;
  return 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(dLat / 2), 2) + Math.cos(fromLat) * Math.cos(toLat) * Math.pow(Math.sin(dLng / 2), 2)));
}
function computeDistanceBetween(from, to, radius = EARTH_RADIUS) {
  return computeAngleBetween(from, to) * radius;
}
const lerp = (from, to, ratio) => {
  const delta = to - from;
  return from + delta * ratio;
};
const inverseLerp = (from, to, value) => {
  const range = to - from;
  return (value - from) / range;
};
const polylineColor = '#22a528';
const polylineWeight = 2;
const trailLength = 20;
const trackerYear = new Date().getUTCFullYear();
const countdownTo = trackerTakeoff(trackerYear);
const usesLiveTracker = window.location.hostname !== 'santatracker.google.com';
const PRESENTS_TRANSIT = 0.3;
const PRESENTS_IN_CITY = 0.7;
const northpoleLocation = {
  lat: 84.6,
  lng: 168
};
function resolveRouteUrl(url) {
  if (!url) {
    return '';
  }
  return url.replace('|LANG|', document.documentElement.lang || 'en');
}
async function destinationsFor(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Route request failed: HTTP ${response.status}`);
  }
  const { destinations } = await response.json();
  if (!Array.isArray(destinations) || !destinations.length) {
    throw new Error('Route response has no destinations');
  }
  return destinations;
}
function skewDestinations(destinations, year = trackerYear) {
  if (!destinations || !destinations.length) {
    return destinations || [];
  }
  const from = trackerTakeoff(year);
  const to = from + TRACKER_FLIGHT_DURATION;
  const actualFrom = destinations[0].departure;
  const actualTo = destinations[destinations.length - 1].arrival;
  if (actualFrom === actualTo || actualFrom === from && actualTo === to) {
    return destinations;
  }
  console.info('range', from, to, 'vs actual', actualFrom, actualTo);
  const skew = value => {
    if (value === 0) {
      return value;
    }
    const ratio = inverseLerp(actualFrom, actualTo, value);
    return lerp(from, to, ratio);
  };
  destinations.forEach(destination => {
    destination.departure = skew(destination.departure);
    destination.arrival = skew(destination.arrival);
  });
  return destinations;
}
async function fetchRoute(url, year = trackerYear) {
  const langUrl = resolveRouteUrl(url);
  const fallbackUrl = url.replace('|LANG|', 'en');
  const localFallbackUrl = "/santa-tracker/static/app/data/santa_it.json";
  let destinations;
  try {
    destinations = await destinationsFor(langUrl);
  } catch (e) {
    console.warn('failed to fetch route', langUrl, e);
    try {
      destinations = await destinationsFor(fallbackUrl);
    } catch (e2) {
      console.warn('failed to fetch English fallback', fallbackUrl, e2);
      try {
        destinations = await destinationsFor(localFallbackUrl);
      } catch (e3) {
        console.warn('failed to fetch local fallback', localFallbackUrl, e3);
        window.gtag('event', 'tracker', {
          action: 'failure',
          label: 'destinations'
        });
      }
    }
  }
  return skewDestinations(destinations, year);
}
class DestinationsCache {
  constructor(listener) {
    this._routeUrl = localStorage['routeUrl'] || '';
    if (localStorage['destinations']) {
      try {
        this._destinations = JSON.parse(localStorage['destinations']);
        if (!Array.isArray(this._destinations) || !this._destinations.length) {
          throw new Error('trigger exception block');
        }
        const previousDeparture = this._destinations[0].departure;
        skewDestinations(this._destinations);
        if (this._destinations[0].departure !== previousDeparture) {
          localStorage['destinations'] = JSON.stringify(this._destinations);
        }
      } catch (e) {
        this._destinations = null;
        this._routeUrl = '';
        localStorage['routeUrl'] = '';
      }
    }
    this._task = null;
    this._pendingRouteUrl = '';
    this._listener = listener;
    if (this._destinations) {
      window.gtag('event', 'tracker', {
        action: 'cache-hit',
        label: 'destinations'
      });
      this._listener(this._destinations);
    }
  }
  get destinations() {
    if (this._task) {
      return this._task;
    }
    return Promise.resolve(this._destinations || []);
  }
  set routeUrl(routeUrl) {
    if (!routeUrl) {
      return;
    }
    const resolvedUrl = resolveRouteUrl(routeUrl);
    if (this._routeUrl === resolvedUrl && this._destinations) {
      this._task = null;
      this._pendingRouteUrl = '';
      return;
    }
    if (this._task && this._pendingRouteUrl === resolvedUrl) {
      return;
    }
    this._pendingRouteUrl = resolvedUrl;
    const p = fetchRoute(routeUrl).then(destinations => {
      if (this._task === p) {
        this._task = null;
        this._pendingRouteUrl = '';
        if (destinations.length) {
          this._routeUrl = resolvedUrl;
          this._destinations = destinations;
          localStorage['routeUrl'] = resolvedUrl;
          localStorage['destinations'] = JSON.stringify(destinations);
          this._listener(destinations);
        }
        window.gtag('event', 'tracker', {
          action: 'fetch',
          label: 'destinations'
        });
      }
      return this._destinations || destinations;
    });
    this._task = p;
  }
  get routeUrl() {
    return this._routeUrl;
  }
}
function elementMapsOverlay(layer = 'floatPane') {
  return new class extends google.maps.OverlayView {
    constructor() {
      super();
      this._position = null;
      this._container = document.createElement('div');
      this._container.style.willChange = 'transform';
      this._container.style.background = 'red';
      this._container.style.width = '0px';
      this._container.addEventListener('click', ev => ev.stopPropagation());
    }
    onAdd() {
      const n = this.getPanes()[layer];
      n.append(this._container);
    }
    onRemove() {
      const n = this.getPanes()[layer];
      n.removeChild(this._container);
    }
    set position(latLng) {
      this._position = latLng;
      this.draw();
    }
    get position() {
      return this._position;
    }
    get container() {
      return this._container;
    }
    draw() {
      const projection = this.getProjection();
      if (!projection || !this._position) {
        this._container.hidden = true;
        return;
      }
      this._container.hidden = false;
      const pos = projection.fromLatLngToDivPixel(this._position);
      this._container.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    }
  }();
}
class DataManager {
  constructor(destinations) {
    this._time = 0;
    this._nextOrCurrentIndex = 0;
    this._destinations = destinations;
    this._destinationsByKey = {};
    destinations.forEach(destination => {
      this._destinationsByKey[destination.id] = destination;
    });
    if (this._destinations.length === 0) {
      this._destinations = [{
        id: 'takeoff',
        location: northpoleLocation,
        presentsDelivered: 0,
        arrival: 0,
        departure: countdownTo,
        city: 'Santa\'s Village',
        region: 'North Pole',
        distance: 0,
        details: {
          timezone: 0
        }
      }];
    } else {
      let previousLocation = destinations[0].location;
      let totalDistance = 0;
      destinations.forEach(destination => {
        totalDistance += computeDistanceBetween(previousLocation, destination.location);
        destination.distance = totalDistance;
        previousLocation = destination.location;
      });
    }
    this._details = null;
  }
  closestArrival(userLocation) {
    if (userLocation === null) {
      const year = new Date(this._destinations[0].departure).getFullYear();
      const targetDate = new Date(year, 11, 25);
      const target = +targetDate;
      const userOffset = targetDate.getTimezoneOffset() * -60;
      let cands = this._destinations.map(destination => {
        return {
          timezoneDelta: Math.abs(userOffset - destination.details.timezone),
          arrivalDelta: Math.abs(target - destination.arrival),
          id: destination.id,
          arrival: destination.arrival
        };
      });
      cands.sort((left, right) => left.timezoneDelta - right.timezoneDelta);
      const closestDelta = cands[0].timezoneDelta;
      let valid;
      for (valid = 1; valid < cands.length; ++valid) {
        if (cands[valid].timezoneDelta !== closestDelta) {
          break;
        }
      }
      cands = cands.slice(0, valid);
      cands.sort((left, right) => left.arrivalDelta - right.arrivalDelta);
      if (this._destinations.length > 1) {
        window.gtag('event', 'tracker', {
          action: 'timezone-guess',
          label: 'destinations',
          value: cands[0].id
        });
        console.info('nearest stop (tz):', cands[0].id);
      }
      return cands[0].arrival;
    }
    let index = 0;
    let bestAngle = 100.0;
    for (let i = 1; i < this._destinations.length; ++i) {
      const candAngle = computeAngleBetween(userLocation, this._destinations[i].location);
      if (candAngle < bestAngle) {
        bestAngle = candAngle;
        index = i;
      }
    }
    if (this._destinations.length > 1) {
      console.info('nearest stop (ip):', this._destinations[index].id);
    }
    return this._destinations[index].arrival;
  }
  get range() {
    if (this._destinations.length === 1) {
      const only = this._destinations[0];
      return {
        from: only.departure,
        to: only.departure
      };
    }
    return {
      from: this._destinations[0].departure,
      to: this._destinations[this._destinations.length - 1].arrival
    };
  }
  stop(i) {
    if (typeof i !== 'number') {
      return this._destinationsByKey[i] || null;
    }
    if (i < 0) {
      i = this._destinations.length - i;
    }
    return this._destinations[i] || null;
  }
  get length() {
    return this._destinations.length;
  }
  get details() {
    if (this._details === null) {
      this._details = this._buildDetails();
    }
    return this._details;
  }
  _buildDetails() {
    if (this._nextOrCurrentIndex === 0) {
      return {
        raw: this._destinations[0],
        visibleTo: 0,
        location: northpoleLocation,
        presents: 0,
        distance: 0,
        heading: this._destinations.length > 1 ? computeHeading(northpoleLocation, this._destinations[1].location) : 180,
        stop: true,
        home: true,
        next: Math.max(0, this._destinations[0].departure - this._time)
      };
    }
    const curr = this._destinations[this._nextOrCurrentIndex];
    const prev = this._destinations[this._nextOrCurrentIndex - 1];
    if (this._time >= curr.arrival) {
      const ratio = PRESENTS_TRANSIT + inverseLerp(curr.arrival, curr.departure, this._time) * PRESENTS_IN_CITY;
      return {
        raw: curr,
        visibleTo: this._nextOrCurrentIndex,
        location: curr.location,
        presents: Math.round(lerp(prev.presentsDelivered, curr.presentsDelivered, ratio)),
        distance: curr.distance,
        heading: computeHeading(prev.location, curr.location),
        stop: true,
        home: this._nextOrCurrentIndex + 1 >= this._destinations.length,
        next: curr.departure - this._time
      };
    }
    const flightRatio = inverseLerp(prev.departure, curr.arrival, this._time);
    const presentsRatio = flightRatio * PRESENTS_TRANSIT;
    const location = interpolate(prev.location, curr.location, flightRatio);
    return {
      raw: curr,
      visibleTo: this._nextOrCurrentIndex - 1,
      location,
      presents: Math.round(lerp(prev.presentsDelivered, curr.presentsDelivered, presentsRatio)),
      distance: prev.distance + computeDistanceBetween(prev.location, location),
      heading: computeHeading(prev.location, curr.location),
      stop: false,
      home: false,
      next: curr.arrival - this._time
    };
  }
  set now(time) {
    time = +time || 0;
    if (time === this._time) {
      return;
    }
    this._details = null;
    if (time < this._time) {
      this._nextOrCurrentIndex = 0;
    }
    this._time = time;
    let i = this._nextOrCurrentIndex;
    while (i < this._destinations.length) {
      if (time <= this._destinations[i].departure) {
        this._nextOrCurrentIndex = i;
        break;
      }
      ++i;
    }
    if (i === this._destinations.length) {
      this._nextOrCurrentIndex = this._destinations.length - 1;
    }
  }
  get now() {
    return this._time;
  }
}
class StopManager {
  constructor(map, manager, listener) {
    this._map = map;
    this._visibleTo = 0;
    this._listener = listener;
    const markerIcon = {
      url: "/santa-tracker/static/app/img/tracker/marker.png",
      size: new google.maps.Size(15, 18),
      scaledSize: new google.maps.Size(15, 18)
    };
    const homeIcon = {
      url: "/santa-tracker/static/app/img/tracker/northpole.png",
      size: new google.maps.Size(132, 100),
      scaledSize: new google.maps.Size(66, 50),
      anchor: new google.maps.Point(33, 25)
    };
    this._markers = [];
    for (let i = 0; i < manager.length; ++i) {
      const {
        id,
        location,
        city,
        region
      } = manager.stop(i);
      const isHome = id === 'takeoff';
      const marker = new google.maps.Marker({
        position: location,
        map,
        icon: isHome ? homeIcon : markerIcon,
        visible: i === 0,
        title: `${city}, ${region}`
      });
      marker.addListener('click', () => listener(id));
      this._markers.push(marker);
    }
    this._activeTrail = new google.maps.Polyline({
      geodesic: true,
      strokeColor: polylineColor,
      strokeWeight: polylineWeight,
      map
    });
    this._trail = [];
    for (let i = 0; i < trailLength; ++i) {
      const polyline = new google.maps.Polyline({
        geodesic: true,
        strokeColor: polylineColor,
        strokeWeight: polylineWeight,
        strokeOpacity: 1 - i / trailLength,
        map
      });
      this._trail.push(polyline);
    }
    this._manager = manager;
  }
  update() {
    const details = this._manager.details;
    const delta = details.visibleTo - this._visibleTo;
    const reverseTime = delta < 0;
    if (reverseTime) {
      for (let i = details.visibleTo + 1; i <= this._visibleTo; ++i) {
        this._markers[i].setVisible(false);
      }
    } else {
      for (let i = this._visibleTo; i <= details.visibleTo; ++i) {
        this._markers[i].setVisible(true);
      }
    }
    if (delta) {
      const usable = Math.min(details.visibleTo, trailLength);
      let i = 0;
      if (!details.home) {
        for (i = 0; i < usable; ++i) {
          const polyline = this._trail[i];
          polyline.setPath([this._manager.stop(details.visibleTo - i).location, this._manager.stop(details.visibleTo - i - 1).location]);
        }
      }
      while (i < trailLength) {
        this._trail[i].setPath([]);
        ++i;
      }
    }
    if (details.stop) {
      this._activeTrail.setPath([]);
    } else {
      const last = this._manager.stop(details.visibleTo);
      this._activeTrail.setPath([last.location, details.location]);
    }
    this._visibleTo = details.visibleTo;
  }
  destroy() {
    this._markers.forEach(marker => marker.setMap(null));
  }
}
const sheet$a = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$a.replaceSync(":host{display:inline-block}.row{display:flex;align-items:stretch;font-weight:500;color:#fff;cursor:pointer}.row label{display:flex;align-items:center;margin-left:6px;cursor:inherit}.row label:empty{margin:0}button.arrow{width:var(--arrow-dim, 56px);height:var(--arrow-dim, 56px);border:none;box-shadow:inset -6px -6px 0 -4px #eff1f4,0 0 0 8px rgba(0,0,0,.1);background:#fff;border-radius:1000px;margin:8px;cursor:pointer;will-change:box-shadow;transition:box-shadow .15s ease-in-out;display:flex;align-items:center;justify-content:center;position:relative;font-size:0}.row:hover button.arrow{box-shadow:inset 0 0 2px 2px #eff1f4,0 0 0 12px rgba(0,0,0,.07)}button.arrow::before{z-index:-1;content:\"\";position:absolute;top:0;left:0;right:0;bottom:0;border-radius:inherit;border:2px solid rgba(0,0,0,.08);opacity:0}button.arrow:focus{outline:0}button.arrow:focus:focus-visible{box-shadow:inset 0 0 2px 2px #eff1f4,0 0 0 12px rgba(0,0,0,.24)}button.arrow:focus:focus-visible::after{background-image:url(\"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkiIGhlaWdodD0iMTIiIHZpZXdCb3g9IjAgMCAxOSAxMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIuODMwMjcgLTcuMDY4MDFlLTA3TDkuODM4NjggNi45OTAwOEwxNi44NDcxIC05LjQxMDY2ZS0wOEwxOSAyLjE1MjkyTDkuODM4NjggMTEuMzE0MkwwLjY3NzM2IDIuMTUyOTFMMi44MzAyNyAtNy4wNjgwMWUtMDdaIiBmaWxsPSIjNTBBNEZGIi8+Cjwvc3ZnPg==\")}button.arrow:focus::before{opacity:1}button.arrow::after{content:\"\";width:calc(var(--arrow-dim, 56px) * 0.4);height:calc(var(--arrow-dim, 56px) * 0.4);background-repeat:no-repeat;background-image:url(\"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkiIGhlaWdodD0iMTIiIHZpZXdCb3g9IjAgMCAxOSAxMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIuODMwMjcgLTcuMDY4MDFlLTA3TDkuODM4NjggNi45OTAwOEwxNi44NDcxIC05LjQxMDY2ZS0wOEwxOSAyLjE1MjkyTDkuODM4NjggMTEuMzE0MkwwLjY3NzM2IDIuMTUyOTFMMi44MzAyNyAtNy4wNjgwMWUtMDdaIiBmaWxsPSIjOUZDRUZGIi8+Cjwvc3ZnPg==\");background-size:contain;background-position:center;transition:transform .15s ease-in-out}.row:hover button.arrow::after{transform:translateY(2px)}button.arrow.left::after{transform:rotate(90deg)}.row:hover button.arrow.left::after{transform:rotate(90deg) translateY(2px)}button.arrow.right::after{transform:rotate(-90deg)}.row:hover button.arrow.right::after{transform:rotate(-90deg) translateY(2px)}button.arrow.up::after{transform:rotate(180deg)}.row:hover button.arrow.up::after{transform:rotate(180deg) translateY(2px)}");
class ModvilArrowElement extends LitElement {
  static get styles() {
    return [sheet$a];
  }
  static get properties() {
    return {
      target: {
        type: String
      },
      dir: {
        type: String
      }
    };
  }
  constructor() {
    super();
    this._uniqueId = '_id_' + Math.random();
  }
  render() {
    return html`
<div class="row">
  <button aria-label="Scroll ${this.dir} to ${this.target}" id=${this._uniqueId} class="arrow ${this.dir}" @click=${this._onClick}></button>
  <label for=${this._uniqueId}><slot></slot></label>
</div>
`;
  }
  _onClick() {
    if (!this.target) {
      return;
    }
    let target;
    if (typeof this.target === 'string') {
      target = document.getElementById(this.target);
      if (!target) {
        return;
      }
    } else {
      target = this.target;
    }
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }
}
customElements.define('modvil-arrow', ModvilArrowElement);
const sheet$9 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$9.replaceSync(":host{display:block;position:relative}main{position:relative;overflow:hidden;background:transparent center no-repeat;background-size:contain;pointer-events:none;min-height:800px}main::after{content:\"\";padding-bottom:var(--module-ratio, 90%);position:relative;display:block}.divider{height:72px;background:#eee center repeat-x;box-shadow:0 0 0 2px rgba(0,0,0,.125);position:relative;z-index:1000000}:host([no-divider]) .divider{display:none}main>svg,main>img,main>div.anim{position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;transition:opacity .125s ease-in-out;opacity:1;object-fit:cover}.loading{opacity:0}::slotted(santa-card){pointer-events:auto}.cards{top:0;bottom:0}@media(max-width: 768px){:host(:not([mode])) main{display:flex;justify-content:center}:host(:not([mode])) .cards{max-width:85vw;width:420px;min-width:280px;display:flex;flex-flow:column;justify-content:center}}@media(min-width: 769px){:host(:not([mode])) ::slotted(santa-card){position:absolute;top:var(--y, 50%);left:var(--x, 50%);transform:translate(-50%, -50%)}}:host([mode=movies]) main{display:flex;justify-content:center;overflow-x:scroll}:host([mode=movies]) .cards{display:flex;flex-flow:row;justify-content:center;align-items:center;padding:16px}@media(max-width: 1024px){:host([mode=movies]) .cards{flex-flow:column}}:host([mode=movies]) ::slotted(santa-card){margin:0 1em;min-width:240px;display:inline-block;padding-bottom:20px}:host([mode=android]) main{display:flex;justify-content:center}:host([mode=android]) .cards{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr 1fr;max-width:100vw;width:820px}:host([mode=android]) ::slotted(santa-card){align-self:center !important;justify-self:center !important;padding:0 !important}");
const assetPath = "/santa-tracker/static/app/scenes/modvil/img/modules/";
const noop = () => {};
class ModvilModuleElement extends LitElement {
  static get styles() {
    return [sheet$9];
  }
  static get properties() {
    return {
      color: {
        type: String
      },
      parts: {
        type: String
      },
      mode: {
        type: String
      },
      load: {
        type: Boolean
      },
      ratio: {
        type: Number
      }
    };
  }
  constructor() {
    super();
    this.parts = '';
    this.mode = '';
    this.ratio = null;
    this.load = false;
    this._cardsLayer = -1;
    this._partsCache = [];
  }
  _loadPart(type, index) {
    const layer = null;
    const id = this.id;
    const base = assetPath + id;
    switch (type) {
      case 'cards':
        const node = document.createElement('div');
        node.className = 'cards';
        const slot = document.createElement('slot');
        node.append(slot);
        return {
          node
        };
      case 'static-png':
      case 'static-svg':
        {
          const ext = type.split('-')[1];
          const img = document.createElement('img');
          img.src = `${base}/${index}.${ext}`;
          img.style.zIndex = layer;
          img.className = 'loading';
          img.onload = () => img.classList.remove('loading');
          return {
            node: img
          };
        }
      case 'mobile':
        {
          const img = document.createElement('img');
          img.src = `${base}/mobile.png`;
          img.style.zIndex = layer;
          img.className = 'loading mobile';
          img.onload = () => img.classList.remove('loading');
          return {
            node: img
          };
        }
      case 'loop':
      case 'scroll':
        {
          const container = document.createElement('div');
          container.className = 'anim';
          const options = {
            container,
            loop: type === 'loop',
            rendererSettings: {
              preserveAspectRatio: 'xMidYMid slice'
            }
          };
          const anim = loadAnimation(`${base}/${index}.json`, options);
          container.style.zIndex = layer;
          anim.onEnterFrame = e => {
            this.dispatchEvent(new CustomEvent('anim', {
              detail: {
                index,
                currentTime: e.currentTime
              },
              bubbles: true
            }));
          };
          const resize = buildSafeResize(anim);
          let ratio;
          container.classList.add('loading');
          anim.addEventListener('DOMLoaded', () => {
            container.classList.remove('loading');
            resize();
          });
          if (type === 'scroll') {
            ratio = v => {
              if (v === null) {
                return;
              }
              const frames = anim.getDuration(true);
              const frame = Math.min(frames, Math.max(0.0, frames * v));
              anim.goToAndStop(frame, true);
            };
          } else {
            ratio = v => {
              const visible = v !== null;
              if (visible === anim.isPaused) {
                visible ? anim.play() : anim.pause();
              }
            };
          }
          return {
            node: container,
            ratio,
            resize
          };
        }
    }
    throw new TypeError(`unsupported part type: ${type}`);
  }
  shouldUpdate(changedProperties) {
    if (changedProperties.has('ratio')) {
      this._partsCache.forEach(part => {
        if (!part.cache) {
          part.ratio(this.ratio);
        }
      });
      if (changedProperties.size === 1) {
        return false;
      }
    }
    const anyOf = ['parts', 'mode', 'load'];
    if (!anyOf.some(x => changedProperties.has(x))) {
      return true;
    }
    let parts = this.parts ? this.parts.split(',').map(x => x.trim()) : [];
    if (this.mode === 'small') {
      parts = parts.map(x => x.startsWith('static-') ? x : null);
    }
    if (this.mode === 'mobile' && !this.desktop) {
      parts = parts.map(x => null);
      parts.push('mobile');
    } else {
      parts.push(null);
    }
    if (!this.load) {
      parts = parts.map(x => null);
    }
    if (parts.indexOf('cards') === -1) {
      parts.push('cards');
    }
    const largest = Math.max(parts.length, this._partsCache.length);
    for (let i = 0; i < largest; ++i) {
      const want = parts[i] || null;
      if (!this._partsCache[i]) {
        this._partsCache[i] = {
          part: null,
          cache: false,
          node: null,
          resize: noop,
          ratio: noop
        };
      }
      const c = this._partsCache[i];
      if (c.part === want) {
        if (c.cache) {
          c.cache = false;
          c.ratio(this.ratio);
        }
        continue;
      }
      if (c.part) {
        if (want === null) {
          c.cache = true;
          c.ratio(null);
          continue;
        }
        throw new TypeError(`can't change type of modvil-module: ${want}`);
      }
      const {
        node,
        ratio,
        resize
      } = this._loadPart(want, i);
      c.node = node;
      c.ratio = ratio || noop;
      c.part = want;
      c.resize = resize || noop;
      c.ratio(this.ratio);
    }
    return true;
  }
  resize() {
    this._partsCache.map(({
      resize
    }) => resize());
  }
  render() {
    const mainStyle = `background-color: ${this.color || 'transparent'}`;
    const dividerStyle = this.hasAttribute('no-divider') ? '' : `background-image: url(${assetPath}${this.id}/divider.svg)`;
    const parts = this._partsCache.map(({
      node,
      cache
    }) => cache ? null : node).filter(Boolean);
    return html`
<main style=${mainStyle}>
  ${parts}
</main>
<div class="divider" style=${dividerStyle}></div>
    `;
  }
}
customElements.define('modvil-module', ModvilModuleElement);
const sheet$8 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$8.replaceSync(":host{display:block;width:100%}#top{height:1050px;display:flex;align-items:center;background:linear-gradient(180deg, #00C1F2 0%, #B4E5E6 17.71%, #FFF8BD 41.67%);color:#fff;flex-flow:column;z-index:10;position:relative;max-width:1920px;margin:0 auto}@media(max-width: 1024px){#top{height:720px}}#top santa-weather{position:absolute;top:0;left:0;right:0;bottom:0}#top-divider{position:relative;height:72px;background:#eee url(/santa-tracker/static/app/scenes/modvil/img/village/divider.svg) center repeat-x;background-size:auto 72px;z-index:1000000;box-shadow:0 0 0 2px rgba(0,0,0,.125);max-width:1920px;margin:0 auto}.village{overflow-x:hidden;position:absolute;top:0;left:0;right:0;bottom:0}.village>div{position:absolute;top:0;left:0;right:0;bottom:0;background:transparent center bottom no-repeat;background-size:2040px;overflow:hidden}.village .layer1{background-image:url(/santa-tracker/static/app/scenes/modvil/img/village/1.svg)}.village .layer2{background-image:url(/santa-tracker/static/app/scenes/modvil/img/village/2.svg)}.village .layer2 .elfski1{position:absolute;top:130px;left:calc(50% + 1040px);width:58px;height:67px;background-image:url(/santa-tracker/static/app/scenes/modvil/img/village/elfski1.svg);background-repeat:no-repeat}.village .layer2 .elfski2{position:absolute;top:110px;left:calc(50% + 1050px);width:58px;height:67px;background-image:url(/santa-tracker/static/app/scenes/modvil/img/village/elfski2.svg);background-repeat:no-repeat}.village .layer2 .elfski1,.village .layer2 .elfski2{animation:modvil-village__elfski 5000ms infinite linear forwards}.village .layer2 .elfski2{animation-delay:80ms}@keyframes modvil-village__elfski{0%{transform:translate3d(0, 0, 0) rotateZ(10deg)}30%{transform:translate3d(-500px, 20px, 0) rotateZ(0deg)}40%{transform:translate3d(-750px, 190px, 0) rotateZ(0deg)}50%{transform:translate3d(-1000px, 260px, 0) rotateZ(10deg)}100%{transform:translate3d(-2150px, 260px, 0) rotateZ(10deg)}}@media(max-width: 1024px){.village .layer2 .elfski1{top:280px}.village .layer2 .elfski2{top:260px}}.village .layer3{background-image:url(/santa-tracker/static/app/scenes/modvil/img/village/3.svg)}.village .layer3 .elfbike1,.village .layer3 .elfbike2,.village .layer3 .elfbike3,.village .layer3 .elfbike4,.village .layer3 .elfbike5,.village .layer3 .elfbike6,.village .layer3 .elfchair,.village .layer3 .elfboard1,.village .layer3 .elfboard2,.village .layer3 .elf-glitch{position:absolute}.village .layer3 .elf-glitch{width:84px;height:133px;left:calc(50% - 477px);top:494px}.village .layer3 .elf-glitch *{position:absolute;top:0;left:0;width:100%;height:100%;background-image:url(img/village/elf-glitch-front.svg);background-color:transparent;background-size:cover;transform:translate3d(0, 0, 0);background-blend-mode:transparent}.village .layer3 .elf-glitch *:nth-child(3){background-color:rgba(255,255,255,.2);background-blend-mode:overlay;opacity:0}.village .layer3 .elf-glitch.glitch *:nth-child(2){transform:translate3d(3px, 0, 0);animation:glitch-anim-1-horizontal 3s infinite linear alternate}.village .layer3 .elf-glitch.glitch *:nth-child(3){opacity:1;transform:translate3d(calc(-1 * 3px), 0, 0);animation:glitch-anim-2-horizontal 3s infinite linear alternate}.village .layer3 .elf-glitch.glitch *:nth-child(4){transform:translate3d(0, calc(-1 * 7px), 0) scale3d(-1, -1, 1);animation:glitch-anim-3-horizontal 3s infinite linear alternate}.village .layer3 .elf-glitch.glitch *:nth-child(5){animation:glitch-anim-flash .5s steps(1, end) infinite}@keyframes glitch-anim-1-horizontal{0%{clip-path:polygon(0 2%, 100% 2%, 100% 5%, 0 5%)}10%{clip-path:polygon(0 15%, 100% 15%, 100% 15%, 0 15%)}20%{clip-path:polygon(0 10%, 100% 10%, 100% 20%, 0 20%)}30%{clip-path:polygon(0 1%, 100% 1%, 100% 2%, 0 2%)}40%{clip-path:polygon(0 33%, 100% 33%, 100% 33%, 0 33%)}50%{clip-path:polygon(0 44%, 100% 44%, 100% 44%, 0 44%)}60%{clip-path:polygon(0 50%, 100% 50%, 100% 20%, 0 20%)}70%{clip-path:polygon(0 70%, 100% 70%, 100% 70%, 0 70%)}80%{clip-path:polygon(0 80%, 100% 80%, 100% 80%, 0 80%)}90%{clip-path:polygon(0 50%, 100% 50%, 100% 55%, 0 55%)}100%{clip-path:polygon(0 70%, 100% 70%, 100% 80%, 0 80%)}}@keyframes glitch-anim-2-horizontal{0%{clip-path:polygon(0 25%, 100% 25%, 100% 30%, 0 30%)}15%{clip-path:polygon(0 3%, 100% 3%, 100% 3%, 0 3%)}22%{clip-path:polygon(0 5%, 100% 5%, 100% 20%, 0 20%)}31%{clip-path:polygon(0 20%, 100% 20%, 100% 20%, 0 20%)}45%{clip-path:polygon(0 40%, 100% 40%, 100% 40%, 0 40%)}51%{clip-path:polygon(0 52%, 100% 52%, 100% 59%, 0 59%)}63%{clip-path:polygon(0 60%, 100% 60%, 100% 60%, 0 60%)}76%{clip-path:polygon(0 75%, 100% 75%, 100% 75%, 0 75%)}81%{clip-path:polygon(0 65%, 100% 65%, 100% 40%, 0 40%)}94%{clip-path:polygon(0 45%, 100% 45%, 100% 50%, 0 50%)}100%{clip-path:polygon(0 14%, 100% 14%, 100% 33%, 0 33%)}}@keyframes glitch-anim-3-horizontal{0%{clip-path:polygon(0 1%, 100% 1%, 100% 3%, 0 3%)}5%{clip-path:polygon(0 10%, 100% 10%, 100% 9%, 0 9%)}10%{clip-path:polygon(0 5%, 100% 5%, 100% 6%, 0 6%)}25%{clip-path:polygon(0 20%, 100% 20%, 100% 20%, 0 20%)}27%{clip-path:polygon(0 10%, 100% 10%, 100% 10%, 0 10%)}30%{clip-path:polygon(0 30%, 100% 30%, 100% 25%, 0 25%)}33%{clip-path:polygon(0 15%, 100% 15%, 100% 16%, 0 16%)}37%{clip-path:polygon(0 40%, 100% 40%, 100% 39%, 0 39%)}40%{clip-path:polygon(0 20%, 100% 20%, 100% 21%, 0 21%)}45%{clip-path:polygon(0 60%, 100% 60%, 100% 55%, 0 55%)}50%{clip-path:polygon(0 30%, 100% 30%, 100% 31%, 0 31%)}53%{clip-path:polygon(0 70%, 100% 70%, 100% 69%, 0 69%)}57%{clip-path:polygon(0 40%, 100% 40%, 100% 41%, 0 41%)}60%{clip-path:polygon(0 80%, 100% 80%, 100% 75%, 0 75%)}65%{clip-path:polygon(0 50%, 100% 50%, 100% 51%, 0 51%)}70%{clip-path:polygon(0 90%, 100% 90%, 100% 90%, 0 90%)}73%{clip-path:polygon(0 60%, 100% 60%, 100% 60%, 0 60%)}80%{clip-path:polygon(0 100%, 100% 100%, 100% 99%, 0 99%)}100%{clip-path:polygon(0 70%, 100% 70%, 100% 71%, 0 71%)}}.village .layer3 .elfbike1{width:80px;height:94px;background-image:url(img/village/elfbike1.svg);left:calc(50% + -165px);top:590px;animation:elfbike1 14s infinite linear forwards}@keyframes elfbike1{0%{transform:translate3d(-945px, -145px, 0) rotateZ(20deg)}10%{transform:translate3d(-945px, -145px, 0) rotateZ(20deg)}25%{transform:translate3d(-425px, 25px, 0) rotateZ(-10deg)}50%{transform:translate3d(335px, -15px, 0) rotateZ(10deg)}65%{transform:translate3d(745px, 75px, 0) rotateZ(30deg)}90%{transform:translate3d(1005px, 465px, 0) rotateZ(50deg)}100%{transform:translate3d(1005px, 465px, 0) rotateZ(50deg)}}.village .layer3 .elfbike2{width:77px;height:78px;background-image:url(img/village/elfbike2.svg);left:calc(50% + -85px);top:580px;animation:elfbike2 14s infinite linear forwards}@keyframes elfbike2{0%{transform:translate3d(-1015px, -45px, 0) rotateZ(15deg)}16%{transform:translate3d(-1015px, -45px, 0) rotateZ(15deg)}33%{transform:translate3d(-495px, 55px, 0) rotateZ(2deg)}49%{transform:translate3d(115px, -35px, 0) rotateZ(2deg)}62%{transform:translate3d(465px, -25px, 0) rotateZ(12deg)}85%{transform:translate3d(875px, 485px, 0) rotateZ(52deg)}100%{transform:translate3d(875px, 485px, 0) rotateZ(52deg)}}.village .layer3 .elfbike3{width:81px;height:93px;background-image:url(img/village/elfbike3.svg);left:calc(50% + 243px);top:580px;animation:elfbike3 14s infinite linear forwards}@keyframes elfbike3{0%{transform:translate3d(-1355px, -56px, 0) rotateZ(5deg)}14%{transform:translate3d(-1355px, -56px, 0) rotateZ(5deg)}32%{transform:translate3d(-695px, 50px, 0) rotateZ(-5deg)}50%{transform:translate3d(-205px, -3px, 0) rotateZ(3deg)}65%{transform:translate3d(275px, 47px, 0) rotateZ(13deg)}90%{transform:translate3d(685px, 477px, 0) rotateZ(33deg)}100%{transform:translate3d(685px, 477px, 0) rotateZ(33deg)}}.village .layer3 .elfbike4{width:104px;height:113px;background-image:url(img/village/elfbike4.svg);left:calc(50% + 15px);top:540px;animation:elfbike4 14s infinite linear forwards}@keyframes elfbike4{0%{transform:translate3d(-1135px, -75px, 0) rotateZ(15deg)}26%{transform:translate3d(-1135px, -75px, 0) rotateZ(15deg)}48%{transform:translate3d(-655px, 55px, 0) rotateZ(-5deg)}70%{transform:translate3d(-35px, -35px, 0) rotateZ(2deg)}84%{transform:translate3d(435px, 65px, 0) rotateZ(2deg)}99%{transform:translate3d(1015px, 515px, 0) rotateZ(42deg)}100%{transform:translate3d(1015px, 515px, 0) rotateZ(42deg)}}.village .layer3 .elfbike5{width:103px;height:120px;background-image:url(img/village/elfbike5.svg);left:calc(50% + 125px);top:560px;animation:elfbike5 14s infinite linear forwards}@keyframes elfbike5{0%{transform:translate3d(-1255px, -65px, 0) rotateZ(2deg)}20%{transform:translate3d(-1255px, -65px, 0) rotateZ(2deg)}40%{transform:translate3d(-615px, 15px, 0) rotateZ(2deg)}60%{transform:translate3d(-45px, -15px, 0) rotateZ(0deg)}75%{transform:translate3d(445px, 15px, 0) rotateZ(18deg)}95%{transform:translate3d(715px, 505px, 0) rotateZ(29deg)}100%{transform:translate3d(715px, 505px, 0) rotateZ(29deg)}}.village .layer3 .elfbike6{width:104px;height:119px;background-image:url(img/village/elfbike6.svg);left:calc(50% + -265px);top:550px;animation:elfbike6 14s infinite linear forwards}@keyframes elfbike6{0%{transform:translate3d(-865px, -115px, 0) rotateZ(19deg)}20%{transform:translate3d(-865px, -115px, 0) rotateZ(19deg)}45%{transform:translate3d(-245px, 65px, 0) rotateZ(-1deg)}65%{transform:translate3d(325px, -45px, 0) rotateZ(3deg)}80%{transform:translate3d(785px, 65px, 0) rotateZ(16deg)}97%{transform:translate3d(1215px, 515px, 0) rotateZ(36deg)}100%{transform:translate3d(1215px, 515px, 0) rotateZ(36deg)}}.village .layer3 .elfchair{width:97px;height:77px;background-image:url(img/village/elfchair.svg);left:calc(50% + 392px);top:620px;animation:elfchair 14s infinite linear forwards}.village .layer3 .elfchair::after{content:\"\";background-image:url(img/village/elfchair-wheel.svg);width:30px;height:30px;position:absolute;left:20px;top:40px;animation:rotate 500ms infinite linear}@keyframes rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes elfchair{0%{transform:translate3d(-1555px, -165px, 0) rotateZ(0deg)}1%{transform:translate3d(-1555px, -165px, 0) rotateZ(0deg)}15%{transform:translate3d(-965px, 35px, 0) rotate(-6deg)}40%{transform:translate3d(-25px, -45px, 0) rotate(-6deg)}47%{transform:translate3d(204px, 35px, 0) rotate(8deg)}65%{transform:translate3d(534px, 435px, 0) rotate(15deg)}100%{transform:translate3d(534px, 435px, 0) rotate(15deg)}}.village .layer3 .elfboard1{width:72px;height:108px;background-image:url(img/village/elfboard1.svg);left:calc(50% + 449px);top:636px;animation:elfboard1 14s infinite linear forwards}@keyframes elfboard1{0%{transform:translate3d(-1555px, -175px, 0) rotateZ(5deg)}6%{transform:translate3d(-1555px, -175px, 0) rotateZ(5deg)}25%{transform:translate3d(-935px, -15px, 0) rotateZ(-15deg)}47.5%{transform:translate3d(-215px, -115px, 0) rotateZ(15deg)}60%{transform:translate3d(150px, 0, 0) rotateZ(-5deg)}72%{transform:translate3d(305px, 415px, 0) rotateZ(5deg)}100%{transform:translate3d(305px, 415px, 0) rotateZ(5deg)}}.village .layer3 .elfboard2{width:65px;height:94px;background-image:url(img/village/elfboard2.svg);left:calc(50% + 545px);top:624px;animation:elfboard2 14s infinite linear forwards}@keyframes elfboard2{0%{transform:translate3d(-1650px, -150px, 0) rotateZ(5deg)}4%{transform:translate3d(-1650px, -150px, 0) rotateZ(5deg)}20%{transform:translate3d(-1060px, -10px, 0) rotateZ(-15deg)}40%{transform:translate3d(-500px, -50px, 0) rotateZ(15deg)}55%{transform:translate3d(0, 0, 0) rotateZ(-5deg)}70%{transform:translate3d(410px, 430px, 0) rotateZ(5deg)}100%{transform:translate3d(410px, 430px, 0) rotateZ(5deg)}}@media(max-width: 1024px){.village .layer3 .elfbike1{top:740px}.village .layer3 .elfbike2{top:730px}.village .layer3 .elfbike3{top:730px}.village .layer3 .elfbike4{top:690px}.village .layer3 .elfbike5{top:710px}.village .layer3 .elfbike6{top:700px}.village .layer3 .elfchair{top:770px}.village .layer3 .elfboard1{top:786px}.village .layer3 .elfboard2{top:744px}.village .layer3 .elf-glitch{top:644px}}.village .layer4{background-image:url(/santa-tracker/static/app/scenes/modvil/img/village/4.svg)}.village .layer4 .retro{position:absolute;width:83px;height:96px;top:500px;left:calc(50% - 476px);border:0;background:transparent;padding:0;margin:0;cursor:pointer}.village .layer4 .waterspout{position:absolute;width:117px;height:132px;left:calc(50% - 55px);top:607px;overflow:hidden}.village .layer4 .waterspout-bottom{width:9px;height:79px;position:absolute;left:53px;top:54px;background-image:url(img/village/waterspout-bottom.svg);background-repeat:no-repeat;animation:waterspout-bottom 5000ms infinite ease-in-out}.village .layer4 .waterspout-top{top:0;left:0;width:116px;height:82px;position:absolute;background-image:url(img/village/waterspout-top.svg);background-repeat:no-repeat;animation:waterspout-top 5000ms infinite ease-in-out}@keyframes waterspout-bottom{0%{transform:translate3d(0, 130px, 0) scale(0.6)}30%{transform:translate3d(0, 0, 0) scale(1)}80%{transform:translate3d(0, 0, 0) scale(1)}100%{transform:translate3d(0, 130px, 0) scale(0.6)}}@keyframes waterspout-top{0%{transform:translate3d(0, 145px, 0) scale(0, 0) rotateZ(5deg)}33%{transform:translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg)}40%{transform:translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg)}50%{transform:translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg)}60%{transform:translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg)}70%{transform:translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg)}80%{transform:translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg)}100%{transform:translate3d(0, 145px, 0) scale(0, 0) rotateZ(5deg)}}.village .layer4 .snowman-build{position:absolute;width:122px;height:188px;left:calc(50% + 20px);top:807px}.village .layer4 .snowman-build-bottom{top:0;left:0;width:100%;height:100%;position:absolute;background-image:url(img/village/snowman-build-bottom.svg);background-repeat:no-repeat;background-size:contain}.village .layer4 .snowman-build-top{top:0;left:0;width:100%;height:100%;position:absolute;background-image:url(img/village/snowman-build-top.svg);background-repeat:no-repeat;background-size:contain;transform-origin:center center;animation:heavy-snow 7000ms infinite ease-in-out}@keyframes heavy-snow{0%{transform:translate3d(0, 3px, 0) rotateZ(0deg)}50%{transform:translate3d(-20px, 11px, 0) rotateZ(-30deg)}100%{transform:translate3d(0, 3px, 0) rotateZ(0deg)}}.village .layer4 .peekaboo{position:absolute;top:619px;left:calc(50% - 506px);width:108px;height:161px}.village .layer4 .peekaboo-elf{position:absolute;width:73px;height:95px;top:11px;background-image:url(img/village/tree-elf.svg);background-repeat:no-repeat;background-size:contain;animation:peekaboo 8000ms infinite ease-in-out}.village .layer4 .peekaboo-tree{position:absolute;background-image:url(img/village/tree.svg);background-repeat:no-repeat;background-size:contain;width:98px;height:161px;left:12px}@keyframes peekaboo{0%{transform:translate3d(20px, 28px, 0) rotateZ(39deg)}10%{transform:translate3d(0, 0, 0) rotateZ(0deg)}50%{transform:translate3d(20px, 28px, 0) rotateZ(39deg)}60%{transform:translate3d(53px, 0, 0) rotateZ(40deg)}100%{transform:translate3d(20px, 28px, 0) rotateZ(39deg)}}@media(max-width: 1024px){.village .layer4 .waterspout,.village .layer4 .snowman-build,.village .layer4 .peekaboo,.village .layer4 .retro{transform:translateY(150px)}}@media(max-width: 1024px){.village{transform:scale(0.6);height:1200px;width:166.6666666667vw;transform-origin:top left}}header{text-align:center;display:flex;flex-flow:column;align-items:center;padding-top:60px;box-sizing:border-box;position:relative;z-index:0;width:100%}.ornament{background:url(/santa-tracker/static/app/scenes/modvil/img/ornament.svg) 50% 20% no-repeat;background-size:contain;width:450px;height:250px;margin-top:-60px;position:absolute;z-index:-1}");
class ModvilVillageElement extends LitElement {
  static get styles() {
    return [sheet$8];
  }
  static get properties() {
    return {
      active: {
        type: Boolean
      }
    };
  }
  firstUpdated() {
    this._glitch();
  }
  _glitch() {
    const elfGlitch = this.renderRoot.querySelector('.elf-glitch');
    let timeout = 10000;
    if (elfGlitch.classList.contains('glitch')) {
      elfGlitch.classList.remove('glitch');
    } else {
      timeout = 5000;
      elfGlitch.classList.add('glitch');
    }
    window.setTimeout(() => this._glitch(), timeout);
  }
  render() {
    return html`
<div id="top">
  <santa-weather .active=${this.active}></santa-weather>
  <div class="village">
    <div class="layer1">
    </div>
    <div class="layer2">
      <div class="elfski1" @animationiteration=${() => this._play('village_top_skier')}></div>
      <div class="elfski2"></div>
    </div>
    <div class="layer3">
      <div class="elf-glitch">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <div class="elfbike4"></div>
      <div class="elfbike6"></div>
      <div class="elfbike2"></div>
      <div class="elfbike3"></div>
      <div class="elfbike5"></div>
      <div class="elfbike1"></div>
      <div class="elfchair"></div>
      <div class="elfboard1" @animationiteration=${() => this._play('village_top_bikeride')}></div>
      <div class="elfboard2"></div>
    </div>
    <div class="layer4">
      <button aria-label="View Santa in Retro scene" class="retro" @click=${this._onClickRetro}></button>
      <div class="peekaboo" @animationiteration=${() => this._play('village_top_surprise')}>
        <div class="peekaboo-elf"></div>
        <div class="peekaboo-tree"></div>
      </div>
      <div class="waterspout">
        <div class="waterspout-bottom" @animationiteration=${() => this._play('village_top_fountain')}></div>
        <div class="waterspout-top"></div>
      </div>
      <div class="snowman-build">
        <div class="snowman-build-bottom"></div>
        <div class="snowman-build-top"></div>
      </div>
    </div>
  </div>
  <header>
    <div class="ornament"></div>
    <slot></slot>
  </header>
</div>
<div id="top-divider"></div>
    `;
  }
  _play(name) {
    if (this.active) {
      play(name);
    }
  }
  _onClickRetro() {
    go('retro');
  }
}
customElements.define('modvil-village', ModvilVillageElement);
const sheet$7 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$7.replaceSync(":host{display:flex;position:relative;padding-bottom:72px}.map{width:100%;height:100%}.map santa-santa{display:inline-block;transform:translate(-50%, -50%)}.top{position:absolute;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:center}@media(max-width: 600px){.top{display:none}}.top h1{font-family:\"Lobster\";color:#fff;margin-top:.5em;text-shadow:0 2px 0 rgba(0,0,0,.125);opacity:.75}#top-divider{position:relative;height:72px;background:#eee url(/santa-tracker/static/app/scenes/modvil/img/divider-tracker.svg) center repeat-x;background-size:auto 72px;z-index:1000000;box-shadow:0 0 0 2px rgba(0,0,0,.125);max-width:1920px;margin:0 auto}.buttons{position:absolute;right:16px;top:12px;display:flex;flex-direction:column;align-items:flex-end;gap:12px}.buttons.countdown-shown{top:88px}.buttons santa-button{display:inline-block;transition:opacity .25s ease-in-out}@media(max-width: 600px){.buttons santa-button.fullscreen-btn{display:none}}.buttons santa-button.fullscreen-btn svg{width:28px;height:28px}.buttons santa-button.gone{pointer-events:none;opacity:0}.buttons santa-button svg{width:38px;height:38px;filter:drop-shadow(1px 2px 0 rgba(0, 0, 0, 0.25))}.outer{position:relative;width:100%;height:100%}.outer .overflow{position:absolute;height:100%;left:0;right:0;pointer-events:none;bottom:0;overflow:hidden}.outer .info{pointer-events:auto;position:absolute;bottom:20px;left:0;right:0;display:flex;justify-content:space-around;max-width:1024px;margin:0 auto;z-index:1000000}.outer .info>*{margin:0 4px 8px;min-width:180px;min-height:140px;height:140px;flex-grow:1}.outer .info>*:not(modvil-tracker-photos){position:relative;z-index:-1}@media(max-width: 600px){.outer .info{flex-flow:row wrap;justify-content:stretch;max-width:512px}.outer .info modvil-tracker-photos{order:-100}.outer .info modvil-tracker-feed{order:-50}.outer .info>*{min-width:180px}}@media(min-width: 601px){.outer .info>*{max-width:240px}.outer .info modvil-tracker-feed{height:180px;margin-top:-40px}.outer .info modvil-tracker-stats{height:160px;margin-top:-20px}}.outer .info .explore{min-width:0;margin-right:0;flex-grow:0}@media(max-width: 767px){.outer .info .explore{display:none}}.explore{display:flex;justify-content:center;align-items:center;flex-flow:column}.explore modvil-arrow{--arrow-dim: 42px;font-size:16px;text-shadow:0 1px 0 rgba(0,0,0,.25);margin-right:6px}");
const sheet$6 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$6.replaceSync(":host([hidden]){display:none !important}#outer{position:relative;display:flex;align-items:center;justify-content:center;width:68px;height:84px}@media(min-width: 768px){#outer{width:102px;height:126px}}#outer button{cursor:pointer;border:none;padding:0;margin:0;position:absolute;top:0;left:0;right:0;bottom:0;width:100%;font-size:0px;background:transparent;color:transparent;z-index:100}.presents{width:95px;min-width:95px;height:83px;background:transparent center/contain no-repeat;filter:drop-shadow(0 1px 1px rgba(0, 0, 0, 0.25))}.presents.mode0{background-image:url(/santa-tracker/static/app/img/sleigh/chimney0.gif)}.presents.mode1{background-image:url(/santa-tracker/static/app/img/sleigh/chimney1.gif)}.sleigh{filter:drop-shadow(2px 4px 1px rgba(0, 0, 0, 0.25));width:100%;height:100%;position:absolute}@media(min-width: 768px){.sleigh{filter:drop-shadow(3px 6px 1px rgba(0, 0, 0, 0.25))}}.sleigh div{width:100%;height:100%;position:absolute;top:0;left:0;background:transparent center no-repeat;background-size:85%;will-change:transform;animation:tracker-sleigh-bounce 6s infinite ease-in-out}.sleigh div.front,.sleigh div.back{animation-name:tracker-santa-bounce}.sleigh div.santa:after{content:\"\";background:url(/santa-tracker/static/app/img/sleigh/effects.svg) 50% 0 no-repeat;position:absolute;left:0;width:100%;top:66%;height:52%;z-index:1}.sleigh[data-dir=n] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-n-front.svg)}.sleigh[data-dir=n] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-n-santa.svg)}.sleigh[data-dir=n] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-n-back.svg)}.sleigh[data-dir=ne] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-ne-front.svg)}.sleigh[data-dir=ne] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-ne-santa.svg)}.sleigh[data-dir=ne] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-ne-back.svg)}.sleigh[data-dir=e] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-e-front.svg)}.sleigh[data-dir=e] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-e-santa.svg)}.sleigh[data-dir=e] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-e-back.svg)}.sleigh[data-dir=se] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-se-front.svg)}.sleigh[data-dir=se] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-se-santa.svg)}.sleigh[data-dir=se] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-se-back.svg)}.sleigh[data-dir=s] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-s-front.svg)}.sleigh[data-dir=s] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-s-santa.svg)}.sleigh[data-dir=s] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-s-back.svg)}.sleigh[data-dir=sw] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-sw-front.svg)}.sleigh[data-dir=sw] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-sw-santa.svg)}.sleigh[data-dir=sw] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-sw-back.svg)}.sleigh[data-dir=w] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-w-front.svg)}.sleigh[data-dir=w] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-w-santa.svg)}.sleigh[data-dir=w] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-w-back.svg)}.sleigh[data-dir=nw] .front{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-nw-front.svg)}.sleigh[data-dir=nw] .santa{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-nw-santa.svg)}.sleigh[data-dir=nw] .back{background-image:url(/santa-tracker/static/app/img/sleigh/sleigh-nw-back.svg)}@keyframes tracker-sleigh-bounce{0%{transform:translateY(0)}10%{transform:translateY(-3px)}20%{transform:translateY(3px)}30%{transform:translateY(-2px)}40%{transform:translateY(2px)}55%{transform:translateY(-6px)}65%{transform:translateY(7px)}80%{transform:translateY(-3px)}90%{transform:translateY(3px)}100%{transform:translateY(0)}}@keyframes tracker-santa-bounce{0%{transform:translateY(0)}10%{transform:translateY(-4px)}20%{transform:translateY(4px)}30%{transform:translateY(-3px)}40%{transform:translateY(3px)}55%{transform:translateY(-7px)}65%{transform:translateY(8px)}80%{transform:translateY(-4px)}90%{transform:translateY(4px)}100%{transform:translateY(0)}}");
const santaDir = 'n ne e se s sw w nw'.split(' ');
const assetRoot = "/santa-tracker/static/app/img/sleigh";
function dirForHeading(heading) {
  if (isNaN(heading) || typeof heading !== 'number') {
    return 's';
  }
  const offset = 360 / (santaDir.length * 2);
  const normalized = ((heading + offset) % 360 + 360) % 360;
  const index = Math.floor(normalized / 360 * santaDir.length);
  return santaDir[index];
}
const urls = ['chimney0.gif', 'chimney1.gif', 'effects.svg'];
santaDir.forEach(dir => {
  urls.push(`sleigh-${dir}-back.svg`);
  urls.push(`sleigh-${dir}-front.svg`);
  urls.push(`sleigh-${dir}-santa.svg`);
});
preload.assets(...urls.map(raw => `${assetRoot}/${raw}`));
class SantaSantaElement extends LitElement {
  static get styles() {
    return [sheet$6];
  }
  static get properties() {
    return {
      heading: {
        type: Number
      },
      stop: {
        type: Boolean
      }
    };
  }
  render() {
    const dir = dirForHeading(this.heading);
    const mode = Math.floor(Math.abs(this.heading) % 2);
    return html`
<div id="outer">
  <button>${"\u8056\u8A95\u8001\u4EBA"}</button>
  <div class="presents mode${mode}" ?hidden=${!this.stop}></div>
  <div class="sleigh" data-dir=${dir} ?hidden=${this.stop}>
    <div class="back"></div>
    <div class="santa"></div>
    <div class="front"></div>
  </div>
</div>
    `;
  }
}
customElements.define('santa-santa', SantaSantaElement);
const sheet$5 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$5.replaceSync(".outer{width:100%;height:100%;background:rgba(0,0,0,.25);border-radius:8px;overflow:hidden;position:relative;box-shadow:2px 4px 0 rgba(0,0,0,.125)}main{-webkit-mask-image:-webkit-radial-gradient(white, black);border-radius:8px;overflow:hidden;position:absolute;width:100%;height:100%;top:0;left:0}.title{padding:2px 12px 6px;position:relative;z-index:2;background:linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0));display:flex;align-items:center}.title big{font:inherit;color:#ff0030;font-size:25px;margin-right:2px}.title h1{position:relative;vertical-align:middle;font:inherit;color:#ff0030;text-transform:uppercase;font-weight:bold;font-size:11px;white-space:nowrap}.asset{-webkit-mask-image:-webkit-radial-gradient(white, black);border-radius:inherit;position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;z-index:1;object-fit:cover;transition:transform .5s;transform:translateY(0)}.asset.gone{transform:translateY(-100%)}.asset.appear{transform:translateY(100%)}");
var feed = {
  "limit": {
    "abbyroad.png": "london",
    "alexandria.mp4": "alexandria",
    "nurseltan.mp4": "astana",
    "starvillage.mp4": "hakodate",
    "travels.mp4": "paris",
    "windmill.mp4": "amsterdam"
  },
  "cards": ["babybird.png", "badsweater.png", "bjornpenguin.png", "chiquitasanta.png", "closecall.png", "crossing.png", "dunks.png", "elfpower.png", "fireplacehangout.png", "grocery.png", "hanging.png", "kickflip.png", "route66.png", "santaarms.png", "santacone.png", "santasled.png", "snowangels.png", "snowball.png", "snowcones.png", "split.png", "cart.png", "celebritysanta.mp4", "gondola.png", "hanginthere.png", "kiss.png", "pyramid.png", "santaticket.png", "stuck.png", "twins.png", "abbyroad.png", "alexandria.mp4", "award.mp4", "awwman.png", "beach.mp4", "bracket.mp4", "calm.png", "catchsnow.png", "cookies.png", "dance.png", "dog.png", "faceswap.mp4", "feetup.png", "fireplace.mp4", "gear.png", "hearts.png", "hotcoco.png", "icecarving.png", "icicle.png", "igloo.png", "inflightmeal.png", "infrontofmoon.png", "inthebag.png", "jackson.png", "ladybug.png", "lights.mp4", "locallysourced.mp4", "master.png", "metafriend.png", "milkandcookies.png", "mints.png", "mintybreath.mp4", "mrsclaus.mp4", "mrsclauslab.mp4", "museum.mp4", "mustache.png", "nightsky.png", "nurseltan.mp4", "nutcrackers.png", "packingcenter.png", "palmtree.png", "phonepole.png", "pinch.png", "pineapple.png", "quotecards.mp4", "ramen.png", "reindeercuddle.png", "rocker.mp4", "sadtree.png", "santacrack.png", "santascoat.png", "santasvillage.mp4", "scuba.png", "shadow.png", "snowdog.png", "snowmanhead.png", "snowpeople.mp4", "starvillage.mp4", "stocking.png", "syrup.png", "tongueonpole.png", "toymaking.mp4", "travels.mp4", "truelove.png", "underwater.png", "uptree.png", "waymo.png", "whiteout.png", "windmill.mp4"]
};
class ItemChooser {
  constructor(options) {
    this._options = options.slice();
    this._options.sort(() => Math.random() - 0.5);
    this._count = 0;
  }
  get curr() {
    return this._options[this._count];
  }
  next() {
    ++this._count;
    if (this._count >= this._options.length) {
      const last = this._options[this._options.length - 1];
      this._options.sort(() => Math.random() - 0.5);
      if (this._options[0] === last) {
        this._count = 1;
      } else {
        this._count = 0;
      }
    }
    return this._options[this._count];
  }
}
class ModvilTrackerFeedElement extends LitElement {
  static get styles() {
    return [sheet$5];
  }
  static get properties() {
    return {
      _mainNode: {
        type: Object
      },
      stops: {
        type: Array
      }
    };
  }
  constructor() {
    super();
    this._chooser = new ItemChooser(feed.cards);
    this._done = Promise.resolve();
    this._mainNode = document.createElement('main');
    this._visitedStops = new Set();
    this._specialForStop = [];
  }
  shouldUpdate(changedProperties) {
    if (changedProperties.has('stops')) {
      this._visitedStops = new Set(this.stops || []);
      const lastStop = this.stops.slice(-1)[0] || null;
      this._specialForStop = [];
      for (const cand in feed.limit) {
        const stop = feed.limit[cand];
        if (stop === lastStop) {
          this._specialForStop.push(cand);
        }
      }
      this._specialForStop.sort(() => Math.random() - 0.5);
    }
    return true;
  }
  async runner() {
    let failure = 0;
    let last = null;
    for (;;) {
      if (!this.isConnected) {
        return;
      }
      let choice = this._specialForStop.pop() || this._chooser.next();
      if (choice === last) {
        continue;
      }
      last = choice;
      const requiredStop = feed.limit[choice];
      if (requiredStop && !this._visitedStops.has(requiredStop)) {
        continue;
      }
      const url = `https://firebasestorage.googleapis.com/v0/b/santa-api.appspot.com/o/feed%2F${encodeURIComponent(choice)}?alt=media`;
      const {
        promise
      } = prepareAsset(url);
      const asset = await promise.catch(() => null);
      if (asset === null) {
        ++failure;
        await timeout(800 * Math.pow(2, failure / 2));
        continue;
      }
      failure = 0;
      if (asset instanceof HTMLMediaElement) {
        asset.loop = false;
      }
      asset.classList.add('asset');
      await new Promise(r => window.requestAnimationFrame(r));
      await this._done;
      Array.from(this._mainNode.children).forEach(node => {
        node.classList.add('gone');
        node.addEventListener('transitionend', () => node.remove());
      });
      asset.classList.add('appear');
      this._mainNode.append(asset);
      asset.offsetLeft;
      asset.classList.remove('appear');
      if (asset instanceof HTMLMediaElement) {
        const duration = parseInt(asset.duration) * 1000 || 4000;
        this._done = Promise.race([timeout(duration * 2), new Promise(r => asset.addEventListener('ended', r))]);
      } else {
        const duration = 6000 * Math.random() + 6000;
        this._done = timeout(duration);
      }
    }
  }
  connectedCallback() {
    super.connectedCallback();
    Promise.resolve().then(async () => {
      for (;;) {
        try {
          await this.runner();
        } catch (e) {
          console.warn('feed runner failed', e);
          continue;
        }
        break;
      }
    });
  }
  render() {
    return html`
<div class="outer">
  <div class="title">
  <big>&bull;</big>
    <h1>${"\u5373\u6642\u8CC7\u8A0A"}</h1>
  </div>
  ${this._mainNode}
</div>
    `;
  }
}
customElements.define('modvil-tracker-feed', ModvilTrackerFeedElement);
const sheet$4 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$4.replaceSync(".outer{display:flex;flex-flow:column;justify-content:center;background:#00cc81;font-size:13px;line-height:15px;padding:2px 12px 6px;border-radius:8px;box-sizing:border-box;width:100%;height:100%;box-shadow:2px 4px 0 rgba(0,0,0,.125)}.outer .grow{flex-grow:1}h1{font:inherit;color:#fff;margin:0;text-transform:uppercase;text-shadow:0 0 0 rgba(0,0,0,.125);font-weight:bold;margin:6px 0 2px;font-size:11px;white-space:nowrap}h2{font:inherit;color:#eefda5;margin:0;font-weight:500;font-variant-numeric:tabular-nums}.icon{display:flex;align-items:center}.icon svg{margin-right:2px}hr{height:1px;background:rgba(0,0,0,.1);margin:4px -4px 4px;border:0}.sides{display:flex;justify-content:space-between;text-align:center;font-size:11px;line-height:13px}.sides h1{font-weight:500;margin:3px 0 1px;font-size:9px}.sides h2{font-weight:400}.sides>div:last-child{text-align:right}.sides>div:first-child{text-align:left}");
function padDigits(x) {
  x = Math.round(x);
  return x < 10 ? `0${x}` : '' + x;
}
function formatDuration(ms) {
  if (!(ms >= 0)) {
    return '?';
  }
  let s = ms / 1000;
  const seconds = Math.floor(s) % 60;
  s /= 60;
  const mins = Math.floor(s) % 60;
  s /= 60;
  const hours = Math.floor(s) % 24;
  const days = Math.floor(s / 24);
  if (days > 365) {
    return `?`;
  } else if (days > 0) {
    return `${days}d`;
  }
  const parts = [padDigits(seconds)];
  if (hours) {
    parts.unshift(padDigits(hours), padDigits(mins));
  } else {
    parts.unshift(mins);
  }
  return parts.join(':');
}
function formatArrivalTime(ms) {
  const hours = ms / (60 * 60 * 1000);
  if (Math.round(hours) <= 1) {
    return "\u8056\u8A95\u8001\u4EBA\u5C31\u5728\u4E0D\u9060\u8655";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    return `聖誕老人預計將在約 ${floor} 個半小時後抵達`;
  }
  const raw = "\u8056\u8A95\u8001\u4EBA\u9810\u8A08\u5C07\u5728 {{hours}} \u5C0F\u6642\u5F8C\u62B5\u9054";
  return raw.replace('{{hours}}', Math.round(hours));
}
function formatNumber(v, suffix = '') {
  if (!(v >= 0)) {
    return '?';
  }
  return new Number(v).toLocaleString() + suffix;
}
class ModvilTrackerStatsElement$1 extends LitElement {
  static get styles() {
    return [sheet$4];
  }
  static get properties() {
    return {
      details: {
        type: Object
      },
      arrivalTime: {
        type: Number
      }
    };
  }
  render() {
    const d = this.details || {
      raw: {}
    };
    const arrivalTime = this.arrivalTime || 0;
    const showArrivalHours = arrivalTime > 10 * 60 * 1000;
    const stopIcon = d.stop ? html`
<svg width="10" height="13" viewBox="0 0 8 9" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.1 3.60004C7.1 1.80004 5.6 0.300049 3.8 0.300049C2 0.300049 0.5 1.80004 0.5 3.60004C0.5 4.50004 0.8 5.20005 1.4 5.80005L3.9 8.90005L6.4 5.80005C6.7 5.30005 7.1 4.50004 7.1 3.60004ZM3.7 4.80005C3.1 4.80005 2.5 4.30004 2.5 3.60004C2.5 3.00004 3 2.40005 3.7 2.40005C4.3 2.40005 4.9 2.90004 4.9 3.60004C4.9 4.30004 4.3 4.80005 3.7 4.80005Z" fill="#FFFEAB"/>
</svg>
        ` : html`
<svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M0.599609 8.59996H3.19961C4.19961 8.59996 4.99961 7.39995 4.99961 5.99995V5.29996C4.99961 3.89996 5.79961 2.69995 6.79961 2.69995H9.09961" stroke="#FFFEAB" stroke-width="2.2353" stroke-miterlimit="10"/>
  <path d="M8.39941 5.29996L12.8994 2.69995L8.39941 0.199951V5.29996Z" fill="#FFFEAB"/>
</svg>
        `;
    return html`
<div class="outer">
  <div class="grow">
    <h1>${showArrivalHours ? "\u62B5\u9054" : "\u7D2F\u7A4D\u91CC\u7A0B\u6578"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"\u5DF2\u905E\u9001\u7684\u79AE\u7269\u6578\u91CF"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "\u76EE\u524D\u62B5\u9054" : "\u4E0B\u4E00\u7AD9"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "\u8DDD\u96E2\u51FA\u767C\u6642\u9593\u9084\u6709" : "\u8DDD\u96E2\u62B5\u9054\u6642\u9593\u9084\u6709"}</h1>
      <h2>${formatDuration(d.next)}</h2>
    </div>
  </div>
</div>
    `;
  }
}
customElements.define('modvil-tracker-stats', ModvilTrackerStatsElement$1);
const sheet$3 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$3.replaceSync(".outer{width:100%;height:100%;position:static}.outer .grow{flex-grow:1}button.hint{position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;font-size:0;color:transparent;margin:0;padding:0;border:2px solid transparent;box-sizing:border-box;z-index:1000000;cursor:pointer;background:transparent}button.hint:focus{outline:0;border-color:rgba(0,0,0,.33)}.photos{filter:drop-shadow(2px 4px 0 rgba(0, 0, 0, 0.125));height:100%;width:100%;position:relative;z-index:100}.view-closed{position:relative;top:calc(-100%);left:0;right:0;height:100%;border:4px solid transparent;box-sizing:border-box;transition:opacity .25s ease-in-out;z-index:200}.view-closed::after{content:\"\";position:absolute;bottom:0;left:0;width:116px;height:66px;background:url(/santa-tracker/static/app/img/tracker/localguides.svg) bottom left/contain no-repeat;transition:transform .25s ease-in-out,opacity .25s ease-in-out;opacity:1}.photos:empty+.view-closed::after{opacity:0}.photos.open+.view-closed{top:0;opacity:0;pointer-events:none}.photos.open+.view-closed .button-open{display:none}.view-open{position:absolute;left:0;right:0;bottom:-20px;height:calc(138% + 54px);transition:opacity .25s ease-in-out;z-index:10}.view-open::before{content:\"\";position:absolute;left:-50vw;right:-50vw;background:#00cc81;top:0;height:100%}.view-open .button-close{height:54px}.view-open .top{height:54px;padding:0 .8%;white-space:nowrap;text-overflow:ellipsis;overflow-y:hidden;display:flex;justify-content:space-between;align-items:center;position:relative}.view-open .top svg{fill:#eefda5;margin:0 6px}.photos:not(.open)~.view-open{pointer-events:none;opacity:0}.photos:not(.open)~.view-open .button-close{display:none}.view-open .title{display:flex;justify-content:center;align-items:center}.view-open .title h1{font-size:24px;line-height:24px;margin:0;color:#eefda5;font-weight:500}.view-closed .title{position:absolute;top:0;left:0;right:0;padding:4px 12px 0;transition:transform .25s ease-in-out,opacity .25s ease-in-out}.view-closed .title.gone{transform:translateY(10%);opacity:0}.view-closed .title h1{font-family:\"Lobster\";font-size:32px;font-weight:300;line-height:.75em;margin:6px -6px 0;color:#fff;transform:rotate(-3.5deg);max-width:100%;text-shadow:0 1px 0 rgba(0,0,0,.125);word-wrap:break-word}@media(max-width: 767px){.view-closed .title h1{font-size:24px}}.view-closed .title h2{font-size:11px;line-height:13px;color:#eefda5;font-weight:500}modvil-tracker-photo{pointer-events:none;width:100%;height:100%;position:absolute;transform-origin:center;transition:transform .25s ease-in-out;z-index:-1000}modvil-tracker-photo:nth-child(1){z-index:-1}modvil-tracker-photo:nth-child(2){z-index:-2}modvil-tracker-photo:nth-child(3){z-index:-3}modvil-tracker-photo:nth-child(4){z-index:-4}modvil-tracker-photo:nth-child(5){z-index:-5}modvil-tracker-photo:nth-child(6){z-index:-6}modvil-tracker-photo:nth-child(7){z-index:-7}modvil-tracker-photo:nth-child(8){z-index:-8}modvil-tracker-photo:nth-child(9){z-index:-9}modvil-tracker-photo:nth-child(10){z-index:-10}modvil-tracker-photo[destroy]{z-index:-1000}.photos.open{position:absolute;left:-12%;bottom:calc(-2% - 20px);height:140%}.photos.open modvil-tracker-photo{position:absolute;width:24%;height:96%}.photos.open modvil-tracker-photo.leave{--gone-direction: -1}.photos.open modvil-tracker-photo[data-position=\"0\"]{left:12.8%}.photos.open modvil-tracker-photo[data-position=\"1\"]{left:37.6%}.photos.open modvil-tracker-photo[data-position=\"2\"]{left:62.4%}.photos.open modvil-tracker-photo[data-position=\"3\"]{left:87.2%}@media(max-width: 600px){.photos.open{left:-24%;bottom:calc(-34% - 20px)}.photos.open modvil-tracker-photo{width:48%;height:48%}.photos.open modvil-tracker-photo[data-position=\"0\"]{left:25%;bottom:25%}.photos.open modvil-tracker-photo[data-position=\"1\"]{left:75%;bottom:25%}.photos.open modvil-tracker-photo[data-position=\"2\"]{left:25%;bottom:75%}.photos.open modvil-tracker-photo[data-position=\"3\"]{left:75%;bottom:75%}}.photos:not(.open) modvil-tracker-photo{transform:scale(0)}.photos:not(.open) modvil-tracker-photo:nth-child(1){--photo-darken: 0.25;transform:translateY(0)}.photos:not(.open) modvil-tracker-photo:nth-child(2){transform:translateY(-13.8px) scale(0.95)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(2){transform:translateY(-29.8px) scale(0.95) rotate(2deg) translateX(4px)}.photos:not(.open) modvil-tracker-photo:nth-child(3){transform:translateY(-29.6px) scale(0.9)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(3){transform:translateY(-61.6px) scale(0.9) rotate(4deg) translateX(8px)}.photos:not(.open) modvil-tracker-photo:nth-child(4){transform:translateY(-45.4px) scale(0.85)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(4){transform:translateY(-93.4px) scale(0.85) rotate(6deg) translateX(12px)}.photos:not(.open) modvil-tracker-photo:nth-child(5){transform:translateY(-61.2px) scale(0.8)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(5){transform:translateY(-125.2px) scale(0.8) rotate(8deg) translateX(16px)}.photos:not(.open) modvil-tracker-photo:nth-child(6){transform:translateY(-77px) scale(0.75)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(6){transform:translateY(-157px) scale(0.75) rotate(10deg) translateX(20px)}");
const sheet$2 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$2.replaceSync(":host{display:inline-block}.inner{width:100%;height:100%;box-sizing:border-box;border:4px solid #fff;position:relative;transition:transform .4s ease-in-out,opacity .2s ease-in-out;overflow:hidden;display:block;color:inherit;text-decoration:none;transform:translateY(0);opacity:1}.inner::after{content:\"\";position:absolute;top:0;left:0;right:0;bottom:0;background:#000;opacity:var(--photo-darken, 0);transition:opacity .4s;pointer-events:none}:host([appear]) .inner{transform:translateY(12.5%);opacity:0}:host([destroy]) .inner{transform:translateY(0) scale(0)}.inner:hover>.attribution>span{text-decoration:underline}.attribution{position:absolute;bottom:0;left:0;right:0;color:#fff;font-size:11px;line-height:13px;padding:30px 0 0;transition:opacity .5s;background:linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.5));text-shadow:0 1px 0 rgba(0,0,0,.25);display:flex;flex-flow:row wrap;align-items:flex-end;justify-content:space-between}.attribution span{color:inherit;text-decoration:none;padding:0 10px 8.5px;flex-grow:100}.attribution span::after{content:\"\";position:absolute;height:4em;transform:translateY(-50%);left:0;right:0;opacity:.25;z-index:100}:host(:not([large])) .attribution{opacity:0;transition:none}.attribution.brand::after{content:\"\";background:url(/santa-tracker/static/app/img/tracker/localguides.svg) bottom right/contain no-repeat;min-width:100px;height:40px;margin-top:-12px;margin-bottom:-4px;filter:drop-shadow(0 1px 0 rgba(0, 0, 0, 0.25));position:relative;right:0;justify-self:flex-end;flex-grow:1}:host([large]) .inner{pointer-events:auto !important}::slotted(img){position:relative;object-fit:cover;width:100%;height:100%}");
preload.images("/santa-tracker/static/app/img/tracker/localguides.svg");
class ModvilTrackerPhotoElement extends LitElement {
  static get styles() {
    return [sheet$2];
  }
  static get properties() {
    return {
      attributionHtml: {
        type: String
      },
      _href: {
        type: String
      },
      _author: {
        type: String
      },
      brand: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      }
    };
  }
  shouldUpdate(changedProperties) {
    if (changedProperties.has('attributionHtml')) {
      const div = document.createElement('div');
      div.innerHTML = this.attributionHtml;
      const link = div.querySelector('a[href]');
      this._href = link ? link.href.toString() : undefined;
      this._author = div.textContent;
    }
    return true;
  }
  render() {
    return html`
<a class="inner" aria-hidden="${this.disabled ? 'true' : 'false'}" tabindex="${this.disabled ? '-1' : '0'}" target="_blank" href=${ifDefined(this._href)} aria-label="${this._author}">
  <slot></slot>
  <div class="attribution ${this.brand ? 'brand' : ''}">
    <span>${this._author}</span>
  </div>
</a>
    `;
  }
}
customElements.define('modvil-tracker-photo', ModvilTrackerPhotoElement);
preload.images("/santa-tracker/static/app/img/tracker/localguides.svg");
const defaultAssetCount = 4;
const displayPhotoCount = 4;
const delayPhotoLoad = 750;
const defaultPhotoAsset = "/santa-tracker/static/app/img/tracker/default";
function chooseDefaultAsset() {
  const count = Math.floor(Math.random() * defaultAssetCount);
  return defaultPhotoAsset + count + '.png';
}
const sizeTarget = `=w480`;
const sizingRegexp = /(=\w\d+|)$/;
const lhHostnameRegexp = /^lh\d+\.googleusercontent\.com$/;
const urlForPhoto = url => {
  if (url.startsWith(defaultPhotoAsset)) {
    return new URL(url, window.location.origin).href;
  }
  const lhServer = Math.random() < 0.5 ? 3 : 5;
  const urlBase = `https://lh${lhServer}.googleusercontent.com`;
  const u = new URL(url, urlBase);
  if (lhHostnameRegexp.test(u.hostname) || u.origin === urlBase) {
    u.pathname = u.pathname.replace(sizingRegexp, sizeTarget);
  }
  return u.toString();
};
function preparePhoto({
  url,
  attributionHtml,
  lg
}) {
  const node = document.createElement('modvil-tracker-photo');
  node.attributionHtml = attributionHtml;
  node.brand = lg;
  url = urlForPhoto(url);
  const {
    asset,
    promise
  } = prepareAsset(url);
  node.append(asset);
  return promise.then(() => node).catch(err => null);
}
function boundsDelta(a, b) {
  const mid = bounds => {
    return {
      x: (bounds.left + bounds.right) / 2,
      y: (bounds.top + bounds.bottom) / 2
    };
  };
  const am = mid(a);
  const bm = mid(b);
  const sx = a.width / b.width;
  const sy = a.height / b.height;
  return `translate(${am.x - bm.x}px, ${am.y - bm.y}px) scale(${sx}, ${sy})`;
}
class ModvilTrackerStatsElement extends LitElement {
  static get styles() {
    return [sheet$3];
  }
  static get properties() {
    return {
      open: {
        type: Boolean,
        reflect: true
      },
      destination: {
        type: Object
      },
      _previousDestination: {
        type: Object
      },
      _photoReady: {
        type: Boolean
      }
    };
  }
  constructor() {
    super();
    this._photoNode = document.createElement('div');
    this._photoNode.classList.add('photos');
    this._photoNode.addEventListener('transitionend', ev => {
      const node = ev.target;
      if (node.localName !== 'modvil-tracker-photo') {
        return;
      }
      node.toggleAttribute('large', this.open);
    });
  }
  shouldUpdate(changedProperties) {
    if (changedProperties.has('open')) {
      const all = Array.from(this._photoNode.children).map(node => {
        const {
          transform
        } = window.getComputedStyle(node);
        node.style.transform = 'none';
        const bounds = node.getBoundingClientRect();
        return {
          node,
          bounds,
          transform
        };
      });
      this._photoNode.classList.toggle('open', this.open);
      all.forEach(({
        node,
        bounds,
        transform
      }) => {
        if (transform === 'none') {
          transform = '';
        }
        const updated = node.getBoundingClientRect();
        node.style.transform = `${boundsDelta(bounds, updated)} ${transform}`;
      });
      all.forEach(({
        node
      }) => {
        this._photoNode.append(node);
        node.offsetLeft;
        node.style.transform = null;
        node.disabled = !this.open;
      });
      if (!this.open) {
        all.forEach(({
          node
        }) => node.removeAttribute('large'));
      }
    }
    if (!changedProperties.has('destination')) {
      return true;
    }
    this._photoReady = false;
    this._previousDestination = changedProperties.get('destination');
    const photos = this.destination && this.destination.details && this.destination.details.photos || [];
    this.photosTask(this.destination, photos);
    return true;
  }
  _removePhoto(node) {
    if (!node) {
      return;
    }
    node.setAttribute('destroy', '');
    window.setTimeout(() => node.remove(), delayPhotoLoad / 2);
  }
  async photosTask(d, photos) {
    const previous = Array.from(this._photoNode.children).filter(node => !node.hasAttribute('destroy'));
    let count = displayPhotoCount;
    const positions = new Set();
    for (let i = 0; i < displayPhotoCount; ++i) {
      positions.add('' + i);
    }
    previous.forEach(node => positions.delete(node.getAttribute('data-position')));
    photos = photos.slice();
    for (let i = 0; i < displayPhotoCount; ++i) {
      photos.push({
        url: chooseDefaultAsset()
      });
    }
    const firstCount = photos.splice(0, count);
    photos.reverse();
    firstCount.reverse();
    photos.splice(0, 0, ...firstCount);
    while (photos.length && count) {
      const p = preparePhoto(photos.shift());
      const delay = timeout(delayPhotoLoad);
      const node = await p;
      await delay;
      if (this.destination !== d) {
        return false;
      }
      if (node === null) {
        continue;
      }
      this._photoReady = true;
      --count;
      let photoToReplace = null;
      if (this._photoNode.children.length >= displayPhotoCount) {
        photoToReplace = previous.pop();
      }
      this._removePhoto(photoToReplace);
      if (photoToReplace) {
        node.setAttribute('data-position', photoToReplace.getAttribute('data-position'));
      }
      if (!node.getAttribute('data-position')) {
        for (const v of positions) {
          node.setAttribute('data-position', v);
          positions.delete(v);
          break;
        }
        if (!node.getAttribute('data-position')) {
          console.warn('no known order for new photo', node);
        }
      }
      node.toggleAttribute('large', !!this.open);
      node.setAttribute('appear', '');
      node.disabled = !this.open;
      this._photoNode.prepend(node);
      await node.updateComplete;
      await new Promise(resolve => {
        window.requestAnimationFrame(() => {
          node.removeAttribute('appear');
          resolve();
        });
      });
    }
    previous.forEach(node => {
      this._removePhoto(node);
    });
  }
  render() {
    const d = (this._photoReady ? this.destination : this._previousDestination) || {};
    return html`
<div class="outer">
  ${this._photoNode}

  <div class="view-closed">
    <div class="title ${this._photoReady ? '' : 'gone'}">
      <h1>${d.city}</h1>
      <h2>${d.region}</h2>
    </div>
    <button aria-label="${d.city}, ${d.region}, Local Guide images" class="hint button-open" @click=${() => this.open = true}></button>
  </div>
  <div class="view-open">
    <button class="hint button-close" @click=${() => this.open = false}></button>
    <div class="top">
      <div class="title ${this._photoReady ? '' : 'gone'}">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/></svg>
        <h1>${d.city}, ${d.region}</h1>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
    </div>
  </div>
</div>
    `;
  }
}
customElements.define('modvil-tracker-photos', ModvilTrackerStatsElement);
const sheet$1 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$1.replaceSync(":host{display:inline-block;position:relative;z-index:1000001}:host([hidden]){display:none}.mailbox-button{appearance:none;border:none;background:none;padding:0;display:block;cursor:pointer;position:relative;transform-origin:50% 100%;transition:transform .2s ease}.mailbox-button:hover{transform:scale(1.06)}.mailbox-button:focus-visible{outline:3px solid #fff;outline-offset:4px;border-radius:12px}.mailbox-button.receiving{animation:mailbox-bounce .6s ease}.mailbox-icon{display:block;width:104px;height:95px;filter:drop-shadow(1px 2px 0 rgba(0, 0, 0, 0.25))}@media(max-width: 600px),(max-height: 520px){.mailbox-icon{width:76px;height:69px}}.fly-in-preview{appearance:none;border:none;position:fixed;top:122px;right:92px;background:#dc1e23;padding:6px;border-radius:12px;box-shadow:0 4px 0 #9b1519,4px 4px 0 rgba(0,0,0,.1);z-index:900;pointer-events:auto;cursor:pointer;opacity:0;transform-origin:50% 50%;will-change:transform,opacity;text-align:left;--postcard-width: min(300px, calc(100vw - 140px))}.fly-in-preview:focus-visible{outline:3px solid #fff;outline-offset:4px}@media(max-width: 600px){.fly-in-preview{top:88px;right:14px;padding:5px;border-radius:11px;--postcard-width: min(200px, calc(100vw - 110px))}}@media(max-height: 520px){.fly-in-preview{top:76px;right:84px;padding:5px;border-radius:11px;--postcard-width: min(210px, calc((100vh - 180px) * 4 / 3))}}@keyframes mailbox-bounce{0%,100%{transform:scale(1)}40%{transform:scale(1.14)}70%{transform:scale(0.96)}}.scrim{position:fixed;inset:0;z-index:1000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:72px 16px 24px;box-sizing:border-box;background:rgba(10,30,40,.38);color:#fff;overflow-y:auto;animation:scrim-in .2s ease-out}@media(max-width: 600px){.scrim{padding:56px 12px 16px}}@media(max-height: 520px){.scrim{padding:12px 16px}}@keyframes scrim-in{from{opacity:0}}.close-btn{appearance:none;border:none;cursor:pointer;position:absolute;top:16px;right:16px;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#dc1e23;box-shadow:0 3px 0 #9b1519,2px 4px 0 rgba(0,0,0,.1);transition:transform .2s,box-shadow .2s}.close-btn svg{width:60%;height:60%;fill:#fff}.close-btn:hover{transform:translateY(-2px);box-shadow:0 5px 0 #9b1519,3px 6px 0 rgba(0,0,0,.1)}.close-btn:active{transform:translateY(3px);box-shadow:0 0 0 #9b1519}.close-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}@media(max-height: 520px){.close-btn{top:10px;right:10px;width:38px;height:38px}}.slot-frame{position:relative;z-index:1;background:#dc1e23;padding:10px;border-radius:14px;box-shadow:0 5px 0 #9b1519,5px 5px 0 rgba(0,0,0,.1);animation:card-in .25s ease-out}@media(max-width: 600px){.slot-frame{padding:8px;border-radius:12px}}@media(max-height: 520px){.slot-frame{padding:6px;border-radius:10px}}@keyframes card-in{from{opacity:0;transform:translateY(12px) scale(0.97)}}.carousel{display:flex;align-items:center;justify-content:center;max-width:100%}.nav-tab{appearance:none;border:none;padding:0;cursor:pointer;flex:0 0 auto;position:relative;z-index:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:80px;height:120px;background:#dc1e23;box-shadow:0 5px 0 #9b1519,3px 5px 0 rgba(0,0,0,.1);transition:transform .2s,box-shadow .2s;--tab-radius: 40px}.nav-tab::after{content:\"\";position:absolute;top:6px;bottom:6px;border:2px dashed rgba(255,255,255,.6);pointer-events:none}.nav-tab svg{width:44px;height:44px;overflow:visible;fill:none;stroke:#fff;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.nav-tab.prev{margin-right:-12px;padding-right:12px;border-radius:var(--tab-radius) 6px 6px var(--tab-radius)}.nav-tab.prev::after{left:6px;right:18px;border-radius:calc(var(--tab-radius) - 6px) 3px 3px calc(var(--tab-radius) - 6px)}.nav-tab.prev svg{transform:scaleX(-1)}.nav-tab.next{margin-left:-12px;padding-left:12px;border-radius:6px var(--tab-radius) var(--tab-radius) 6px}.nav-tab.next::after{right:6px;left:18px;border-radius:3px calc(var(--tab-radius) - 6px) calc(var(--tab-radius) - 6px) 3px}.nav-tab:hover{transform:translateY(-2px);box-shadow:0 7px 0 #9b1519,4px 7px 0 rgba(0,0,0,.1)}.nav-tab:active{transform:translateY(4px);box-shadow:0 1px 0 #9b1519}.nav-tab:focus-visible{outline:3px solid #fff;outline-offset:3px}.nav-tab[hidden]{visibility:hidden}@media(max-width: 600px){.nav-tab{display:none}}.carousel-footer{display:flex;flex-wrap:nowrap;align-items:center;justify-content:center;gap:14px;margin-top:22px}@media(max-width: 600px){.carousel-footer{gap:12px;margin-top:16px}}@media(max-height: 520px){.carousel-footer{margin-top:10px}}.carousel-footer[hidden]{display:none}.footer-spacer{display:block;height:44px}@media(max-width: 600px){.footer-spacer{display:none}}.mobile-nav-btn{display:none;appearance:none;border:none;padding:0;cursor:pointer;flex:0 0 auto;width:44px;height:44px;border-radius:50%;align-items:center;justify-content:center;background:#dc1e23;box-shadow:0 3px 0 #9b1519,2px 4px 0 rgba(0,0,0,.1);transition:transform .2s,box-shadow .2s}.mobile-nav-btn svg{width:26px;height:26px;overflow:visible;fill:none;stroke:#fff;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.mobile-nav-btn.prev svg{transform:scaleX(-1)}.mobile-nav-btn:active{transform:translateY(3px);box-shadow:0 0 0 #9b1519}.mobile-nav-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}.mobile-nav-btn[hidden]{display:none !important}@media(max-width: 600px){.mobile-nav-btn{display:inline-flex}}.pill-btn{--edge: 3px;--lift: 2px;appearance:none;border:none;cursor:pointer;position:relative;isolation:isolate;display:inline-flex;align-items:center;border-radius:1000px;padding:5px 18px 5px 5px;font-family:\"Google Sans\",\"Arial\",sans-serif;font-weight:500;font-size:16px;white-space:nowrap;background:var(--face);color:var(--text);transition:transform .2s}.pill-btn::after,.pill-btn::before{content:\"\";position:absolute;inset:0;border-radius:inherit;background:inherit;pointer-events:none}.pill-btn::after{z-index:-1}.pill-btn::before{z-index:-2;transform:translateY(var(--edge));box-shadow:inset 0 -20px 0 var(--side),2px 2px 0 rgba(0,0,0,.1);transition:transform .2s,box-shadow .2s}.pill-btn:hover{transform:translateY(calc(-1 * var(--lift)))}.pill-btn:hover::before{transform:translateY(calc(var(--edge) + var(--lift)));box-shadow:inset 0 -20px 0 var(--side),3px 3px 0 rgba(0,0,0,.1)}.pill-btn:active{transform:translateY(var(--edge))}.pill-btn:active::before{transform:translateY(0);box-shadow:inset 0 -20px 0 var(--side)}.pill-btn:focus-visible{outline:3px solid #fff;outline-offset:5px}.pill-btn .badge{box-sizing:border-box;flex:0 0 auto;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--badge)}.pill-btn .badge svg{width:20px;height:20px;fill:var(--icon)}.pill-btn .label{padding-left:10px}.pill-btn.primary{--face: #dc1e23;--side: rgba(0, 0, 0, 0.3);--text: #fff;--badge: #fff;--icon: #dc1e23}.empty-msg{color:#fff;font-size:18px;text-align:center;background:rgba(255,255,255,.12);padding:24px 32px;border-radius:12px}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}@media(prefers-reduced-motion: reduce){.mailbox-button,.mailbox-button.receiving,.scrim,.slot-frame,.close-btn,.nav-tab,.mobile-nav-btn,.pill-btn,.pill-btn::before{animation:none;transition:none}}@media(forced-colors: active){.mailbox-button,.close-btn,.nav-tab,.mobile-nav-btn,.pill-btn{border:2px solid ButtonText;color:ButtonText}.close-btn svg,.pill-btn .badge svg{fill:currentColor}.nav-tab svg,.mobile-nav-btn svg{stroke:currentColor}.slot-frame,.empty-msg{border:2px solid CanvasText}.mailbox-button:focus-visible,.close-btn:focus-visible,.nav-tab:focus-visible,.mobile-nav-btn:focus-visible,.pill-btn:focus-visible{outline:3px solid Highlight}}");
const POSTCARD_SHARED_ASSETS = {
  mailboxUrl: "/santa-tracker/static/app/img/postcards/mailbox.png",
  stampUrl: "/santa-tracker/static/app/img/postcards/postcard_stamp.svg",
  geminiSparkUrl: "/santa-tracker/static/app/img/postcards/gemini_spark.png",
  postmarkUrl: "/santa-tracker/static/app/img/postcards/postcard_postmark.png"
};
const POSTCARD_UI_STRINGS = {
  mailboxLabel: () => "\u8056\u8A95\u8001\u4EBA\u7684\u660E\u4FE1\u7247",
  flip: () => "\u7FFB\u9762",
  flipToBack: () => "\u7FFB\u9762\u95B1\u8B80\u7559\u8A00",
  flipToFront: () => "\u7FFB\u56DE\u6B63\u9762",
  download: () => "\u4E0B\u8F09\u660E\u4FE1\u7247",
  share: () => "\u5206\u4EAB\u660E\u4FE1\u7247",
  journalTitle: () => "\u8056\u8A95\u8001\u4EBA\u7684\u65C5\u884C\u65E5\u8A8C",
  recipientName: () => "\u8056\u8A95\u5976\u5976",
  recipientStreet: () => "\u5C0F\u7CBE\u9748\u8DEF 123 \u865F",
  recipientCity: () => "\u5317\u6975 88888",
  madeWithGemini: () => "\u7531 Gemini \u88FD\u4F5C",
  nextStop: city => "\u4E0B\u4E00\u7AD9\uFF0C\u524D\u5F80{city}\uFF01".replace('{city}', city),
  santaSignature: () => "\u8056\u8A95\u8001\u4EBA",
  emptyMailbox: () => "\u76EE\u524D\u9084\u6C92\u6709\u660E\u4FE1\u7247\uFF01\u7B49\u8056\u8A95\u8001\u4EBA\u9020\u8A2A\u4E16\u754C\u5404\u5730\u5F8C\uFF0C\u518D\u56DE\u4F86\u770B\u770B\u5427\u3002",
  previous: () => "\u4E0A\u4E00\u5F35\u660E\u4FE1\u7247",
  next: () => "\u4E0B\u4E00\u5F35\u660E\u4FE1\u7247",
  viewAll: () => "\u67E5\u770B\u6240\u6709\u660E\u4FE1\u7247",
  back: () => "\u8FD4\u56DE\u660E\u4FE1\u7247",
  close: () => "\u95DC\u9589\u4FE1\u7BB1"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city}\u771F\u662F\u751C\u871C\u7684\u4E00\u7AD9\uFF01\u9001\u5B8C\u6240\u6709\u79AE\u7269\u5F8C\uFF0C\u6211\u5B8C\u5168\u88AB\u7F8E\u5473\u7684\u9EDE\u5FC3\u5438\u5F15\u4F4F\u4E86\uFF0C\u7ADF\u7136\u5FD8\u4E86\u62CD\u5F35\u660E\u4FE1\u7247\u7167\u7247\u3002\u660E\u5E74\u6211\u4E00\u5B9A\u6703\u5148\u62CD\u7167\u518D\u62FF\u9905\u4E7E\uFF01"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "\u4ECA\u665A\u7684{city}\u597D\u5BE7\u975C\uFF01\u6211\u8EA1\u624B\u8EA1\u8173\u5730\u9001\u5B8C\u6BCF\u4EFD\u79AE\u7269\uFF0C\u5B89\u975C\u5F97\u9023\u76F8\u6A5F\u5FEB\u9580\u90FD\u4E0D\u6562\u6309\u3002\u5225\u64D4\u5FC3\uFF0C\u660E\u5E74\u6211\u4E00\u5B9A\u7B2C\u4E00\u500B\u5E6B\u9019\u88E1\u62CD\u660E\u4FE1\u7247\uFF01"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "{city}\u771F\u662F\u592A\u597D\u73A9\u4E86\uFF01\u6211\u5011\u597D\u559C\u6B61\u98DB\u8D8A\u5C4B\u9802\u767C\u9001\u79AE\u7269\uFF0C\u6C92\u60F3\u5230\u6709\u4E00\u96BB\u99B4\u9E7F\u592A\u8208\u596E\uFF0C\u62CD\u660E\u4FE1\u7247\u7167\u7247\u6642\u7ADF\u7136\u4E82\u5165\u6436\u93E1\uFF01\u5E0C\u671B\u660E\u5E74\u80FD\u9806\u5229\u62CD\u5230\u597D\u7167\u7247\uFF01"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "\u6211\u5011\u5728\u6B61\u6A02\u4E2D\u98DB\u5FEB\u63A0\u904E\u4E86{city}\uFF01\u70BA\u4E86\u6E96\u6642\u9001\u9054\u6BCF\u4EFD\u79AE\u7269\uFF0C\u99B4\u9E7F\u5011\u5168\u901F\u98DB\u884C\uFF0C\u5BB3\u6211\u9023\u5BC4\u660E\u4FE1\u7247\u7684\u6642\u9593\u90FD\u6C92\u6709\u3002\u6211\u5DF2\u7D93\u7559\u597D\u4E00\u5F35\u7279\u5225\u7684\u90F5\u7968\u7B49\u660E\u5E74\u7528\u56C9\uFF01"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "{city}\u7684\u79AE\u7269\u6E05\u55AE\u592A\u9577\u4E86\uFF0C\u6211\u7684\u76F8\u6A5F\u90FD\u88AB\u57CB\u5728\u96EA\u6A47\u6700\u5E95\u90E8\uFF01\u5E78\u597D\u6BCF\u4EFD\u79AE\u7269\u90FD\u5E73\u5B89\u9001\u9054\uFF0C\u660E\u5E74\u6211\u6703\u628A\u76F8\u6A5F\u76F4\u63A5\u653E\u9032\u5916\u5957\u53E3\u888B\u88E1\uFF01"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4ECA\u665A\u7B2C\u4E00\u7AD9\u662F\u767D\u96EA\u769A\u769A\u7684\u666E\u7F85\u7DAD\u5091\u5C3C\u4E9E\uFF01\u99B4\u9E7F\u98DB\u8D8A\u827E\u746A\u7063\uFF0C\u6E2F\u53E3\u908A\u7684\u71C8\u5149\u6620\u5728\u51B0\u9762\u4E0A\uFF0C\u9583\u9583\u767C\u4EAE\u3002"
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u963F\u7D0D\u5FB7\u723E\u7684\u623F\u5C4B\u8272\u5F69\u7E7D\u7D1B\uFF0C\u5373\u4F7F\u5728\u5BD2\u51B7\u7684\u51AC\u591C\u88E1\uFF0C\u4E5F\u80FD\u770B\u5230\u5C4B\u88E1\u900F\u51FA\u6176\u795D\u7684\u6EAB\u6696\u71C8\u5149\uFF01\u99B4\u9E7F\u885D\u92D2\u8005\u548C\u821E\u8005\u958B\u59CB\u5927\u986F\u8EAB\u624B\u4E86\u3002"
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u963F\u74E6\u6070\u7063\u7684\u666F\u8272\u592A\u58EF\u89C0\u4E86\uFF01\u6211\u5011\u5728\u9583\u720D\u7E41\u661F\u4E4B\u4E0B\uFF0C\u6ED1\u7FD4\u7A7F\u8D8A\u582A\u5BDF\u52A0\u534A\u5CF6\u767D\u96EA\u769A\u769A\u7684\u706B\u5C71\u3002"
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u99AC\u4E45\u7F85\u8DDF\u4F60\u554F\u597D\uFF01\u9577\u9577\u7684\u73CA\u745A\u74B0\u7901\u4E0A\uFF0C\u5BB6\u5BB6\u6236\u6236\u4EAE\u8457\u71C8\u706B\u3002\u6211\u5011\u6CBF\u8457\u4E00\u9023\u4E32\u71C8\u5149\u5F80\u524D\u98DB\u99B3\uFF01\u4E00\u908A\u662F\u5BE7\u975C\u7121\u8072\u7684\u6F5F\u6E56\uFF0C\u4E00\u908A\u662F\u5BEC\u5EE3\u7684\u592A\u5E73\u6D0B\u3002"
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u5854\u62C9\u74E6\u8DDF\u4F60\u554F\u597D\uFF01\u8D64\u9053\u6EAB\u6696\u7684\u5FAE\u98A8\u5439\u62C2\u8457\u68D5\u6ADA\u8449\uFF0C\u99B4\u9E7F\u5011\u5E36\u9818\u96EA\u6A47\u98DB\u8D8A\u9BAE\u8277\u7684\u73CA\u745A\u7901\u3002"
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF0C\u9019\u88E1\u662F\u5BCC\u90A3\u5BCC\u63D0\u5C0F\u5CF6\uFF01\u4ECA\u665A\u7684\u6F5F\u6E56\u5F88\u5BE7\u975C\uFF0C\u5929\u4E0A\u7684\u661F\u661F\u770B\u8D77\u4F86\u5C31\u50CF\u6D6E\u5728\u6C34\u9762\u4E0A\u3002"
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF0C\u6211\u5011\u5230\u4E86\u5C0F\u5C0F\u7684\u963F\u5854\u5BCC\uFF01\u9019\u5708\u73CA\u745A\u7901\u9577\u6EFF\u4E86\u6930\u5B50\u6A39\uFF0C\u570D\u8457\u6258\u514B\u52DE\u6700\u5BE7\u975C\u7684\u6F5F\u6E56\u3002\u5C0F\u99B4\u9E7F\u5011\u54BB\u4E00\u4E0B\u7E5E\u4E86\u4E00\u5708\uFF0C\u5C31\u628A\u6574\u5EA7\u5C0F\u6751\u838A\u901B\u5B8C\u56C9\uFF01"
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u963F\u5E87\u4E9E\u8DDF\u4F60\u554F\u597D\uFF01\u6211\u5011\u5728\u74E6\u57C3\u963F\u5C71\u548C\u6E2F\u53E3\u4E0A\u7A7A\u76E4\u65CB\uFF0C\u8FCE\u9762\u611F\u53D7\u71B1\u5E36\u7684\u6EAB\u6696\u7A7A\u6C23\uFF0C\u5CF6\u4E0A\u50B3\u4F86\u4E86\u958B\u5FC3\u6176\u795D\u7684\u6B4C\u8072\u3002"
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5728\u8607\u74E6\u4E86\uFF0C\u4F60\u597D\u55CE\uFF01\u6211\u5011\u5728\u5CF6\u4E0A\u5404\u8655\u767C\u9001\u79AE\u7269\uFF0C\u6590\u6FDF\u9B31\u9B31\u8525\u8525\u7684\u7DA0\u8272\u5C71\u4E18\u548C\u6E2F\u53E3\u71C8\u5149\u770B\u8D77\u4F86\u592A\u5922\u5E7B\u4E86\u3002"
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u5854\u746A\u57FA\u99AC\u8003\u52DE\u8DDF\u4F60\u554F\u597D\uFF01\u6211\u5011\u99D5\u8457\u96EA\u6A47\u98DB\u8D8A\u9EDE\u4EAE\u7D05\u7DA0\u96D9\u8272\u71C8\u98FE\u7684\u9AD8\u8073\u57CE\u5E02\u5C16\u5854\u3001\u9583\u8000\u7684\u5929\u969B\u7DDA\uFF0C\u9084\u6709\u505C\u6EFF\u904A\u8247\u3001\u71B1\u9B27\u975E\u51E1\u7684\u61F7\u7279\u746A\u5854\u6E2F\u3002"
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4ECA\u665A\u7684\u5A01\u9748\u9813\u534A\u9EDE\u98A8\u90FD\u6C92\u6709\uFF01\u99B4\u9E7F\u8207\u7D05\u8272\u5C0F\u7E9C\u8ECA\u6BD4\u8CFD\uFF0C\u770B\u8AB0\u5148\u885D\u5230\u6E2F\u53E3\u4E0A\u65B9\u7684\u7DA0\u8272\u5C71\u4E18\u3002\u6211\u5011\u9A5A\u96AA\u62FF\u4E0B\u52DD\u5229\uFF01\u99B4\u9E7F\u7684\u9F3B\u5B50\u5148\u78B0\u5230\u7D42\u9EDE\u7DDA\uFF01"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u57FA\u7763\u57CE\u6B63\u5728\u8FCE\u63A5\u590F\u5929\u5230\u4F86\uFF01\u5728\u96EA\u6A47\u4E0B\u65B9\uFF0C\u4E00\u8F1B\u8001\u5F0F\u96FB\u8ECA\u99DB\u904E\u96C5\u82B3\u6CB3\u4E0A\u7684\u6A4B\uFF0C\u5CB8\u908A\u7684\u67F3\u6A39\u96A8\u98A8\u6416\u66F3\u3002"
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u611F\u89BA\u597D\u50CF\u56DE\u5230\u5357\u6975\u8001\u5BB6\u4E86\uFF01\u6211\u5011\u5728\u9EA5\u514B\u99AC\u591A\u7AD9\u9001\u4E0A\u6EAB\u6696\u7684\u4F73\u7BC0\u79AE\u7269\uFF0C\u99B4\u9E7F\u5247\u76F4\u52FE\u52FE\u5730\u76EF\u8457\u5DE8\u5927\u7684\u51B0\u5C71\u3002"
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u54C7\uFF0C\u7687\u540E\u93AE\u7684\u666F\u8272\u592A\u58EF\u89C0\u4E86\uFF01\u5353\u8D8A\u5C71\u8108\u7684\u5D99\u5CCB\u5C71\u5CF0\u5012\u6620\u5728\u74E6\u5361\u8482\u666E\u6E56\u4E0A\u3002\u6211\u5DEE\u9EDE\u5C31\u5FCD\u4E0D\u4F4F\u505C\u4E0B\u96EA\u6A47\uFF0C\u5C31\u70BA\u4E86\u591A\u770B\u4E00\u773C\u3002"
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F86\u81EA\u52AA\u7F8E\u963F\u7684\u665A\u5B89\u554F\u5019\uFF01\u6930\u5B50\u6A39\u5EE3\u5834\u5728\u6930\u6797\u4E0B\u9583\u9583\u767C\u5149\uFF0C\u53E4\u8001\u7684\u97F3\u6A02\u4EAD\u5468\u570D\u4EAE\u8D77\u4E32\u71C8\uFF0C\u5EE3\u5834\u4E0A\u9084\u77D7\u7ACB\u8457\u4E00\u68F5\u5DE8\u5927\u7684\u8056\u8A95\u6A39\uFF01"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u505C\u5728\u5BE7\u975C\u7684\u71B1\u5E36\u5730\u5340\u5409\u4F50\uFF01\u9019\u6B21\u98DB\u904E\u4E86\u6F5F\u6E56\u4E0A\u7684\u5C0F\u9AD8\u8173\u5C4B\uFF0C\u5F8C\u65B9\u77D7\u7ACB\u8457\u5DE8\u5927\u7684\u79D1\u9686\u73ED\u52A0\u62C9\u5CF6\u9310\u5F62\u706B\u5C71\u3002"
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u525B\u624D\u98DB\u8D8A\u4E86\u767D\u96EA\u769A\u769A\u7684\u5EAB\u9801\u5CF6\uFF01\u5728\u5357\u85A9\u54C8\u6797\u65AF\u514B\u7684\u908A\u9672\u5730\u5E36\uFF0C\u6ED1\u96EA\u7E9C\u8ECA\u7DE9\u7DE9\u4E0A\u5C71\uFF0C\u4FEF\u77B0\u8457\u57CE\u5E02\u8857\u5340\u3002\u770B\u8D77\u4F86\u5F88\u9069\u5408\u6ED1\u96EA\u6A47\uFF01"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6D77\u53C3\u5D34\u7684\u6D77\u98A8\u633A\u6DBC\u7684\uFF01\u5728\u96EA\u767D\u6C99\u5634\u7684\u76E1\u982D\uFF0C\u53EF\u4EE5\u770B\u5230\u767C\u8457\u5149\u7684\u5C0F\u5C0F\u6258\u5361\u5167\u592B\u65AF\u57FA\u767D\u8272\u71C8\u5854\uFF0C\u9060\u8655\u6D77\u5CFD\u5C0D\u5CB8\u7684\u4FC4\u7F85\u65AF\u5CF6\u5927\u6A4B\u5854\u6A13\u4E5F\u4E00\u9583\u4E00\u9583\u4EAE\u8457\u71C8\u3002"
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u665A\u5B89\uFF0C\u6211\u5011\u5230\u4E86\u4E9E\u71B1\u5E36\u7684\u7236\u5CF6\uFF01\u99B4\u9E7F\u5F57\u661F\u4F4E\u982D\u671B\u5411\u5C71\u9802\u6728\u9020\u89C0\u666F\u53F0\u4E0B\u65B9\u7684\u4E8C\u898B\u7063\uFF0C\u6B63\u5DE7\u770B\u5230\u5169\u96BB\u5EA7\u982D\u9BE8\u8E8D\u51FA\u6C34\u9762\u6253\u62DB\u547C\uFF01"
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF1F\u6211\u5011\u5728\u4E9E\u52A0\u7D0D\uFF01\u95DC\u5CF6\u9019\u88E1\u597D\u6EAB\u6696\uFF0C\u6211\u90FD\u60F3\u8981\u812B\u4E0B\u624B\u5957\u4E86\u3002\u5728\u68D5\u6ADA\u6A39\u4E0B\uFF0C\u6211\u5011\u770B\u5230\u53E4\u8001\u7684\u67E5\u83AB\u6D1B\u62C9\u63D0\u77F3\u5728\u591C\u8272\u4E2D\u9583\u9583\u767C\u5149\u3002"
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u770B\uFF0C\u9019\u88E1\u662F\u83AB\u723E\u65AF\u8C9D\u6E2F\uFF01\u5728\u5A01\u683C\u5C3C\uFF0C\u659C\u5C4B\u9802\u7684\u570B\u6703\u5927\u5EC8\u56DB\u5468\u74B0\u7E5E\u9AD8\u5927\u7684\u68D5\u6ADA\u6A39\uFF0C\u5728\u591C\u7A7A\u7684\u896F\u6258\u4E0B\u986F\u5F97\u683C\u5916\u5B8F\u5049\u3002"
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u665A\u5B89\uFF0C\u51F1\u6069\u65AF\u9019\u88E1\u5F88\u6709\u71B1\u5E36\u98A8\u60C5\uFF01\u5373\u4F7F\u5728\u5348\u591C\uFF0C\u6EAB\u6696\u7684\u6D77\u98A8\u4ECD\u5439\u62C2\u8457\u6D77\u6FF1\u6728\u68E7\u9053\u65C1\u7684\u6930\u5B50\u6A39\uFF0C\u661F\u661F\u5728\u5BE7\u975C\u7684\u6D77\u7063\u4E0A\u9583\u720D\u3002\u9019\u88E1\u6839\u672C\u4E0D\u7528\u6234\u624B\u5957\uFF01"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6E6F\u65AF\u7DAD\u723E\u5439\u8457\u8212\u670D\u7684\u590F\u65E5\u5FAE\u98A8\uFF01\u6211\u5011\u98DB\u904E\u7C89\u7D05\u8272\u7684\u57CE\u5821\u5C71\uFF0C\u4E0B\u65B9\u5C31\u662F\u6D77\u6FF1\u5927\u9053\u548C\u9583\u9583\u767C\u5149\u7684\u904A\u8247\u78BC\u982D\u3002"
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F86\u81EA\u661F\u5149\u71E6\u721B\u7684\u9EA5\u51F1\u6D77\u5CB8\u7684\u554F\u5019\uFF01\u5728\u4E0B\u65B9\u5CA9\u77F3\u5CAC\u89D2\u65C1\u5BE7\u975C\u7684\u6C99\u7058\u4E0A\uFF0C\u4E00\u5C0F\u7FA4\u888B\u9F20\u8E66\u8E66\u8DF3\u8DF3\u5730\u8DD1\u51FA\u4F86\u770B\u6211\u5011\u98DB\u904E\uFF01"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u665A\u5B89\uFF0C\u5E03\u91CC\u65AF\u672C\u7684\u5929\u7A7A\u661F\u5149\u71A0\u71A0\uFF01\u6211\u5011\u98DB\u8D8A\u4E86\u888B\u9F20\u89D2\uFF0C\u770B\u898B\u8DE8\u8D8A\u6CB3\u9762\u7684\u6545\u4E8B\u6A4B\uFF0C\u5927\u6A4B\u7684\u92FC\u6841\u67B6\u9583\u8000\u8457\u6176\u795D\u7684\u7D05\u7DA0\u5149\u8292\u3002"
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u967D\u5149\u71E6\u721B\u7684\u96EA\u68A8\u8DDF\u4F60\u554F\u597D\u2014\u2014\u597D\u5427\uFF0C\u4ECA\u665A\u662F\u661F\u5149\u9583\u8000\uFF01\u99B4\u9E7F\u5011\u60F3\u5728\u5DE8\u5927\u7684\u6E2F\u7063\u5927\u6A4B\u4E0B\u8DDF\u6E21\u8F2A\u8CFD\u8DD1\uFF0C\u800C\u90A3\u4E9B\u8457\u540D\u7684\u767D\u8272\u5E06\u5F62\u5C4B\u9802\u9EDE\u4EAE\u4E86\u6574\u500B\u6D77\u7063\u3002\u9019\u53EF\u6BD4\u96EA\u5806\u68D2\u591A\u4E86\uFF01"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u6CBF\u8457\u4F0A\u62C9\u74E6\u62C9\u6D77\u5CB8\u4E00\u8DEF\u98DB\u5230\u4E86\u81E5\u9F8D\u5D17\uFF01\u5927\u6D77\u6CE2\u6FE4\u6D36\u6E67\uFF0C\u6D77\u5D16\u6A4B\u6CBF\u8457\u9661\u5CED\u61F8\u5D16\u873F\u8712\u5EF6\u4F38\uFF0C\u666F\u8272\u58EF\u9E97\u7121\u6BD4\u3002"
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u574E\u57F9\u62C9\u4ECA\u665A\u9583\u9583\u767C\u4EAE\uFF01\u6211\u5011\u4F4E\u7A7A\u98DB\u904E\u4F2F\u5229\u683C\u91CC\u82AC\u6E56\uFF0C\u770B\u8457\u6EAB\u6696\u7684\u6E56\u7554\u71C8\u5149\u548C\u9583\u8000\u7684\u5674\u6CC9\uFF0C\u5728\u5E73\u975C\u7684\u590F\u65E5\u6E56\u9762\u4E0A\u9583\u9583\u767C\u5149\uFF01"
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6CBF\u8457\u58A8\u723E\u672C\u96C5\u62C9\u6CB3\u7554\u885D\u885D\u885D\uFF01\u4E00\u8F1B\u7DA0\u6CB9\u6CB9\u7684\u5FA9\u53E4\u5C0F\u96FB\u8ECA\u5F9E\u5F17\u6797\u5FB7\u65AF\u8857\u8ECA\u7AD9\u51FA\u767C\uFF0C\u54D0\u5679\u54D0\u5679\u8D8A\u904E\u738B\u5B50\u6A4B\uFF0C\u671D\u8457\u4EAE\u6676\u6676\u7684\u85DD\u8853\u4E2D\u5FC3\u5C16\u5854\u958B\u53BB\u3002"
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u4E0B\u5230\u4E86\u5854\u65AF\u99AC\u5C3C\u4E9E\u7684\u8377\u5DF4\u7279\uFF0C\u9019\u88E1\u662F\u500B\u6EAB\u99A8\u7684\u597D\u5730\u65B9\uFF01\u5A01\u9748\u9813\u5C71\u7684\u5CED\u58C1\u4E0B\uFF0C\u85A9\u62C9\u66FC\u5361\u5EE3\u5834\u6709\u7802\u5CA9\u84CB\u6210\u7684\u5009\u5EAB\uFF0C\u6E2F\u53E3\u4E2D\u505C\u4E86\u8258\u8258\u904A\u8247\uFF0C\u5728\u967D\u5149\u4E0B\u9583\u8000\u8457\u6EAB\u6696\u7684\u5149\u8292\u3002"
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u963F\u5F97\u96F7\u5FB7\u904E\u7BC0\u7684\u666F\u8272\u592A\u58EF\u89C0\u4E86\uFF01\u7DAD\u591A\u5229\u4E9E\u5EE3\u5834\u4E0A\uFF0C\u5927\u6A39\u639B\u6EFF\u88DD\u98FE\u3001\u9583\u9583\u767C\u5149\uFF0C\u65C1\u908A\u5C31\u662F\u6B77\u53F2\u60A0\u4E45\u7684\u90F5\u653F\u7E3D\u5C40\u9418\u6A13\u3002"
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u6B21\u5728\u611B\u9E97\u65AF\u6CC9\u7684\u5167\u9678\u661F\u7A7A\u4E0B\u9732\u71DF\uFF01\u6211\u5011\u6CBF\u8457\u4E7E\u6DB8\u591A\u6C99\u7684\u6258\u5FB7\u6CB3\u524D\u9032\uFF0C\u7A7F\u8D8A\u5E0C\u7DAD\u7279\u91CC\u5CFD\u8C37\u7684\u7D05\u8272\u5CA9\u58C1\u3002\u842C\u91CC\u7121\u96F2\uFF01"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9054\u723E\u6587\u6E2F\u5439\u8457\u5317\u7AEF\u5730\u5340\u6EAB\u6696\u7684\u5FAE\u98A8\uFF01\u5317\u9818\u5730\u7684\u591C\u665A\u6EAB\u6696\u5B9C\u4EBA\uFF0C\u65AF\u6258\u514B\u65AF\u5C71\u78BC\u982D\u505C\u6CCA\u7684\u904A\u8239\u96A8\u6CE2\u6D6A\u4E0A\u4E0B\u8D77\u4F0F\uFF0C\u4E00\u65C1\u7684\u5C0F\u5C4B\u71C8\u5149\u9583\u9583\u767C\u4EAE\u3002"
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u665A\u5B89\uFF0C\u6211\u5011\u5230\u9999\u6599\u4E4B\u5CF6\u5B89\u6C76\u4E86\uFF01\u7D05\u767D\u5927\u6A4B\u90A3\u7D05\u901A\u901A\u7684\u6A4B\u5854\u6A6B\u8DE8\u5B89\u6C76\u7063\uFF0C\u5728\u591C\u88E1\u9583\u9583\u767C\u5149\uFF0C\u6A4B\u4E0B\u9084\u6709\u4E00\u8258\u8258\u5F26\u5916\u6D6E\u687F\u7368\u6728\u821F\u3002"
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u6C96\u7E69\u90A3\u9738\uFF0C\u771F\u5E0C\u671B\u4F60\u4E5F\u4F86\uFF01\u7D05\u8272\u7684\u9996\u91CC\u57CE\u9AD8\u9AD8\u8073\u7ACB\u5728\u5F4E\u66F2\u77F3\u7246\u4E0A\u65B9\uFF0C\u4FEF\u77B0\u8457\u71B1\u5E36\u68D5\u6ADA\u6A39\u548C\u6E05\u6F88\u7684\u6D77\u6C34\u3002\u9019\u88E1\u7684\u5929\u6C23\u6BD4\u5317\u6975\u6EAB\u548C\u591A\u4E86\uFF01"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u798F\u5CA1\u7684\u591C\u665A\u8D85\u71B1\u9B27\uFF01\u90A3\u73C2\u5DDD\u6CBF\u5CB8\u4E00\u6392\u6392\u767C\u5149\u7684\u5C4B\u53F0\u9EB5\u6524\u5F8C\u65B9\uFF0C\u660E\u4EAE\u7684\u9713\u8679\u71C8\u7167\u4EAE\u4E86\u4E2D\u6D32\u7684\u5929\u969B\u7DDA\u3002\u6211\u5011\u5728\u7A7A\u4E2D\u90FD\u80FD\u805E\u5230\u9999\u5473\uFF01"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u91DC\u5C71\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u5EE3\u5B89\u5927\u6A4B\u5DE8\u5927\u7684\u96D9\u5C64\u7D50\u69CB\u9EDE\u4EAE\u4E86\u6574\u5EA7\u6D77\u7063\uFF0C\u5F9E\u5EE3\u5B89\u91CC\u6D77\u7058\u4E00\u76F4\u5EF6\u4F38\u5230\u6D77\u96F2\u53F0\u7684\u5730\u6A19\u5854\u3002"
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4EAC\u90FD\u7684\u96EA\u666F\u5BE7\u975C\u5B89\u8A73\uFF01\u71C8\u7C60\u6563\u767C\u51FA\u6EAB\u6696\u7684\u5149\u8292\uFF0C\u65B0\u96EA\u6563\u843D\u5728\u5B89\u975C\u7121\u8072\u7684\u6728\u5C4B\u9802\u548C\u71C8\u5149\u9EDE\u9EDE\u7684\u6C60\u5858\u5EAD\u5712\uFF0C\u6211\u90FD\u60F3\u505C\u4E0B\u4F86\u559D\u676F\u71B1\u8336\u4E86\uFF01"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u51AC\u5929\u7684\u5BCC\u58EB\u5C71\u4E4B\u591C\uFF0C\u5BE6\u5728\u592A\u6F02\u4EAE\u4E86\uFF01\u6234\u8457\u539A\u539A\u767D\u96EA\u5E3D\u5B50\u7684\u5C71\u5CF0\uFF0C\u6E05\u695A\u5730\u6620\u5728\u6CB3\u53E3\u6E56\u5E73\u975C\u7684\u6C34\u9762\u4E0A\uFF0C\u5C31\u50CF\u9084\u6709\u53E6\u4E00\u500B\u5012\u904E\u4F86\u7684\u5BCC\u58EB\u5C71\u3002\u6E56\u7554\u65C1\u9084\u5EA7\u843D\u8457\u6EAB\u99A8\u7684\u5C0F\u65C5\u9928\u3002"
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u9AD8\u9AD8\u98DB\u904E\u6A6B\u6FF1\u6E2F\u672A\u4F86\u5340\u7684\u6D77\u6FF1\uFF01\u5927\u5927\u5713\u5713\u7684\u6469\u5929\u8F2A\u3001\u7D05\u78DA\u5009\u5EAB\uFF0C\u9084\u6709\u50CF\u5E06\u8239\u4E00\u6A23\u7684\u98EF\u5E97\uFF0C\u8B93\u51AC\u5929\u7684\u6D77\u7063\u770B\u8D77\u4F86\u4EAE\u6676\u6676\u7684\u3002"
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5230\u6771\u4EAC\u4E86\uFF0C\u8DDF\u4F60\u9053\u8072\u665A\u5B89\uFF01\u90A3\u5EA7\u9AD8\u8073\u7684\u6A58\u7D05\u8272\u9435\u5854\u77D7\u7ACB\u5728\u516C\u5712\u6A39\u68A2\u4E0A\u65B9\uFF0C\u50CF\u4E00\u6839\u5DE8\u5927\u7684\u7BC0\u6176\u881F\u71ED\u9EDE\u4EAE\u6574\u7247\u5929\u969B\u7DDA\u3002\u9019\u88E1\u6709\u6578\u767E\u842C\u5EA7\u5C4B\u9802\u2014\u2014\u5E78\u597D\u99B4\u9E7F\u5011\u98DB\u5F97\u5920\u5FEB\uFF01"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u300C\u675C\u4E4B\u90FD\u300D\u4ED9\u53F0\u7684\u591C\u665A\u7480\u74A8\u7121\u6BD4\uFF01\u767D\u96EA\u8986\u84CB\u7684\u5B9A\u79AA\u5BFA\u901A\u4E0A\uFF0C\u6578\u767E\u68F5\u767C\u5149\u7684\u6AF8\u6A39\u5C31\u5728\u96EA\u6A47\u4E0B\u65B9\u9EDE\u4EAE\u4E86\u6574\u7247\u51AC\u65E5\u591C\u7A7A\uFF01"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5F9E\u9019\u88E1\u4FEF\u77B0\u51FD\u9928\uFF0C\u666F\u8272\u7F8E\u4E0D\u52DD\u6536\uFF01\u5728\u96EA\u6A47\u4E0B\u65B9\uFF0C\u767D\u96EA\u769A\u769A\u7684\u4E94\u7A1C\u90ED\u5C31\u50CF\u4E00\u9846\u5DE8\u5927\u7684\u91D1\u8272\u661F\u661F\uFF0C\u5728\u51FD\u9928\u5C71\u4E0B\u9583\u9583\u767C\u5149\u3002\u5728\u6211\u7684\u5730\u5716\u4E0A\uFF0C\u9019\u662F\u6700\u8F15\u9B06\u7684\u4E00\u7AD9\u4E86\uFF01"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u767D\u96EA\u769A\u769A\u7684\u9996\u723E\uFF01\u6211\u5011\u98DB\u8D8A\u5C71\u9802\u4E0A\u767C\u5149\u7684\u89C0\u666F\u5854\uFF0C\u6CBF\u8457\u53E4\u8001\u7684\u77F3\u9020\u57CE\u7246\u873F\u8712\u800C\u884C\uFF0C\u7A7F\u904E\u57CE\u5E02\u4E0A\u65B9\u9577\u6EFF\u677E\u6A39\u7684\u5357\u5C71\u3002"
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5728\u5E73\u58E4\u7684\u591C\u7A7A\u88E1\u6ED1\u7FD4\uFF0C\u591C\u665A\u53C8\u51B0\u53C8\u51B7\uFF01\u6CBF\u8457\u51B0\u51B7\u7684\u5927\u540C\u6C5F\u4E00\u8DEF\u8D70\uFF0C\u770B\u5230\u53E4\u8001\u7684\u5927\u540C\u9580\u6709\u8457\u7FF9\u8D77\u7684\u5C4B\u9802\uFF0C\u9084\u6709\u9EDE\u6EFF\u5C0F\u71C8\u7684\u7389\u6D41\u6A4B\uFF0C\u975C\u975C\u7AD9\u5728\u96EA\u5730\u88E1\u3002"
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u597D\u51B7\uFF01\u96C5\u5EAB\u6B21\u514B\u73FE\u5728\u662F\u96F6\u4E0B\u56DB\u5341\u5EA6\u7684\u897F\u4F2F\u5229\u4E9E\u51AC\u5929\uFF0C\u9023\u99B4\u9E7F\u90FD\u89BA\u5F97\u51B7\uFF01\u7D50\u6EFF\u767D\u767D\u51B0\u971C\u7684\u6A39\u6728\u3001\u8001\u57CE\u5340\u7684\u6728\u982D\u5C0F\u5854\u6A13\uFF0C\u9084\u6709\u9EDE\u6EFF\u71C8\u706B\u7684\u96FB\u8996\u5854\u5728\u96EA\u767D\u8857\u5340\u88E1\u9583\u9583\u767C\u5149\u3002"
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F0A\u723E\u5EAB\u6B21\u514B\u7684\u51AC\u591C\u771F\u7684\u597D\u6EAB\u99A8\uFF01\u6CBF\u8457\u9EDE\u6EFF\u71C8\u706B\u7684\u96EA\u5730\u5C0F\u5DF7\uFF0C\u7B2C 130 \u5340\u6709\u4E00\u68DF\u68DF\u53E4\u8001\u7684\u5C0F\u6728\u5C4B\uFF0C\u767D\u8272\u96D5\u82B1\u6728\u982D\u767E\u8449\u7A97\u900F\u51FA\u6EAB\u6696\u5149\u8292\u3002"
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u547C\u548C\u6D69\u7279\u7684\u5317\u98A8\u597D\u51B7\uFF01\u6211\u5011\u9014\u4E2D\u770B\u5230\u4E00\u9846\u9846\u767D\u8272\u8499\u53E4\u5305\uFF0C\u9084\u6709\u5167\u8499\u53E4\u535A\u7269\u9662\u7684\u5F62\u72C0\u5C31\u50CF\u5F35\u958B\u4E86\u4E00\u5C0D\u7FC5\u8180\uFF0C\u5F8C\u65B9\u662F\u767D\u96EA\u9744\u9744\u7684\u7FA4\u5C71\u3002\u771F\u5E0C\u671B\u6709\u6642\u9593\u53EF\u4EE5\u559D\u676F\u71B1\u5976\u8336\uFF0C\u5403\u9EDE\u71D2\u8CE3\u3002"
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5230\u5317\u4EAC\u5566\uFF0C\u4F60\u597D\u55CE\uFF01\u6211\u5011\u7E5E\u8457\u5929\u58C7\u7684\u85CD\u8272\u5713\u9802\u98DB\u884C\uFF0C\u5EFA\u7BC9\u9AD8\u9AD8\u8073\u7ACB\u5728\u767D\u96EA\u8986\u84CB\u7684\u5927\u7406\u77F3\u5E73\u53F0\u4E0A\u3002\u771F\u662F\u58EF\u89C0\u7684\u51AC\u591C\u666F\u8272\uFF01"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4E0D\u6127\u662F\u6709\u53E4\u90FD\u4E4B\u7A31\u7684\u897F\u5B89\uFF0C\u5230\u8655\u90FD\u639B\u8457\u7D05\u8272\u7D19\u71C8\u7C60\uFF01\u6211\u5011\u6CBF\u8457\u5DE8\u5927\u7684\u77F3\u9020\u57CE\u7246\u98DB\u5230\u9418\u6A13\uFF0C\u58EF\u89C0\u7684\u666F\u81F4\u5728\u7A7A\u4E2D\u4E00\u89BD\u7121\u907A\uFF01"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u91CD\u6176\u9019\u5EA7\u5C71\u57CE\u592A\u6F02\u4EAE\u4E86\uFF01\u4F9D\u8457\u5609\u9675\u6C5F\u7554\u7684\u9661\u5CED\u61F8\u5D16\uFF0C\u84CB\u4E86\u4E00\u5C64\u758A\u4E00\u5C64\u7684\u7684\u7D05\u5D16\u6D1E\u6728\u982D\u9AD8\u8173\u5C4B\uFF0C\u8207\u7D05\u8272\u7684\u5343\u5EDD\u9580\u5609\u9675\u6C5F\u5927\u6A4B\u76F8\u4E92\u8F1D\u6620\uFF0C\u6211\u5011\u98DB\u904E\u6642\u5168\u90FD\u9583\u9583\u767C\u5149\u3002"
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u98DB\u9AD8\u9AD8\uFF0C\u6ED1\u904E\u4E0A\u6D77\u9EC3\u6D66\u6C5F\u4E0A\u7A7A\uFF01\u5728\u5916\u7058\u53EF\u4EE5\u770B\u5230\u53E4\u8001\u7684\u77F3\u9020\u5C4B\uFF0C\u8207\u6D66\u6771\u65B0\u5947\u7684\u9AD8\u6A13\u5927\u5EC8\u9694\u8457\u6C5F\u6C34\u5C0D\u671B\uFF0C\u5728\u9ED1\u591C\u88E1\u9583\u9583\u767C\u4EAE\u3002"
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u9019\u5BD2\u51B7\u7684\u591C\u665A\uFF0C\u6211\u5011\u98DB\u904E\u4E86\u9577\u6C99\u6E58\u6C5F\uFF01\u4E0B\u65B9\u662F\u91D1\u5149\u7167\u4EAE\u7684\u675C\u752B\u95A3\u548C\u6A58\u5B50\u6D32\u7684\u671B\u6C5F\u4EAD\uFF0C\u5728\u7BC0\u6176\u7159\u706B\u8207\u5DBD\u9E93\u5C71\u7684\u966A\u4F34\u4E0B\u9583\u9583\u767C\u5149\u3002"
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u4E5D\u9F8D\u4E86\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u4E00\u8258\u639B\u8457\u7D05\u8272\u98A8\u5E06\u7684\u50B3\u7D71\u4E2D\u5F0F\u5E06\u8239\u6ED1\u7D93\u7DAD\u591A\u5229\u4E9E\u6E2F\uFF0C\u7DE9\u7DE9\u99DB\u904E\u6D77\u6FF1\u90A3\u5EA7\u53E4\u8001\u7684\u7D05\u78DA\u9418\u6A13\u3002"
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5728\u53F0\u5317\uFF0C\u4F60\u597D\u55CE\uFF01\u6211\u5011\u722C\u4E0A\u8C61\u5C71\uFF0C\u7A7F\u904E\u8302\u76DB\u7684\u6A39\u8568\u5C0F\u68EE\u6797\uFF0C\u770B\u5230\u4E86\u53F0\u5317 101\uFF0C\u9019\u68DF\u5927\u6A13\u6709\u767C\u5149\u7684\u5C64\u5C64\u7AF9\u7BC0\u9020\u578B\uFF0C\u4FEF\u77B0\u8457\u6574\u500B\u57CE\u5E02\u3002"
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u78A7\u7464\u7684\u5C71\u9593\u7A7A\u6C23\u597D\u6DBC\u723D\uFF01\u4F2F\u7D0D\u59C6\u516C\u5712\u6F5F\u6E56\u5468\u570D\u7684\u677E\u6A39\u90FD\u639B\u4E0A\u4E86\u904E\u7BC0\u71C8\u98FE\uFF0C\u5C0F\u5929\u9D5D\u8239\u8B93\u99B4\u9E7F\u770B\u5F97\u76EE\u4E0D\u8F49\u775B\uFF01"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5230\u99AC\u5C3C\u62C9\u4E86\uFF0C\u795D\u4F60\u8056\u8A95\u5FEB\u6A02\uFF01\u6211\u5011\u98DB\u904E\u738B\u57CE\u5340\u6642\uFF0C\u5927\u5927\u7684\u661F\u5F62\u5DF4\u6D1B\u723E\u71C8\u7C60\u7167\u4EAE\u4E86\u524D\u9032\u7684\u8DEF\uFF0C\u4E0B\u65B9\u9084\u6709\u4E00\u8F1B\u8272\u5F69\u9BAE\u8C54\u7684\u5409\u666E\u5C3C\u8ECA\u6CBF\u8457\u9D5D\u5375\u77F3\u8DEF\u884C\u99DB\u3002"
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u5BBF\u9727\u4E86\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u5C31\u5728\u8056\u4F69\u5FB7\u7F85\u5821\u5916\u7684\u7368\u7ACB\u5EE3\u5834\uFF0C\u6211\u5011\u770B\u5230\u5DE8\u5927\u7684\u91D1\u5408\u6B61\u6A39\u4E0A\u639B\u8457\u661F\u5F62\u7684\u5E15\u7F85\u71C8\u7C60\u3002"
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4ECA\u665A\u5728\u6C76\u840A\u6469\u62C9\u9644\u8FD1\uFF0C\u5929\u6C23\u8212\u9069\u6696\u548C\uFF01\u6211\u5011\u4E00\u8DEF\u6CBF\u8457\u5DE8\u5927\u7684\u8607\u4E39\u54C8\u829D\u5967\u99AC\u723E\u963F\u91CC\u8CFD\u592B\u6C40\u8DE8\u6D77\u5927\u6A4B\uFF0C\u98DB\u8D8A\u6C76\u840A\u7063\u3002\u6A4B\u4E0A\u90FD\u6703\u9EDE\u71C8\uFF0C\u99B4\u9E7F\u5F88\u611B\u5F9E\u65C1\u908A\u98DB\u904E\u7684\u611F\u89BA\uFF01"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u5CC7\u91CC\u5CF6\u4E86\uFF0C\u795D\u4F60\u8056\u8A95\u5FEB\u6A02\uFF01\u6EAB\u6696\u7684\u5C0F\u77F3\u71C8\u7167\u4EAE\u4E86\u96D5\u8457\u6F02\u4EAE\u82B1\u7D0B\u7684\u5206\u754C\u5BFA\u5EDF\u9580\uFF0C\u5728\u6EFF\u5929\u661F\u661F\u7684\u5CF6\u5DBC\u591C\u7A7A\u4E0B\uFF0C\u9019\u9053\u9580\u5C31\u50CF\u500B\u5927\u756B\u6846\uFF0C\u6846\u4F4F\u5BE7\u975C\u7684\u963F\u8CA2\u706B\u5C71\u3002"
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5E03\u9B6F\u59C6\u7F85\u5DF4\u514B\u7063\u7684\u666F\u8272\u975E\u5E38\u5922\u5E7B\uFF01\u300C\u901A\u5F80\u6708\u4EAE\u7684\u968E\u68AF\u300D\u5C31\u50CF\u91D1\u9EC3\u8272\u7684\u5C0F\u68AF\u5B50\uFF0C\u5728\u6C34\u9762\u4E0A\u9583\u9583\u767C\u5149\uFF0C\u65C1\u908A\u9084\u6709\u7D05\u7D05\u7684\u61F8\u5D16\u548C\u63A1\u73E0\u8239\u3002"
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F2F\u65AF\u7684\u590F\u591C\u7F8E\u4E0D\u52DD\u6536\uFF01\u6211\u5011\u7E5E\u904E\u4F0A\u8389\u838E\u767D\u78BC\u982D\u5927\u6A4B\u7684\u767D\u8272\u5F27\u5F62\u62F1\u9580\uFF0C\u6B63\u524D\u65B9\u5C31\u662F\u660E\u4EAE\u7684\u5E02\u4E2D\u5FC3\u5929\u969B\u7DDA\u3002"
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u600E\u9EBC\u53EF\u80FD\u6703\u6F0F\u6389\u8056\u8A95\u5CF6\u5462\uFF01\u5728\u98DB\u9B5A\u7063\u4E0A\u65B9\uFF0C\u53EF\u4EE5\u770B\u5230\u7D05\u901A\u901A\u7684\u5C0F\u8783\u87F9\u8DD1\u51FA\u4F86\uFF0C\u6CBF\u8457\u71C8\u5149\u7167\u4EAE\u7684\u5C0F\u5F91\u5580\u5660\u5580\u5660\u5730\u6A6B\u8457\u8D70\u3002"
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96C5\u52A0\u9054\u7684\u591C\u665A\u597D\u71B1\u9B27\uFF01\u5728\u7368\u7ACB\u5EE3\u5834\u767C\u5149\u7684\u5674\u6CC9\u4E0A\u65B9\uFF0C\u6574\u5EA7\u57CE\u5E02\u7684\u5929\u969B\u7DDA\u5728\u71B1\u5E36\u591C\u88E1\u9583\u720D\u8457\u6EAB\u6696\u7684\u5149\u8292\u3002\u99B4\u9E7F\u559C\u6B61\u5439\u5439\u5FAE\u98A8\uFF0C\u771F\u662F\u592A\u597D\u4E86\uFF01"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u5DE8\u6E2F\u5BEC\u95CA\u7684\u7A46\u897F\u6CB3\u7554\u9001\u4E0A\u6EAB\u6696\u795D\u798F\uFF01\u767C\u5149\u7684\u71C8\u7C60\u7167\u4EAE\u4E86\u50B3\u7D71\u6728\u9020\u6CB3\u8239\u548C\u6C34\u5CB8\u908A\u53E4\u8001\u7684\u767D\u8272\u5821\u58D8\u57CE\u7246\u3002\u99B4\u9E7F\u5011\u4E00\u76F4\u63A2\u982D\u770B\u8457\u6C34\u6CE2\u5462\uFF01"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u65B0\u52A0\u5761\u9019\u4E00\u7AD9\u5145\u6EFF\u6EAB\u6696\u7684\u71B1\u5E36\u6C23\u606F\uFF01\u99B4\u9E7F\u5011\u76F4\u52FE\u52FE\u5730\u76EF\u8457\u6D77\u7063\u65C1\u9802\u8457\u5DE8\u8239\u7684\u9AD8\u6A13\u548C\u767C\u5149\u7684\u6A39\u72C0\u9AD8\u5854\uFF0C\u5DEE\u9EDE\u5FD8\u4E86\u8001\u5BB6\u73FE\u5728\u662F\u51AC\u5929\u5462\uFF01"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u5409\u9686\u5761\u795D\u4F60\u4F73\u7BC0\u6109\u5FEB\uFF01\u9019\u88E1\u7684\u5929\u969B\u7DDA\u597D\u58EF\u89C0\u2014\u2014\u6307\u6A19\u6027\u7684\u96D9\u5854\u9AD8\u6A13\u3001\u5C71\u9802\u89C0\u666F\u5854\u548C\u6D41\u7DDA\u578B\u7684\u8D85\u9AD8\u5C16\u5854\uFF0C\u5168\u90FD\u8073\u7ACB\u5728\u7FE0\u7DA0\u7684\u57CE\u5E02\u516C\u5712\u4E4B\u4E0A\u3002"
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u66FC\u8C37\u5411\u4F60\u554F\u597D\uFF01\u6211\u5011\u98DB\u8D8A\u6CE2\u5149\u7CBC\u7CBC\u7684\u662D\u62AB\u8036\u6CB3\uFF0C\u7D93\u904E\u767D\u8272\u7684\u53E4\u8001\u5E15\u8607\u66FC\u5821\uFF0C\u4E0B\u65B9\u6CB3\u9762\u4E0A\u6F02\u8457\u4E00\u8258\u8258\u71C8\u706B\u901A\u660E\u7684\u7E41\u5FD9\u6CB3\u8239\uFF01"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u66B9\u7C92\u7684\u591C\u665A\u5145\u6EFF\u8457\u6EAB\u6696\u7684\u71B1\u5E36\u98A8\u60C5\uFF01\u6211\u5011\u98DB\u904E\u5433\u54E5\u7A9F\u7684\u4E94\u5EA7\u77F3\u5854\uFF0C\u9AD8\u5854\u5012\u6620\u5728\u5E95\u4E0B\u5E73\u975C\u7684\u8B77\u57CE\u6CB3\u9762\u4E0A\uFF0C\u592A\u58EF\u89C0\u4E86\uFF01"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6CB3\u5167\u5E02\u4E2D\u5FC3\u639B\u6EFF\u4E86\u71C8\uFF01\u6211\u5011\u98DB\u8D8A\u4E86\u9084\u528D\u6E56\u4E0A\u7D05\u8272\u7684\u6728\u88FD\u68F2\u65ED\u6A4B\uFF0C\u53C8\u5728\u8001\u57CE\u5340\u9EC3\u8272\u7684\u8857\u5C4B\u548C\u74E6\u7247\u5C4B\u9802\u9593\u8DF3\u4F86\u8DF3\u53BB\u3002"
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6606\u660E\u9019\u88E1\u56DB\u5B63\u5982\u6625\uFF0C\u4F60\u597D\u55CE\uFF01\u6211\u5011\u98DB\u904E\u96D5\u6881\u756B\u68DF\u7684\u91D1\u99AC\u78A7\u96DE\u574A\uFF0C\u5373\u4F7F\u6642\u5E8F\u5DF2\u9032\u5165 12 \u6708\uFF0C\u9019\u88E1\u4E5F\u611F\u89BA\u5F88\u6EAB\u6696\u3002"
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u98DB\u5230\u6EFF\u5929\u661F\u661F\u7684\u62C9\u85A9\u4E0A\u7A7A\u5566\uFF01\u5E03\u9054\u62C9\u5BAE\u7D05\u767D\u76F8\u9593\u7684\u659C\u659C\u9AD8\u7246\uFF0C\u4FEF\u77B0\u92EA\u8457\u767D\u767D\u8584\u96EA\u7684\u5E03\u9054\u62C9\u5EE3\u5834\uFF0C\u896F\u8457\u9060\u65B9\u7684\u9744\u9744\u9AD8\u5C71\u3002"
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u70CF\u9B6F\u6728\u9F4A\u7684\u51AC\u591C\u597D\u51B7\uFF01\u5F9E\u767D\u96EA\u769A\u769A\u7684\u7D05\u5C71\u61F8\u5D16\u4E0A\uFF0C\u53EF\u4EE5\u770B\u5230\u53E4\u8001\u7684\u78DA\u5854\u5728\u9583\u720D\u7684\u57CE\u5E02\u71C8\u5149\u4E0A\u65B9\u6563\u767C\u6EAB\u6696\u5149\u8292\uFF0C\u80CC\u5F8C\u5247\u77D7\u7ACB\u8457\u767D\u96EA\u8986\u84CB\u7684\u5929\u5C71\u5C71\u8108\uFF01"
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u963F\u65AF\u5854\u7D0D\u8DDF\u4F60\u554F\u597D\uFF01\u4ECA\u665A\uFF0C\u767D\u8272\u5DF4\u4F0A\u5091\u5217\u514B\u5854\u9802\u7AEF\u7684\u91D1\u8272\u7403\u9AD4\u548C\u53EF\u6C57\u4E4B\u5E33\u7684\u5DE8\u5927\u5E33\u7BF7\uFF0C\u5728\u7D50\u51B0\u7684\u4F0A\u5E0C\u59C6\u6CB3\u4E0A\u9583\u9583\u767C\u5149\uFF01"
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u6492\u99AC\u723E\u7F55\u8DDF\u4F60\u554F\u597D\uFF01\u53E4\u8001\u7684\u7D72\u8DEF\u4E0A\uFF0C\u96F7\u5409\u65AF\u5766\u5EE3\u5834\u7684\u571F\u8033\u5176\u85CD\u99AC\u8CFD\u514B\u5713\u9802\u548C\u9AD8\u8073\u7684\u78C1\u78DA\u62F1\u9580\uFF0C\u50CF\u5BF6\u77F3\u4E00\u6A23\u9583\u9583\u767C\u5149\u3002\u9023\u99B4\u9E7F\u5011\u90FD\u5FCD\u4E0D\u4F4F\u505C\u4E0B\u4F86\u597D\u597D\u6B23\u8CDE\uFF01"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF0C\u6211\u5011\u5230\u675C\u5C1A\u5225\u4E86\uFF01\u9019\u6B21\u98DB\u904E\u4E86\u7D0D\u592B\u9B6F\u8332\u5BAE\u58EF\u89C0\u7684\u5713\u67F1\u5927\u5EF3\uFF0C\u7D93\u904E\u4EE5\u53CA\u5DE8\u5927\u7684\u85CD\u7DA0\u8272\u62F1\u67B6\u5713\u9802\uFF0C\u65C1\u908A\u6709\u6E56\u7554\u6DBC\u4EAD\uFF0C\u4EE5\u53CA\u5E36\u8457\u767D\u767D\u96EA\u82B1\u5E3D\u7684\u5E0C\u85A9\u723E\u5C71\uFF01"
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u4E16\u754C\u5C4B\u810A\u4E0A\u8DDF\u4F60\u554F\u597D\uFF01\u5C31\u9023\u99B4\u9E7F\u666E\u862D\u745F\u4E5F\u5F97\u7528\u529B\u98DB\u9AD8\u9AD8\uFF0C\u624D\u80FD\u6210\u529F\u8D8A\u904E\u767D\u96EA\u9744\u9744\u7684\u8056\u6BCD\u5CF0\uFF0C\u9084\u80FD\u770B\u5230\u5927\u672C\u71DF\u4E00\u9802\u9802\u5C0F\u5C0F\u7684\u9EC3\u8272\u63A2\u96AA\u5E33\u7BF7\u3002"
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u54C8\u56C9\uFF0C\u6211\u5011\u5230\u52A0\u723E\u5404\u7B54\u4E86\uFF01\u6211\u5011\u98DB\u8D8A\u80E1\u683C\u5229\u6CB3\uFF0C\u9014\u7D93\u666E\u6797\u585E\u666E\u6CB3\u58C7\u548C\u6728\u88FD\u6CB3\u8239\uFF0C\u5DE8\u5927\u7684\u92FC\u9435\u8C6A\u62C9\u5927\u6A4B\u5728\u4E0B\u65B9\u9583\u9583\u767C\u5149\u3002"
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u73FE\u5728\u5230\u4E86\u9054\u5361\uFF0C\u4F60\u597D\u55CE\uFF01\u6211\u5011\u98DB\u904E\u5E03\u91CC\u7518\u52A0\u6CB3\uFF0C\u5411\u4E0B\u65B9\u71C8\u706B\u901A\u660E\u7684\u660E\u8F2A\u8239\u63EE\u624B\u3002\u5728\u8239\u7684\u6B63\u524D\u65B9\uFF0C\u5C31\u662F\u6709\u8457\u7C89\u7D05\u8272\u5713\u9802\u7684\u963F\u8D6B\u6851\u66FC\u6FDF\u52D2\u7C89\u7D05\u5BAE\u6BBF\u3002"
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u6E05\u9081\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u4E00\u76DE\u76DE\u7D19\u5929\u71C8\u7DE9\u7DE9\u98C4\u5411\u5317\u65B9\u5C71\u4E18\uFF0C\u6C34\u9762\u4E0A\u4E00\u6735\u6735\u5C0F\u84EE\u82B1\u71ED\u71C8\uFF0C\u4E5F\u8F15\u8F15\u6F02\u904E\u7D05\u78DA\u5EFA\u6210\u7684\u5854\u4F69\u9580\u3002"
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u4EF0\u5149\uFF0C\u4F60\u597D\u55CE\uFF1F\u6211\u770B\u5230\u5361\u62C9\u5A01\u5BAE\u7684\u91D1\u8272\u5FA1\u821F\u505C\u5728\u7687\u5BB6\u6E56\u4E0A\uFF0C\u4E0B\u65B9\u6728\u68E7\u9053\u65C1\u4E00\u5217\u5217\u71C8\u7C60\u767C\u51FA\u6EAB\u6696\u7684\u5149\u3002"
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u99AC\u723E\u5730\u592B\u5439\u8457\u6EAB\u6696\u7684\u6D77\u98A8\uFF01\u6211\u5011\u8F15\u8F15\u98DB\u904E\u6CBF\u8457\u6728\u9020\u78BC\u982D\u5EFA\u9020\u7684\u8305\u8349\u6C34\u4E0A\u5225\u5885\uFF0C\u4E0B\u65B9\u9084\u60A0\u54C9\u6F02\u6D6E\u8457\u4E00\u8258\u591A\u5C3C\u8239\u3002\u90FD\u5FEB\u5FD8\u4E86\u73FE\u5728\u662F 12 \u6708\uFF01"
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u52A0\u52D2\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u52A0\u52D2\u57CE\u53E4\u8001\u77F3\u7246\u4E0A\u7684\u767D\u8272\u71C8\u5854\u70BA\u96EA\u6A47\u6307\u51FA\u65B9\u5411\uFF0C\u6CBF\u8457\u6D77\u5CB8\u908A\u6EAB\u6696\u7684\u8D64\u9676\u5C4B\u9802\u524D\u9032\u3002"
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u6EAB\u6696\u7684\u5B5F\u8CB7\uFF0C\u4F60\u597D\u55CE\uFF01\u6211\u5011\u5F9E\u5370\u5EA6\u9580\u7684\u5DE8\u5927\u77F3\u62F1\u9580\u65C1\u547C\u562F\u800C\u904E\uFF0C\u6E2F\u53E3\u908A\u7684\u6728\u8239\u7DE9\u7DE9\u99DB\u904E\u5728\u6D77\u7063\u3002\u6211\u5DEE\u9EDE\u5C31\u8981\u628A\u539A\u91CD\u7684\u7D05\u8272\u5916\u5957\u63DB\u6210\u590F\u65E5\u896F\u886B\u4E86\uFF01"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u963F\u683C\u62C9\u7684\u666F\u8272\u7F8E\u5F97\u4E0D\u53EF\u601D\u8B70\uFF01\u6CF0\u59EC\u746A\u54C8\u9675\u7684\u8C61\u7259\u767D\u5927\u7406\u77F3\u5713\u9802\uFF0C\u5728\u661F\u5149\u4E0B\u6563\u767C\u67D4\u548C\u7684\u5149\u8292\uFF0C\u5012\u6620\u5728\u4E0B\u65B9\u975C\u8B10\u7684\u67CF\u6A39\u6C60\u88E1\u3002"
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u665A\u5B89\uFF0C\u6211\u5011\u5230\u65B0\u5FB7\u91CC\u4E86\uFF01\u6211\u5011\u6CBF\u8457\u7DA0\u6A39\u6210\u852D\u7684\u8CAC\u4EFB\u5927\u9053\u524D\u9032\uFF0C\u5F9E\u5370\u5EA6\u9580\u7684\u77F3\u62F1\u9580\u4E00\u8DEF\u98DB\u5230\u5370\u5EA6\u7E3D\u7D71\u5E9C\u7684\u5927\u5713\u9802\u3002"
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u99AC\u8607\u91CC\u5C71\u5340\u5BD2\u98A8\u523A\u9AA8\uFF01\u8212\u9069\u7684\u5C71\u5761\u5C0F\u5C4B\u548C\u7E9C\u8ECA\uFF0C\u5C31\u5EA7\u843D\u5728\u7A4D\u96EA\u769A\u769A\u7684\u52A0\u74E6\u723E\u559C\u99AC\u62C9\u96C5\u5C71\u4E0B\uFF0C\u8B93\u6211\u60F3\u8D77\u4E86\u9060\u5728\u5317\u65B9\u7684\u8001\u5BB6\uFF01"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF1F\u6211\u5011\u5728\u514B\u62C9\u55E4\u5594\uFF01\u82B1\u5712\u88E1\u6EAB\u6696\u7684\u71C8\u5149\u7167\u4EAE\u4E86\u83AB\u54C8\u5854\u5BAE\u90A3\u7C89\u7C89\u9EC3\u9EC3\u7684\u77F3\u982D\u5713\u9802\uFF0C\u5468\u570D\u6709\u9577\u6EFF\u6930\u5B50\u6A39\u7684\u6563\u6B65\u5C0F\u9053\uFF0C\u4EE5\u53CA\u4E00\u7247\u5B89\u5BE7\u7684\u514B\u5229\u592B\u9813\u8349\u576A\u3002"
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u4F0A\u65AF\u862D\u746A\u5DF4\u5FB7\u8DDF\u4F60\u554F\u597D\uFF01\u9760\u5728\u7DA0\u6CB9\u6CB9\u7684\u99AC\u52A0\u62C9\u5C71\u4E0B\uFF0C\u5DF4\u57FA\u65AF\u5766\u7D00\u5FF5\u7891\u50CF\u4E00\u6735\u5927\u82B1\u4E00\u6A23\u958B\u5F97\u6F02\u6F02\u4EAE\u4EAE\uFF0C\u6B63\u4F4E\u982D\u770B\u8457\u5E73\u975C\u7684\u62C9\u74E6\u723E\u6E56\u3002"
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u7D93\u904E\u4E86\u53E4\u8001\u7684\u6050\u9F8D\u8DB3\u8DE1\u548C\u50B3\u5947\u7684\u5BF6\u99AC\u4E4B\u9109\uFF0C\u9032\u5165\u963F\u4EC0\u54C8\u5DF4\u5FB7\uFF01\u9019\u6B21\u4E00\u8DEF\u98DB\u904E\u767D\u8272\u5927\u7406\u77F3\u6797\u852D\u5927\u9053\u3001\u91D1\u8272\u5674\u6CC9\uFF0C\u4EE5\u53CA\u6328\u8457\u79D1\u4F69\u7279\u5C71\u8108\u7684\u516B\u89D2\u661F\u6469\u5929\u8F2A\u3002"
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u7B2C\u6BD4\u5229\u65AF\u8DDF\u4F60\u554F\u597D\uFF01\u5728\u59C6\u7279\u5938\u91CC\u6CB3\u6CBF\u5CB8\uFF0C\u6703\u770B\u5230\u61F8\u5D16\u4E0A\u6709\u96D5\u523B\u7CBE\u7F8E\u7684\u6728\u88FD\u967D\u53F0\u3001\u78DA\u9020\u7684\u786B\u78FA\u6EAB\u6CC9\u6FA1\u5802\u5713\u9802\uFF0C\u4EE5\u53CA\u9583\u9583\u767C\u5149\u7684\u548C\u5E73\u6A4B\uFF0C\u770B\u8D77\u4F86\u5982\u5922\u4F3C\u5E7B\uFF01"
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u88CF\u6D77\u7554\u7684\u5DF4\u5EAB\u4ECA\u665A\u98A8\u771F\u5927\uFF01\u6211\u5011\u6CBF\u8457\u71C8\u7C60\u9AD8\u639B\u7684\u5DF4\u5EAB\u6D77\u6FF1\u5927\u9053\u98DB\u63A0\u53E4\u8001\u7684\u77F3\u9020\u5C11\u5973\u5854\uFF0C\u4EE5\u53CA\u6D77\u7063\u4E0A\u65B9\u5982\u70C8\u7130\u822C\u9583\u8000\u7684\u706B\u7130\u5854\u3002\u6293\u7DCA\u4F60\u7684\u5E3D\u5B50\u5594\uFF01"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u8449\u91CC\u6EAB\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u904E\u7BC0\u7684\u6EAB\u99A8\u71C8\u98FE\u7167\u4EAE\u4E86\u9019\u5EA7\u57CE\u5E02\u8457\u540D\u7684\u7C89\u7D05\u8272\u77F3\u9020\u9732\u53F0\u548C\u62F1\u9580\uFF0C\u767D\u96EA\u769A\u769A\u7684\u4E9E\u62C9\u62C9\u7279\u5C71\u5728\u4E7E\u51B7\u7684\u591C\u7A7A\u4E0B\u5B88\u8B77\u8457\u6211\u5011\uFF01"
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u5FB7\u9ED1\u862D\u8DDF\u4F60\u554F\u597D\uFF01\u767D\u96EA\u769A\u769A\u7684\u5384\u723E\u5E03\u723E\u58EB\u5C71\u8108\u4E0B\uFF0C\u963F\u624E\u8FEA\u5854\u5BEC\u95CA\u7684\u767D\u8272\u62F1\u9580\u3001\u9AD8\u8073\u7684\u9ED8\u5FB7\u5854\uFF0C\u9084\u6709\u5C71\u9802\u7684\u5854\u6BD4\u963F\u7279\u516C\u5712\u5927\u6A4B\uFF0C\u7167\u4EAE\u4E86\u51AC\u65E5\u7684\u5929\u969B\u7DDA\u3002"
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u79D1\u5A01\u7279\u5E02\u8DDF\u4F60\u554F\u597D\uFF01\u6211\u5011\u63A0\u904E\u79D1\u5A01\u7279\u5854\u9583\u8000\u7684\u85CD\u78DA\u7403\u9AD4\uFF0C\u9084\u5411\u6CBF\u8457\u68D5\u6ADA\u6A39\u6FF1\u6D77\u5927\u9053\u822A\u884C\u7684\u50B3\u7D71\u6728\u9020\u5E06\u8239\u63EE\u4E86\u63EE\u624B\uFF01"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u675C\u54C8\u4ECA\u665A\u5FAE\u98A8\u8F15\u62C2\uFF01\u50B3\u7D71\u6728\u9020\u5E06\u8239\u6ED1\u904E\u6C34\u5CB8\u535A\u7269\u9928\u5C64\u758A\u7684\u77F3\u7070\u5CA9\u7246\u9762\uFF0C\u767C\u5149\u7684\u897F\u7063\u9AD8\u6A13\u5247\u9EDE\u4EAE\u4E86\u6574\u7247\u6D77\u7063\u3002\u534A\u7247\u96EA\u82B1\u90FD\u6C92\u898B\u5230\uFF01"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4E00\u5207\u90FD\u597D\u55CE\uFF1F\u6211\u5011\u73FE\u5728\u5230\u8056\u4F46\u5C3C\u4E86\uFF01\u5370\u5EA6\u6D0B\u908A\uFF0C\u53C8\u9AD8\u53C8\u9661\u7684\u62C9\u8499\u5854\u6D85\u706B\u5C71\u5D16\u4E0B\u9762\uFF0C\u7A2E\u6EFF\u6930\u5B50\u6A39\u7684\u5DF4\u62C9\u8212\u74E6\u6D77\u6FF1\u65C1\uFF0C\u7C89\u7C89\u5AE9\u5AE9\u7684\u514B\u91CC\u5967\u723E\u967D\u53F0\u6563\u767C\u8457\u6696\u6696\u7684\u5149\u8292\uFF01"
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u55E8\uFF0C\u6211\u5011\u62B5\u9054\u4E86\u4E9E\u5357\u6975\u611B\u5FB7\u83EF\u738B\u5B50\u7FA4\u5CF6\uFF01\u6728\u68E7\u9053\u624B\u727D\u624B\uFF0C\u628A\u6A58\u5B50\u8272\u7684\u7814\u7A76\u5C0F\u5C4B\u9023\u5728\u4E00\u8D77\uFF0C\u5C31\u5728\u7A4D\u96EA\u8986\u84CB\u7684\u99AC\u65AF\u5361\u6797\u5CF0\u4E0B\uFF0C\u770B\u8D77\u4F86\u6EAB\u6696\u53C8\u8212\u670D\u3002"
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u73FE\u5728\u5230\u4E86\u9676\u62C9\u7D0D\u9B6F\uFF0C\u4F60\u597D\u55CE\uFF1F\u5728\u7DA0\u7DA0\u7684\u8056\u8DEF\u6613\u65AF\u5CF0\u4E0B\uFF0C\u6247\u5B50\u5F62\u72C0\u7684\u65C5\u4EBA\u8549\u548C\u6D77\u5CAC\u4E0A\u7684\u767D\u8272\u71C8\u5854\uFF0C\u6B63\u6EAB\u67D4\u5730\u966A\u8457\u7368\u6728\u821F\u3002"
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6700\u8FD1\u597D\u55CE\uFF1F\u6211\u5011\u5728\u5B89\u5854\u90A3\u90A3\u5229\u4F5B\uFF01\u5C71\u9802\u4E0A\u6709\u5EA7\u9577\u4E86\u56DB\u500B\u5C0F\u5C16\u5854\u7684\u77F3\u9020\u5973\u738B\u5BAE\uFF0C\u5F80\u4E0B\u770B\u4FBF\u662F\u5C71\u5761\u4E0A\u4E00\u5C64\u758A\u4E00\u5C64\u7684\u78DA\u982D\u5C0F\u5C4B\uFF0C\u4EE5\u53CA\u963F\u8AFE\u897F\u6E56\u65C1\u7684\u85CD\u82B1\u6979\u6A39\u3002"
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u73FE\u5728\u5230\u5C1A\u5409\u5DF4\u4E86\uFF0C\u4F60\u597D\u55CE\uFF01\u6211\u5011\u98DB\u8D8A\u6728\u88FD\u55AE\u6845\u5E06\u8239\uFF0C\u7D93\u904E\u5947\u8E5F\u4E4B\u5C4B\u5BEC\u655E\u7684\u967D\u53F0\uFF0C\u4EE5\u53CA\u77F3\u982D\u57CE\u7531\u73CA\u745A\u77F3\u5EFA\u6210\u7684\u53E4\u5821\u3002"
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF0C\u9019\u88E1\u662F\u5948\u6D1B\u6BD4\uFF01\u5728\u5948\u6D1B\u6BD4\u570B\u5BB6\u516C\u5712\u7684\u5927\u8349\u539F\u4E0A\uFF0C\u5169\u96BB\u9577\u9838\u9E7F\u6B63\u8EB2\u5728\u91D1\u5408\u6B61\u6A39\u4E0B\u4E58\u6DBC\uFF0C\u8EAB\u5F8C\u5C31\u662F\u8D64\u9676\u8272\u7684\u80AF\u4E9E\u570B\u969B\u6703\u8B70\u4E2D\u5FC3\u9AD8\u5854\u548C\u57CE\u5E02\u5929\u969B\u7DDA\u3002"
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5DF4\u683C\u9054\u6C99\u6F20\u4E0A\u7A7A\u842C\u91CC\u7121\u96F2\uFF01\u6211\u5011\u98DB\u8D8A\u4E86\u71C8\u706B\u901A\u660E\u7684\u963F\u723E\u57FA\u4EC0\u62C9\uFF0C\u9019\u88E1\u53EF\u4EE5\u770B\u5230\u78DA\u9020\u62F1\u9580\u548C\u9AD8\u8073\u7684\u9418\u6A13\uFF0C\u9084\u6709\u68D5\u6ADA\u82B1\u5712\u548C\u6A6B\u8DE8\u5E95\u683C\u91CC\u65AF\u6CB3\u7684\u660E\u4EAE\u6A4B\u6881\u3002"
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u9813\u6CB3\u7554\u7F85\u65AF\u6258\u592B\uFF0C\u9813\u6CB3\u5824\u5CB8\u4ECA\u665A\u4E0B\u96EA\u4E86\uFF01\u9AD8\u8073\u7684\u6C83\u7F85\u5E0C\u6D1B\u592B\u65AF\u57FA\u5927\u6A4B\u65C1\u6709\u4E00\u5EA7\u767D\u8272\u8239\u5F62\u6CB3\u904B\u7AD9\uFF0C\u5C31\u9023\u99B4\u9E7F\u4E5F\u5FCD\u4E0D\u4F4F\u591A\u770B\u5169\u773C\uFF01"
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u767D\u96EA\u769A\u769A\u7684\u83AB\u65AF\u79D1\uFF01\u6176\u795D\u904E\u7BC0\u7684\u91D1\u8272\u62F1\u9580\u71C8\u5149\u9583\u720D\uFF0C\u896F\u6258\u51FA\u83AB\u65AF\u79D1\u5927\u5287\u9662\u71A0\u71A0\u751F\u8F1D\u7684\u5713\u67F1\uFF0C\u5F77\u5F7F\u80FD\u807D\u898B\u300A\u80E1\u6843\u9257\u300B\u82AD\u857E\u821E\u5287\u7684\u97F3\u6A02\u5728\u51AC\u591C\u4E2D\u98C4\u63DA\u3002"
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF0C\u9019\u88E1\u662F\u767D\u96EA\u769A\u769A\u7684\u8056\u5F7C\u5F97\u5821\uFF01\u5728\u51B0\u51CD\u7684\u683C\u91CC\u535A\u8036\u591A\u592B\u904B\u6CB3\u4E0A\uFF0C\u9280\u884C\u6A4B\u7684\u56DB\u96BB\u91D1\u7FFC\u7345\u9DF2\u5B88\u8B77\u8457\u9EC3\u8272\u7684\u6307\u5238\u9280\u884C\uFF0C\u9023\u99B4\u9E7F\u90FD\u5C0D\u7260\u5011\u7684\u7FC5\u8180\u8B9A\u5606\u4E0D\u5DF2\uFF01"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u56DE\u5230\u5317\u6975\u5708\u6EAB\u99A8\u7684\u5BB6\u5566\uFF01\u7DA0\u8272\u5317\u6975\u5149\u5728\u6EFF\u662F\u767D\u96EA\u7684\u62C9\u666E\u862D\u68EE\u6797\u4E0A\u7A7A\u9583\u8000\uFF0C\u99B4\u9E7F\u9054\u820D\u5E36\u8457\u6211\u5011\u98DB\u5440\u98DB\uFF0C\u98DB\u904E\u7F85\u74E6\u6D85\u7C73\u8056\u8A95\u8001\u4EBA\u6751\u5EE3\u5834\u5C16\u5C16\u7684\u5713\u9310\u5F62\u6728\u5C4B\u9802\u3001\u6EAB\u6696\u7684\u5C0F\u6728\u5C4B\u548C\u4EAE\u6676\u6676\u7684\u71C8\u67F1\u3002"
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u8D6B\u723E\u8F9B\u57FA\u5357\u6E2F\u5230\u8655\u90FD\u662F\u904E\u7BC0\u7684\u6B61\u6A02\u6C23\u6C1B\uFF01\u5E02\u96C6\u5EE3\u5834\u4EAE\u6676\u6676\u7684\u5C0F\u6524\u4F4D\u3001\u639B\u6EFF\u7BC0\u6176\u88DD\u98FE\u7684\u96F2\u6749\u6A39\uFF0C\u7D50\u51B0\u6D77\u7063\u65C1\u7684\u6469\u5929\u8F2A\u548C\u505C\u6CCA\u7684\u9EC3\u8272\u82AC\u862D\u7834\u51B0\u8239\u9EDE\u8D77\u4E86\u71C8\uFF0C\u5168\u90FD\u9583\u9583\u767C\u4EAE\u3002"
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u5854\u723E\u5716\u4E86\uFF0C\u5E02\u653F\u5EF3\u5EE3\u5834\u7A4D\u6EFF\u4E86\u767D\u96EA\uFF0C\u9019\u662F\u500B\u6EAB\u99A8\u7684\u51AC\u591C\uFF01\u9BAD\u9B5A\u7C89\u8272\u7684\u5E02\u653F\u5EF3\u548C\u9418\u6A13\u6563\u767C\u8457\u6696\u6D0B\u6D0B\u7684\u5149\uFF0C\u7167\u8457\u8001\u57CE\u5340\u6728\u88FD\u7684\u7BC0\u6176\u5E02\u96C6\u5E33\u7BF7\uFF0C\u9EDE\u4EAE\u4E86\u6176\u795D\u904E\u7BC0\u7684\u96F2\u6749\u6A39\u3002"
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u91CC\u52A0\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u5E02\u653F\u5EF3\u5EE3\u5834\u5C31\u50CF\u662F\u7BC0\u6176\u6545\u4E8B\u66F8\u4E2D\u7684\u5834\u666F\uFF0C\u9ED1\u982D\u5BAE\u90A3\u6A13\u68AF\u5F62\u72C0\u7684\u8D64\u9676\u8272\u5C71\u7246\u5728\u96EA\u4E2D\u4EAE\u8D77\u71C8\u5149\uFF0C\u65C1\u908A\u6709\u4E00\u68F5\u96F2\u6749\u6A39\uFF0C\u6A39\u4E0A\u6EFF\u6EFF\u90FD\u662F\u7BC0\u6176\u88DD\u98FE\u3002"
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u5C3C\u66FC\u6CB3\u548C\u5167\u91CC\u65AF\u6CB3\u76F8\u9047\u7684\u89D2\u843D\uFF0C\u53EF\u4EE5\u770B\u5230\u8003\u7D0D\u65AF\u57CE\u5821\u5713\u5713\u7684\u7D05\u78DA\u5C0F\u8981\u585E\uFF0C\u9084\u6709\u6234\u8457\u767D\u96EA\u5E3D\u5B50\u7684\u820A\u57CE\u5340\u5C71\u7246\uFF0C\u5728\u7ACB\u9676\u5B9B\u7684\u51AC\u591C\u4E2D\uFF0C\u5C31\u50CF\u6EAB\u6696\u7684\u6B98\u7070\u4E00\u6A23\u767C\u8457\u5149\uFF01"
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u7D50\u51B0\u7684\u7D22\u65E5\u6CB3\u4E0A\u65B9\uFF0C\u9AD8\u9AD8\u7AD9\u8457\u91D1\u9EC3\u8272\u65B0\u53E4\u5178\u98A8\u683C\u7684\u54E5\u9EA5\u5229\u5BAE\u548C\u9418\u6A13\uFF0C\u660E\u4EAE\u7167\u8000\u8457\u54E5\u9EA5\u5229\u6EFF\u662F\u767D\u96EA\u7684\u516C\u5712\u9732\u53F0\uFF0C\u4EE5\u53CA\u6CB3\u4E0A\u50CF\u5F69\u8679\u822C\u7684\u62F1\u6A4B\u3002"
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6556\u5FB7\u85A9\u9019\u88E1\u662F\u51AC\u5929\uFF0C\u4F60\u597D\u55CE\uFF1F\u6211\u5011\u6084\u6084\u98DB\u904E\u5287\u9662\u5EE3\u5834\u4E0A\u7A7A\uFF0C\u6B4C\u5287\u9662\u90A3\u5F4E\u5F4E\u7684\u62F1\u9580\u548C\u7DA0\u8272\u9285\u88FD\u5713\u9802\uFF0C\u90FD\u8F15\u8F15\u84CB\u4E0A\u4E00\u5C64\u4EAE\u6676\u6676\u7684\u767D\u96EA\u3002"
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u514B\u76E7\u65E5-\u7D0D\u6CE2\u5361\u73FE\u5728\u4E00\u7247\u9280\u767D\uFF01\u98DB\u8D8A\u585E\u5854\u5716\u4E9E\u5C71\u6642\uFF0C\u6211\u90FD\u5FCD\u4E0D\u4F4F\u8981\u628A\u570D\u5DFE\u62C9\u7DCA\u3002\u5728\u806F\u5408\u5EE3\u5834\uFF0C\u8056\u5F4C\u984D\u723E\u6559\u5802\u7684\u9AD8\u8073\u5C16\u5854\u6B63\u5C0D\u8457\u6211\u5011\u7684\u96EA\u6A47\uFF01"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5E03\u52A0\u52D2\u65AF\u7279\u7684\u51AC\u591C\u597D\u71B1\u9B27\uFF01\u6211\u5011\u7E5E\u8457\u7F85\u99AC\u5C3C\u4E9E\u96C5\u5178\u5A1C\u795E\u5EDF\u7684\u5713\u9802\u548C\u9AD8\u8073\u7684\u67F1\u5B50\u98DB\u884C\uFF0C\u6B23\u8CDE\u96EA\u4E2D\u7684\u82B1\u5712\uFF0C\u7136\u5F8C\u6CBF\u8457\u52DD\u5229\u5927\u9053\u5FEB\u901F\u524D\u9032\u3002"
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u96EA\u82B1\u7D1B\u98DB\u7684\u7D22\u83F2\u4E9E\uFF0C\u4F60\u597D\u55CE\uFF1F\u6211\u5011\u98DB\u904E\u4E86\u4F0A\u51E1\u74E6\u4F50\u592B\u570B\u5BB6\u5287\u9662\u548C\u57CE\u5E02\u82B1\u5712\u5674\u6CC9\uFF0C\u9060\u65B9\u5247\u662F\u9AD8\u8073\u7684\u7DAD\u6258\u6C99\u5C71\u3002"
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u585E\u85A9\u6D1B\u5C3C\u57FA\uFF01\u6211\u5011\u6CBF\u8457\u6D77\u6FF1\u6B65\u9053\u98DB\u904E\u53E4\u8001\u7684\u77F3\u9020\u767D\u5854\uFF0C\u770B\u5230\u6D77\u7063\u4E0A\u6709\u8258\u6728\u8239\u639B\u6EFF\u4E86\u904E\u7BC0\u7684\u71C8\u98FE\u3002\u6211\u559C\u6B61\u5E0C\u81D8\u50B3\u7D71\uFF01"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u5169\u5927\u6D32\u7684\u4EA4\u6703\u8655\uFF0C\u4F0A\u65AF\u5766\u5821\uFF01\u6211\u5011\u98DB\u8D8A\u535A\u65AF\u666E\u9B6F\u65AF\u6D77\u5CFD\uFF0C\u8DEF\u904E\u52A0\u62C9\u9054\u77F3\u5854\u7684\u5713\u9310\u5F62\u77F3\u9802\u3001\u5CF6\u4E0A\u7684\u5C11\u5973\u5854\u3001\u7D93\u5178\u7684\u7DA0\u767D\u76F8\u9593\u6E21\u8F2A\uFF0C\u4EE5\u53CA\u71C8\u706B\u901A\u660E\u7684\u6A4B\u6A11\u3002"
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u5FB7\u59C6\u96F7\uFF0C\u4EE5\u524D\u53EB\u505A\u7C73\u62C9\uFF0C\u5C0D\u6211\u4F86\u8AAA\u662F\u975E\u5E38\u7279\u5225\u7684\u4E00\u7AD9\uFF01\u8056\u5C3C\u53E4\u62C9\u5C31\u662F\u5728\u9019\u88E1\u958B\u59CB\u6084\u6084\u9001\u79AE\u7269\uFF0C\u9010\u6F38\u6210\u70BA\u50B3\u8AAA\u3002\u6211\u5411\u53E4\u8001\u7684\u77F3\u9020\u5287\u5834\u548C\u5CA9\u5893\u81F4\u4E0A\u656C\u610F\uFF01"
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u8C9D\u9B6F\u7279\u7684\u51AC\u5929\u592A\u4E0D\u53EF\u601D\u8B70\u4E86\uFF01\u8D8A\u904E\u9ECE\u5DF4\u5AE9\u7684\u767D\u96EA\u5C71\u5CF0\u5F8C\uFF0C\u6211\u5011\u4F86\u5230\u4E86\u5DF4\u52D2\u8C9D\u514B\uFF0C\u90A3\u88E1\u6709\u516D\u6839\u9AD8\u9AD8\u7684\u7F85\u99AC\u77F3\u67F1\u548C\u5DF4\u514B\u65AF\u795E\u5EDF\uFF0C\u4FEF\u77B0\u8457\u4E0B\u65B9\u84CB\u8457\u539A\u539A\u767D\u96EA\u7684\u5C4B\u9802\u3002"
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u5927\u99AC\u58EB\u9769\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u9019\u88E1\u6709\u9ED1\u767D\u689D\u7D0B\u7684\u50B3\u7D71\u77F3\u5EAD\u9662\u548C\u516B\u89D2\u5F62\u5674\u6CC9\uFF0C\u98C4\u51FA\u751C\u751C\u7684\u6A59\u9999\uFF0C\u5F8C\u65B9\u7684\u5361\u677E\u5C71\u4E0A\u5BB6\u5BB6\u6236\u6236\u4EAE\u8D77\u8A31\u591A\u6696\u6D0B\u6D0B\u7684\u71C8\u5149\u3002"
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u898B\u5230\u4E86\u767D\u77F3\u982D\u780C\u6210\u7684\u8499\u8482\u83F2\u5967\u91CC\u98A8\u8ECA\uFF0C\u9084\u6709\u5E73\u5B89\u5C45\u6240\u7684\u7D05\u5C4B\u9802\u5C0F\u5C4B\u3002\u5F9E\u9019\u88E1\u5F80\u5C71\u8C37\u671B\u53BB\uFF0C\u57CE\u5821\u7684\u53E4\u8001\u91D1\u8272\u77F3\u7070\u5CA9\u57CE\u7246\u548C\u65B9\u5F62\u5854\u6A13\u5728\u9ED1\u591C\u88E1\u9583\u9583\u767C\u4EAE\uFF01"
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4E9E\u6B77\u5C71\u5927\u6771\u6E2F\u7684\u666F\u8272\u771F\u7F8E\uFF01\u5728\u8F15\u8F15\u6416\u66F3\u7684\u6728\u88FD\u6F01\u8239\u5F8C\u65B9\uFF0C\u84CB\u7279\u8C9D\u57CE\u5821\u91D1\u8272\u7684\u77F3\u7246\u5728\u6D77\u5CAC\u4E0A\u9583\u9583\u767C\u5149\u3002"
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5F9E\u9AD8\u7A7A\u5C31\u80FD\u807D\u898B\u7DAD\u591A\u5229\u4E9E\u7011\u5E03\u7684\u5486\u54EE\u8072\uFF01\u5728\u71C8\u706B\u901A\u660E\u7684\u7DAD\u591A\u5229\u4E9E\u7011\u5E03\u5927\u6A4B\u65C1\uFF0C\u4E00\u9053\u767C\u5149\u7684\u6708\u8679\u6A6B\u8DE8\u9019\u96F7\u9706\u822C\u8F5F\u8F5F\u4F5C\u97FF\u7684\u6C34\u9727\u3002"
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u7D04\u7FF0\u5C3C\u65AF\u5821\u8DDF\u4F60\u554F\u597D\uFF01\u96EA\u6A47\u7D93\u904E\u4E86\u7D0D\u723E\u905C\u66FC\u5FB7\u62C9\u6A4B\u7684\u96D9\u659C\u5F35\u6A4B\u5854\uFF0C\u53EF\u4EE5\u770B\u5230\u660E\u4EAE\u7684\u57CE\u5E02\u5929\u969B\u7DDA\uFF0C\u5E02\u5340\u8857\u9053\u5169\u65C1\u7DA0\u6A39\u6210\u852D\u3002"
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5728\u958B\u666E\u6566\u8DDF\u4F60\u554F\u597D\uFF01\u684C\u5C71\u5728\u590F\u65E5\u661F\u7A7A\u4E0B\u5DCD\u7136\u8073\u7ACB\uFF0C\u5C71\u9802\u4E00\u7247\u5E73\u5766\uFF0C\u896F\u6258\u51FA\u71B1\u9B27\u6E2F\u53E3\u908A\u7D05\u8272\u7684\u7DAD\u591A\u5229\u4E9E\u9418\u6A13\u3001\u71C8\u706B\u901A\u660E\u7684\u6469\u5929\u8F2A\u53CA\u8239\u96BB\u3002"
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9B6F\u5B89\u9054\u7684\u6CBF\u6D77\u7A7A\u6C23\u597D\u6EAB\u6696\uFF01\u5F9E\u8056\u7C73\u683C\u723E\u5821\u7684\u767D\u8272\u57CE\u7246\u4E0A\uFF0C\u53EF\u4EE5\u770B\u5230\u68D5\u6ADA\u6A39\u6797\u7ACB\u7684\u6D77\u6FF1\u5927\u9053\uFF0C\u4E00\u8DEF\u6CBF\u8457\u9B6F\u5B89\u9054\u7063\u873F\u8712\u800C\u53BB\u3002"
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5728\u62C9\u54E5\u65AF\uFF0C\u4F73\u7BC0\u5FEB\u6A02\uFF01\u6211\u5011\u7684\u96EA\u6A47\u6ED1\u904E\u8207\u4F0A\u79D1\u4F0A\u548C\u840A\u57FA\u9019\u5EA7\u6A4B\u9023\u63A5\u7684\u91D1\u8272\u92FC\u7D22\uFF0C\u98DB\u5411\u7DAD\u591A\u5229\u4E9E\u5CF6\u7480\u74A8\u7684\u5929\u969B\u7DDA\uFF0C\u7BC0\u6176\u7684\u71B1\u9B27\u6C23\u6C1B\u7030\u6F2B\u5728\u7A7A\u6C23\u4E2D\u3002"
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5F9E\u6D41\u7DDA\u578B\u7684\u767D\u8272 H \u5F62\u963F\u5E03\u52A0\u57CE\u9580\u982D\u4E0A\u98DB\u904E\u53BB\u5566\uFF01\u5343\u79A7\u516C\u5712\u7684\u767C\u5149\u5674\u6CC9\u5674\u51FA\u9583\u4EAE\u6C34\u73E0\uFF0C\u963F\u7D22\u5CA9\u90A3\u5EA7\u5DE8\u5927\u7684\u82B1\u5D17\u5CA9\u7A79\u9802\u4E5F\u8E2E\u8D77\u8173\u5C16\u60F3\u6478\u6478\u661F\u7A7A\u5462\u3002"
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u7A81\u5C3C\u65AF\u4E86\uFF0C\u4F60\u597D\u55CE\uFF01\u5728\u897F\u8FEA\u5E03\u85A9\u4F0A\u5FB7\u7684\u9AD8\u8655\uFF0C\u6709\u8457\u4EAE\u85CD\u8272\u967D\u53F0\u7684\u6F54\u767D\u623F\u5C4B\u4FEF\u77B0\u8457\u7A81\u5C3C\u65AF\u7063\u3002\u6211\u5F88\u559C\u6B61\u90A3\u4E9B\u85CD\u8272\u7684\u9580\uFF01"
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\uFF0C\u6211\u5011\u5230\u4E86\u6208\u4F50\u5CF6\uFF01\u6211\u5011\u98DB\u8D8A\u5C71\u9802\u4E0A\u9583\u8000\u8457\u871C\u91D1\u8272\u5149\u8292\u7684\u5947\u5854\u4EE3\u62C9\uFF0C\u770B\u8457\u68AF\u7530\u4E00\u8DEF\u5411\u4E0B\u671D\u5730\u4E2D\u6D77\u5EF6\u4F38\u3002"
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F86\u81EA\u5DF4\u52D2\u83AB\u7684\u554F\u5019\uFF01\u6211\u5011\u7E5E\u904E\u5DCD\u5CE8\u7684\u4F69\u840A\u683C\u91CC\u8AFE\u5C71\u5D16\uFF0C\u5411\u68D5\u6ADA\u6A39\u6797\u7ACB\u7684\u6E2F\u53E3\u88E1\u6416\u66F3\u7684\u6F01\u8239\u63EE\u624B\u81F4\u610F\u2014\u2014\u99B4\u9E7F\u5011\u8D85\u559C\u6B61\u897F\u897F\u91CC\u6EAB\u6696\u7684\u6D77\u98A8\uFF01"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u8607\u9023\u591A\u7684\u61F8\u5D16\u4E0A\u98C4\u4F86\u9663\u9663\u65B0\u9BAE\u6AB8\u6AAC\u7684\u9999\u6C23\uFF01\u5728\u5927\u6E2F\u7684\u5C0F\u6D77\u7063\uFF0C\u7C89\u5F69\u8272\u7684\u623F\u5C4B\u548C\u6F01\u8239\u6B61\u8FCE\u6211\u5011\u7684\u5230\u4F86\u3002"
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F86\u81EA\u7F85\u99AC\u7684\u8056\u8A95\u795D\u798F\uFF01\u6211\u5011\u525B\u5F9E\u9583\u8000\u7684\u661F\u661F\u71C8\u4E32\u548C\u6EAB\u99A8\u7684\u77F3\u677F\u5C0F\u5DF7\u4E0A\u7A7A\u6ED1\u904E\uFF0C\u6A13\u4E0B\u5C0F\u9910\u9928\u98C4\u4E0A\u4F86\u7684\u9663\u9663\u9999\u6C23\u5DEE\u9EDE\u8B93\u6574\u67B6\u96EA\u6A47\u90FD\u5206\u4E86\u5FC3\uFF01"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6CBF\u8457\u65AF\u666E\u5229\u7279\u68D5\u6ADA\u6A39\u6797\u7ACB\u7684\u91CC\u74E6\u6B65\u9053\uFF0C\u6703\u770B\u5230\u6234\u514B\u91CC\u5148\u5BAE\u53E4\u8001\u7684\u767D\u8272\u77F3\u7070\u5CA9\u62F1\u5ECA\u548C\u6E2F\u53E3\u7684\u6728\u8239\uFF0C\u5728\u5E73\u975C\u7684\u4E9E\u5F97\u91CC\u4E9E\u6D77\u4E0A\u5012\u6620\u51FA\u91D1\u8272\u5149\u8292\uFF01"
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u5730\u62C9\u90A3\u4E86\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u7BC0\u6176\u71C8\u98FE\u6CBF\u8457\u5730\u62C9\u90A3\u91D1\u5B57\u5854\u7684\u968E\u68AF\u873F\u8712\u800C\u4E0A\uFF0C\u65C1\u908A\u662F\u9EDE\u6EFF\u71C8\u706B\u7684\u6797\u852D\u5927\u9053\u548C\u84CB\u8457\u8584\u96EA\u7684\u9054\u4F0A\u8482\u5C71\u3002"
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u96EA\u82B1\u7D1B\u98DB\u7684\u8C9D\u723E\u683C\u52D2\uFF0C\u4F60\u597D\u55CE\uFF1F\u6211\u5011\u98DB\u904E\u4E86\u5361\u840A\u6885\u683C\u4E39\u57CE\u5821\u9EDE\u71C8\u7684\u5DF4\u6D1B\u514B\u9418\u6A13\u548C\u77F3\u9020\u57CE\u7246\uFF01\u5F80\u4E0B\u770B\u53BB\u662F\u85A9\u74E6\u6CB3\u7684\u6ED4\u6ED4\u6CB3\u6C34\uFF0C\u963F\u9054\u5927\u6A4B\u90A3\u6839\u7D30\u7D30\u9577\u9577\u7684\u5C16\u9802\u9583\u9583\u767C\u4EAE\u3002"
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F86\u81EA\u76E7\u5E03\u723E\u96C5\u90A3\u7684\u7BC0\u65E5\u554F\u5019\uFF01\u767D\u96EA\u8F15\u8F15\u8986\u84CB\u5728\u9F8D\u6A4B\u4E0A\u8457\u540D\u7684\u7DA0\u8272\u9285\u9F8D\u8EAB\u4E0A\uFF0C\u4E00\u65C1\u662F\u6EAB\u6696\u660E\u4EAE\u7684\u8857\u71C8\u8207\u820A\u57CE\u5340\u9583\u9583\u767C\u4EAE\u7684\u8056\u8A95\u6A39\u3002"
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u98DB\u8D8A\u585E\u514B\u4EC0\u767D\u5821\u7684\u535A\u91CC\u57CE\u5821\u7684\u6642\u5019\uFF0C\u99B4\u9E7F\u90FD\u5F88\u958B\u5FC3\uFF01\u5308\u7259\u5229\u7684\u591C\u665A\u771F\u51B7\uFF0C\u6D6A\u6F2B\u7684\u77F3\u9020\u62F1\u5ECA\u548C\u8D64\u9676\u5C4B\u9802\u5854\u6A13\uFF0C\u5728\u767D\u96EA\u8986\u84CB\u7684\u5E38\u7DA0\u690D\u7269\u4E4B\u9593\u5149\u8292\u9583\u720D\u3002"
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5728\u5E03\u62C9\u63D0\u65AF\u62C9\u74E6\u7684\u591A\u7459\u6CB3\u4E0A\u7A7A\u7FF1\u7FD4\uFF01\u767D\u96EA\u769A\u769A\u7684\u5C71\u4E18\u4E0A\uFF0C\u5E03\u62C9\u63D0\u65AF\u62C9\u74E6\u57CE\u5821\u56DB\u89D2\u5854\u6A13\u7C89\u5237\u6210\u767D\u8272\uFF0C\u9583\u9583\u767C\u5149\u3002\u65C1\u908A\u5C31\u662F\u65B0\u6A4B\u5145\u6EFF\u672A\u4F86\u611F\u7684\u5E7D\u6D6E\u5854\u3002"
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6F02\u4EAE\u7684\u767E\u5854\u4E4B\u57CE\u5E03\u62C9\u683C\uFF0C\u5230\u8655\u90FD\u9583\u8000\u8457\u904E\u7BC0\u7684\u71C8\u5149\uFF01\u5FA9\u53E4\u7684\u91D1\u8272\u8857\u71C8\u7167\u4EAE\u67E5\u7406\u5927\u6A4B\u7684\u7802\u5CA9\u62F1\u9580\uFF0C\u54E5\u5FB7\u5F0F\u820A\u57CE\u5340\u6A4B\u5854\u6A6B\u8DE8\u904E\u51B0\u51B7\u7684\u4F0F\u723E\u5854\u74E6\u6CB3\u3002"
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u770B\uFF0C\u591C\u7A7A\u4E2D\u53C8\u51FA\u73FE\u4E86\u4E00\u8258\u98DB\u789F\uFF01\u5361\u6258\u7DAD\u8332\u8457\u540D\u7684\u50BE\u659C\u5F0F\u65AF\u6CE2\u5FB7\u514B\u9AD4\u80B2\u9928\u9583\u8000\u8457\u91D1\u8272\u3001\u85CD\u7DA0\u8272\u548C\u7D2B\u7F85\u862D\u8272\uFF0C\u8207\u6587\u5316\u5340\u8986\u84CB\u8457\u767D\u96EA\u7684\u5EE3\u5834\u76F8\u6620\u6210\u8DA3\u3002"
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u85A9\u723E\u8332\u5821\u7684\u5E73\u5B89\u591C\uFF0C\u5230\u8655\u767D\u96EA\u98C4\u98C4\uFF01\u5728\u85A9\u723E\u5BDF\u8D6B\u6CB3\u7554\uFF0C\u4E00\u6392\u7C89\u7C89\u5AE9\u5AE9\u7684\u623F\u5B50\u9AD8\u9AD8\u5730\u6392\u6392\u7AD9\uFF0C\u85A9\u723E\u8332\u5821\u8981\u585E\u7684\u767D\u7246\u5728\u963F\u723E\u5351\u65AF\u5C71\u5CF0\u7684\u966A\u4F34\u4E0B\uFF0C\u9583\u8000\u8457\u6EAB\u6696\u7684\u5149\u8292\u3002"
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u7409\u68EE\u7684\u7A7A\u6C23\u597D\u6E05\u65B0\uFF0C\u4E0D\u6127\u662F\u745E\u58EB\uFF01\u6211\u5011\u98DB\u8D8A\u7F85\u4F0A\u65AF\u6CB3\u4E0A\u7684\u6728\u88FD\u5361\u8C9D\u723E\u6A4B\u548C\u516B\u89D2\u6C34\u5854\uFF0C\u8655\u8655\u71C8\u706B\u901A\u660E\uFF0C\u9060\u65B9\u5247\u662F\u767D\u96EA\u9744\u9744\u7684\u76AE\u62C9\u5716\u65AF\u5C71\u3002"
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u7D10\u502B\u5821\u7684\u96EA\u5730\u88E1\u7030\u6F2B\u8457\u8591\u9905\u7684\u9999\u6599\u5473\uFF01\u6211\u5011\u98DB\u8D8A\u5E1D\u570B\u57CE\u5821\uFF0C\u76F4\u9054\u8056\u8A95\u5E02\u96C6\u7D05\u767D\u76F8\u9593\u7684\u6524\u4F4D\uFF0C\u5DEE\u9EDE\u5C31\u5FCD\u4E0D\u4F4F\u505C\u4E0B\u4F86\u5403\u9EDE\u5FC3\u4E86\uFF01"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5230\u67CF\u6797\u4E86\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u5728\u767D\u96EA\u769A\u769A\u7684\u5DF4\u9ECE\u5EE3\u5834\u4E0A\uFF0C\u6EAB\u6696\u7684\u6CDB\u5149\u71C8\u7167\u4EAE\u4E86\u5E03\u862D\u767B\u5821\u9580\u7684\u516D\u6839\u7802\u5CA9\u67F1\u548C\u7DA0\u8272\u56DB\u99AC\u6230\u8ECA\uFF0C\u4E00\u65C1\u908A\u7684\u83E9\u63D0\u6A39\u6EFF\u639B\u8457\u7BC0\u6176\u71C8\u98FE\u3002"
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4F60\u597D\u55CE\uFF0C\u6211\u5011\u5230\u4E86\u6613\u5317\u6CB3\u7554\u7684\u6F22\u5821\uFF01\u6613\u5317\u611B\u6A02\u5EF3\u7684\u6CE2\u6D6A\u5F62\u73BB\u7483\u9802\uFF0C\u4EE5\u53CA\u5009\u5EAB\u57CE\u7684\u7D05\u78DA\u5009\u5EAB\u904B\u6CB3\uFF0C\u5728\u5BD2\u51AC\u591C\u665A\u9583\u9583\u767C\u5149\u3002"
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u54E5\u672C\u54C8\u6839\uFF0C\u9019\u88E1\u7684\u8056\u8A95\u7BC0\u597D\u6EAB\u99A8\uFF01\u65B0\u6E2F\u904B\u6CB3\u5169\u65C1\uFF0C\u6797\u7ACB\u8457\u8272\u5F69\u7E7D\u7D1B\u7684 17 \u4E16\u7D00\u5C71\u7246\u806F\u6392\u5225\u5885\u548C\u7D93\u5178\u6728\u8239\uFF0C\u5230\u8655\u9EDE\u7DB4\u8457\u6EAB\u99A8\u7684\u71C8\u98FE\u3002"
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u525B\u63A0\u904E\u65AF\u5FB7\u54E5\u723E\u6469\u7D50\u51B0\u7684\u6C34\u9762\u4E0A\u7A7A\uFF01\u65AF\u5FB7\u54E5\u723E\u6469\u5E02\u653F\u5EF3\u7D05\u78DA\u5854\u9802\u7684\u91D1\u8272\u4E09\u738B\u51A0\u9583\u9583\u767C\u5149\uFF0C\u5149\u8292\u8D8A\u904E\u77F3\u6A4B\uFF0C\u7167\u5411\u8001\u57CE\u5340\u90A3\u6EAB\u6696\u7684\u5C71\u7246\u3002"
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u7279\u9686\u8D6B\u59C6\u4ECA\u665A\u7A4D\u96EA\u4E86\uFF01\u6211\u5011\u98DB\u8D8A\u8001\u57CE\u6A4B\u7684\u7D05\u8272\u6728\u62F1\uFF0C\u5728\u5C3C\u5FB7\u6CB3\u6CBF\u5CB8\u6B23\u8CDE\u5E03\u5442\u6839\u8272\u5F69\u7E7D\u7D1B\u7684\u9AD8\u8173\u78BC\u982D\u3002"
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u963F\u59C6\u65AF\u7279\u4E39\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u639B\u8457\u6F02\u4EAE\u71C8\u4E32\u7684\u78DA\u9020\u904B\u6CB3\u6A4B\u4E0A\uFF0C\u505C\u4E86\u4E00\u6574\u6392\u8173\u8E0F\u8ECA\uFF0C\u4E0B\u65B9\u6709\u72F9\u7A84\u7684\u968E\u68AF\u5F0F\u5C71\u7246\u623F\u5C4B\u548C\u4E00\u8258\u767C\u5149\u7684\u904B\u6CB3\u8239\uFF0C\u5728\u96EA\u6A47\u4E0B\u9583\u720D\u8457\u5149\u8292\u3002"
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5728\u5B89\u7279\u885B\u666E\u78B0\u5230\u4E86\u597D\u6EAB\u99A8\u7684\u5E02\u96C6\uFF01\u5927\u5E02\u5834\u5468\u908A\u77D7\u7ACB\u8457\u884C\u6703\u623F\u5C4B\u548C\u6559\u5802\u5C16\u5854\uFF0C\u6728\u88FD\u6524\u4F4D\u548C\u5DE8\u5927\u7684\u8056\u8A95\u6A39\u7167\u4EAE\u4E86\u5EE3\u5834\uFF0C\u5DEE\u9EDE\u5C31\u505C\u4E0B\u4F86\u5403\u9B06\u9905\u4E86\uFF01"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u665A\u5B89\uFF0C\u6211\u5011\u5230\u5DF4\u9ECE\u4E86\uFF01\u6211\u5011\u98DB\u904E\u585E\u7D0D\u6CB3\u7684\u77F3\u6A4B\uFF0C\u7A7F\u904E\u9AD8\u8073\u7684\u827E\u83F2\u723E\u9435\u5854\uFF0C\u805E\u5230\u5C4B\u9802\u98C4\u4F86\u7684\u6EAB\u6696\u7CD5\u9EDE\u9999\u6C23\u3002\u5225\u8DDF\u5C0F\u7CBE\u9748\u8AAA\u6211\u5077\u770B\u5594\uFF01"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u76E7\u68EE\u5821\u5E02\u7684\u5C71\u8C37\u50CF\u7AE5\u8A71\u6545\u4E8B\u4E00\u6A23\uFF01\u8C9D\u514B\u8981\u585E\u7684\u77F3\u62F1\u9580\u5728\u96EA\u767D\u61F8\u5D16\u4E0A\u9583\u9583\u767C\u4EAE\uFF0C\u4E0B\u65B9\u662F\u963F\u723E\u6FA4\u7279\u6CB3\u7554\u683C\u502B\u5FB7\u5340\u77F3\u677F\u5C4B\u9802\u7684\u5C0F\u623F\u5B50\u3002"
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u8499\u5730\u5361\u7F85\u4E86\uFF0C\u8DDF\u4F60\u8AAA\u8072\u665A\u5B89\uFF01\u6211\u5011\u98DB\u904E\u9AD8\u8073\u5CA9\u58C1\u4E0A\u7684\u53E4\u8001\u5BAE\u6BBF\uFF0C\u6578\u8457\u8D6B\u5EAB\u52D2\u6E2F\u4E2D\u6578\u5341\u8258\u8D77\u4F0F\u7684\u767D\u8272\u8239\u96BB\u3002\u9023\u4E00\u6839\u51B0\u67F1\u90FD\u6C92\u770B\u5230\uFF01"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9019\u88E1\u662F\u767D\u96EA\u769A\u769A\u7684\u5E87\u91CC\u725B\u65AF\u5C71\u9AD8\u8655\uFF0C\u6069\u574E\u666E\uFF01\u6211\u5011\u98DB\u8D8A\u77F3\u677F\u5C0F\u5C4B\u548C\u4E00\u5EA7\u6A6B\u8DE8\u6CB3\u6D41\u7684\u53E4\u8001\u62F1\u6A4B\uFF0C\u99B4\u9E7F\u5011\u5F88\u559C\u6B61\u9019\u88E1\u6E05\u65B0\u7684\u5C71\u9593\u7A7A\u6C23\u3002"
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u5DF4\u585E\u9686\u7D0D\uFF0C\u4F73\u7BC0\u5FEB\u6A02\uFF01\u5F9E\u594E\u723E\u516C\u5712\u8272\u5F69\u7E7D\u7D1B\u7684\u99AC\u8CFD\u514B\u78C1\u78DA\u9732\u53F0\u671B\u53BB\uFF0C\u8056\u5BB6\u5802\u9AD8\u8073\u7684\u91D1\u8272\u5C16\u5854\u5728\u671D\u5411\u5927\u6D77\u7684\u65B9\u5411\u9583\u8000\u8457\u5149\u8292\u3002\u9019\u666F\u8272\u771F\u7F8E\uFF01"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u99AC\u5FB7\u91CC\u5165\u591C\u5F8C\uFF0C\u9E97\u6C60\u516C\u5712\u53EF\u4E0D\u662F\u666E\u901A\u7684\u7F8E\uFF01\u6C34\u6676\u5BAE\u7684\u5927\u578B\u73BB\u7483\u5EFA\u7BC9\u5C31\u50CF\u4E00\u76DE\u5DE8\u5927\u91D1\u8272\u71C8\u7C60\uFF0C\u5012\u6620\u5728\u96EA\u6A47\u4E0B\u65B9\u7684\u6C60\u5858\u4E2D\u3002"
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u6EAB\u6696\u7684\u585E\u7DAD\u4E9E\uFF0C\u8DDF\u4F60\u9053\u8072\u665A\u5B89\uFF01\u6211\u5011\u5728\u897F\u73ED\u7259\u5EE3\u5834\u4E0A\u7A7A\u76E4\u65CB\uFF0C\u4FEF\u77B0\u5BEC\u95CA\u7684\u78DA\u780C\u62F1\u5ECA\u548C\u9676\u74F7\u5929\u6A4B\u3002\u9019\u88E1\u4E00\u7247\u96EA\u82B1\u90FD\u6C92\u770B\u5230\uFF01"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u665A\u7684\u7D22\u7DAD\u62C9\u4E0D\u6127\u662F\u300C\u98A8\u57CE\u300D\uFF0C\u5927\u897F\u6D0B\u7684\u5F37\u98A8\u8B93\u964D\u843D\u8B8A\u5F97\u597D\u523A\u6FC0\uFF01\u5728\u96EA\u6A47\u6ED1\u904E\u7684\u4E0B\u65B9\uFF0C\u91D1\u8272\u7684\u65AF\u5361\u62C9\u675C\u6E2F\u6B63\u9583\u9583\u767C\u5149\uFF0C\u6E2F\u7063\u65C1\u4E00\u6392\u6392\u4EAE\u85CD\u8272\u7684\u6728\u8239\u6B63\u4F9D\u504E\u5728\u4E00\u8D77\u4F11\u606F\u3002"
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u57FA\u6CD5\u6492\u54C8\u62C9\u6C99\u6F20\uFF0C\u982D\u4E0A\u662F\u71E6\u721B\u661F\u7A7A\uFF01\u6211\u5011\u98DB\u904E\u6C99\u4E18\u65C1\u5BE7\u975C\u7684\u7DA0\u6D32\u6C34\u6C60\uFF0C\u56DB\u5468\u570D\u7E5E\u8457\u5F69\u7E6A\u7802\u5CA9\u5EAD\u9662\u548C\u6930\u68D7\u6A39\u3002"
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5EAB\u675C\u53E4\uFF0C\u9019\u662F\u500B\u6EAB\u6696\u7684\u85A9\u8D6B\u52D2\u4E4B\u591C\uFF01\u756B\u8457\u5E03\u5409\u7D0D\u6CD5\u7D22\u5E7E\u4F55\u5716\u6848\u7684\u571F\u9020\u5EAD\u9662\u5C0F\u623F\u5B50\uFF0C\u9084\u6709\u6A39\u5E79\u7C97\u7C97\u58EF\u58EF\u7684\u53E4\u8001\u7334\u9EB5\u5305\u6A39\uFF0C\u6CBF\u8457\u639B\u6EFF\u5C0F\u71C8\u7C60\u7684\u7D05\u571F\u5927\u9053\u6392\u6392\u7AD9\uFF0C\u6563\u767C\u51FA\u6696\u6D0B\u6D0B\u7684\u5149\u8292\u3002"
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u963F\u514B\u62C9\uFF0C\u4F73\u7BC0\u5FEB\u6A02\uFF01\u5728\u9ED1\u661F\u5EE3\u5834\uFF0C\u90A3\u9053\u5F4E\u5F4E\u7684\u767D\u8272\u5F27\u7DDA\u7368\u7ACB\u62F1\u9580\u88AB\u91D1\u8272\u7684\u71C8\u5149\u7167\u5F97\u9583\u9583\u767C\u4EAE\uFF0C\u65C1\u908A\u9084\u6709\u4E00\u6574\u6392\u9AD8\u9AD8\u7684\u6930\u5B50\u6A39\u5927\u9053\u548C\u8272\u5F69\u7E7D\u7D1B\u7684\u5C0F\u6F01\u8239\u3002"
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u8FEA\u6C83\u6EAB\u6696\u7684\u5FAE\u98A8\u4E2D\u98C4\u8457\u751C\u751C\u7684\u53EF\u53EF\u5473\uFF01\u6211\u5011\u98DB\u904E\u7FE0\u7DA0\u5C71\u4E18\u4E0B\u639B\u6EFF\u7BC0\u6176\u71C8\u98FE\u7684\u8D64\u9676\u967D\u53F0\u3001\u53EF\u53EF\u6A39\u6797\uFF0C\u4EE5\u53CA\u9AD8\u5927\u7684\u68D5\u6ADA\u6A39\u3002"
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u6B21\u98DB\u8D8A\u4E86\u7DA0\u610F\u76CE\u7136\u7684\u90A6\u5C71\u8108\uFF0C\u524D\u5F80\u90A6\u52A0\uFF01\u6211\u5011\u770B\u5230\u5713\u5F62\u7684\u8305\u8349\u5E15\u62C9\u74E6\u5C0F\u5C4B\u3001\u6EAB\u6696\u7684\u78DA\u9020\u967D\u53F0\uFF0C\u9084\u6709\u6A6B\u8DE8\u55AC\u723E\u6CB3\u7684\u62F1\u6A4B\u3002"
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u7345\u5B50\u5C71\u5171\u548C\u570B\u7684\u535A\u57CE\uFF0C\u71B1\u5E36\u591C\u5F88\u6696\u548C\uFF01\u7C89\u5F69\u8272\u7684\u57CE\u93AE\u9418\u6A13\uFF0C\u9084\u6709\u68D5\u6ADA\u5927\u9053\u4E0A\u6CBF\u8DEF\u9EDE\u71C8\u7684\u5E97\u9762\u9A0E\u6A13\uFF0C\u90FD\u5728\u71B1\u60C5\u6B61\u8FCE\u6211\u5011\u5230\u4F86\u3002"
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u5E7E\u5167\u4E9E\u5BCC\u5854\u8CC8\u9686\u9AD8\u5730\u7684\u62C9\u8C9D\uFF01\u6211\u5011\u98DB\u904E\u5713\u5F62\u8305\u8349\u5C4B\uFF0C\u71C8\u7C60\u7167\u4EAE\u4E86\u7802\u5CA9\u5CED\u58C1\u548C\u5954\u9A30\u7684\u7011\u5E03\u3002"
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u9054\u5361\uFF0C\u5927\u897F\u6D0B\u4E0A\u7684\u591C\u665A\u6EAB\u6696\u53C8\u6EAB\u99A8\u3002\u6208\u96F7\u5CF6\u7684\u6E2F\u7063\u6CBF\u5CB8\uFF0C\u8A31\u8A31\u591A\u591A\u8D6D\u9EC3\u8272\u548C\u78DA\u7D05\u8272\u7684\u5C0F\u623F\u5B50\uFF0C\u8207\u5E73\u975C\u6D77\u9762\u4E0A\u8272\u5F69\u7E7D\u7D1B\u7684\u585E\u5167\u52A0\u723E\u5C0F\u7368\u6728\u821F\u76F8\u4E92\u6620\u7167\u3002"
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5728\u8056\u514B\u9B6F\u65AF\u5FB7\u7279\u5167\u91CC\u8CBB\u8DDF\u4F60\u9053\u8072\u665A\u5B89\uFF01\u6211\u5011\u63A0\u904E\u6D41\u7DDA\u578B\u7684\u767D\u8272\u6CE2\u6D6A\u72C0\u97F3\u6A02\u5EF3\u548C\u53E4\u8001\u7684\u706B\u5C71\u5CA9\u5821\u58D8\uFF0C\u68D5\u6ADA\u6A39\u5F8C\u65B9\u77D7\u7ACB\u8457\u5DCD\u5CE8\u9AD8\u5C71\uFF01"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5230\u91CC\u65AF\u672C\u4E86\uFF0C\u8DDF\u4F60\u9053\u8072\u665A\u5B89\uFF01\u8C9D\u502B\u5854\u7D93\u904E\u96D5\u523B\u7684\u77F3\u7070\u5CA9\u967D\u53F0\u548C\u77AD\u671B\u5854\u6A13\uFF0C\u6B63\u7AD9\u5728\u592A\u52A0\u65AF\u6CB3\u7554\u6563\u767C\u8457\u6696\u6D0B\u6D0B\u7684\u91D1\u8272\u5149\u8292\uFF0C\u9060\u8655\u7684\u30004\u3000\u6708\u300025\u3000\u65E5\u5927\u6A4B\u4E5F\u9EDE\u6EFF\u7480\u74A8\u7684\u71C8\u706B\u3002"
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u7562\u723E\u5305\u7684\u7BC0\u65E5\u795D\u798F\uFF01\u6CBF\u8457\u5167\u7DAD\u7FC1\u6CB3\uFF0C\u6211\u5011\u6ED1\u7FD4\u7D93\u904E\u71C8\u706B\u8F1D\u714C\u7684\u963F\u91CC\u4E9E\u52A0\u5287\u9662\u5B8F\u5049\u62F1\u9580\uFF0C\u4EE5\u53CA\u820A\u57CE\u5340\u9583\u720D\u7684\u8056\u8A95\u71C8\u98FE\u3002"
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u665A\u5B89\uFF0C\u6211\u5011\u5230\u300C\u73AB\u7470\u4E4B\u57CE\u300D\u571F\u9B6F\u65AF\u4E86\uFF01\u6EAB\u6696\u7684\u73AB\u7470\u8272\u78DA\u9020\u5EFA\u7BC9\u548C\u65B0\u6A4B\u7684\u53E4\u8001\u77F3\u62F1\uFF0C\u70BA\u6211\u5011\u7167\u4EAE\u4E86\u52A0\u9F8D\u6CB3\u5169\u5CB8\u3002"
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u7C21\u76F4\u50CF\u662F\u5728\u661F\u7A7A\u4E2D\u5347\u8D77\u7684\u57CE\u5821\uFF01\u8056\u7C73\u6B47\u723E\u5C71\u7684\u4E2D\u4E16\u7D00\u77F3\u7246\u548C\u6210\u7FA4\u7684\u677F\u5CA9\u5C4B\u9802\uFF0C\u5012\u6620\u5728\u96EA\u6A47\u4E0B\u65B9\u5982\u93E1\u9762\u822C\u7684\u8AFE\u66FC\u7B2C\u6D77\u7063\u6F6E\u9593\u5E36\u3002"
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u502B\u6566\uFF0C\u4F73\u7BC0\u5FEB\u6A02\uFF01\u5C31\u9023\u99B4\u9E7F\u885D\u92D2\u8005\u4E5F\u653E\u6162\u8173\u6B65\uFF0C\u6B23\u8CDE\u6CF0\u6664\u58EB\u6CB3\u4E0A\u9583\u8000\u8457\u85CD\u91D1\u5149\u8292\u7684\u502B\u6566\u5854\u6A4B\uFF0C\u4E00\u65C1\u5247\u662F\u502B\u6566\u5854\u53E4\u8001\u7684\u77F3\u7246\u3002"
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5A01\u723E\u65AF\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u5728\u65AF\u65FA\u897F\u7063\u7684\u76E1\u982D\uFF0C\u767D\u8272\u516B\u89D2\u5F62\u66FC\u5E03\u723E\u65AF\u71C8\u5854\u548C\u7DAD\u591A\u5229\u4E9E\u5F0F\u78BC\u982D\uFF0C\u5F15\u5C0E\u6211\u5011\u7684\u96EA\u6A47\u6CBF\u8457\u5F27\u5F62\u7684\u6D77\u908A\u6B65\u9053\u524D\u9032\u3002"
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5229\u7269\u6D66\u7684\u9ED8\u897F\u6CB3\u7554\u9583\u9583\u767C\u4EAE\uFF01\u7687\u5BB6\u963F\u723E\u4F2F\u7279\u78BC\u982D\u90A3\u6392\u7D05\u78DA\u5C0F\u67F1\u5ECA\uFF0C\u4EE5\u53CA\u78BC\u982D\u9802\u5927\u5927\u7684\u77F3\u9020\u5EFA\u7BC9\uFF0C\u90FD\u5012\u6620\u5728\u6E2F\u7063\u6C34\u9762\u4E0A\uFF0C\u6563\u767C\u51FA\u6EAB\u6696\u7684\u5149\u8292\u3002"
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u611B\u4E01\u5821\uFF0C\u8607\u683C\u862D\u5230\u4E86\u665A\u4E0A\u51B7\u51B0\u51B0\u7684\uFF01\u5728\u706B\u5C71\u57CE\u5821\u5CA9\u7684\u9AD8\u8655\uFF0C\u611B\u4E01\u5821\u57CE\u5821\u77F3\u7246\u9EDE\u6EFF\u71C8\u706B\uFF0C\u975C\u975C\u5B88\u8B77\u8457\u738B\u5B50\u8857\u82B1\u5712\u88E1\u639B\u6EFF\u6F02\u4EAE\u71C8\u4E32\u7684\u6A39\u6728\u3002"
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u66FC\u5CF6\u9053\u683C\u62C9\u65AF\u7063\u4E0A\u7A7A\u98C4\u8457\u9E79\u9E79\u7684\u6D77\u9727\uFF01\u6211\u5011\u8FC5\u901F\u98DB\u904E\u79D1\u5C3C\u65AF\u7279\u5CA9\u4E0A\u53E4\u8001\u7684\u77F3\u9020\u907F\u96E3\u5854\uFF0C\u671D\u8457\u8272\u5F69\u7E7D\u7D1B\u3001\u71C8\u706B\u901A\u660E\u7684\u6D77\u6FF1\u9577\u5ECA\u524D\u9032\u3002"
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u90FD\u67CF\u6797\u4E86\uFF0C\u4F73\u7BC0\u5FEB\u6A02\uFF01\u4E09\u76DE\u4EAE\u6676\u6676\u7684\u5FA9\u53E4\u5C0F\u71C8\u7C60\uFF0C\u9AD8\u9AD8\u639B\u5728\u5F4E\u5F4E\u7684\u767D\u8272\u9444\u9435\u534A\u4FBF\u58EB\u6A4B\uFF0C\u9019\u5EA7\u6A4B\u8DE8\u904E\u5229\u83F2\u6CB3\uFF0C\u628A\u8056\u6BBF\u9152\u5427\u5340\u7684\u8001\u8857\u9023\u5728\u4E00\u8D77\u3002"
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5728\u8C9D\u723E\u6CD5\u65AF\u7279\u795D\u4F60\u4F73\u7BC0\u6109\u5FEB\uFF01\u8C9D\u723E\u6CD5\u65AF\u7279\u7063\u65C1\u6B77\u53F2\u60A0\u4E45\u7684\u8239\u53F0\u4E0A\uFF0C\u6C34\u5CB8\u908A\u7A1C\u89D2\u5206\u660E\u7684\u9280\u8272\u8239\u9996\u9020\u578B\u5EFA\u7BC9\u9583\u8000\u8457\u6EAB\u6696\u7684\u91D1\u8272\u8207\u51AC\u65E5\u85CD\u5149\u3002"
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u73FE\u5728\u5230\u4E86\u611B\u723E\u862D\u7684\u9999\u8FB2\u6CB3\u53E3\u9644\u8FD1\uFF01\u6211\u5011\u7E5E\u8457\u672C\u62C9\u63D0\u57CE\u5821\u7684\u56DB\u5EA7\u77F3\u5854\u98DB\u884C\uFF0C\u62F1\u5F62\u6CB3\u6A4B\u65C1\u90FD\u662F\u8305\u8349\u5C4B\u9802\u7684\u767D\u8272\u5C0F\u623F\u5B50\u3002"
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u96EA\u767D\u963F\u514B\u96F7\u91CC\u7684 Gle\xF0ileg j\xF3l\uFF01\u7DA0\u8272\u6975\u5149\u5728\u5CFD\u7063\u4E0A\u7A7A\u7FE9\u7FE9\u8D77\u821E\uFF0C\u93AE\u4E0A\u8457\u540D\u7684\u767C\u5149\u7D05\u5FC3\u7D05\u7DA0\u71C8\u5F77\u5F7F\u63D0\u9192\u6211\u5011\u653E\u6162\u8173\u6B65\u3001\u597D\u597D\u6B23\u8CDE\u7F8E\u666F\uFF01"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u798F\u6208\u5CF6\u7684\u8056\u83F2\u5229\u4F69\u4E0A\u7A7A\uFF01\u5728\u6D77\u6D6A\u4E4B\u4E0A\u7684\u61F8\u5D16\u9802\u7AEF\uFF0C\u7C89\u8272\u7CFB\u7684\u623F\u5C4B\u4EAE\u8D77\u6EAB\u6696\u7684\u71C8\u5149\uFF0C\u6B61\u8FCE\u6211\u5011\u5230\u4F86\uFF0C\u5C0F\u93AE\u5F8C\u65B9\u53EF\u4EE5\u770B\u5230\u5DE8\u5927\u7684\u798F\u6208\u706B\u5C71\u3002"
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5728\u4E9E\u5357\u6975\u7684\u5357\u55AC\u6CBB\u4E9E\u5CF6\uFF0C\u53E4\u5229\u5FB7\u7DAD\u80AF\u7684\u7D05\u5C4B\u9802\u6975\u5730\u7814\u7A76\u7AD9\u548C\u611B\u5FB7\u83EF\u570B\u738B\u7063\u88E1\u7684\u7814\u7A76\u8239\uFF0C\u5728\u6EFF\u662F\u51B0\u5DDD\u7684\u92F8\u9F52\u72C0\u5C71\u5CF0\u4E0B\u9583\u9583\u767C\u5149\uFF01"
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u84EC\u5854\u963F\u96F7\u7D0D\u65AF\u7684\u5DF4\u5854\u54E5\u5C3C\u4E9E\u76E1\u982D\uFF01\u5C71\u5761\u4E0A\u6709\u4E94\u984F\u516D\u8272\u7684\u9435\u76AE\u5C4B\u9802\u5C0F\u5C4B\uFF0C\u8001\u6D1B\u96F7\u6258\u78BC\u982D\u4E0A\u90FD\u662F\u6D77\u98A8\u5439\u62C2\u78E8\u640D\u7684\u6728\u6A01\uFF0C\u5728\u7E41\u661F\u9EDE\u9EDE\u7684\u9EA5\u54F2\u502B\u6D77\u5CFD\u65C1\u9583\u9583\u767C\u4EAE\u3002"
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u5E03\u5B9C\u8AFE\u65AF\u827E\u5229\u65AF\u7684\u8056\u8A95\u795D\u798F\uFF01\u590F\u65E5\u7159\u706B\u548C\u7D2B\u8272\u7684\u85CD\u82B1\u6979\u9EDE\u4EAE\u4E86\u570B\u6703\u5EE3\u5834\uFF0C\u6211\u5011\u5F9E\u570B\u6C11\u8B70\u6703\u5927\u6A13\u9583\u8000\u7684\u85CD\u7DA0\u8272\u5713\u9802\u4E0A\u7A7A\u63A0\u904E\uFF01"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u8499\u7279\u7DAD\u591A\u7684\u62C9\u5E03\u62C9\u4ED6\u6CB3\u5439\u62C2\u8457\u6EAB\u6696\u7684\u590F\u65E5\u5FAE\u98A8\uFF01\u6211\u5011\u6CBF\u8457\u6FF1\u6D77\u5927\u9053\u7684\u7DA0\u8272\u8349\u576A\u524D\u9032\uFF0C\u4E00\u8DEF\u98DB\u5230\u5CA9\u77F3\u5CAC\u89D2\u4E0A\u7684\u5E03\u62C9\u74E6\u89D2\u71C8\u5854\u3002"
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u79D1\u723E\u591A\u74E6\u7684\u85A9\u7C73\u6069\u6258\u516C\u5712\u4ECA\u665A\u9583\u9583\u767C\u4EAE\uFF01\u4E8C\u767E\u9031\u5E74\u7D00\u5FF5\u71C8\u5854\u5C31\u50CF\u4E00\u68F5\u5927\u5927\u7684\u6A39\uFF0C\u9583\u4EAE\u4EAE\u5730\u639B\u6EFF\u904E\u7BC0\u7684\u88DD\u98FE\uFF0C\u5C31\u8073\u7ACB\u5728\u85CD\u82B1\u6979\u6A39\u3001\u767D\u8272\u62F1\u6A4B\u548C\u5BE7\u975C\u6F5F\u6E56\u65C1\u3002"
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u8056\u4FDD\u7F85\u7684\u590F\u591C\u71C8\u5149\u9EDE\u9EDE\uFF0C\u592A\u6F02\u4EAE\u4E86\uFF01\u659C\u5F35\u6A4B\u6700\u6709\u4EE3\u8868\u6027\u7684 X \u5F62\u6A4B\u5854\u548C\u4EA4\u53C9\u6A4B\u9762\uFF0C\u5728\u76AE\u6D85\u9B6F\u65AF\u6CB3\u4E0A\u9583\u8000\u8457\u904E\u7BC0\u7684\u7E7D\u7D1B\u8272\u5F69\u3002"
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u98DB\u8D8A\u4E86\u91CC\u7D04\u71B1\u5167\u76E7\uFF0C\u9019\u5EA7\u57CE\u5E02\u592A\u5999\u4E86\uFF01\u767C\u5149\u7684\u7E9C\u8ECA\u6ED1\u5411\u5854\u7CD6\u5C71\uFF0C\u535A\u5854\u5F17\u6208\u7063\u5230\u8655\u662F\u767D\u8272\u5E06\u8239\u548C\u68D5\u6ADA\u6A39\uFF0C\u5728\u661F\u7A7A\u4E0B\u9583\u9583\u767C\u5149\u3002"
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u6CBF\u8457\u55AC\u6CBB\u57CE\u6D77\u5CB8\u98DB\u884C\uFF01\u5927\u897F\u6D0B\u6D77\u5824\u6CBF\u8DEF\u4E0A\u7684\u7D05\u767D\u8272\u689D\u7D0B\u71C8\u5854\u548C\u767D\u8272\u767E\u8449\u7A97\u967D\u53F0\uFF0C\u8B93\u6211\u5011\u8F15\u9B06\u627E\u5230\u65B9\u5411\u3002"
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u98DB\u8D8A\u4E86\u91D1\u58EB\u6566\u7684\u77F3\u62F1\u9580\u5566\uFF01\u6211\u5011\u5411\u53E4\u8001\u7684\u590F\u6D1B\u7279\u5821\u58D8\u63EE\u624B\uFF0C\u4E0B\u65B9\u8056\u6587\u68EE\u5E73\u975C\u7684\u6D77\u7063\u4E2D\uFF0C\u505C\u6CCA\u8457\u4E00\u8258\u8258\u5E06\u8239\u3002"
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u8056\u9732\u897F\u4E9E\uFF0C\u795D\u4F60\u4F73\u7BC0\u6109\u5FEB\uFF01\u6211\u5011\u98DB\u904E\u9577\u6EFF\u6930\u5B50\u6A39\u7684\u6D77\u7063\uFF0C\u770B\u5230\u4E00\u68DF\u68DF\u6709\u5F69\u8272\u967D\u53F0\u7684\u5C0F\u5C4B\uFF0C\u9084\u6709\u77D7\u7ACB\u5728\u6D77\u9762\u4E0A\u7684\u5DE8\u5927\u76AE\u901A\u5C71\u96D9\u5CF0\u3002"
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u8056\u80E1\u5B89\u820A\u57CE\u4E86\uFF0C\u795D\u4F60\u4F73\u7BC0\u6109\u5FEB\uFF01\u6211\u597D\u559C\u6B61\u9019\u88E1\u7684\u9663\u9663\u6696\u98A8\u3002\u6211\u5011\u6CBF\u8457\u5821\u58D8\u8857\u4E00\u8DEF\u524D\u884C\uFF0C\u7D93\u904E\u8A31\u591A\u4E94\u5F69\u7E7D\u7D1B\u7684\u9732\u53F0\uFF0C\u9084\u6709\u4E00\u68F5\u5DE8\u5927\u7684\u6A39\uFF0C\u639B\u6EFF\u4E86\u6176\u795D\u88DD\u98FE\u3002"
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u56DE\u5230\u5317\u6975\u7684\u96EA\u5730\u4E86\uFF0C\u6B63\u5728\u52AA\u514B\u4E0A\u7A7A\uFF01\u6211\u5011\u98DB\u904E\u6B96\u6C11\u6E2F\u4E94\u5F69\u7E7D\u7D1B\u7684\u623F\u5C4B\u3001\u6F02\u6D6E\u7684\u51B0\u5C71\uFF0C\u9084\u6709\u767D\u96EA\u769A\u769A\u7684\u585E\u7C73\u9F4A\u4E9E\u514B\u5C71\uFF0C\u7DA0\u8272\u7684\u5317\u6975\u5149\u5728\u6211\u5011\u982D\u4E0A\u821E\u52D5\u3002"
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5728\u5927\u7011\u5E03-\u6EAB\u838E\uFF0C\u611F\u53D7\u7D10\u82AC\u862D\u7684\u51B0\u96EA\u9B45\u529B\uFF01\u6211\u5011\u98DB\u8D8A\u4E86\u767D\u96EA\u769A\u769A\u7684\u96F2\u6749\u6797\uFF0C\u4EE5\u53CA\u57C3\u514B\u65AF\u666E\u6D1B\u4F0A\u8328\u6CB3\u4E0A\u71C8\u706B\u901A\u660E\u7684\u6A4B\u6881\uFF0C\u6A4B\u4E0B\u662F\u7D50\u51B0\u7684\u6E4D\u6025\u7011\u5E03\u3002"
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u62C9\u5E03\u62C9\u591A\u5E02\u4E0A\u7A7A\u5BD2\u98A8\u51DC\u51BD\uFF0C\u5F97\u591A\u7A7F\u9EDE\u8863\u670D\uFF01\u6211\u5011\u6CBF\u8457\u71C8\u706B\u901A\u660E\u7684\u6ED1\u96EA\u9053\u524D\u9032\uFF0C\u8EAB\u65C1\u662F\u7D50\u51B0\u7684\u5C0F\u74E6\u5E03\u5E0C\u6E56\uFF0C\u982D\u4E0A\u662F\u7DA0\u8272\u7684\u5317\u6975\u5149\uFF0C\u5169\u5074\u5247\u662F\u7A4D\u96EA\u539A\u91CD\u7684\u96F2\u6749\u6A39\u3002"
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u525B\u98DB\u904E\u590F\u6D1B\u7279\u6566\u7684\u7DAD\u591A\u5229\u4E9E\u8857\uFF0C\u9019\u88E1\u4E5F\u4E0B\u96EA\u4E86\uFF01\u8857\u908A\u78DA\u9020\u623F\u5C4B\u7684\u4E00\u9593\u9593\u5E97\u9762\u3001\u9EDE\u8D77\u71C8\u7684\u62F1\u9580\uFF0C\u9084\u6709\u660E\u4EAE\u7684\u6A39\u639B\u6EFF\u88DD\u98FE\uFF0C\u6574\u5EA7\u5C0F\u5CF6\u8857\u982D\u5DF7\u5C3E\u90FD\u5145\u6EFF\u4E86\u6EAB\u99A8\u6C23\u6C1B\u3002"
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u554A\u54C8\uFF0C\u4F86\u81EA\u9054\u7279\u8305\u65AF\u7684\u8056\u8A95\u5FEB\u6A02\uFF01Fisherman's Cove \u8272\u5F69\u7E7D\u7D1B\u7684\u6F01\u592B\u6728\u5C4B\u5728\u51B0\u51B7\u6E2F\u7063\u65C1\u7DBB\u653E\u5149\u5F69\uFF0C\u4E00\u8258\u639B\u6EFF\u5F69\u71C8\u7684\u5C0F\u6F01\u8239\u5728\u78BC\u982D\u908A\u8F15\u8F15\u6416\u66F3\uFF01"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u8056\u7D04\u7FF0\u7684\u570B\u738B\u5EE3\u5834\u4E0A\uFF0C\u96EA\u82B1\u548C\u97F3\u6A02\u4E00\u8D77\u5728\u7A7A\u4E2D\u98C4\u76EA\uFF01\u6211\u5011\u76E4\u65CB\u5728\u5169\u5C64\u6A13\u9AD8\u7684\u6F14\u594F\u53F0\u4E0A\uFF0C\u5C4B\u9802\u4E0A\u6709\u5C0F\u5C0F\u7684\u9285\u7BA1\u77ED\u865F\uFF0C\u56DB\u5468\u570D\u7E5E\u8457\u4E00\u68F5\u68F5\u51AC\u5929\u7684\u6A39\u3001\u7DA0\u8272\u516C\u5712\u9577\u6905\u548C\u6696\u5149\u71C8\u67F1\u3002"
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u5361\u62C9\u5361\u65AF\u7684 \xA1Feliz Navidad\uFF01\u5728 Cerro El \xC1vila \u5C71\u8173\u4E0B\uFF0CPlaza Altamira \u9EDE\u7DB4\u5F69\u71C8\u7684\u6B65\u9053\u5DF2\u6E96\u5099\u597D\u8FCE\u63A5\u8056\u8A95\u6E9C\u76F4\u6392\u8F2A\u8207\u56DB\u8F2A\u6ED1\u8F2A\u2014\u2014\u99B4\u9E7F\u5DEE\u9EDE\u5C31\u8A66\u7A7F\u4E86\u9577\u6905\u65C1\u7684\u6E9C\u51B0\u978B\uFF01"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u4E9E\u99AC\u905C\u96E8\u6797\u4E2D\u5FC3\u7684\u746A\u7459\u65AF\uFF01\u73CA\u745A\u7C89\u8272\u7684\u4E9E\u99AC\u905C\u5287\u9662\uFF0C\u53EF\u4EE5\u770B\u5230\u7DA0\u91D1\u76F8\u9593\u7684\u74F7\u78DA\u5713\u9802\uFF0C\u5728\u6CE2\u6D6A\u72C0\u99AC\u8CFD\u514B\u5EE3\u5834\u77F3\u548C\u5DE8\u5927\u7684\u738B\u84EE\u4E0A\u65B9\u9583\u9583\u767C\u5149\u3002"
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5DF4\u897F\u5EAB\u4E9E\u5DF4\u9644\u8FD1\u7684\u99AC\u6258\u683C\u7F85\u7D22\uFF0C\u795D\u4F60\u4F73\u7BC0\u6109\u5FEB\uFF01\u7D05\u7802\u5CA9\u5CED\u58C1\u74B0\u7E5E\u8457\u65B0\u5A18\u9762\u7D17\u7011\u5E03\uFF0C\u50BE\u7009\u800C\u4E0B\u7684\u767D\u8272\u6C34\u6D41\u5C31\u50CF\u4E00\u689D\u7DDE\u5E36\uFF0C\u9023\u99B4\u9E7F\u90FD\u5FCD\u4E0D\u4F4F\u63A2\u982D\u770B\uFF01"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u79D8\u9B6F\u5B89\u5730\u65AF\u5C71\u8108\u9AD8\u8655\u7684\u99AC\u4E18\u6BD4\u4E18\u4E0A\u7A7A\uFF01\u53E4\u8001\u7684\u5370\u52A0\u968E\u68AF\u77F3\u68AF\u7530\u548C\u9661\u5CED\u7684\u74E6\u7D0D\u6BD4\u4E18\u7DA0\u8272\u5C71\u5CF0\uFF0C\u5728\u661F\u7A7A\u4E0B\u770B\u8D77\u4F86\u5145\u6EFF\u9B54\u529B\u3002"
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u5229\u99AC\uFF0C\u6D77\u98A8\u6CBF\u8457\u7C73\u62C9\u5F17\u6D1B\u96F7\u65AF\u7684\u9AD8\u8073\u7DA0\u8272\u61F8\u5D16\u5439\u62C2\uFF01\u6211\u5011\u98DB\u904E\u611B\u60C5\u516C\u5712\u4E94\u984F\u516D\u8272\u7684\u99AC\u8CFD\u514B\u7246\uFF0C\u9084\u6709\u6D77\u6D6A\u4E0A\u65B9\u7684\u689D\u7D0B\u71C8\u5854\u3002"
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u74DC\u4E9E\u57FA\u723E\u6D0B\u6EA2\u8457\u6EAB\u6696\u7684\u4F73\u7BC0\u6C23\u606F\uFF01\u6CBF\u8457\u71B1\u9B27\u7684\u6CB3\u6FF1\u5927\u9053\uFF0C\u5DE8\u5927\u7684\u767C\u5149\u6469\u5929\u8F2A\u5C31\u5728\u4F9D\u8056\u5B89\u5A1C\u5C71\u5761\u5C64\u5C64\u800C\u4E0A\u7684\u5F69\u8272\u623F\u5C4B\u65C1\u9583\u9583\u767C\u4EAE\uFF01"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u6CE2\u54E5\u5927\u7684\u5B89\u5730\u65AF\u5C71\u8108\u4E0A\u7A7A\uFF01\u6211\u5011\u98DB\u904E\u574E\u5FB7\u62C9\u91CC\u4E9E\u5340\u90A3\u4E9B\u4E94\u5F69\u7E7D\u7D1B\u7684\u5C0F\u967D\u53F0\uFF0C\u5230\u8655\u90FD\u662F\u4E00\u9583\u4E00\u9583\u7684\u904E\u7BC0\u71C8\u98FE\uFF0C\u65C1\u908A\u8499\u585E\u62C9\u7279\u7E9C\u8ECA\u6B63\u4E00\u6B65\u6B65\u5F80\u4E0A\u722C\uFF0C\u524D\u5F80\u9EDE\u6EFF\u6696\u71C8\u7684\u5C71\u9802\u3002"
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u6B63\u5728\u79D1\u79D1\u7D22\u6D1B\uFF0C\u6B23\u8CDE\u4E00\u8258\u8239\u901A\u904E\u5DF4\u62FF\u99AC\u904B\u6CB3\uFF01\u4EAE\u6676\u6676\u7684\u91D1\u8272\u5C0F\u71C8\u6CBF\u8457\u5927\u5927\u7684\u6C34\u9598\u5BA4\u6392\u6392\u7AD9\uFF0C\u5F8C\u65B9\u5F62\u72C0\u512A\u96C5\u7684\u5927\u897F\u6D0B\u5927\u6A4B\u8DE8\u904E\u5E73\u975C\u7684\u904B\u6CB3\u3002"
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u662F\u8499\u7279\u54E5\u8C9D\u9644\u8FD1\u7684\u71B1\u5E36\u6232\u6C34\u52DD\u5730\uFF01\u6211\u5011\u98DB\u8D8A\u9127\u65AF\u6CB3\u7011\u5E03\u7684\u77F3\u7070\u5CA9\u968E\u68AF\uFF0C\u770B\u8457\u6C34\u6D41\u4E00\u8DEF\u5954\u9A30\u800C\u4E0B\uFF0C\u6700\u5F8C\u532F\u5165\u6708\u5149\u4E0B\u5E73\u975C\u7684\u6D77\u7063\u3002"
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u98DB\u8D8A\u8056\u591A\u660E\u54E5\u7684\u6B96\u6C11\u5340\u4E86\uFF01\u6211\u5011\u7D93\u904E\u54E5\u502B\u5E03\u5BAE\u53E4\u8001\u7684\u77F3\u7070\u5CA9\u62F1\u9580\uFF0C\u4E0B\u65B9\u662F\u68D5\u6ADA\u5EE3\u5834\uFF0C\u9084\u6709\u5967\u85A9\u99AC\u6CB3\u4E0A\u71C8\u706B\u901A\u660E\u7684\u6A4B\u6881\u3002"
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5967\u862D\u591A\u4F0A\u6B50\u62C9\u6E56\u7684\u4E0A\u7A7A\uFF0C\u5230\u8655\u90FD\u662F\u6B61\u8072\u7B11\u8A9E\uFF01\u9019\u6B21\u98DB\u904E\u4E86\u4E94\u5F69\u7E7D\u7D1B\u7684\u5674\u6CC9\u3001\u6E56\u7554\u7684\u5927\u6A39\u5F88\u6709\u904E\u7BC0\u6C23\u6C1B\uFF0C\u9084\u6709\u6234\u8457\u7D05\u8272\u5C0F\u5E3D\u7684\u767D\u8272\u5929\u9D5D\u8239\uFF0C\u8DDF\u6211\u982D\u4E0A\u9019\u9802\u4E00\u6A21\u4E00\u6A23\uFF01"
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u73FE\u5728\u6211\u7D42\u65BC\u61C2\u5927\u5BB6\u70BA\u4EC0\u9EBC\u53EB\u4E9E\u7279\u862D\u5927\u300C\u68EE\u6797\u4E2D\u7684\u57CE\u5E02\u300D\u5566\uFF01\u5E78\u597D\u6211\u7684\u99B4\u9E7F\u90FD\u5F88\u6703\u9583\u904E\u6A39\u68A2\u2014\u2014\u6211\u5011\u547C\u562F\u63A0\u904E\u76AE\u57C3\u8499\u7279\u516C\u5712\uFF0C\u5DEE\u9EDE\u5C31\u5728\u6A4B\u4E0A\u90A3\u5EA7\u6EAB\u99A8\u7684\u5C0F\u6DBC\u4EAD\u505C\u4E0B\u4F86\u559D\u676F\u71B1\u53EF\u53EF\u5462\uFF01"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u67E5\u723E\u65AF\u9813\uFF0C\u4F4E\u5730\u508D\u665A\u5F88\u6EAB\u6696\u5B9C\u4EBA\uFF01\u5F69\u8679\u8857\u90A3\u6392\u7C89\u7C89\u5AE9\u5AE9\u55AC\u6CBB\u4E9E\u98A8\u5C0F\u5225\u5885\uFF0C\u5728\u9D5D\u5375\u77F3\u8001\u8857\u65C1\u7684\u6930\u5B50\u6A39\u548C\u5FA9\u53E4\u8857\u71C8\u7684\u966A\u4F34\u4E0B\u9583\u9583\u767C\u5149\u3002"
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u99B4\u9E7F\u90FD\u5F88\u559C\u6B61\u7F85\u91CC\u7684\u666E\u502B\u516C\u5712\u5594\uFF01\u90A3\u88E1\u6709\u4E00\u5217\u5C0F\u5C0F\u7684\u6176\u795D\u706B\u8ECA\uFF0C\u7260\u5011\u9084\u60F3\u505C\u4E0B\u4F86\u5750\u65CB\u8F49\u6728\u99AC\u3002\u660E\u5E74\u518D\u8AAA\u5427\uFF0C\u5B69\u5B50\u5011\uFF01"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u7FFB\u5C71\u8D8A\u5DBA\uFF0C\u7D42\u65BC\u4F86\u5230\u897F\u7DAD\u5409\u5C3C\u4E9E\u7684\u67E5\u7406\u65AF\u9813\uFF01\u5DDE\u8B70\u6703\u5927\u5EC8\u7684\u91D1\u8272\u5713\u9802\u975E\u5E38\u8000\u773C\uFF0C\u6211\u5728\u5E7E\u82F1\u91CC\u5916\u5C31\u770B\u5230\u4E86\u3002\u9019\u88E1\u7684\u896A\u5B50\u90FD\u585E\u5F97\u6EFF\u6EFF\u4E86\uFF01"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u7D10\u6CE2\u7279\u7D10\u65AF\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u6709\u4EBA\u5E6B\u7345\u5B50\u6A4B\u7684\u77F3\u7345\u639B\u4E0A\u6709\u7D05\u8272\u8774\u8776\u7D50\u7684\u5927\u5927\u6176\u795D\u82B1\u5708\uFF0C\u6211\u90FD\u7B11\u51FA\u4F86\u4E86\uFF0C\u771F\u5E0C\u671B\u4F60\u80FD\u89AA\u773C\u770B\u770B\uFF01"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5653\uFF0C\u4ECA\u665A\u83EF\u76DB\u9813\u7279\u5340\u6F6E\u6C50\u6E56\u4E0A\u7A7A\u597D\u5B89\u975C\u5594\uFF01\u7D93\u904E\u5091\u4F5B\u905C\u7D00\u5FF5\u5802\u6642\uFF0C\u6211\u7279\u5730\u653E\u6162\u4E86\u96EA\u6A47\uFF0C\u8B93\u99B4\u9E7F\u5011\u80FD\u5728\u9583\u4EAE\u7684\u6AFB\u82B1\u6A39\u65C1\u5077\u770B\u81EA\u5DF1\u5728\u6C34\u88E1\u7684\u5012\u5F71\u5462\u3002"
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u55E8\uFF0C\u6211\u5011\u4F86\u5230\u5DF4\u723E\u7684\u6469\u5167\u6E2F\u56C9\uFF01\u6211\u5011\u98DB\u8D8A\u639B\u6EFF\u7BC0\u6176\u71C8\u98FE\u7684\u53E4\u8001\u9AD8\u5927\u5E06\u8239\uFF0C\u9084\u6709\u6C34\u5CB8\u908A\u767C\u5149\u7684\u73BB\u7483\u91D1\u5B57\u5854\u6C34\u65CF\u9928\u3002\u6211\u7279\u5730\u653E\u8F15\u9234\u943A\u8072\uFF0C\u597D\u8B93\u85CD\u87F9\u5011\u5B89\u7A69\u7761\u89BA\uFF01"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5A01\u660E\u9813\u7684\u666F\u8272\u592A\u58EF\u89C0\u4E86\uFF01\u516D\u68F5\u5927\u6A39\u639B\u6EFF\u4E86\u904E\u7BC0\u71C8\u98FE\uFF0C\u77D7\u7ACB\u5728\u6B77\u53F2\u60A0\u4E45\u7684\u5927\u7406\u77F3\u5EAD\u5712\u5217\u67F1\u4E4B\u9593\u3002\u6211\u89BA\u5F97\u5C0F\u7CBE\u9748\u5011\u4E00\u5B9A\u4E5F\u60F3\u9019\u6A23\u88DD\u98FE\u6211\u5011\u7684\u9580\u5ECA\uFF01"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5728\u597D\u6642\u93AE\uFF0C\u7A7A\u6C23\u4E2D\u771F\u7684\u53EF\u4EE5\u805E\u5230\u5DE7\u514B\u529B\u7684\u9999\u5473\uFF01\u6211\u5011\u7D93\u904E\u4E00\u5217\u5728\u6797\u9593\u7A7F\u68AD\u7684\u7BC0\u6176\u5C0F\u706B\u8ECA\uFF0C\u641E\u5F97\u73FE\u5728\u6211\u771F\u7684\u60F3\u559D\u725B\u5976\u914D\u9905\u4E7E\u4E86\u3002"
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u963F\u65AF\u4F2F\u91CC\u5E15\u514B\u5E02\u7684\u6FA4\u897F\u6D77\u5CB8\uFF0C\u4E00\u8DEF\u98DB\u901F\u524D\u9032\uFF01\u5FA9\u53E4\u7403\u5F62\u71C8\u7167\u4EAE\u6728\u68E7\u9053\uFF0C\u901A\u5F80\u9285\u9802\u6703\u8B70\u5EF3\u62F1\u5ECA\uFF0C\u5E95\u4E0B\u662F\u5927\u897F\u6D0B\u7684\u6D77\u6D6A\u6CE2\u6FE4\u3002"
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u7D10\u7D04\u5E02\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u6211\u5411\u6E2F\u53E3\u81EA\u7531\u5973\u795E\u50CF\u767C\u5149\u7684\u706B\u70AC\u812B\u5E3D\u81F4\u610F\uFF0C\u66FC\u54C8\u9813\u7684\u5929\u969B\u7DDA\u5728\u6211\u5011\u9762\u524D\u4EAE\u8D77\u7D05\u7DA0\u5149\u8292\u3002\u7D10\u7D04\u9019\u500B\u5927\u860B\u679C\u4ECA\u665A\u597D\u71B1\u9B27\uFF01"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u65B0\u96EA\u8986\u84CB\u4E86\u54C8\u7279\u798F\u5FB7\uFF01\u98DB\u904E\u99AC\u514B\u5410\u6EAB\u7684\u6545\u5C45\u6642\uFF0C\u6211\u6709\u63EE\u624B\u81F4\u610F\u3002\u4F60\u77E5\u9053\u4ED6\u66FE\u7D93\u5047\u501F\u6211\u7684\u540D\u7FA9\uFF0C\u5BEB\u4E86\u4E00\u5C01\u6176\u795D\u904E\u7BC0\u7684\u4FE1\u55CE\uFF1F\u4ED6\u6A21\u4EFF\u5F97\u5F88\u50CF\u8036\uFF01"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u770B\u770B\u6D77\u6D6A\u62CD\u6253\u8457\u7F85\u5FB7\u5CF6\u5DDE\u7D10\u6CE2\u7279\u767D\u96EA\u769A\u769A\u7684\u61F8\u5D16\u6B65\u9053\uFF01\u5728\u6D77\u6FF1\u61F8\u5D16\u7684\u9AD8\u8655\uFF0C\u807D\u6FE4\u5C71\u838A\u5B8F\u5049\u7684\u77F3\u7070\u5CA9\u62F1\u9580\u9583\u8000\u8457\u6EAB\u6696\u7684\u91D1\u8272\u5149\u8292\u3002"
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6CE2\u58EB\u9813\u7684\u96EA\u591C\u771F\u6EAB\u99A8\u554A\uFF01\u5927\u8001\u9060\u6211\u5C31\u770B\u5230\u5DDE\u8B70\u6703\u5927\u5EC8\u9583\u4EAE\u7684\u91D1\u9802\u4E86\uFF0C\u524D\u9762\u90A3\u68F5\u5927\u8056\u8A95\u6A39\u66F4\u5728\u71C8\u5854\u5C71\u7D66\u4E86\u96EA\u6A47\u6700\u6EAB\u6696\u7684\u6B61\u8FCE\u3002"
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u96EA\u82B1\u7D1B\u98DB\u7684\u65B0\u7F55\u5E03\u590F\u5DDE\u66FC\u5FB9\u65AF\u7279\uFF0C\u4F60\u597D\u55CE\uFF1F\u96EA\u6A47\u6CBF\u8457\u7D50\u51B0\u7684\u6885\u91CC\u99AC\u514B\u6CB3\u6ED1\u884C\uFF0C\u7D93\u904E\u9583\u9583\u767C\u5149\u7684\u7D05\u78DA\u963F\u83AB\u65AF\u51F1\u683C\u7D21\u7E54\u5EE0\u5340\u3001\u639B\u6EFF\u7AE5\u8A71\u71C8\u98FE\u7684\u51AC\u65E5\u6A39\u6728\uFF0C\u4EE5\u53CA\u5E02\u4E2D\u5FC3\u7DA0\u8272\u5C4B\u9802\u7684\u9AD8\u6A13\u3002"
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u67CF\u6797\u9813\u4E00\u5E36\u6563\u767C\u8457\u4F5B\u8499\u7279\u771F\u6B63\u7684\u51AC\u5B63\u9B45\u529B\uFF01\u767D\u96EA\u769A\u769A\u7684\u7DA0\u5C71\u4E0B\uFF0C\u7D50\u51B0\u7684\u6EAA\u6D41\u4E0A\u6709\u5EA7\u7D93\u5178\u7684\u7A40\u5009\u7D05\u6728\u88FD\u5ECA\u6A4B\uFF0C\u71C8\u7C60\u6563\u767C\u6EAB\u6696\u5149\u8292\u3002"
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u554A\u55EC\uFF01\u5F9E\u7DEC\u56E0\u5DDE\u6CE2\u7279\u862D\u767D\u96EA\u769A\u769A\u7684\u820A\u6E2F\u634E\u4F86\u554F\u5019\uFF01\u5728\u4E0B\u9762\u7684\u9D5D\u5375\u77F3\u78BC\u982D\u4E0A\uFF0C\u4EBA\u5011\u7528\u771F\u6B63\u7684\u6355\u9F8D\u8766\u7C60\u3001\u4E94\u984F\u516D\u8272\u7684\u6D6E\u6A19\u548C\u9583\u720D\u7684\u71C8\u4E32\uFF0C\u5806\u758A\u51FA\u4E00\u68F5\u5DE8\u5927\u7684\u7BC0\u6176\u6A39\u2014\u2014\u6A39\u9802\u9084\u653E\u8457\u4E00\u96BB\u767C\u5149\u7684\u7D05\u9F8D\u8766\uFF01"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u4E86\u767D\u96EA\u769A\u769A\u7684\u9B41\u5317\u514B\u5E02\uFF0C\u4F73\u7BC0\u5FEB\u6A02\uFF01\u9B41\u5317\u514B\u8001\u57CE\u4E0A\u7A7A\uFF0C\u5B8F\u5049\u7684\u7DA0\u8272\u9285\u88FD\u5854\u6A13\u548C\u9054\u8CBB\u6797\u5E73\u53F0\u4E0A\u9EDE\u4EAE\u7684\u6728\u88FD\u96EA\u6A47\u6ED1\u9053\uFF0C\u5728\u7D50\u51B0\u7684\u8056\u7F85\u502B\u65AF\u6CB3\u4E0A\u65B9\u9583\u9583\u767C\u5149\u3002"
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u8499\u7279\u5A41\u4E86\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u5728\u5C1A\u5FB7\u62C9\u535A\u516C\u5712\uFF0C\u5728\u7D50\u51B0\u7684\u6E9C\u51B0\u6C60\u548C\u96C5\u514B\u5361\u5730\u4E9E\u5927\u6A4B\u65C1\uFF0C\u5DE8\u5927\u7684\u92FC\u683C\u7403\u9AD4\u300C\u751F\u7269\u5708\u300D\u9583\u8000\u8457\u7FE1\u7FE0\u548C\u91D1\u8272\u7684\u5149\u8292\u3002"
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u52A0\u62FF\u5927\u9996\u90FD\uFF0C\u4F73\u7BC0\u5FEB\u6A02\uFF01\u548C\u5E73\u5854\u548C\u570B\u6703\u5C71\u838A\u7DA0\u7DA0\u7684\u9285\u5C4B\u9802\uFF0C\u5728\u7D50\u51B0\u7684\u6E25\u592A\u83EF\u6CB3\u4E0A\u7A7A\u9583\u9583\u767C\u5149\u3002\u5728\u7E7C\u7E8C\u9AD8\u98DB\u4E4B\u524D\uFF0C\u5148\u4F86\u5403\u500B\u71B1\u547C\u547C\u7684\u51AC\u5B63\u7CD5\u9EDE\u5427\uFF01"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u56DE\u5230\u5317\u6975\u7684\u9AD8\u7DEF\u5EA6\u5730\u5340\u4E86\uFF0C\u6B63\u98DB\u8D8A\u4F0A\u9B41\u7279\uFF01\u5728\u767D\u96EA\u769A\u769A\u7684\u5C71\u810A\u4E0A\uFF0C\u4E00\u5EA7\u77F3\u88FD\u56E0\u7D10\u7279\u77F3\u5806\u5B88\u671B\u5927\u5730\uFF0C\u7DA0\u8272\u7D72\u5E36\u822C\u7684\u5317\u6975\u5149\u4E4B\u5728\u5929\u4E0A\u9583\u8000\uFF0C\u4E0B\u65B9\u662F\u4E94\u5F69\u7E7D\u7D1B\u7684\u623F\u5C4B\u548C\u5F17\u7F85\u6BD4\u820D\u7063\u7684\u6D77\u51B0\u3002"
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5B89\u5927\u7565\u6E56\u8207\u8056\u7F85\u502B\u65AF\u6CB3\u4EA4\u532F\u7684\u4EAC\u58EB\u9813\uFF0C\u5EA6\u904E\u4E86\u5BD2\u51B7\u7684\u591C\u665A\uFF01\u6B77\u53F2\u60A0\u4E45\u7684\u83AB\u5C3C\u5854\u77D7\u7ACB\u5728\u51B0\u5C01\u6E56\u7554\u7684\u96EA\u4E18\u4E0A\uFF0C\u5713\u5F62\u77F3\u7070\u5CA9\u7246\u9762\u9583\u9583\u767C\u5149\u3002"
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u591A\u502B\u591A\u7684\u591C\u665A\u5BD2\u610F\u5341\u8DB3\uFF01\u6211\u5011\u5F9E\u5B89\u5927\u7565\u6E56\u7554\u5FAA\u8457\u9AD8\u8073\u7684\u91DD\u72C0\u9AD8\u5854\u548C\u767C\u5149\u7684\u85CD\u8272\u7403\u5834\u5713\u9802\u524D\u884C\u3002\u767D\u96EA\u8986\u84CB\u8457\u5CB8\u908A\u548C\u51B0\u51B7\u7684\u6D77\u7063\u2014\u2014\u9019\u624D\u662F\u6211\u6700\u559C\u6B61\u7684\u5929\u6C23\uFF01"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u8607\u5FC5\u7565\u6E56\u548C\u4F11\u502B\u6E56\u5728\u8607\u8056\u746A\u9E97\u76F8\u9047\u5566\uFF01\u53E4\u8001\u7684\u7D05\u7802\u5CA9\u904B\u6CB3\u5EFA\u7BC9\u548C\u570B\u969B\u5927\u6A4B\u9EDE\u71C8\u7684\u92FC\u62F1\uFF0C\u5728\u51B0\u51B0\u7684\u6CB3\u9762\u4E0A\u9583\u9583\u767C\u5149\u3002"
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u770B\u554A\uFF0C\u6211\u5011\u5230\u5E95\u7279\u5F8B\u4E86\uFF01\u6230\u795E\u5EE3\u5834\u516C\u5712\u6176\u795D\u904E\u7BC0\u7684\u5927\u6A39\u975E\u5E38\u5B8F\u5049\uFF0C\u6E9C\u51B0\u5834\u770B\u8D77\u4F86\u4E5F\u5F88\u597D\u73A9\uFF0C\u6211\u5DEE\u9EDE\u5C31\u62FF\u9774\u5B50\u53BB\u63DB\u6E9C\u51B0\u978B\u4E86\u3002\u4E0D\u884C\u9019\u6A23\uFF0C\u9001\u79AE\u7269\u8981\u7DCA\uFF01"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4FC4\u4EA5\u4FC4\u5DDE\u6851\u9054\u65AF\u57FA\u7684\u51AC\u65E5\u6B61\u8FCE\u771F\u662F\u5145\u6EFF\u7BC0\u6176\u6C23\u606F\uFF01\u4E00\u68F5\u5DE8\u5927\u53C8\u9583\u4EAE\u7684\u7BC0\u6176\u6A39\u548C\u6EAB\u99A8\u7684\u7D05\u9802\u5E02\u96C6\u6524\u4F4D\uFF0C\u7167\u4EAE\u4E86\u4F0A\u5229\u6E56\u78BC\u982D\u65C1\u8986\u84CB\u8457\u767D\u96EA\u7684\u5E02\u4E2D\u5FC3\u5EE3\u5834\uFF01"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u54E5\u502B\u5E03\u7684\u7BC0\u65E5\u6B61\u8FCE\u771F\u662F\u5149\u5F69\u596A\u76EE\uFF01\u88DD\u98FE\u85DD\u8853\u98A8\u683C\u7684 LeVeque \u5927\u5EC8\u8207 Broad Street \u5927\u6A4B\u62F1\u9580\u5728 Scioto \u6CB3\u4E0A\u7DBB\u653E\u7D05\u7DA0\u5149\u8292\uFF0C\u7A4D\u96EA\u7684 Scioto Mile \u6CBF\u9014\u9EDE\u6EFF\u71C8\u4E32\u7684\u6A39\u6728\u9583\u9583\u767C\u4EAE\uFF01"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u767D\u96EA\u769A\u769A\u7684\u5370\u7B2C\u5B89\u7D0D\u6CE2\u5229\u65AF\u7684\u5475\u5475\u5475\u554F\u5019\uFF01\u4EBA\u5011\u7528\u5DE8\u578B\u71C8\u4E32\u88DD\u9EDE\u6574\u5EA7\u5E02\u4E2D\u5FC3\u7D00\u5FF5\u7891\uFF0C\u5C07\u5B83\u8B8A\u6210\u4E00\u68F5\u5DE8\u578B\u8056\u8A95\u6A39\u2014\u2014\u6211\u5011\u5F9E\u5E7E\u82F1\u91CC\u5916\u5C31\u770B\u898B Monument Circle \u4E86\uFF01"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5475\u5475\u5475\uFF0C\u6211\u4F86\u5230\u5C6C\u65BC\u81EA\u5DF1\u7684\u5C0F\u93AE\u2014\u2014\u5370\u7B2C\u5B89\u7D0D\u5DDE\u7684\u8056\u8A95\u8001\u4EBA\u93AE\u56C9\uFF01\u99B4\u9E7F\u5011\u6BCF\u6B21\u90FD\u5805\u6301\u8981\u5728\u93AE\u4E0A\u90A3\u5EA7\u7AE5\u8A71\u822C\u7684\u7BC0\u6176\u57CE\u5821\u4E0A\u7A7A\u591A\u7E5E\u4E00\u5708\uFF0C\u771F\u4E0D\u80FD\u602A\u7260\u5011\uFF01"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u8DEF\u6613\u65AF\u7DAD\u723E\u7684\u561F\u561F\u8072\uFF01\u6211\u671D\u4E0B\u65B9\u5212\u6C34\u524D\u9032\u7684\u8DEF\u6613\u65AF\u7DAD\u723E\u865F\u660E\u8F2A\u8239\u7528\u529B\u63EE\u624B\uFF0C\u7576\u5927\u56DB\u6A4B\u9EDE\u4EAE\u7D05\u7DA0\u71C8\u98FE\u6642\uFF0C\u99B4\u9E7F\u5011\u958B\u5FC3\u5230\u90FD\u5FEB\u8DF3\u8D77\u821E\u4F86\u5566\uFF01"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u7D0D\u4EC0\u7DAD\u723E\u767E\u5E74\u516C\u5712\u7684\u591C\u665A\u4E00\u7247\u5E73\u548C\uFF01\u5E15\u5FB7\u5AE9\u795E\u5EDF\u7684\u5927\u67F1\u5B50\u88AB\u91D1\u8272\u71C8\u5149\u7167\u5F97\u9583\u9583\u767C\u4EAE\uFF0C\u5012\u6620\u5728\u5E73\u975C\u7684\u74E6\u6258\u52A0\u6E56\u9762\u4E0A\u3002\u65C1\u908A\u7684\u516C\u5712\u88E1\uFF0C\u4E00\u68F5\u68F5\u5927\u6A39\u639B\u6EFF\u4E86\u4E00\u9583\u4E00\u9583\u7684\u4E94\u5F69\u71C8\u98FE\u3002"
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u62B5\u9054\u8056\u8DEF\u6613\u65AF\u4E86\uFF01\u99B4\u9E7F\u6C42\u6211\u76F4\u63A5\u98DB\u904E\u5927\u62F1\u9580\uFF0C\u6240\u4EE5\u6211\u5011\u5FEB\u901F\u7E5E\u4E86\u4E00\u5708\u3002\u89AA\u611B\u7684\uFF0C\u5225\u64D4\u5FC3\uFF0C\u6211\u6709\u6293\u7DCA\u5E3D\u5B50\uFF01"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u665A\u5B89\uFF0C\u73FE\u5728\u5230\u8499\u54E5\u99AC\u5229\u4E86\uFF01\u6211\u5011\u6CBF\u8457\u963F\u62C9\u5DF4\u99AC\u6CB3\u98DB\u884C\uFF0C\u7D93\u904E\u767C\u5149\u7684\u660E\u8F2A\u8239\u3001\u767D\u8272\u9732\u5929\u5287\u5834\u548C\u806F\u5408\u8ECA\u7AD9\u3002\u9B0D\u5B50\u7D42\u65BC\u89E3\u51CD\u4E86\uFF0C\u771F\u68D2\uFF01"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5728\u54E5\u65AF\u5927\u9ECE\u52A0\u7684\u8056\u8377\u897F\uFF0C\u597D\u597D\u4EAB\u53D7\u751F\u6D3B\uFF01\u6587\u5316\u5EE3\u5834\u7684\u68CB\u76E4\u683C\u74F7\u78DA\u548C\u77F3\u9020\u5674\u6CC9\u7167\u8000\u5728\u6EAB\u6696\u7684\u71C8\u5149\u4E0B\uFF0C\u5F8C\u65B9\u662F\u71C8\u706B\u901A\u660E\u7684\u570B\u5BB6\u5287\u9662\u3002"
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u52A0\u62C9\u5DF4\u54E5\u7FA4\u5CF6\u7684\u8CBB\u723E\u5357\u8FEA\u7D0D\u5CF6\u4E0A\uFF0C\u4EAB\u53D7\u4E86\u5BE7\u975C\u6642\u5149\uFF01\u62C9\u6606\u5E03\u96F7\u706B\u5C71\u4E0B\uFF0C\u5DE8\u9F9C\u548C\u6D77\u9B23\u8725\u5728\u706B\u5C71\u5CA9\u4E0A\u4F11\u606F\u3002\u6211\u76E1\u91CF\u4E0D\u8B93\u96EA\u6A47\u9234\u767C\u51FA\u8072\u97F3\uFF01"
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u7D10\u5967\u826F\u6CD5\u570B\u5340\uFF0C\u5230\u8655\u50B3\u4F86\u7235\u58EB\u6A02\u548C\u958B\u5FC3\u904E\u7BC0\u7684\u71B1\u9B27\u8072\u97F3\uFF01\u639B\u6EFF\u8568\u985E\u690D\u7269\u7684\u82B1\u5F0F\u935B\u9435\u967D\u53F0\u548C\u7164\u6C23\u71C8\u9583\u9583\u767C\u5149\uFF0C\u4E00\u8F1B\u5FA9\u53E4\u6709\u8ECC\u96FB\u8ECA\u6B63\u7DE9\u7DE9\u6ED1\u904E\u3002"
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5BC6\u897F\u897F\u6BD4\u7684\u5091\u514B\u68EE\uFF0C12 \u6708\u7684\u591C\u665A\u6EAB\u6696\u53C8\u8212\u9069\u3002\u7DA0\u91D1\u76F8\u9593\u7684\u5DDE\u8B70\u6703\u5927\u5EC8\u5713\u9802\u4E0A\uFF0C\u53EF\u4EE5\u770B\u5230\u91D1\u9D70\u9583\u9583\u767C\u5149\uFF0C\u65C1\u908A\u5C31\u662F\u5E02\u4E2D\u5FC3\u4EAE\u8457\u7D05\u5149\u7684\u6176\u795D\u9418\u6A13\u3002\u6BCF\u96BB\u896A\u5B50\u90FD\u585E\u5F97\u6EFF\u6EFF\u6EFF\uFF01"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u9060\u9060\u5C31\u770B\u5230\u4E86\u8CBB\u8036\u7279\u7DAD\u723E\uFF01\u5967\u672D\u514B\u71C8\u7BC0\u9EDE\u4EAE\u4E86\u6574\u500B\u57CE\u93AE\u5EE3\u5834\u3002\u4E0B\u9762\u4EAE\u5230\u6211\u5E7E\u4E4E\u4E0D\u7528\u770B\u5730\u5716\u4E86\uFF01"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u932B\u9054\u62C9\u76AE\u8332\u7684\u4E2D\u5FC3\u6709\u5EA7\u5C0F\u5CF6\uFF01\u6211\u5011\u98DB\u8D8A\u7D50\u51B0\u6CB3\u6D41\u4E0A\u7684\u5169\u5EA7\u6A4B\uFF0C\u62B5\u9054\u5E02\u653F\u5CF6\u3002\u96EA\u6A47\u9234\u8072\u5728\u5BD2\u51B7\u7684\u7A7A\u6C23\u4E2D\u807D\u8D77\u4F86\u771F\u7F8E\u5999\u3002"
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u547C\u2014\u2014\u300C\u98A8\u57CE\u300D\u679C\u7136\u540D\u4E0D\u865B\u50B3\uFF01\u6211\u5011\u4F4E\u7A7A\u63A0\u904E\u7D50\u51B0\u829D\u52A0\u54E5\u6CB3\u4E0A\u7684\u6A4B\u6A11\u6642\uFF0C\u6211\u5F97\u96D9\u624B\u7DCA\u7DCA\u6293\u8457\u5E3D\u5B50\u3002\u5E78\u597D\u99B4\u9E7F\u5011\u4E00\u9EDE\u4E5F\u4E0D\u4ECB\u610F\u5439\u9EDE\u98A8\uFF01"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u767D\u96EA\u5BC6\u723E\u74E6\u57FA\u7684\u5475\u5475\u5475\uFF01\u5C31\u5728\u6211\u5011\u98DB\u63A0\u7A4D\u96EA\u7684\u5E02\u4E2D\u5FC3\u5C4B\u9802\u6642\uFF0C\u6B77\u53F2\u60A0\u4E45\u7684\u5E02\u653F\u5EF3\u9AD8\u8073\u9418\u6A13\u6B63\u597D\u6572\u97FF\u2014\u2014\u9084\u597D\u4ECA\u665A\u6211\u5B8C\u5168\u6E96\u6642\uFF01"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u660E\u5C3C\u963F\u6CE2\u91CC\u65AF\u9019\u88E1\u597D\u51B7\uFF0C\u4E0D\u591A\u7A7F\u9EDE\u8863\u670D\u4E0D\u884C\uFF01\u6211\u5011\u98DB\u8D8A\u4E86\u7D50\u51B0\u7684\u5BC6\u897F\u897F\u6BD4\u6CB3\uFF0C\u5E95\u4E0B\u5C31\u662F\u90A3\u5EA7\u77F3\u982D\u62F1\u6A4B\u3002\u6211\u7684\u9F3B\u5B50\u4ECA\u665A\u7D05\u5F97\u8DDF\u6211\u7684\u5916\u5957\u4E00\u6A23\uFF01"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6EAB\u5C3C\u4F2F\u597D\u51B7\uFF01\u5728\u91CC\u723E\u4EBA\u884C\u6A4B\u9AD8\u8073\u7684\u767D\u8272\u5C16\u5854\u4E0B\uFF0C\u8857\u908A\u6EAB\u6696\u7684\u71C8\u7C60\u7167\u4EAE\u4E86\u798F\u514B\u65AF\u7D50\u51B0\u7684\u6CB3\u4E0A\u6E9C\u51B0\u9053\u3002\u9084\u597D\u6211\u5E36\u4E86\u6700\u4FDD\u6696\u7684\u624B\u5957\uFF01"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u665A\u7684\u6CD5\u6208\u597D\u51B7\uFF01\u6211\u5011\u6ED1\u7FD4\u98DB\u904E\u8001\u4E3B\u6A13\u7684\u7D05\u8272\u5854\u6A13\uFF0C\u5E95\u4E0B\u662F\u767D\u96EA\u769A\u769A\u7684\u5E38\u9752\u6A39\u3002\u5E78\u597D\u99B4\u9E7F\u559C\u6B61\u5BD2\u51B7\u7684\u5929\u6C23\uFF01"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u597D\u51B7\uFF01\u8607\u7011\u7011\u5E03\u516C\u5712\u7684\u6C34\u9727\u5DEE\u9EDE\u628A\u6211\u7684\u9B0D\u9B1A\u51CD\u50F5\u4E86\uFF01\u53E4\u8001\u77F3\u78E8\u574A\u65C1\u7684\u51B0\u7011\u5E03\uFF0C\u5728\u7DA0\u8272\u548C\u91D1\u8272\u7684\u71C8\u5149\u4E0B\u9583\u9583\u767C\u4EAE\u3002\u5E78\u597D\u6211\u5011\u662F\u7528\u98DB\u7684\uFF01"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u8981\u5F9E\u5167\u5E03\u62C9\u65AF\u52A0\u7684\u6797\u80AF\u5E02\u555F\u7A0B\u4E86\uFF01\u6211\u5011\u5411\u91D1\u8272\u5713\u9802\u7684\u5DDE\u8B70\u6703\u5927\u5EC8\u63EE\u624B\uFF0C\u9806\u4FBF\u7784\u4E86\u5E7E\u773C\u505C\u5728\u4E7E\u8349\u5E02\u5834\u3001\u639B\u6EFF\u71C8\u98FE\u7684\u820A\u84B8\u6C7D\u706B\u8ECA\u548C\u7D05\u8272\u68DA\u8ECA\u3002"
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u767D\u96EA\u769A\u769A\u7684\u52DE\u502B\u65AF\u7684\u5475\u5475\u5475\u554F\u5019\uFF01\u5E02\u4E2D\u5FC3\u7684\u9418\u6A13\u5B9B\u5982\u51AC\u65E5\u57CE\u5821\u822C\u9583\u8000\uFF0C\u6B63\u5C0D\u9762\u5C31\u662F South Park \u7480\u74A8\u7684\u91D1\u8272\u71C8\u5149\u96A7\u9053\u8207\u4E94\u5F69\u7E7D\u7D1B\u7684\u7BC0\u65E5\u5F69\u6A39\uFF01"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u571F\u723E\u6C99\u5E02\u4E2D\u5FC3\u4E86\uFF0C\u4F60\u597D\u55CE\uFF1F\u4ECA\u665A\uFF0C\u9AD8\u8073\u7684\u88DD\u98FE\u85DD\u8853\u98A8\u683C\u5854\u6A13\u4EAE\u8D77\u7DA0\u91D1\u8272\u7684\u71C8\u5149\uFF0C\u4E0B\u65B9\u7684\u5EE3\u5834\u4E0A\u9084\u6709\u4E00\u68F5\u5DE8\u5927\u7684\u6A39\uFF0C\u639B\u6EFF\u4E86\u904E\u7BC0\u7684\u88DD\u98FE\u3002"
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u9054\u62C9\u65AF\u7684\u554F\u5019\uFF01\u5FB7\u5DDE\u7684\u4E00\u5207\u679C\u7136\u90FD\u6C23\u6D3E\u975E\u51E1\u2014\u2014\u6211\u5011\u98DB\u8D8A\u57CE\u5E02\u4E0A\u7A7A\u6642\uFF0C\u91CD\u9022\u5854\u7480\u74A8\u7684\u7403\u9AD4\u548C\u9713\u8679\u52FE\u52D2\u7684\u5929\u969B\u7DDA\u5C31\u5728\u91D1\u8272\u71C8\u4E32\u9EDE\u7DB4\u7684\u6A39\u68A2\u4E0A\u65B9\u9583\u9583\u767C\u5149\uFF01"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u8499\u7279\u96F7\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u6696\u6696\u7684\u6B65\u9053\u71C8\u6CBF\u8457\u5F4E\u5F4E\u66F2\u66F2\u7684\u8056\u9732\u897F\u4E9E\u6B65\u9053\u904B\u6CB3\u5EF6\u4F38\uFF0C\u7D93\u904E\u99AC\u978D\u5C71\u5C71\u4E0B\u82AC\u8FEA\u591A\u62C9\u516C\u5712\u53E4\u8001\u7684\u7D05\u78DA\u9AD8\u7210\u3002"
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u74DC\u9054\u62C9\u54C8\u62C9\u50B3\u4F86\u71B1\u60C5\u7684\u58A8\u897F\u54E5\u8857\u982D\u6A02\u968A\u65CB\u5F8B\uFF01\u5361\u5DF4\u5C3C\u4E9E\u65AF\u6551\u6FDF\u9662\u6709\u9EC3\u9EC3\u7684\u5F4E\u5F4E\u62F1\u9580\uFF0C\u9084\u6709\u6F02\u4EAE\u7684\u935B\u9435\u6DBC\u4EAD\uFF01\u5728\u65C1\u908A\u4E00\u6392\u85CD\u8272\u9F8D\u820C\u862D\u7684\u966A\u4F34\u4E0B\uFF0C\u5230\u8655\u9583\u9583\u767C\u5149\u3002"
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5230\u58A8\u897F\u54E5\u57CE\u4E86\uFF0C\u8056\u8A95\u5FEB\u6A02\uFF01\u767D\u8272\u5927\u7406\u77F3\u85DD\u8853\u5BAE\u7684\u5713\u9802\u9583\u9583\u767C\u5149\uFF0C\u6709\u8457\u91D1\u76DE\u82B1\u8207\u7956\u6BCD\u7DA0\u822C\u7684\u6F02\u4EAE\u8272\u8ABF\uFF0C\u4E00\u65C1\u662F\u92EA\u6EFF\u8056\u8A95\u7D05\u548C\u71C8\u706B\u9EDE\u9EDE\u7684\u963F\u62C9\u7C73\u9054\u4E2D\u592E\u516C\u5712\u3002"
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u9060\u5728\u5357\u592A\u5E73\u6D0B\u7684\u5FA9\u6D3B\u7BC0\u5CF6\uFF01\u6211\u5411\u4E94\u5EA7\u53E4\u8001\u7684\u6469\u827E\u77F3\u50CF\u81F4\u656C\uFF0C\u5B83\u5011\u975C\u975C\u5730\u7AD9\u5728\u661F\u7A7A\u4E0B\u7684\u6D77\u5CB8\u5E73\u53F0\u4E0A\u3002"
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u592A\u5E73\u6D0B\u8207\u79D1\u723E\u7279\u65AF\u6D77\u76F8\u9047\u7684\u5730\u65B9\uFF0C\u8DDF\u4F60\u9053\u8072\u665A\u5B89\uFF01\u5728\u5361\u6CE2\u8056\u76E7\u5361\u65AF\uFF0C\u60C5\u4EBA\u6D77\u7058\u7684\u91D1\u8272\u6C99\u7063\u4E00\u8DEF\u5EF6\u4F38\u5230\u5929\u7136\u77F3\u62F1\u9580\uFF0C\u61F8\u5D16\u4E0A\u9577\u6EFF\u5927\u5927\u7684\u67F1\u72C0\u4ED9\u4EBA\u638C\u3002"
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u770B\u770B\u5C71\u4E0A\u7684\u661F\u661F\uFF0C\u7167\u4EAE\u4E86\u827E\u723E\u5E15\u7D22\uFF01\u5BCC\u862D\u514B\u6797\u5C71\u8108\u9AD8\u4F4E\u4E0D\u5E73\u7684\u5C71\u810A\u4E0B\uFF0C\u4E00\u6392\u6392\u6EAB\u6696\u7684\u5C0F\u7D19\u888B\u71C8\u7C60\uFF0C\u6CBF\u8457\u6C99\u6F20\u571F\u576F\u7246\u6563\u767C\u51FA\u67D4\u548C\u5149\u8292\u3002"
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u665A\u98DB\u904E\u7F85\u65AF\u5A01\u723E\u4E0A\u7A7A\u7684\u96E3\u9053\u53EA\u6709\u6211\u5011\u55CE\uFF1F\u6211\u5011\u5411\u4E3B\u8857\u4E0A\u767C\u8457\u7DA0\u5149\u7684\u5916\u661F\u4EBA\u8DEF\u71C8\u548C\u4E00\u6247\u9713\u8679\u884C\u661F\u6AE5\u7A97\u812B\u5E3D\u81F4\u610F\u2014\u2014\u9023\u99B4\u9E7F\u90FD\u958B\u5FC3\u5730\u671D\u5B83\u5011\u7728\u4E86\u7728\u773C\uFF01"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u79D1\u7F85\u62C9\u591A\u6CC9\u4E0A\u7A7A\uFF0C\u6D1B\u78EF\u5C71\u8108\u7684\u591C\u665A\u6709\u4E9B\u6DBC\u610F\uFF01\u773E\u795E\u82B1\u5712\u88E1\u7D05\u7D05\u7684\u5C0F\u5CA9\u5CF0\uFF0C\u982D\u4E0A\u9084\u84CB\u8457\u767D\u767D\u8584\u8584\u7684\u96EA\u82B1\uFF0C\u5728\u9AD8\u9AD8\u5927\u5927\u7684\u6D3E\u514B\u5CF0\u524D\uFF0C\u4E00\u8D77\u6563\u767C\u6EAB\u6696\u7684\u5149\u3002"
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u767D\u96EA\u769A\u769A\u7684\u535A\u723E\u5FB7\u7684\u7BC0\u65E5\u554F\u5019\uFF01\u5F9E Chautauqua \u516C\u5712\u671B\u53BB\uFF0CFlatirons \u8EAB\u65C1 Flagstaff \u5C71\u4E0A\u90A3\u9846\u5DE8\u578B\u9583\u4EAE\u661F\u661F\u683C\u5916\u8000\u773C\u2014\u2014\u771F\u662F\u96EA\u6A47\u6700\u68D2\u7684\u71C8\u5854\uFF01"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u61F7\u4FC4\u660E\u5DDE\u62C9\u52D2\u7C73\u4E0A\u7A7A\uFF0C\u591C\u665A\u53C8\u51B0\u53C8\u51B7\uFF01\u904E\u7BC0\u71C8\u98FE\u6CBF\u8457\u6B77\u53F2\u60A0\u4E45\u7684\u78DA\u9020\u706B\u8ECA\u7AD9\u548C\u5FA9\u53E4\u96EA\u5730\u5217\u8ECA\u9583\u720D\uFF0C\u7DAD\u9054\u4F0D\u7684\u5E73\u539F\u4E0A\u77D7\u7ACB\u8457\u8986\u84CB\u767D\u96EA\u7684\u82B1\u5D17\u5CA9\u5DE8\u77F3\u3002"
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5361\u52A0\u5229\u4E0A\u7A7A\u9AD4\u6703\u5230\u4E86\u5BD2\u51B7\u7684\u51AC\u591C\uFF01\u6211\u5011\u6CBF\u8457\u5F13\u6CB3\u524D\u9032\uFF0C\u98DB\u904E\u5F4E\u66F2\u7684\u7D05\u8272\u548C\u5E73\u6A4B\uFF0C\u5E02\u4E2D\u5FC3\u660E\u4EAE\u7684\u5929\u969B\u7DDA\u7167\u4EAE\u4E86\u8986\u6EFF\u767D\u96EA\u7684\u6CB3\u5CB8\u3002"
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u665A\u611B\u5FB7\u8499\u541E\u7684\u6CB3\u8C37\u767D\u96EA\u9744\u9744\uFF01\u6211\u5011\u98DB\u8D8A\u4E86\u7A46\u5854\u7279\u6EAB\u5BA4\u7684\u56DB\u5EA7\u73BB\u7483\u91D1\u5B57\u5854\uFF0C\u5B83\u5011\u5728\u5E02\u5340\u9AD8\u6A13\u524D\u9583\u8000\u8457\u91D1\u3001\u7DA0\u3001\u7D05\u7684\u6F02\u4EAE\u5149\u8292\u3002"
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u300C\u6A4B\u6881\u4E4B\u57CE\u300D\u85A9\u514B\u5C6F\u5230\u4E86\uFF0C\u9019\u88E1\u51B7\u5230\u767C\u6296\uFF01\u6211\u5011\u7E5E\u8457\u6CB3\u5CB8\u908A\u7684\u57CE\u5821\u5F0F\u98EF\u5E97\u98DB\u884C\uFF0C\u98EF\u5E97\u6709\u8457\u7DA0\u8272\u9285\u88FD\u5C16\u9802\uFF1B\u9084\u8D8A\u904E\u62F1\u5F62\u7684\u767E\u8001\u532F\u5927\u6A4B\uFF0C\u6A4B\u4E0B\u7684\u6CB3\u6D41\u90FD\u7D50\u51B0\u4E86\u3002"
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u4F4D\u65BC\u5927\u718A\u6E56\u6700\u5317\u7AEF\u7684\u8FF4\u8072\u7063\uFF01\u6211\u5011\u7684\u4E0B\u65B9\u662F\u5D0E\u5D87\u7684\u96EA\u5D16\u3001\u9577\u6EFF\u96F2\u6749\u7684\u5CF6\u5DBC\u548C\u5EE3\u95CA\u7684\u85CD\u8272\u7D50\u51B0\u6E56\uFF0C\u5317\u6975\u5149\u5728\u982D\u4E0A\u821E\u52D5\u3002"
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u80B2\u7A7A\u5730\u5340\u7684\u591C\u665A\u4E00\u7247\u5BE7\u975C\uFF0C\u9019\u88E1\u662F\u6B77\u53F2\u60A0\u4E45\u7684\u56DB\u5341\u82F1\u91CC\u93AE\uFF01\u6211\u5011\u7DE9\u7DE9\u98DB\u904E\u767D\u96EA\u8986\u84CB\u7684\u514B\u6717\u4EE3\u514B\u6728\u5C4B\uFF0C\u770B\u8457\u7D50\u51B0\u7684\u56DB\u5341\u82F1\u91CC\u6CB3\u548C\u80B2\u7A7A\u6CB3\u5728\u661F\u7A7A\u4E0B\u4EA4\u6703\u3002"
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u7B49\u7B49\uFF0C\u99B4\u9E7F\u5DEE\u9EDE\u5728\u7C73\u8607\u62C9\u505C\u4E0B\u96EA\u6A47\uFF01\u7260\u5011\u767C\u73FE\u514B\u62C9\u514B\u798F\u514B\u6CB3\u908A\u6709\u4E00\u5EA7\u767C\u5149\u7684\u65CB\u8F49\u6728\u99AC\uFF0C\u60F3\u53BB\u73A9\u4E00\u73A9\u3002\u6211\u7B54\u61C9\u591A\u7D66\u7260\u5011\u4E00\u4E9B\u80E1\u863F\u8514\u7576\u505A\u88DC\u511F\u3002"
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u665A\u7D93\u904E\u4E86\u535A\u4F0A\u897F\uFF01\u9019\u500B\u820A\u706B\u8ECA\u7AD9\u5EFA\u65BC 1925 \u5E74\uFF0C\u5C31\u77D7\u7ACB\u5728\u666E\u62C9\u7279\u82B1\u5712\u51B0\u51CD\u7684\u6C60\u5858\u4E0A\u65B9\uFF0C\u5F8C\u65B9\u662F\u767D\u96EA\u9744\u9744\u7684\u5C71\u4E18\uFF0C\u666F\u8272\u7F8E\u4E0D\u52DD\u6536\u3002\u9019\u88E1\u7684\u6BCF\u6839\u7159\u56EA\u90FD\u6E05\u5F97\u5F88\u4E7E\u6DE8\uFF01"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u5167\u83EF\u9054\u5DDE\u57C3\u723E\u79D1\uFF0C\u4F60\u597D\u55CE\uFF01\u767D\u96EA\u769A\u769A\u7684\u7D05\u5BF6\u77F3\u5C71\u8108\u4E0B\uFF0C\u5929\u7A7A\u7E41\u661F\u5BC6\u5E03\u3002\u5B8F\u5049\u7684\u77F3\u9020\u6CD5\u9662\u548C\u88AB\u9EDE\u4EAE\u7684\u5E38\u9752\u6A39\uFF0C\u5728\u51AC\u591C\u88E1\u9583\u9583\u767C\u5149\uFF01"
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9E7D\u6E56\u57CE\u5C71\u5340\u525B\u4E0B\u904E\u96EA\uFF01\u6211\u5011\u98DB\u904E\u6ED1\u96EA\u5834\u548C\u975C\u6084\u6084\u7684\u7A7A\u4E2D\u7E9C\u6905\uFF0C\u99B4\u9E7F\u5011\u5DEE\u9EDE\u8981\u6C42\u628A\u8E44\u5B50\u63DB\u6210\u6ED1\u96EA\u677F\uFF01"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u9CF3\u51F0\u57CE\u7684\u6EAB\u6696\u6C99\u6F20\u554F\u5019\uFF01\u4E5F\u53EA\u6709\u4E9E\u5229\u6851\u90A3\u6703\u5728\u68D5\u6ADA\u6A39\u4E0B\u628A\u4E0A\u5343\u500B\u9583\u4EAE\u767D\u8272\u98A8\u6EFE\u8349\u5806\u6210\u5DE8\u578B\u7BC0\u65E5\u6A39\u2014\u2014\u9023\u99B4\u9E7F\u90FD\u5FCD\u4E0D\u4F4F\u54AF\u54AF\u7B11\u500B\u4E0D\u505C\uFF01"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u571F\u6851\u7684\u7D22\u8AFE\u862D\u6C99\u6F20\uFF0C\u5929\u4E0A\u661F\u5149\u9EDE\u9EDE\uFF01\u767D\u8272\u7684\u5929\u6587\u53F0\u5713\u9802\u5728\u5C71\u810A\u4E0A\u9583\u9583\u767C\u5149\uFF0C\u4E0B\u65B9\u662F\u4E00\u68F5\u68F5\u9AD8\u9AD8\u5927\u5927\u7684\u591A\u81C2\u4ED9\u4EBA\u638C\uFF0C\u7AD9\u5728\u5CA9\u77F3\u659C\u5761\u4E0A\u4EF0\u671B\u661F\u7A7A\u3002"
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5728\u8056\u5730\u7259\u54E5\u5B8C\u5168\u7528\u4E0D\u4E0A\u96EA\u9774\uFF01\u98DB\u8D8A\u5DF4\u723E\u535A\u4E9E\u516C\u5712\u6642\uFF0C\u6211\u628A\u570D\u5DFE\u9B06\u4E86\u958B\u4F86\u3002\u6EAB\u5BA4\u690D\u7269\u5712\u9583\u8000\u8457\u7D05\u3001\u7DA0\u3001\u91D1\u7684\u71C8\u5149\uFF0C\u5168\u90FD\u5012\u6620\u5728\u767E\u5408\u6C60\u4E2D\u3002"
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u55E8\uFF0C\u6211\u5011\u5230\u6D1B\u6749\u78EF\u4E86\uFF01\u9577\u6EFF\u68D5\u6ADA\u6A39\u7684\u5C71\u4E18\u4E0A\uFF0C\u6709\u5EA7\u7DA0\u8272\u5927\u5713\u9802\u7684\u5929\u6587\u53F0\u3002\u6211\u63EE\u4E86\u63EE\u624B\uFF0C\u5E0C\u671B\u6C92\u4EBA\u5F9E\u671B\u9060\u93E1\u770B\u5230\u6211\u5011\u7684\u96EA\u6A47\uFF01\u9019\u5EA7\u57CE\u5E02\u7684\u71C8\u5149\u4E00\u671B\u7121\u969B\u3002"
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u62C9\u65AF\u7DAD\u52A0\u65AF\u7684\u6B61\u8FCE\u771F\u662F\u8000\u773C\u596A\u76EE\uFF01\u5728\u6C99\u6F20\u661F\u7A7A\u8207\u639B\u6EFF\u71C8\u98FE\u7684\u68D5\u6ADA\u6A39\u4E0B\uFF0C\u5FA9\u53E4\u9713\u8679\u62DB\u724C\u9583\u8000\u751F\u8F1D\u2014\u2014\u9023\u99B4\u9E7F\u5011\u90FD\u60F3\u8D95\u7DCA\u62CD\u5F35\u7167\u5462\uFF01"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u512A\u52DD\u7F8E\u5730\u5C71\u8C37\u7684\u666F\u8272\u597D\u6F02\u4EAE\uFF01\u6C90\u6D74\u5728\u6708\u5149\u4E0B\u7684\u914B\u9577\u5CA9\u3001\u6234\u8457\u767D\u96EA\u5E3D\u5B50\u7684\u534A\u5713\u9802\uFF0C\u9084\u6709\u9280\u5149\u9583\u9583\u7684\u65B0\u5A18\u9762\u7D17\u7011\u5E03\uFF0C\u4FEF\u77B0\u8457\u9EDE\u71C8\u7684\u5C0F\u6728\u5C4B\u548C\u9ED8\u585E\u5FB7\u6CB3\u3002"
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u665A\u820A\u91D1\u5C71\u4E00\u9EDE\u9727\u90FD\u6C92\u6709\uFF0C\u771F\u662F\u592A\u5E78\u904B\u4E86\uFF01\u99B4\u9E7F\u5011\u958B\u5FC3\u6975\u4E86\uFF0C\u76F4\u63A5\u5F9E\u91D1\u9580\u5927\u6A4B\u4E0A\u7A7A\u4FEF\u885D\u904E\u53BB\uFF0C\u60E1\u9B54\u5CF6\u4E0A\u90A3\u5EA7\u660E\u4EAE\u7684\u71C8\u5854\u66F4\u662F\u6307\u5F15\u6211\u5011\u98DB\u5411\u79D1\u4F0A\u7279\u5854\u7684\u597D\u5E6B\u624B\uFF01"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u96F7\u4E01\u7684\u4F73\u7BC0\u795D\u798F\uFF01\u5728\u767D\u96EA\u769A\u769A\u7684\u6C99\u65AF\u5854\u5C71\u4E0B\uFF0C\u4E00\u8F1B\u7BC0\u65E5\u5C0F\u706B\u8ECA\u6B63\u7A7F\u68AD\u5728\u7480\u74A8\u7684\u6CB3\u7554\u71C8\u6D77\u4E4B\u9593\uFF0C\u99B4\u9E7F\u5011\u770B\u5F97\u5DEE\u9EDE\u5728\u534A\u7A7A\u4E2D\u505C\u4E86\u4E0B\u4F86\uFF01"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u6E96\u6642\u5230\u4E86\u5967\u52D2\u5CA1\u5DDE\u5C24\u91D1\u4E0A\u7A7A\uFF01\u5728\u6FD5\u6ED1\u7684\u9435\u8ECC\u65C1\uFF0C\u8001\u820A\u7684\u7D05\u78DA\u706B\u8ECA\u7AD9\u9583\u9583\u767C\u5149\uFF0C\u9580\u53E3\u639B\u8457\u82B1\u5708\uFF0C\u5EE3\u5834\u4E0A\u9084\u6709\u4E00\u68F5\u9583\u720D\u8457\u5149\u8292\u7684\u51B7\u6749\u6A39\u3002"
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4F86\u81EA\u4FC4\u52D2\u5CA1\u5DDE\u6CE2\u7279\u862D\u7684\u7BC0\u65E5\u554F\u5019\uFF01\u9AD8\u8073\u51B7\u6749\u4E0B\uFF0CPeacock Lane \u6BCF\u4E00\u68DF\u7AE5\u8A71\u822C\u7684\u90FD\u9438\u5C0F\u5C4B\u90FD\u5728\u7D30\u96E8\u6F64\u6FD5\u7684\u8857\u9053\u4E0A\u9583\u8000\u2014\u2014\u611F\u89BA\u5C31\u50CF\u98DB\u904E\u4E00\u689D\u62D0\u6756\u7CD6\u8DD1\u9053\uFF01"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u4E0D\u5F97\u4E0D\u5728\u5854\u79D1\u99AC\u4E0A\u7A7A\u8E29\u524E\u8ECA\uFF01\u5728\u798F\u65AF\u6C34\u9053\u4E0A\u65B9\uFF0C\u53EF\u4EE5\u770B\u898B\u83AB\u745E\u6469\u6839\u5927\u6A4B\u8207\u9060\u8655\u7684\u96F7\u5C3C\u723E\u5C71\u76F8\u6620\u6210\u8DA3\uFF0C\u666F\u8272\u592A\u6F02\u4EAE\u4E86\uFF01"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u665A\u7684\u897F\u96C5\u5716\u661F\u5149\u71E6\u721B\u3001\u591C\u672A\u7720\uFF01\u767C\u5149\u7684\u98DB\u789F\u9802\u9AD8\u5854\u3001\u512A\u96C5\u7684\u767D\u8272\u62F1\u9580\uFF0C\u9084\u6709\u7DA0\u767D\u76F8\u9593\u7684\u6E21\u8F2A\uFF0C\u5728\u827E\u7565\u7279\u7063\u4E0A\u9583\u9583\u767C\u4EAE\u3002"
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9019\u88E1\u662F\u6EAB\u54E5\u83EF\u6C34\u5CB8\uFF0C\u795D\u4F60\u4F73\u7BC0\u5FEB\u6A02\uFF01\u98DB\u8D8A\u5E03\u62C9\u5FB7\u5167\u7063\u6642\uFF0C\u6211\u5011\u4E00\u770B\u5230\u767D\u96EA\u9744\u9744\u7684\u5C71\u5CF0\u4E0B\uFF0C\u6D77\u6FF1\u7684\u4E94\u500B\u98A8\u5E06\u9583\u8000\u8457\u7BC0\u6176\u7684\u7D05\u7DA0\u5149\u8292\uFF0C\u90FD\u4E0D\u7981\u6B61\u547C\u8D77\u4F86\u3002"
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5011\u5728\u55AC\u6CBB\u738B\u5B50\u57CE\uFF0C\u98DB\u8D8A\u5167\u67E5\u79D1\u6CB3\u8207\u83F2\u6C99\u6CB3\u7684\u4EA4\u532F\u8655\uFF01\u6211\u5011\u98DB\u8D8A\u71C8\u706B\u901A\u660E\u7684\u55AC\u6CBB\u5821\u9435\u8DEF\u6A4B\uFF0C\u4E0B\u65B9\u662F\u8986\u6EFF\u767D\u96EA\u7684\u96F2\u6749\u6A39\uFF0C\u982D\u9802\u4E0A\u5247\u6709\u7DA0\u8272\u7684\u5317\u6975\u5149\u3002"
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6CBF\u8457\u6D77\u5CB8\u98DB\u5230\u963F\u62C9\u65AF\u52A0\u5DDE\u7684\u932B\u7279\u5361\uFF01\u6211\u5411\u6E2F\u53E3\u88E1\u71C8\u706B\u901A\u660E\u7684\u6F01\u8239\u63EE\u624B\uFF0C\u9AD8\u5927\u7684\u897F\u7279\u5361\u96F2\u6749\u5F8C\u65B9\uFF0C\u767D\u96EA\u769A\u769A\u7684\u4E09\u59D0\u59B9\u5CF0\u975C\u975C\u77D7\u7ACB\u3002"
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5B89\u514B\u62C9\u6CBB\u7D50\u51B0\u7684\u5EAB\u514B\u7063\u4E0A\u7A7A\u5728\u653E\u7159\u706B\uFF01\u6211\u5011\u907F\u958B\u4E86\u5728\u5E02\u5340\u5929\u969B\u7DBB\u653E\u7684\u7159\u706B\uFF0C\u9084\u770B\u5230\u767D\u769A\u769A\u7684\u695A\u52A0\u5947\u5C71\u8108\u4E0A\u7A7A\u6709\u4E00\u9846\u9583\u8000\u5927\u661F\u661F\uFF0C\u5FCD\u4E0D\u4F4F\u63EE\u624B\u81F4\u610F\uFF01"
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6211\u5728\u963F\u62C9\u65AF\u52A0\u5DDE\u9EA5\u683C\u62C9\u65AF\u4EA4\u5230\u65B0\u670B\u53CB\uFF01\u6709\u4E00\u67B6\u88DD\u6709\u6ED1\u96EA\u677F\u7684\u7D05\u8272\u5C0F\u578B\u8352\u91CE\u98DB\u6A5F\uFF0C\u505C\u5728\u7D50\u51B0\u7684\u5361\u65AF\u79D1\u594E\u59C6\u6CB3\u7554\uFF0C\u65C1\u908A\u9084\u6709\u9593\u5C0F\u6728\u5C4B\u3002\u771F\u9AD8\u8208\u770B\u5230\u53E6\u4E00\u4F4D\u51AC\u5B63\u98DB\u884C\u54E1\uFF01"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5FEB\uFF01\u5FEB\uFF01\u885D\u554A\uFF01\u6211\u5011\u525B\u525B\u98DB\u8D8A\u4E86\u963F\u62C9\u65AF\u52A0\u8AFE\u59C6\u8457\u540D\u7684\u96F2\u6749\u7D42\u9EDE\u62F1\u9580\uFF0C\u982D\u4E0A\u6709\u821E\u52D5\u7684\u7DA0\u8272\u5317\u6975\u5149\uFF0C\u6D77\u9762\u4E0A\u5247\u6709\u6F02\u6D6E\u7684\u6D77\u51B0\u3002"
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u963F\u56C9\u54C8\uFF0C\u6211\u5011\u5230\u53EF\u611B\u5CF6\u7684\u5229\u80E1\u57C3\u56C9\uFF01\u99B4\u9E7F\u5011\u653E\u6162\u901F\u5EA6\uFF0C\u6B23\u8CDE\u5A01\u9678\u4E9E\u96D9\u7011\u5E03\u98DB\u6FFA\u9032\u68D5\u6ADA\u6A39\u74B0\u7E5E\u7684\u53E2\u6797\u6C34\u6F6D\u3002\u8DD1\u5B8C\u9019\u8D9F\u884C\u7A0B\u5F8C\uFF0C\u6211\u53EF\u80FD\u5F97\u53BB\u6D77\u7058\u5C0F\u7761\u4E00\u4E0B\uFF01"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u963F\u56C9\u54C8\uFF0C\u6211\u5011\u5230\u74E6\u4F0A\u5E15\u80E1\u56C9\uFF01\u5F9E\u963F\u62C9\u65AF\u52A0\u4E00\u8DEF\u5230\u6B50\u80E1\u5CF6\uFF0C\u9019\u88E1\u6EAB\u6696\u7684\u5FAE\u98A8\u5439\u8D77\u4F86\u771F\u8212\u670D\u3002\u5728\u590F\u5A01\u5937\u7A2E\u690D\u5712\u6751\uFF0C\u7BC0\u6176\u71C8\u98FE\u9EDE\u4EAE\u4E86\u7D05\u8272\u5927\u5EF3\u3001\u53E4\u8001\u6751\u820D\u548C\u68D5\u6ADA\u6A39\u3002"
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u963F\u56C9\u54C8\uFF0C\u6211\u5011\u5230\u83AB\u6D1B\u51F1\u5CF6\u56C9\uFF01\u98DB\u8D8A\u7FE0\u7DA0\u7684\u6D77\u5D16\u6642\uFF0C\u6211\u5011\u4E5F\u5411\u5361\u52DE\u5E15\u5E15\u534A\u5CF6\u4E0A\u9AD8\u8073\u7684\u767D\u8272\u71C8\u5854\u63EE\u624B\u81F4\u610F\u3002"
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u54C7\uFF0C\u8302\u5B9C\u5CF6\u7684\u6C34\u82B1\u771F\u9A5A\u4EBA\uFF01\u5EA7\u982D\u9BE8\u5F9E\u96EA\u6A47\u4E0B\u65B9\u7684\u6D77\u7063\u4E00\u8E8D\u800C\u51FA\uFF01\u5728\u5CB8\u4E0A\uFF0C\u9EDE\u8D77\u71C8\u4F86\u7684\u68D5\u6ADA\u6A39\u548C\u6176\u795D\u904E\u7BC0\u7684\u6A39\u77D7\u7ACB\u5728\u897F\u8302\u5B9C\u5C71\u4E0B\u3002\u5C31\u5FEB\u5B8C\u6210\u4E86\uFF01"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u55E8\uFF0C\u6211\u5011\u4F86\u5230\u4E86\u6700\u5F8C\u4E00\u7AD9\u5E0C\u6D1B\uFF01\u4ECA\u665A\uFF0C\u5C31\u9023\u7D05\u8272\u6A4B\u6881\u548C\u68D5\u6ADA\u6A39\u5F8C\u65B9\u7684\u6BDB\u7D0D\u57FA\u706B\u5C71\uFF0C\u5C71\u9802\u4E5F\u8986\u84CB\u8457\u767D\u96EA\u3002\u89AA\u611B\u7684\uFF0C\u71D2\u9EDE\u958B\u6C34\uFF0C\u6211\u6B63\u5728\u56DE\u5BB6\u7684\u8DEF\u4E0A\uFF01"
  }
};
function getPostcardForDestination(destination, nextDestination = null) {
  if (!destination || !destination.id) {
    return null;
  }
  const entry = POSTCARDS_BY_STOP_ID[destination.id];
  if (!entry) {
    return null;
  }
  return {
    id: entry.id,
    city: destination.city || '',
    region: destination.region || '',
    frontUrl: entry.frontUrl,
    frontSmallUrl: entry.frontSmallUrl,
    postmarkDay: entry.postmarkDay,
    nextCity: nextDestination && nextDestination.id !== 'landing' ? nextDestination.city || '' : '',
    message: entry.getMessage()
  };
}
function hashStopId(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = hash * 31 + id.charCodeAt(i) >>> 0;
  }
  return hash;
}
function postmarkDayForDestination(destination) {
  if (typeof destination.arrival === 'number' && Number.isFinite(destination.arrival) && destination.arrival > 0) {
    const tzOffsetSec = destination.details && typeof destination.details.timezone === 'number' ? destination.details.timezone : 0;
    const day = new Date(destination.arrival + tzOffsetSec * 1000).getUTCDate();
    if (day === 24 || day === 25) {
      return day;
    }
  }
  return 24;
}
function getFallbackNoteForDestination(destination, nextDestination = null) {
  if (!destination || !destination.id || NON_CITY_STOP_IDS.has(destination.id)) {
    return null;
  }
  const city = destination.city || '';
  const variant = POSTCARD_FALLBACK_NOTES[hashStopId(destination.id) % POSTCARD_FALLBACK_NOTES.length];
  return {
    id: destination.id,
    city,
    region: destination.region || '',
    postmarkDay: postmarkDayForDestination(destination),
    nextCity: nextDestination && nextDestination.id !== 'landing' ? nextDestination.city || '' : '',
    message: variant.getMessage().replace('{city}', city),
    stickerKind: variant.stickerKind,
    stickerUrl: variant.stickerUrl,
    noteOnly: true
  };
}
const sheet = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet.replaceSync(":host{display:block;font-family:\"Google Sans\",\"Roboto\",sans-serif;user-select:none}.postcard-wrapper{display:flex;flex-direction:column;align-items:center;gap:12px}.postcard-scene{container-type:inline-size;width:var(--postcard-width, min(640px, calc(100vw - 200px), calc((100vh - 220px) * 4 / 3)));aspect-ratio:4/3;perspective:1200px;cursor:pointer;position:relative;outline:none}@media(max-width: 600px){.postcard-scene{width:var(--postcard-width, min(calc(100vw - 44px), calc((100vh - 170px) * 4 / 3)))}}@media(max-height: 520px){.postcard-scene{width:var(--postcard-width, min(calc(100vw - 140px), calc((100vh - 96px) * 4 / 3)))}}@media(min-width: 1400px){:host([fullscreen]) .postcard-scene{width:var(--postcard-width, min(800px, calc(100vw - 240px), calc((100vh - 260px) * 4 / 3)))}}@media(min-width: 2200px){:host([fullscreen]) .postcard-scene{width:var(--postcard-width, min(1280px, calc(100vw - 360px), calc((100vh - 360px) * 4 / 3)))}}.postcard-scene:focus-visible .postcard-face{box-shadow:0 0 0 4px #ffeb3b,0 12px 32px rgba(0,0,0,.35)}.postcard-scene.note-only{cursor:default}.postcard-scene.non-interactive{cursor:inherit}.postcard-face{position:absolute;inset:0;border-radius:10px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform .65s cubic-bezier(0.22, 1, 0.36, 1);box-shadow:0 12px 28px rgba(0,0,0,.3);background:#fffdf7;box-sizing:border-box}.postcard-front{border:6px solid #fff;transform:rotateY(0deg)}.postcard-back{transform:rotateY(180deg)}.postcard-scene.is-flipped .postcard-front{transform:rotateY(-180deg)}.postcard-scene.is-flipped .postcard-back{transform:rotateY(0deg)}.front-illustration{width:100%;height:100%;object-fit:cover;display:block}.front-overlay{position:absolute;inset:auto 0 0 0;padding:clamp(14px, 3.8cqw, 36px) clamp(12px, 2.5cqw, 24px) clamp(8px, 1.9cqw, 18px);background:linear-gradient(transparent, rgba(0, 0, 0, 0.72));color:#fff;display:flex;justify-content:space-between;align-items:flex-end;gap:8px}.location-label{display:flex;flex-direction:column;text-shadow:0 1px 3px rgba(0,0,0,.6)}.location-label .city{font-family:\"Lobster\",cursive,sans-serif;font-size:clamp(18px, 4.2cqw, 40px);line-height:1.1}.location-label .region{font-size:clamp(11px, 2.1cqw, 20px);opacity:.9}.postcard-back{display:grid;grid-template-columns:1.14fr .2cqw 1fr;column-gap:4.4cqw;padding:6.2cqw 5.8cqw 5.8cqw 6.2cqw;border:none;border-radius:7px;background:radial-gradient(ellipse at 48% 46%, #efe4cf 0%, #eadbc2 68%, #e3d3b7 100%);box-shadow:inset 0 0 0 1px rgba(125,98,64,.22),inset 0 0 18px rgba(120,90,50,.08),0 12px 28px rgba(0,0,0,.3);color:#2f2923;isolation:isolate}.postcard-back::before{content:\"\";position:absolute;inset:0;pointer-events:none;z-index:2;opacity:.045;mix-blend-mode:multiply;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}.postcard-back.note-only-face{transform:none;display:flex;flex-direction:column;justify-content:space-between;padding:7.4cqw 8cqw 5.2cqw}.note-body{position:relative;z-index:1;display:flex;flex-direction:column;justify-content:center;justify-content:safe center;flex:1;min-height:0;padding:.6cqw 2cqw 1.8cqw;overflow-y:auto;scrollbar-width:thin}.note-signoff{display:flex;align-items:flex-end;justify-content:space-between;gap:3.5cqw;margin-top:2cqw}.note-signoff-text{display:flex;flex-direction:column;align-items:flex-end;text-align:end;margin-inline-start:auto;padding-bottom:1.4cqw;min-width:0}.note-signoff-text .dispatch-next{margin-top:0}.note-signoff-text .dispatch-signature{margin:1.6cqw 0 0}.note-sticker{flex:0 0 auto;display:block;height:auto;filter:drop-shadow(0 0.55cqw 0.9cqw rgba(47, 41, 35, 0.22));pointer-events:none}.note-sticker.sticker-cookie{width:19.5cqw;transform:rotate(-8deg)}.note-sticker.sticker-santa{width:19cqw;transform:rotate(-6deg)}.note-sticker.sticker-reindeer{width:17.5cqw;transform:rotate(7deg)}.note-sticker.sticker-sleigh{width:22.5cqw;transform:rotate(-5deg)}.note-sticker.sticker-presents{width:19.8cqw;transform:rotate(6deg)}.note-footer{position:relative;z-index:1;margin-top:1.8cqw;text-align:center;font-family:\"Google Sans\",\"Roboto\",\"Arial\",sans-serif;font-size:2.35cqw;letter-spacing:.02em;color:#645847}.inset-frame{position:absolute;inset:2.3cqw;border:.22cqw solid rgba(158,138,110,.55);border-radius:3px;pointer-events:none}.inset-frame::after{content:\"\";position:absolute;inset:.55cqw;border:.12cqw solid rgba(158,138,110,.32);border-radius:2px}.back-left{display:flex;flex-direction:column;justify-content:center;justify-content:safe center;padding-inline-end:.4cqw;min-height:0;overflow-y:auto;scrollbar-width:thin}.dispatch-message,.dispatch-next,.dispatch-signature{margin:0;font-family:\"Google Sans\",\"Roboto\",\"Arial\",sans-serif;font-weight:400;font-size:var(--note-size, 3.55cqw);line-height:var(--note-lh, 1.5);color:#2f2923}.dispatch-message,.dispatch-next{white-space:pre-line;overflow-wrap:break-word}.dispatch-next{margin-top:var(--note-gap, 1.05em)}.dispatch-signature{margin:2cqw .6cqw 0 0;align-self:flex-end}.back-divider{background:#b5a48a;margin:1.4cqw 0 1.2cqw;border-radius:1px}.back-right{position:relative;display:flex;flex-direction:column;min-height:0}.stamp{position:absolute;top:0;inset-inline-end:0;width:14.8cqw;aspect-ratio:150/180;z-index:1}.stamp .stamp-frame{display:block;width:100%;height:100%}.stamp .stamp-spark{position:absolute;left:50%;top:50%;width:52%;transform:translate(-50%, -50%)}.postmark{position:absolute;top:10.6cqw;inset-inline-end:8.6cqw;width:30.2cqw;height:auto;color:#443a32;overflow:visible;mix-blend-mode:multiply;opacity:.86;z-index:2;pointer-events:none}.postmark .pm-arc{font:500 58px \"Google Sans\",\"Roboto\",sans-serif;letter-spacing:.1em;text-transform:uppercase;fill:currentColor}.postmark .pm-brand{font-size:60px;font-weight:500;letter-spacing:.04em;text-transform:none}.postmark .pm-date{font-family:\"Google Sans\",\"Roboto\",sans-serif;font-weight:600;text-transform:uppercase;fill:currentColor}.postmark .pm-month{font-size:50px;letter-spacing:.08em}.postmark .pm-day{font-size:62px}.address{margin-top:auto;margin-bottom:1.2cqw;display:flex;flex-direction:column}.address-line{display:flex;align-items:flex-end;height:6.4cqw;padding:0 1cqw .45cqw;box-sizing:border-box;border-bottom:.22cqw solid #b5a48a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.address-line span{font-family:\"Google Sans\",\"Roboto\",\"Arial\",sans-serif;font-weight:400;font-size:3.15cqw;line-height:1.15;color:#2f2923}.postcard-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.action-btn{appearance:none;border:none;background:#fff;color:#1f1f1f;font-weight:600;font-size:13px;padding:8px 14px;border-radius:999px;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)}.action-btn:hover{background:#f1f3f4}@media(prefers-reduced-motion: reduce){.postcard-face{transition:none}}@media(forced-colors: active){.postcard-face{border:2px solid CanvasText}.postcard-scene:focus-visible .postcard-face{outline:3px solid Highlight;outline-offset:2px}.note-footer{color:CanvasText}.note-sticker{filter:none}}");
function postmarkDate(day) {
  const lang = document.documentElement.lang || undefined;
  const date = new Date(Date.UTC(new Date().getUTCFullYear(), 11, day));
  const opts = {
    timeZone: 'UTC'
  };
  return {
    month: new Intl.DateTimeFormat(lang, {
      ...opts,
      month: 'short'
    }).format(date),
    day: new Intl.DateTimeFormat(lang, {
      ...opts,
      day: 'numeric'
    }).format(date)
  };
}
function formatNoteDate(day) {
  const lang = document.documentElement.lang || undefined;
  const date = new Date(Date.UTC(new Date().getUTCFullYear(), 11, day));
  return new Intl.DateTimeFormat(lang, {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric'
  }).format(date);
}
function noteSizingStyle(p) {
  const nextLine = p.nextCity ? POSTCARD_UI_STRINGS.nextStop(p.nextCity) : '';
  const total = (p.message || '').length + nextLine.length;
  if (p.noteOnly) {
    const t = Math.max(0, Math.min(1, (total - 195) / 140));
    const size = (3.45 - t * 0.7).toFixed(2);
    const lh = (1.5 - t * 0.12).toFixed(2);
    const gap = (1.0 - t * 0.25).toFixed(2);
    return `--note-size: ${size}cqw; --note-lh: ${lh}; --note-gap: ${gap}em;`;
  }
  const t = Math.max(0, Math.min(1, (total - 150) / 115));
  const size = (3.55 - t * 0.9).toFixed(2);
  const lh = (1.5 - t * 0.14).toFixed(2);
  const gap = (1.05 - t * 0.3).toFixed(2);
  return `--note-size: ${size}cqw; --note-lh: ${lh}; --note-gap: ${gap}em;`;
}
function renderPostmark(p) {
  const {
    month,
    day
  } = postmarkDate(p.postmarkDay || 24);
  const len = Math.max(1, p.city.length);
  const cityFontSize = len <= 13 ? 58 : Math.max(36, Math.min(56, Math.floor(560 / (len * 0.61))));
  const cityTracking = len <= 10 ? '0.1em' : len <= 15 ? '0.05em' : '0.02em';
  const topR = Math.round(204.5 - cityFontSize * 0.36);
  const dx = (topR * Math.cos(15 * Math.PI / 180)).toFixed(1);
  const dy = (topR * Math.sin(15 * Math.PI / 180)).toFixed(1);
  const topPath = `M${(683.5 - Number(dx)).toFixed(1)} ${(282.5 + Number(dy)).toFixed(1)} A${topR} ${topR} 0 1 1 ${(683.5 + Number(dx)).toFixed(1)} ${(282.5 + Number(dy)).toFixed(1)}`;
  const brandText = POSTCARD_UI_STRINGS.madeWithGemini();
  const brandLen = Math.max(1, brandText.length);
  const brandFontSize = brandLen <= 16 ? 60 : Math.max(36, Math.floor(60 * 16 / brandLen));
  const botR = Math.round(205.5 + brandFontSize * 0.36);
  const botPath = `M${683.5 - botR} 282.5 a${botR} ${botR} 0 0 0 ${botR * 2} 0`;
  return html`
    <svg class="postmark" viewBox="0 0 965 562" aria-hidden="true">
      <defs>
        <!-- Ring centre (683.5, 282.5) and band radii (161..247) measured from postcard_postmark.png. -->
        <path id="pm-top" d=${topPath} />
        <path id="pm-bottom" d=${botPath} />
      </defs>
      <image href=${POSTCARD_SHARED_ASSETS.postmarkUrl} width="965" height="562" />
      <text class="pm-arc" style="font-size: ${cityFontSize}px; letter-spacing: ${cityTracking}">
        <textPath href="#pm-top" startOffset="50%" text-anchor="middle">${p.city}</textPath>
      </text>
      <text class="pm-arc pm-brand" style="font-size: ${brandFontSize}px">
        <textPath href="#pm-bottom" startOffset="50%" text-anchor="middle">${brandText}</textPath>
      </text>
      <text class="pm-date pm-month" x="683.5" y="270" text-anchor="middle">${month}</text>
      <text class="pm-date pm-day" x="683.5" y="334" text-anchor="middle">${day}</text>
    </svg>
  `;
}
class ModvilTrackerPostcard extends LitElement {
  static get styles() {
    return [sheet];
  }
  static get properties() {
    return {
      postcard: {
        type: Object
      },
      flipped: {
        type: Boolean,
        reflect: true
      },
      fullscreen: {
        type: Boolean,
        reflect: true
      },
      interactive: {
        type: Boolean
      },
      showActions: {
        type: Boolean,
        attribute: 'show-actions'
      }
    };
  }
  constructor() {
    super();
    this.postcard = null;
    this.flipped = false;
    this.fullscreen = false;
    this.interactive = true;
    this.showActions = false;
  }
  updated(changedProps) {
    if (changedProps.has('postcard')) {
      const prev = changedProps.get('postcard');
      const prevId = prev ? prev.id : null;
      const nextId = this.postcard ? this.postcard.id : null;
      if (prevId !== nextId) {
        this.flipped = false;
      }
    }
    if (changedProps.has('flipped')) {
      this.dispatchEvent(new CustomEvent('flipped-changed', {
        detail: {
          flipped: this.flipped
        }
      }));
    }
  }
  _toggleFlip(ev) {
    if (!this.interactive || this.postcard && this.postcard.noteOnly) {
      return;
    }
    if (ev) {
      ev.stopPropagation();
    }
    this.flipped = !this.flipped;
  }
  _onKeyDown(ev) {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      this._toggleFlip(ev);
    }
  }
  async _onDownload(ev) {
    ev.stopPropagation();
    if (!this.postcard || !this.postcard.frontUrl) {
      return;
    }
    const link = document.createElement('a');
    link.href = this.postcard.frontUrl;
    link.download = `santa-postcard-${this.postcard.id}.webp`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
  async _onShare(ev) {
    ev.stopPropagation();
    if (!this.postcard || !navigator.share) {
      return this._onDownload(ev);
    }
    try {
      await navigator.share({
        title: `${this.postcard.city} — Santa Tracker`,
        text: this.postcard.message,
        url: window.location.href
      });
    } catch (err) {}
  }
  render() {
    const p = this.postcard;
    if (!p) {
      return html``;
    }
    if (p.noteOnly) {
      const location = [p.city, p.region].filter(Boolean).join(', ');
      const dateLabel = formatNoteDate(p.postmarkDay || 24);
      const footerLabel = [location, dateLabel].filter(Boolean).join(' · ');
      return html`
        <div class="postcard-wrapper">
          <div class="postcard-scene note-only">
            <div class="postcard-face postcard-back note-only-face" style=${noteSizingStyle(p)}>
              <div class="inset-frame" aria-hidden="true"></div>
              <div class="note-body">
                <p class="dispatch-message">${p.message}</p>
                <div class="note-signoff">
                  ${p.stickerUrl ? html`<img
                        class="note-sticker sticker-${p.stickerKind || 'santa'}"
                        src=${p.stickerUrl}
                        alt=""
                        aria-hidden="true"
                      />` : ''}
                  <div class="note-signoff-text">
                    ${p.nextCity ? html`<p class="dispatch-next">${POSTCARD_UI_STRINGS.nextStop(p.nextCity)}</p>` : ''}
                    <p class="dispatch-signature">${POSTCARD_UI_STRINGS.santaSignature()}</p>
                  </div>
                </div>
              </div>
              ${footerLabel ? html`<div class="note-footer">${footerLabel}</div>` : ''}
            </div>
          </div>
        </div>
      `;
    }
    const flipLabel = this.flipped ? POSTCARD_UI_STRINGS.flipToFront() : POSTCARD_UI_STRINGS.flipToBack();
    const imageSizes = this.fullscreen ? '(max-height: 520px) calc((100vh - 96px) * 4 / 3), (max-width: 600px) calc(100vw - 44px), (min-width: 2200px) min(1280px, calc(100vw - 360px)), (min-width: 1400px) min(800px, calc(100vw - 240px)), min(640px, calc(100vw - 200px))' : '(max-height: 520px) calc((100vh - 96px) * 4 / 3), (max-width: 600px) calc(100vw - 44px), min(640px, calc(100vw - 200px))';
    return html`
      <div class="postcard-wrapper">
        <div
          class="postcard-scene ${this.flipped ? 'is-flipped' : ''} ${this.interactive ? '' : 'non-interactive'}"
          role=${this.interactive ? 'button' : 'presentation'}
          tabindex=${this.interactive ? '0' : '-1'}
          aria-label=${this.interactive ? flipLabel : ''}
          @click=${this._toggleFlip}
          @keydown=${this._onKeyDown}
        >
          <div class="postcard-face postcard-front" ?inert=${this.flipped}>
            <img
              class="front-illustration"
              src=${p.frontSmallUrl || p.frontUrl}
              srcset=${p.frontSmallUrl ? `${p.frontSmallUrl} 1200w, ${p.frontUrl} 2400w` : ''}
              sizes=${imageSizes}
              alt="${p.city}, ${p.region}"
              loading="lazy"
            />
            <div class="front-overlay">
              <div class="location-label">
                <span class="city">${p.city}</span>
                <span class="region">${p.region}</span>
              </div>
            </div>
          </div>

          <div
            class="postcard-face postcard-back"
            style=${noteSizingStyle(p)}
            ?inert=${!this.flipped}
          >
            <div class="inset-frame" aria-hidden="true"></div>
            <div class="back-left">
              <p class="dispatch-message">${p.message}</p>
              ${p.nextCity ? html`<p class="dispatch-next">${POSTCARD_UI_STRINGS.nextStop(p.nextCity)}</p>` : ''}
              <p class="dispatch-signature">${POSTCARD_UI_STRINGS.santaSignature()}</p>
            </div>

            <div class="back-divider" aria-hidden="true"></div>

            <div class="back-right">
              <div class="stamp" aria-hidden="true">
                <img class="stamp-frame" src=${POSTCARD_SHARED_ASSETS.stampUrl} alt="" />
                <img class="stamp-spark" src=${POSTCARD_SHARED_ASSETS.geminiSparkUrl} alt="" />
              </div>
              ${renderPostmark(p)}
              <div class="address">
                <div class="address-line"><span>${POSTCARD_UI_STRINGS.recipientName()}</span></div>
                <div class="address-line"><span>${POSTCARD_UI_STRINGS.recipientStreet()}</span></div>
                <div class="address-line"><span>${POSTCARD_UI_STRINGS.recipientCity()}</span></div>
                <div class="address-line" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>

        ${this.interactive && this.showActions ? html`
              <div class="postcard-actions">
                <button class="action-btn" @click=${this._toggleFlip}>
                  🔄 ${flipLabel}
                </button>
                <button class="action-btn" @click=${this._onDownload}>
                  ⬇️ ${POSTCARD_UI_STRINGS.download()}
                </button>
                ${typeof navigator.share === 'function' ? html`
                      <button class="action-btn" @click=${this._onShare}>
                        📤 ${POSTCARD_UI_STRINGS.share()}
                      </button>
                    ` : ''}
              </div>
            ` : ''}
      </div>
    `;
  }
}
customElements.define('modvil-tracker-postcard', ModvilTrackerPostcard);
const tabChevronSvg = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>`;
const flipSvg = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>`;
const closeSvg = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/></svg>`;
class ModvilTrackerMailbox extends LitElement {
  static get styles() {
    return [sheet$1];
  }
  static get properties() {
    return {
      destinations: {
        type: Array
      },
      stops: {
        type: Array
      },
      atStop: {
        type: Boolean
      },
      open: {
        type: Boolean,
        reflect: true
      },
      fullscreen: {
        type: Boolean,
        reflect: true
      },
      originProvider: {
        type: Object
      },
      _selectedStopId: {
        type: String
      },
      _flyInPostcard: {
        type: Object
      },
      _receiving: {
        type: Boolean
      },
      _flipped: {
        type: Boolean
      },
      _fallbackNote: {
        type: Object
      },
      _liveAnnouncement: {
        type: String
      }
    };
  }
  constructor() {
    super();
    this.destinations = [];
    this.stops = [];
    this.atStop = false;
    this.open = false;
    this.fullscreen = false;
    this.originProvider = null;
    this._selectedStopId = null;
    this._flyInPostcard = null;
    this._receiving = false;
    this._arrivalDelayTimer = 0;
    this._flyInTimer = 0;
    this._receivingTimer = 0;
    this._flyInHovered = false;
    this._flyInLeaving = false;
    this._lastSeenStopId = null;
    this._shownStopId = null;
    this._flipped = false;
    this._fallbackNote = null;
    this._fallbackDestIndex = -1;
    this._liveAnnouncement = '';
    this._touchStartX = null;
    this._touchStartY = null;
    this._onKeyDown = this._onKeyDown.bind(this);
  }
  get collectedPostcards() {
    if (!this.destinations || !this.stops || !this.stops.length) {
      return [];
    }
    const visitedSet = new Set(this.stops);
    const collected = [];
    this.destinations.forEach((dest, i) => {
      if (visitedSet.has(dest.id)) {
        const card = getPostcardForDestination(dest, this.destinations[i + 1]);
        if (card) {
          collected.push({
            ...card,
            destIndex: i
          });
        }
      }
    });
    return collected.reverse();
  }
  updated(changedProps) {
    if ((changedProps.has('stops') || changedProps.has('atStop') || changedProps.has('destinations')) && this.stops && this.stops.length) {
      const latestStopId = this.stops[this.stops.length - 1];
      const isNewArrival = Boolean(this._lastSeenStopId && latestStopId !== this._lastSeenStopId && !(this._lastSeenStopId === 'takeoff' && this.stops.length > 2));
      if (this.atStop && latestStopId !== this._shownStopId) {
        const destObj = (this.destinations || []).find(d => d.id === latestStopId);
        const newCard = getPostcardForDestination(destObj);
        if (newCard) {
          this._shownStopId = latestStopId;
          this._scheduleArrivalFlyIn(newCard, isNewArrival ? 5000 : 600);
        }
      }
      this._lastSeenStopId = latestStopId;
    }
    if (this.open && !this._fallbackNote && !this._selectedStopId) {
      const first = this.collectedPostcards[0];
      if (first) {
        this._selectedStopId = first.id;
      }
    }
    if (changedProps.has('atStop') && !this.atStop) {
      if (this._arrivalDelayTimer) {
        window.clearTimeout(this._arrivalDelayTimer);
        this._arrivalDelayTimer = 0;
      }
      if (this._flyInPostcard && !this._flyInLeaving && !this._flyInHovered) {
        this._tuckFlyInIntoMailbox();
      }
    }
  }
  _scheduleArrivalFlyIn(postcard, delayMs) {
    if (this._arrivalDelayTimer) {
      window.clearTimeout(this._arrivalDelayTimer);
    }
    this._arrivalDelayTimer = window.setTimeout(() => {
      this._arrivalDelayTimer = 0;
      if (this.atStop && !this.open && this._shownStopId === postcard.id) {
        this._triggerFlyIn(postcard);
      }
    }, delayMs);
  }
  _clearFlyIn() {
    if (this._arrivalDelayTimer) {
      window.clearTimeout(this._arrivalDelayTimer);
      this._arrivalDelayTimer = 0;
    }
    if (this._flyInTimer) {
      window.clearTimeout(this._flyInTimer);
      this._flyInTimer = 0;
    }
    if (this._receivingTimer) {
      window.clearTimeout(this._receivingTimer);
      this._receivingTimer = 0;
    }
    if (this._flyInAnimation) {
      this._flyInAnimation.cancel();
      this._flyInAnimation = null;
    }
    this._flyInPostcard = null;
    this._flyInHovered = false;
    this._flyInLeaving = false;
    this._receiving = false;
  }
  _scheduleFlyInTuck(delayMs) {
    if (this._flyInTimer) {
      window.clearTimeout(this._flyInTimer);
    }
    this._flyInTimer = window.setTimeout(() => {
      this._flyInTimer = 0;
      if (!this._flyInHovered && this._flyInPostcard) {
        this._tuckFlyInIntoMailbox();
      }
    }, delayMs);
  }
  _onFlyInMouseEnter() {
    this._flyInHovered = true;
    if (this._flyInTimer) {
      window.clearTimeout(this._flyInTimer);
      this._flyInTimer = 0;
    }
  }
  _onFlyInMouseLeave() {
    this._flyInHovered = false;
    if (this._flyInPostcard && !this._flyInLeaving && !this.atStop) {
      this._scheduleFlyInTuck(400);
    }
  }
  _track(action, stopId = '', category = 'postcard') {
    if (typeof window.gtag === 'function') {
      const params = {
        action: `postcard-${action}`,
        event_category: category
      };
      if (stopId) {
        params.event_label = stopId;
      }
      window.gtag('event', 'tracker', params);
    }
  }
  _onFlyInClick() {
    const stopId = this._flyInPostcard && this._flyInPostcard.id;
    this._clearFlyIn();
    if (!stopId || !this.openForStop(stopId, 'flyin')) {
      this._toggleOpen('flyin');
    }
  }
  async _triggerFlyIn(postcard) {
    if (this.open) {
      return;
    }
    this._clearFlyIn();
    this._flyInPostcard = postcard;
    await this.updateComplete;
    const preview = this.renderRoot.querySelector('.fly-in-preview');
    if (!preview) {
      this._flyInPostcard = null;
      return;
    }
    const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reducedMotion) {
      this._flyInAnimation = preview.animate([{
        opacity: 0
      }, {
        opacity: 1
      }], {
        duration: 280,
        easing: 'ease-out',
        fill: 'forwards'
      });
    } else {
      const rect = preview.getBoundingClientRect();
      const origin = typeof this.originProvider === 'function' ? this.originProvider() : {
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.42
      };
      const fromDx = origin.x - (rect.left + rect.width / 2);
      const fromDy = origin.y - (rect.top + rect.height / 2);
      const midDx = fromDx * 0.42;
      const midDy = fromDy * 0.42 - 42;
      this._flyInAnimation = preview.animate([{
        transform: `translate(${fromDx}px, ${fromDy}px) scale(0.1) rotate(-14deg)`,
        opacity: 0
      }, {
        transform: `translate(${midDx}px, ${midDy}px) scale(0.62) rotate(-4deg)`,
        opacity: 0.96,
        offset: 0.4
      }, {
        transform: 'translate(0, 0) scale(1) rotate(1deg)',
        opacity: 1
      }], {
        duration: 920,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'forwards'
      });
    }
  }
  _tuckFlyInIntoMailbox() {
    if (this._flyInLeaving || !this._flyInPostcard) {
      return;
    }
    this._flyInLeaving = true;
    const preview = this.renderRoot.querySelector('.fly-in-preview');
    const button = this.renderRoot.querySelector('.mailbox-button');
    if (!preview || !button) {
      this._clearFlyIn();
      return;
    }
    const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reducedMotion) {
      this._flyInAnimation = preview.animate([{
        opacity: 1
      }, {
        opacity: 0
      }], {
        duration: 240,
        easing: 'ease-out',
        fill: 'forwards'
      });
      this._flyInAnimation.onfinish = () => this._clearFlyIn();
      return;
    }
    const src = preview.getBoundingClientRect();
    const dst = button.getBoundingClientRect();
    const dx = dst.left + dst.width * 0.3 - (src.left + src.width / 2);
    const dy = dst.top + dst.height * 0.6 - (src.top + src.height / 2);
    const midDx = dx * 0.45;
    const midDy = dy * 0.45 - 18;
    this._flyInAnimation = preview.animate([{
      transform: 'translate(0, 0) scale(1) rotate(1deg)',
      opacity: 1
    }, {
      transform: `translate(${midDx}px, ${midDy}px) scale(0.55) rotate(6deg)`,
      opacity: 0.88,
      offset: 0.45
    }, {
      transform: `translate(${dx}px, ${dy}px) scale(0.1) rotate(11deg)`,
      opacity: 0
    }], {
      duration: 740,
      easing: 'cubic-bezier(0.32, 0, 0.2, 1)',
      fill: 'forwards'
    });
    this._receivingTimer = window.setTimeout(() => {
      this._receiving = true;
      this._receivingTimer = window.setTimeout(() => {
        this._receiving = false;
        this._receivingTimer = 0;
      }, 620);
    }, 520);
    this._flyInAnimation.onfinish = () => {
      this._flyInPostcard = null;
      this._flyInAnimation = null;
      this._flyInHovered = false;
      this._flyInLeaving = false;
    };
  }
  _announceCard(card, includeNote = false) {
    if (!card) {
      this._liveAnnouncement = POSTCARD_UI_STRINGS.emptyMailbox();
      return;
    }
    const loc = card.region ? `${card.city}, ${card.region}` : card.city;
    this._liveAnnouncement = includeNote && card.message ? `${loc}. ${card.message}` : loc;
  }
  _getDeepActiveElement() {
    let active = this.renderRoot.activeElement || document.activeElement;
    while (active && active.shadowRoot && active.shadowRoot.activeElement) {
      active = active.shadowRoot.activeElement;
    }
    return active;
  }
  _getDialogFocusables() {
    const scrim = this.renderRoot.querySelector('.scrim');
    if (!scrim) {
      return [];
    }
    const result = [];
    const walk = root => {
      for (const el of root.querySelectorAll('*')) {
        if (el.hasAttribute('hidden') || el.hasAttribute('inert') || el.disabled) {
          continue;
        }
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') {
          continue;
        }
        if (el.matches('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')) {
          result.push(el);
        }
        if (el.shadowRoot) {
          walk(el.shadowRoot);
        }
      }
    };
    walk(scrim);
    return result;
  }
  async _focusDialog() {
    await this.updateComplete;
    const closeBtn = this.renderRoot.querySelector('.close-btn');
    if (closeBtn) {
      closeBtn.focus();
    }
  }
  async _restoreFocus() {
    await this.updateComplete;
    const btn = this.renderRoot.querySelector('.mailbox-button');
    if (btn) {
      btn.focus();
    }
  }
  close() {
    if (this.open) {
      this._closeDialog(false);
    }
  }
  _closeDialog(trackUserClose = true) {
    this.open = false;
    this._fallbackNote = null;
    this._fallbackDestIndex = -1;
    this._selectedStopId = null;
    window.removeEventListener('keydown', this._onKeyDown);
    if (trackUserClose) {
      this._track('close');
    }
    this._restoreFocus();
  }
  _getSelectedIndex(cards) {
    if (!cards.length) {
      return 0;
    }
    if (this._selectedStopId) {
      const idx = cards.findIndex(card => card.id === this._selectedStopId);
      if (idx !== -1) {
        return idx;
      }
    }
    return 0;
  }
  _toggleOpen(source = 'mailbox') {
    if (this.open) {
      this._closeDialog(true);
      return;
    }
    this.open = true;
    this._fallbackNote = null;
    this._fallbackDestIndex = -1;
    this._clearFlyIn();
    const first = this.collectedPostcards[0] || null;
    this._selectedStopId = first ? first.id : null;
    this._flipped = false;
    this._announceCard(first);
    const action = source === 'flyin' ? 'flyin-click' : 'mailbox-open';
    this._track(action, first ? first.id : 'empty');
    window.addEventListener('keydown', this._onKeyDown);
    this._focusDialog();
  }
  openForStop(stopId, source = 'marker') {
    if (!stopId) {
      return false;
    }
    const cards = this.collectedPostcards;
    const idx = cards.findIndex(card => card.id === stopId);
    if (idx !== -1) {
      this._clearFlyIn();
      this._fallbackNote = null;
      this._fallbackDestIndex = -1;
      this._selectedStopId = cards[idx].id;
      this._flipped = false;
      this._announceCard(cards[idx]);
      if (!this.open) {
        this.open = true;
        window.addEventListener('keydown', this._onKeyDown);
      }
      this._track(source === 'flyin' ? 'flyin-click' : 'marker-open', cards[idx].id);
      this._focusDialog();
      return true;
    }
    if (!this.stops || !this.stops.includes(stopId) || !this.destinations) {
      return false;
    }
    const destIdx = this.destinations.findIndex(d => d.id === stopId);
    if (destIdx === -1) {
      return false;
    }
    const fallback = getFallbackNoteForDestination(this.destinations[destIdx], this.destinations[destIdx + 1]);
    if (!fallback) {
      return false;
    }
    this._fallbackNote = fallback;
    this._fallbackDestIndex = destIdx;
    this._flipped = false;
    this._announceCard(fallback, true);
    if (!this.open) {
      this.open = true;
      window.addEventListener('keydown', this._onKeyDown);
    }
    this._track(source === 'flyin' ? 'flyin-click' : 'marker-fallback', stopId);
    this._focusDialog();
    return true;
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this._onKeyDown);
    this._clearFlyIn();
  }
  _onKeyDown(ev) {
    if (ev.key === 'Escape') {
      ev.preventDefault();
      this._toggleOpen();
    } else if (ev.key === 'Tab') {
      const focusables = this._getDialogFocusables();
      if (!focusables.length) {
        return;
      }
      const active = this._getDeepActiveElement();
      const idx = focusables.indexOf(active);
      ev.preventDefault();
      if (ev.shiftKey) {
        const prev = idx <= 0 ? focusables.length - 1 : idx - 1;
        focusables[prev].focus();
      } else {
        const next = idx === -1 || idx >= focusables.length - 1 ? 0 : idx + 1;
        focusables[next].focus();
      }
    } else if (ev.key === 'ArrowLeft') {
      this._step(-1, 'keyboard');
    } else if (ev.key === 'ArrowRight') {
      this._step(+1, 'keyboard');
    }
  }
  _step(delta, method = 'arrow') {
    const cards = this.collectedPostcards;
    const count = cards.length;
    if (this._fallbackNote) {
      if (!count) {
        return;
      }
      let targetIdx;
      if (delta < 0) {
        targetIdx = -1;
        for (let i = 0; i < count; i++) {
          if (cards[i].destIndex > this._fallbackDestIndex) {
            targetIdx = i;
          }
        }
        if (targetIdx === -1) {
          targetIdx = count - 1;
        }
      } else {
        targetIdx = cards.findIndex(card => card.destIndex < this._fallbackDestIndex);
        if (targetIdx === -1) {
          targetIdx = 0;
        }
      }
      this._fallbackNote = null;
      this._fallbackDestIndex = -1;
      this._selectedStopId = cards[targetIdx].id;
      this._flipped = false;
      this._announceCard(cards[targetIdx]);
      this._track(delta < 0 ? 'nav-prev' : 'nav-next', cards[targetIdx].id, `postcard-${method}`);
      if (count === 1) {
        this._focusDialog();
      }
      return;
    }
    if (count < 2) {
      return;
    }
    const nextIndex = (this._getSelectedIndex(cards) + delta + count) % count;
    this._selectedStopId = cards[nextIndex].id;
    this._flipped = false;
    this._announceCard(cards[nextIndex]);
    this._track(delta < 0 ? 'nav-prev' : 'nav-next', cards[nextIndex].id, `postcard-${method}`);
  }
  _toggleFlip() {
    if (this._fallbackNote) {
      return;
    }
    this._flipped = !this._flipped;
    const cards = this.collectedPostcards;
    const activeCard = cards[this._getSelectedIndex(cards)];
    this._announceCard(activeCard, this._flipped);
    this._track(this._flipped ? 'flip-back' : 'flip-front', activeCard ? activeCard.id : '');
  }
  _onFlippedChanged(ev) {
    if (this._fallbackNote) {
      return;
    }
    if (this._flipped !== ev.detail.flipped) {
      this._flipped = ev.detail.flipped;
      const cards = this.collectedPostcards;
      const activeCard = cards[this._getSelectedIndex(cards)];
      this._announceCard(activeCard, this._flipped);
      this._track(this._flipped ? 'flip-back' : 'flip-front', activeCard ? activeCard.id : '');
    }
  }
  _onScrimClick(ev) {
    if (ev.target === ev.currentTarget) {
      this._toggleOpen();
    }
  }
  _onTouchStart(ev) {
    if (ev.touches.length !== 1) {
      this._touchStartX = null;
      this._touchStartY = null;
      return;
    }
    this._touchStartX = ev.touches[0].clientX;
    this._touchStartY = ev.touches[0].clientY;
  }
  _onTouchEnd(ev) {
    if (this._touchStartX === null || !ev.changedTouches.length) {
      return;
    }
    const dx = ev.changedTouches[0].clientX - this._touchStartX;
    const dy = ev.changedTouches[0].clientY - this._touchStartY;
    this._touchStartX = null;
    this._touchStartY = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      this._step(dx < 0 ? +1 : -1, 'swipe');
    }
  }
  _renderCarousel(cards) {
    const isNoteOnly = Boolean(this._fallbackNote);
    const index = this._getSelectedIndex(cards);
    const activeCard = isNoteOnly ? this._fallbackNote : cards[index];
    const showNav = isNoteOnly ? cards.length > 0 : cards.length > 1;
    const flipLabel = this._flipped ? POSTCARD_UI_STRINGS.flipToFront() : POSTCARD_UI_STRINGS.flipToBack();
    return html`
      <div class="carousel">
        <button
          class="nav-tab prev"
          ?hidden=${!showNav}
          aria-label=${POSTCARD_UI_STRINGS.previous()}
          @click=${() => this._step(-1)}
        >${tabChevronSvg}</button>
        <div
          class="slot-frame"
          @touchstart=${this._onTouchStart}
          @touchend=${this._onTouchEnd}
        >
          <modvil-tracker-postcard
            .postcard=${activeCard}
            .flipped=${this._flipped}
            .fullscreen=${this.fullscreen}
            @flipped-changed=${this._onFlippedChanged}
          ></modvil-tracker-postcard>
        </div>
        <button
          class="nav-tab next"
          ?hidden=${!showNav}
          aria-label=${POSTCARD_UI_STRINGS.next()}
          @click=${() => this._step(+1)}
        >${tabChevronSvg}</button>
      </div>
      <div class="carousel-footer" ?hidden=${isNoteOnly && !showNav}>
        <button
          class="mobile-nav-btn prev"
          ?hidden=${!showNav}
          aria-label=${POSTCARD_UI_STRINGS.previous()}
          @click=${() => this._step(-1)}
        >${tabChevronSvg}</button>
        ${isNoteOnly ? html`<span class="footer-spacer" aria-hidden="true"></span>` : html`
              <button class="pill-btn primary" aria-label=${flipLabel} @click=${this._toggleFlip}>
                <span class="badge">${flipSvg}</span>
                <span class="label">${POSTCARD_UI_STRINGS.flip()}</span>
              </button>
            `}
        <button
          class="mobile-nav-btn next"
          ?hidden=${!showNav}
          aria-label=${POSTCARD_UI_STRINGS.next()}
          @click=${() => this._step(+1)}
        >${tabChevronSvg}</button>
      </div>
    `;
  }
  render() {
    const cards = this.collectedPostcards;
    const body = !cards.length && !this._fallbackNote ? html`<p class="empty-msg">${POSTCARD_UI_STRINGS.emptyMailbox()}</p>` : this._renderCarousel(cards);
    return html`
      <button
        class="mailbox-button ${this._receiving ? 'receiving' : ''}"
        aria-label=${POSTCARD_UI_STRINGS.mailboxLabel()}
        @click=${() => this._toggleOpen('mailbox')}
      >
        <img class="mailbox-icon" src=${POSTCARD_SHARED_ASSETS.mailboxUrl} alt="" width="104" height="95" />
      </button>

      ${this._flyInPostcard ? html`
            <button
              type="button"
              class="fly-in-preview"
              aria-label=${`${this._flyInPostcard.city} — ${POSTCARD_UI_STRINGS.mailboxLabel()}`}
              @click=${this._onFlyInClick}
              @mouseenter=${this._onFlyInMouseEnter}
              @mouseleave=${this._onFlyInMouseLeave}
            >
              <modvil-tracker-postcard
                .postcard=${this._flyInPostcard}
                .interactive=${false}
              ></modvil-tracker-postcard>
            </button>
          ` : ''}

      ${this.open ? html`
            <div
              class="scrim"
              role="dialog"
              aria-modal="true"
              aria-label=${POSTCARD_UI_STRINGS.mailboxLabel()}
              @click=${this._onScrimClick}
            >
              <button class="close-btn" aria-label=${POSTCARD_UI_STRINGS.close()} @click=${() => this._closeDialog(true)}>${closeSvg}</button>
              <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">${this._liveAnnouncement}</div>
              ${body}
            </div>
          ` : ''}
    `;
  }
}
customElements.define('modvil-tracker-mailbox', ModvilTrackerMailbox);
preload.images("/santa-tracker/static/app/img/tracker/marker.png", "/santa-tracker/static/app/img/tracker/northpole.png");
const focusTimeoutDelay = 20 * 1000;
if (!localStorage['routeJitter']) {
  localStorage['routeJitter'] = Math.random() * 2 - 1;
}
const routeJitterRatio = +localStorage['routeJitter'] || 0;
class ModvilTrackerElement extends LitElement {
  static get styles() {
    return [sheet$7];
  }
  static get properties() {
    return {
      _width: {
        type: Number
      },
      destinations: {
        type: Array
      },
      now: {
        type: Number
      },
      _ready: {
        type: Boolean
      },
      _focusOnSanta: {
        type: Boolean
      },
      _stops: {
        type: Array
      },
      _temporaryDestination: {
        type: Object
      },
      fullscreen: {
        type: Boolean,
        reflect: true
      },
      trackerOffset: {
        type: Number,
        attribute: 'tracker-offset'
      },
      routeJitter: {
        type: Number
      },
      showPostcards: {
        type: Boolean
      }
    };
  }
  constructor() {
    super();
    this.trackerOffset = usesLiveTracker ? null : 0;
    this.routeJitter = 0;
    this.showPostcards = true;
    this._map = null;
    this._dataManager = null;
    this._stopManager = null;
    this._details = null;
    this._closestArrival = 0;
    this._focusOnSanta = true;
    this._focusTimeout = 0;
    this._duringMapChange = false;
    this._duringResize = false;
    this._width = 0;
    this.fullscreen = false;
    this._mapNode = document.createElement('div');
    this._mapNode.classList.add('map');
    this._santaNode = document.createElement('santa-santa');
    this._infoNode = document.createElement('div');
    this._photosNode = document.createElement('div');
    this._preparePromise = this.prepareMaps().then(() => {
      this._ready = true;
      const tilesPromise = new Promise(resolve => {
        const listener = this._map.addListener('tilesloaded', () => {
          google.maps.event.removeListener(listener);
          resolve();
        });
      });
      const timeoutPromise = new Promise(r => window.setTimeout(r, 1500));
      return Promise.race([tilesPromise, timeoutPromise]);
    }).catch(err => {
      console.error('failed to build modvil-tracker', err);
    });
    preload.wait(this._preparePromise);
    this._launchTimeout = 0;
    this._updateNow();
    window.setInterval(() => this._updateNow(), 1000);
    this._onWindowResize = this._onWindowResize.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);
    this._getSantaScreenPoint = this._getSantaScreenPoint.bind(this);
  }
  _onWindowResize() {
    this._duringResize = true;
    window.requestAnimationFrame(() => {
      this._duringResize = false;
      this._width = window.innerWidth;
    });
  }
  _recenterAfterLayout() {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (this._infoNode && this._infoOffsetNode) {
          const bounds = this._infoNode.getBoundingClientRect();
          this._infoOffsetNode.style.height = `${bounds.height}px`;
        }
        if (this._ready && this._focusOnSanta && this._santaOverlay && this._details) {
          this._setLocation(this._santaOverlay.position, this._zoomOffset(this._details));
        }
      });
    });
  }
  _onKeyDown(ev) {
    if (ev.key === 'Escape' && this.fullscreen) {
      if (this._mailboxNode && this._mailboxNode.open) {
        return;
      }
      this.dispatchEvent(new CustomEvent('toggle-fullscreen', {
        detail: false
      }));
    }
  }
  _onFullscreenClick() {
    gtag('event', 'tracker', {
      action: 'click',
      label: this.fullscreen ? 'exitFullscreen' : 'enterFullscreen'
    });
    this.dispatchEvent(new CustomEvent('toggle-fullscreen'));
  }
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('resize', this._onWindowResize);
    window.addEventListener('keydown', this._onKeyDown);
    this._scheduleLaunchUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('resize', this._onWindowResize);
    window.removeEventListener('keydown', this._onKeyDown);
    window.clearTimeout(this._launchTimeout);
    this._launchTimeout = 0;
  }
  _computeNow() {
    const now = Date.now();
    if (this.trackerOffset === null) {
      return countdownTo + trackerElapsed(now);
    }
    const jitter = routeJitterRatio * (this.routeJitter || 0) * 1000;
    return now + this.trackerOffset + jitter;
  }
  _updateNow() {
    this.now = this._computeNow();
  }
  get _hasLaunched() {
    return this.trackerOffset === null || Date.now() + this.trackerOffset >= countdownTo;
  }
  _isWaitingAtNorthPole(details, launched = this._hasLaunched) {
    return Boolean(launched && details && details.home && details.visibleTo === 0);
  }
  _zoomOffset(details, launched = this._hasLaunched) {
    const waitingAtNorthPole = this._isWaitingAtNorthPole(details, launched);
    if (details.home && !waitingAtNorthPole) {
      return -10;
    }
    return details.stop && !waitingAtNorthPole ? 1 : 0;
  }
  _scheduleLaunchUpdate() {
    window.clearTimeout(this._launchTimeout);
    this._launchTimeout = 0;
    if (this.trackerOffset === null) {
      return;
    }
    const remaining = countdownTo - (Date.now() + this.trackerOffset);
    if (remaining > 0) {
      this._launchTimeout = window.setTimeout(() => {
        this._launchTimeout = 0;
        const prevNow = this.now;
        this._updateNow();
        if (this.now === prevNow) {
          this.requestUpdate('now', prevNow);
        }
        this._scheduleLaunchUpdate();
      }, Math.min(remaining, 0x7fffffff));
    }
  }
  _getSantaScreenPoint() {
    if (this._santaNode && !this._santaNode.hidden) {
      const rect = this._santaNode.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        if (cx >= 0 && cx <= window.innerWidth && cy >= 0 && cy <= window.innerHeight) {
          return {
            x: cx,
            y: cy
          };
        }
      }
    }
    return {
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.42
    };
  }
  focusOnSanta() {
    this._focusOnSanta = true;
  }
  shouldUpdate(changedProperties) {
    if (changedProperties.has('trackerOffset') || changedProperties.has('routeJitter')) {
      this.now = this._computeNow();
      if (changedProperties.has('trackerOffset')) {
        this._scheduleLaunchUpdate();
      }
    }
    if (!this._ready) {
      return true;
    }
    if (changedProperties.has('_ready') || changedProperties.has('_width')) {
      const mobileMode = this._width <= 600;
      this._map.setOptions({
        gestureHandling: mobileMode ? 'none' : 'auto',
        zoomControl: !mobileMode
      });
      if (mobileMode) {
        this._focusOnSanta = true;
        window.clearTimeout(this._focusTimeout);
      }
      const bounds = this._infoNode.getBoundingClientRect();
      this._infoOffsetNode.style.height = `${bounds.height}px`;
    }
    if (changedProperties.has('_focusOnSanta')) {
      window.clearTimeout(this._focusTimeout);
      if (!this._focusOnSanta) {
        this._focusTimeout = window.setTimeout(() => {
          this._focusOnSanta = true;
        }, focusTimeoutDelay);
      } else {
        this._temporaryDestination = null;
      }
    }
    const launched = this._hasLaunched;
    const routeNow = launched ? this.now : Math.min(this.now, countdownTo);
    if (changedProperties.has('_ready') || changedProperties.has('destinations')) {
      this._stopManager.destroy();
      this._dataManager = new DataManager(this.destinations || []);
      this._dataManager.now = routeNow;
      this._stopManager = new StopManager(this._map, this._dataManager, this._onMarkerClick.bind(this));
      this._stopManager.update();
      this._closestArrival = this._dataManager.closestArrival(this._userLocation);
    } else if (changedProperties.has('now') || changedProperties.has('trackerOffset') || changedProperties.has('routeJitter')) {
      this._dataManager.now = routeNow;
      this._stopManager.update();
    } else if (changedProperties.has('_focusOnSanta') && this._focusOnSanta) ;else {
      return true;
    }
    const details = this._dataManager.details;
    const waitingAtNorthPole = this._isWaitingAtNorthPole(details, launched);
    this._santaOverlay.position = new google.maps.LatLng(details.location.lat, details.location.lng);
    this._santaNode.heading = details.heading;
    this._santaNode.stop = waitingAtNorthPole ? false : details.stop;
    this._santaNode.hidden = !launched || details.home && !waitingAtNorthPole;
    this._details = details;
    if ((this._stops || []).length !== details.visibleTo + 1) {
      this._stops = (this.destinations || []).slice(0, details.visibleTo + 1).map(({
        id
      }) => id);
    }
    if (this._focusOnSanta) {
      this._setLocation(this._santaOverlay.position, this._zoomOffset(details, launched));
    }
    return true;
  }
  _setLocation(location, offset) {
    try {
      this._duringMapChange = true;
      let usableMap = this._infoNode.offsetTop;
      if (this._photosNode.open) {
        usableMap -= 100;
      }
      if (this._width > 600) {
        usableMap += 40;
      }
      const min = (Math.min(1024, window.innerWidth) + usableMap) / 2;
      let zoom = Math.round(min / 160) + offset;
      zoom = Math.max(2, Math.min(6, zoom));
      const shift = this.offsetHeight - usableMap;
      const bounds = new google.maps.LatLngBounds(location, location);
      this._map.fitBounds(bounds);
      this._map.setZoom(zoom);
      this._map.panBy(0, shift / 2);
    } finally {
      this._duringMapChange = false;
    }
  }
  _onMarkerClick(id) {
    gtag('event', 'tracker', {
      action: 'click',
      label: 'marker'
    });
    if (this.showPostcards && this._mailboxNode && !this._countdownShown) {
      this._mailboxNode.openForStop(id);
    }
    if (this._width <= 600) {
      return;
    }
    const cand = this._dataManager.stop(id);
    if (!cand) {
      return;
    } else if (this.stop === cand) {
      this._focusOnSanta = true;
      return;
    }
    this._focusOnSanta = false;
    this._temporaryDestination = cand;
    this._setLocation(this._temporaryDestination.location, 2);
  }
  get _mailboxNode() {
    return this.renderRoot ? this.renderRoot.querySelector('modvil-tracker-mailbox') : null;
  }
  get _countdownShown() {
    return window.top !== window && !this._hasLaunched;
  }
  get details() {
    return this._details;
  }
  get stop() {
    if (this._details === null) {
      return null;
    }
    return this._dataManager.stop(this._details.visibleTo);
  }
  async prepareMaps() {
    const userLocation = Promise.resolve(null); // no GeoIP lookup (privacy)
    await load();
    this._map = new google.maps.Map(this._mapNode, {
      center: northpoleLocation,
      zoom: 2,
      minZoom: 2,
      maxZoom: 6,
      disableDefaultUI: true,
      zoomControl: true,
      zoomControlOptions: {
        position: google.maps.ControlPosition.RIGHT_CENTER
      },
      backgroundColor: '#8ee0dd',
      styles: mapstyles,
      gestureHandling: this.fullscreen ? 'greedy' : 'cooperative',
      scrollwheel: false
    });
    this._santaOverlay = elementMapsOverlay();
    this._santaOverlay.setMap(this._map);
    this._santaOverlay.container.append(this._santaNode);
    this._santaNode.addEventListener('click', () => this._focusOnSanta = true);
    this._santaOverlay.position = new google.maps.LatLng(northpoleLocation.lat, northpoleLocation.lng);
    this._santaNode.heading = -90;
    const reset = reason => {
      if (!this._duringMapChange && !this._duringResize && this._focusOnSanta) {
        this._focusOnSanta = false;
        console.warn('removing focus', reason);
        gtag('event', 'tracker', {
          action: 'unfocusSanta',
          label: 'map',
          reason
        });
      }
    };
    this._map.addListener('center_changed', () => reset('move'));
    this._map.addListener('zoom_changed', () => reset('zoom'));
    this._dataManager = new DataManager([]);
    this._stopManager = new StopManager(null, this._dataManager);
    this._userLocation = await userLocation.catch(err => {
      console.error('failed to get user location', err);
      return null;
    });
    this._infoOffsetNode = document.createElement('span');
    this._infoOffsetNode.style.height = '100px';
    this._map.controls[google.maps.ControlPosition.RIGHT_CENTER].push(this._infoOffsetNode);
  }
  render() {
    const destination = this._temporaryDestination || this._details && this._details.raw || null;
    const countdownShown = this._countdownShown;
    return html`
<div class="outer">
  <div class="top">
    <h1>${"\u8056\u8A95\u8001\u4EBA\u8FFD\u8E64\u5668"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"\u63A2\u7D22"}</modvil-arrow>
        </div>
      </div>
      <modvil-tracker-feed .stops=${this._stops}></modvil-tracker-feed>
      <modvil-tracker-stats .details=${this._details} .arrivalTime=${this._closestArrival - this.now + (this.trackerOffset === null ? trackerWaitUntilTakeoff(Date.now()) : 0)}></modvil-tracker-stats>
      <modvil-tracker-photos .destination=${destination}></modvil-tracker-photos>
    </div>
  </div>
  <div class="buttons ${countdownShown ? 'countdown-shown' : ''}">
    ${this.showPostcards ? html`<modvil-tracker-mailbox ?hidden=${countdownShown} .destinations=${this.destinations} .stops=${this._stops} .atStop=${!countdownShown && Boolean(this._details && this._details.stop && !this._details.home)} .fullscreen=${this.fullscreen} .originProvider=${this._getSantaScreenPoint}></modvil-tracker-mailbox>` : ''}
    <santa-button
      class="fullscreen-btn"
      color="green"
      aria-label=${"\u5168\u87A2\u5E55"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"\u5168\u87A2\u5E55"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"\u8FFD\u8E64\u8056\u8A95\u8001\u4EBA"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 257.22 139.5"><defs><style>.cls-1,.cls-3{fill:#fff;}.cls-1,.cls-4{stroke:#f9f9f9;stroke-miterlimit:10;}.cls-2{fill:#e53935;}.cls-4{fill:none;}</style></defs><title>hat_santa</title><g id="Layer_2" data-name="Layer 2"><g id="ART"><path class="cls-1" d="M55.9,28.21A27.7,27.7,0,1,1,28.21.5,27.69,27.69,0,0,1,55.9,28.21Z"/><path class="cls-2" d="M68.45,28.2l-1,0V139H242.87C242.87,77.8,164.78,28.2,68.45,28.2Z"/><rect class="cls-3" x="44.36" y="83.6" width="212.36" height="55.4" rx="16.37" ry="16.37"/><rect class="cls-4" x="44.36" y="83.6" width="212.36" height="55.4" rx="16.37" ry="16.37"/></g></g></svg>
    </santa-button>
  </div>
  <div id="top-divider"></div>
</div>
`;
  }
  firstUpdated() {
    this._infoNode = this.renderRoot.querySelector('.info') || this._infoOffsetNode;
    this._photosNode = this.renderRoot.querySelector('modvil-tracker-photos') || this._photosNode;
  }
  updated(changedProperties) {
    super.updated(changedProperties);
    if (changedProperties.has('fullscreen') && changedProperties.get('fullscreen') !== undefined) {
      this._map?.setOptions({gestureHandling: this.fullscreen ? 'greedy' : 'cooperative'});
      this._recenterAfterLayout();
    }
    if (this._countdownShown && this._mailboxNode && this._mailboxNode.open) {
      this._mailboxNode.close();
    }
  }
  _onFocusSantaClick() {
    this._focusOnSanta = true;
    gtag('event', 'tracker', {
      action: 'click',
      label: 'focusSanta'
    });
  }
}
customElements.define('modvil-tracker', ModvilTrackerElement);
const villageLoadSounds = mobileAndTabletCheck() ? 'village_load_mobile_sounds' : 'village_load_sounds';
sceneApi.preload.sounds(villageLoadSounds);
sceneApi.preload.sounds('generic_load_sounds');
sceneApi.config({
  scroll: true,
  subscribe: true,
  sound: ['music_start_village', 'village_start']
});
sceneApi.preload.images('img/family-icon.png', 'img/ornament.svg', 'img/village/1.svg', 'img/village/2.svg', 'img/village/3.svg', 'img/village/4.svg', 'img/village/divider.svg');
const villageElement = document.getElementById('village');
const androidModuleTemplate = document.getElementById('android-module');
const insertAndroidCards = () => {
  if (androidModuleTemplate.parentNode) {
    const node = androidModuleTemplate.content.cloneNode(true);
    androidModuleTemplate.remove();
    const main = document.querySelector('main');
    main.insertBefore(node, villageElement.nextElementSibling);
  }
};
let featuredRoute = '';
let playRoute = '';
const mainElement = document.querySelector('main');
const trackerElement = document.createElement('modvil-tracker');
const loudCardElement = document.querySelector('santa-card.loud');
const destinationsCache = new DestinationsCache(destinations => {
  trackerElement.destinations = destinations;
});
if (window.top == window) {
  mainElement.prepend(trackerElement);
}
let hostFullscreen = false;
let localManualFullscreen = false;
let localFallbackTimer = 0;
const clearLocalFallbackTimer = () => {
  if (localFallbackTimer) {
    window.clearTimeout(localFallbackTimer);
    localFallbackTimer = 0;
  }
};
const getLocalFullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;
const isLocalFullscreen = () => Boolean(getLocalFullscreenElement() || localManualFullscreen);
const updateFullscreen = scrollOnEnter => {
  if (getLocalFullscreenElement()) {
    clearLocalFallbackTimer();
    localManualFullscreen = false;
  }
  const next = hostFullscreen || isLocalFullscreen();
  const entered = next && !trackerElement.fullscreen;
  trackerElement.fullscreen = next;
  if (entered && scrollOnEnter && trackerElement.isConnected) {
    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => window.scrollTo(0, 0));
  }
};
updateFullscreen(false);
document.addEventListener('fullscreenchange', () => updateFullscreen(true));
document.addEventListener('webkitfullscreenchange', () => updateFullscreen(true));
sceneApi.addEventListener('fullscreen', ev => {
  hostFullscreen = Boolean(ev.detail);
  updateFullscreen(true);
});
trackerElement.addEventListener('toggle-fullscreen', ev => {
  const exitOnly = ev.detail === false;
  if (window.top !== window) {
    sceneApi.toggleFullscreen(exitOnly ? false : undefined);
    return;
  }
  clearLocalFallbackTimer();
  if (getLocalFullscreenElement()) {
    localManualFullscreen = false;
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) {
      try {
        Promise.resolve(exit.call(document)).catch(() => {
          updateFullscreen(false);
        });
      } catch (err) {
        updateFullscreen(false);
      }
    }
  } else if (localManualFullscreen) {
    localManualFullscreen = false;
    updateFullscreen(false);
  } else if (!exitOnly) {
    const enterFallback = () => {
      localFallbackTimer = 0;
      if (!getLocalFullscreenElement()) {
        localManualFullscreen = true;
        updateFullscreen(true);
      }
    };
    const el = document.documentElement;
    const request = el.requestFullscreen || el.webkitRequestFullscreen;
    if (request) {
      try {
        const result = request.call(el);
        if (result && typeof result.catch === 'function') {
          result.catch(enterFallback);
        } else if (!getLocalFullscreenElement()) {
          localFallbackTimer = window.setTimeout(enterFallback, 150);
        }
      } catch (err) {
        enterFallback();
      }
    } else {
      enterFallback();
    }
  }
});
const featuredAssets = 'boatload buildandbolt codeboogie codelab elfmaker elfski holidayslopes glider gumball jamband jetpack mercator penguindash presentbounce santascanvas santaselfie seasonofgiving snowball snowbox snowflake traditions translations wrapbattle'.split(/\s+/g);
const fallbackFeaturedImageSrc = featuredImage.src;
sceneApi.addEventListener('data', ev => {
  const payload = ev.detail;
  const {
    showTracker,
    trackerFlags,
    trackerOffset
  } = payload;
  if (showTracker || showTracker !== false && trackerFlags.showTracker) {
    if (trackerElement.parentNode !== mainElement) {
      mainElement.prepend(trackerElement);
      sceneApi.preload.wait(trackerElement.updateComplete);
    }
  } else {
    trackerElement.remove();
  }
  trackerElement.routeJitter = trackerFlags.routeJitter;
  trackerElement.showPostcards = trackerFlags.showPostcards !== false;
  trackerElement.trackerOffset = trackerOffset ?? (usesLiveTracker ? null : 0);
  if (typeof payload.fullscreen === 'boolean') {
    hostFullscreen = payload.fullscreen;
    updateFullscreen(false);
  }
  loudCardElement.hidden = !payload.loudCard;
  loudCardElement.scene = payload.loudCard || null;
  destinationsCache.routeUrl = trackerFlags.routeUrl;
  if (payload.android) {
    insertAndroidCards();
  }
  const featured = payload.featured;
  if (featured in scenes) {
    featuredButton.disabled = false;
    featuredButton.style.background = scenesWithColor[featured] || null;
    featuredRoute = featured;
    featuredLabel.textContent = scenes[featured];
    if (featuredAssets.indexOf(featured) !== -1) {
      featuredImage.src = "/santa-tracker/static/app/img/featured/" + featured + '.svg';
    } else {
      featuredImage.src = fallbackFeaturedImageSrc;
    }
  } else {
    featuredButton.disabled = true;
    featuredRoute = '';
  }
  playRoute = payload.play || '';
  Array.from(document.querySelectorAll('santa-card')).forEach(card => {
    const detail = payload.routes[card.id] || {
      video: false,
      locked: undefined
    };
    card.locked = detail.locked;
  });
});
function ratioForElement(el) {
  const se = document.scrollingElement;
  const topScroll = se.scrollTop;
  const effectiveStart = Math.max(0, el.offsetTop - window.innerHeight);
  const effectiveEnd = Math.min(se.offsetHeight - window.innerHeight, el.offsetTop + el.offsetHeight);
  const ratio = (topScroll - effectiveStart) / (effectiveEnd - effectiveStart);
  if (ratio <= 0.0) {
    return 0.0;
  } else if (ratio >= 1.0) {
    return 1.0;
  }
  return (Math.sin((ratio - 0.5) * Math.PI) + 1) * 0.5;
}
const updateModuleSoundRatio = function () {
  const previous = {};
  return (id, ratio) => {
    ratio = ratio || 0;
    if ((previous[id] || 0) === ratio) {
      return;
    }
    previous[id] = ratio;
    sceneApi.play('village_scroll', id, ratio);
  };
}();
async function prepareModules() {
  const main = document.querySelector('main');
  installAdjustHandler(resized => {
    let mode = '';
    if (window.innerWidth <= 414) {
      mode = 'mobile';
    } else if (window.innerWidth <= 768) {
      mode = 'small';
    }
    let visible = undefined;
    const rootMargin = 24;
    const se = document.scrollingElement;
    const windowRangeLow = se.scrollTop - rootMargin;
    const windowRangeHigh = se.scrollTop + window.innerHeight + rootMargin;
    const isMobileOrTablet = mobileAndTabletCheck();
    const topRatio = ratioForElement(villageElement);
    if (!isMobileOrTablet) {
      updateModuleSoundRatio('top', topRatio);
    }
    villageElement.active = topRatio < 1;
    const modules = Array.from(main.children).filter(m => m.localName === 'modvil-module');
    modules.forEach(m => {
      if (visible !== false) {
        if (m.offsetTop >= windowRangeHigh) {
          visible = false;
        }
      }
      if (visible === undefined) {
        if (m.offsetTop + m.offsetHeight >= windowRangeLow) {
          visible = true;
        }
      }
      const ratio = visible ? ratioForElement(m) : null;
      if (ratio === null) {
        m.ratio = null;
      } else if (!mode) {
        m.ratio = ratio;
      } else {
        m.ratio = 0.5;
      }
      m.mode = mode;
      const effectiveVisible = visible || false;
      if (m.load !== effectiveVisible) {
        m.resize();
        m.load = effectiveVisible;
      } else {
        resized && m.resize();
      }
      if (!isMobileOrTablet) {
        updateModuleSoundRatio(m.id, ratio);
      }
    });
  });
  if (!mobileAndTabletCheck()) {
    main.addEventListener('anim', e => {
      const scene = e.target.id;
      const {
        index,
        currentTime
      } = e.detail;
      checkAndPlaySound(scene, index, currentTime);
    });
  }
}
function checkAndPlaySound(scene, index, time) {
  if (animationSoundTriggers[scene] && animationSoundTriggers[scene][index]) {
    const sounds = animationSoundTriggers[scene][index];
    for (let i = 0; i < sounds.length; i++) {
      if (time > sounds[i].time && time < sounds[i].time + 5 && performance.now() - sounds[i].played > 1000) {
        sceneApi.play(sounds[i].sound, time);
        sounds[i].played = performance.now();
      }
    }
  }
}
sceneApi.preload.wait(prepareModules());
const configureActionButton = (button, callback) => {
  button.addEventListener('click', ev => {
    button.classList.add('active');
    callback();
  });
  button.addEventListener('mousedown', () => {
    sceneApi.play('generic_button_click');
  });
  button.addEventListener('mouseenter', () => {
    sceneApi.play('generic_button_over');
  });
  button.addEventListener('touchdown', () => {
    sceneApi.play('generic_button_click');
  });
};
configureActionButton(document.getElementById('play'), () => {
  gtag('event', 'village', {
    action: 'click',
    label: 'play-round'
  });
  sceneApi.go(playRoute);
});
configureActionButton(document.getElementById('featuredButton'), () => {
  gtag('event', 'village', {
    action: 'click',
    label: 'featured'
  });
  sceneApi.go(featuredRoute);
});
configureActionButton(document.getElementById('familyguide'), () => {
  gtag('event', 'village', {
    action: 'click',
    label: 'familyguide'
  });
  sceneApi.go('familyguide');
});
sceneApi.ready(async () => {
  function scrollToHash() {
    const hash = window.location.hash;
    if (hash) {
      const el = document.getElementById(hash.substr(1));
      el && el.scrollIntoView({
        block: 'center',
        behavior: 'auto'
      });
    }
  }
  window.addEventListener('hashchange', scrollToHash);
  scrollToHash();
  window.dispatchEvent(new CustomEvent('resize'));
  trackerElement.focusOnSanta();
  sceneApi.focusOnMenu();
});