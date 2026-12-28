// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_hu.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_hu.js";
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
  <button>${"Mikul\xE1s"}</button>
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
    <h1>${"\xC9l\u0151 k\xF6zvet\xEDt\xE9s"}</h1>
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
    return "A Mikul\xE1s hamarosan meg\xE9rkezik";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    return `A Mikulás kb. ${floor === 1 ? "másfél" : `${floor} és fél`} óra múlva érkezik`;
  }
  const raw = "A Mikul\xE1s kb. {{hours}} \xF3ra m\xFAlva \xE9rkezik";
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
    <h1>${showArrivalHours ? "\xC9rkez\xE9s" : "Megtett t\xE1vols\xE1g"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"Sz\xE9tosztott aj\xE1nd\xE9kok"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "Jelenlegi \xE1llom\xE1s" : "K\xF6vetkez\u0151 \xE1llom\xE1s"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "Indul\xE1s ennyi id\u0151 m\xFAlva:" : "\xC9rkez\xE9s ennyi id\u0151 m\xFAlva:"}</h1>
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
  mailboxLabel: () => "A Mikul\xE1s k\xE9peslapjai",
  flip: () => "Megford\xEDt\xE1s",
  flipToBack: () => "Megford\xEDt\xE1s az \xFCzenethez",
  flipToFront: () => "Megford\xEDt\xE1s az elej\xE9re",
  download: () => "K\xE9peslap let\xF6lt\xE9se",
  share: () => "K\xE9peslap megoszt\xE1sa",
  journalTitle: () => "A Mikul\xE1s \xFAtinapl\xF3ja",
  recipientName: () => "Mikul\xE1sn\xE9",
  recipientStreet: () => "Man\xF3 utca 123.",
  recipientCity: () => "8888 \xC9szaki-sark",
  madeWithGemini: () => "Gemini seg\xEDts\xE9g\xE9vel",
  nextStop: city => "K\xF6vetkez\u0151 meg\xE1ll\xF3: {city}!".replace('{city}', city),
  santaSignature: () => "Mikul\xE1s",
  emptyMailbox: () => "M\xE9g nincsenek k\xE9peslapok! N\xE9zz vissza k\xE9s\u0151bb, ahogy a Mikul\xE1s bej\xE1rja a vil\xE1got.",
  previous: () => "El\u0151z\u0151 k\xE9peslap",
  next: () => "K\xF6vetkez\u0151 k\xE9peslap",
  viewAll: () => "\xD6sszes k\xE9peslap",
  back: () => "Vissza a k\xE9peslaphoz",
  close: () => "Postal\xE1da bez\xE1r\xE1sa"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city} igaz\xE1n \xE9des meg\xE1ll\xF3 volt! Minden aj\xE1nd\xE9kot k\xE9zbes\xEDtettem, azt\xE1n annyira elterelt\xE9k a figyelmem a finoms\xE1gok, hogy elfelejtettem k\xE9peslapot k\xE9sz\xEDteni. J\xF6v\u0151re a s\xFCti el\u0151tt fot\xF3zok!"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "{city} olyan b\xE9k\xE9s volt ma este! L\xE1bujjhegyen vittem be minden aj\xE1nd\xE9kot, \xE9s olyan cs\xF6ndben kellett lennem, hogy m\xE9g egy fot\xF3t sem mertem kattintani. Ne agg\xF3dj, j\xF6v\u0151re az els\u0151 lesz a k\xE9peslaplist\xE1mon!"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "{city} szuper volt! Im\xE1dtunk a tet\u0151k felett siklani \xE9s aj\xE1nd\xE9kot osztani, de az egyik r\xE9nszarvas annyira izgatott lett, hogy beleugrott a k\xE9peslapfot\xF3ba! J\xF6v\u0151re t\xF6bb szerencs\xE9nk lesz a k\xE9ppel!"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "{city} vid\xE1m sz\xE9lv\xE9szk\xE9nt suhant el! A r\xE9nszarvasok cs\xFAcssebess\xE9ggel rep\xFCltek, hogy minden aj\xE1nd\xE9k id\u0151ben oda\xE9rjen, \xEDgy nem jutott id\u0151 k\xE9peslapra. J\xF6v\u0151re f\xE9lreteszek egy k\xFCl\xF6nleges b\xE9lyeget!"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "{city} annyi aj\xE1nd\xE9kkal szerepelt a list\xE1mon, hogy a f\xE9nyk\xE9pez\u0151g\xE9pem eltemet\u0151d\xF6tt a sz\xE1n legalj\xE1n! Minden aj\xE1nd\xE9k biztons\xE1gban c\xE9lba \xE9rt, j\xF6v\u0151re pedig a kab\xE1tzsebemben tartom a g\xE9pet!"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A ma esti els\u0151 meg\xE1ll\xF3nk a havas Provigyenyija! A r\xE9nszarvasok \xE1tsz\xE1guldottak az Emma-\xF6b\xF6l felett, alattunk pedig a kik\xF6t\u0151 f\xE9nyei csillogtak a j\xE9gen."
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Anadir \xE9l\xE9nk sz\xEDnekben pomp\xE1z\xF3 h\xE1zai m\xE9g ezen a fagyos t\xE9li \xE9jszak\xE1n is \xFCnnepi hangulatot \xE1rasztottak! T\xE1ltos \xE9s T\xE1ncos m\xE1r lend\xFCletbe j\xF6ttek."
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda fens\xE9ges kil\xE1t\xE1s az Avacsa-\xF6b\xF6lre! Szikr\xE1z\xF3 csillagok takar\xF3ja alatt siklottunk el Kamcsatka h\xF3f\xF6dte vulk\xE1njai mellett."
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Yokwe Majur\xF3b\xF3l! A keskeny korallz\xE1tony ment\xE9n h\xFAz\xF3d\xF3 f\xE9nyszalagot k\xF6vetve a nyugodt lag\xFAna \xE9s a sz\xE9les Csendes-\xF3ce\xE1n k\xF6z\xF6tt."
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mauri Taraw\xE1b\xF3l! A p\xE1lmalevelek susogtak a meleg egyenl\xEDt\u0151i szell\u0151ben, mik\xF6zben a r\xE9nszarvasok \xE1tvezett\xE9k a sz\xE1nt az \xE9l\xE9nk korallz\xE1tonyokon."
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa az apr\xF3 Funafutib\xF3l! A lag\xFAna ma este olyan nyugodt volt, hogy \xFAgy t\u0171nt, mintha a csillagok a v\xEDzen lebegn\xE9nek."
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u0101l\u014D ni az apr\xF3 Atafur\xF3l! Ez a k\xF3kuszp\xE1lm\xE1kkal bor\xEDtott korallgy\u0171r\u0171 Tokelau legcsendesebb lag\xFAn\xE1j\xE1t veszi k\xF6r\xFCl \u2013 a r\xE9nszarvasok egyetlen k\xF6nnyed kanyarral megker\xFClt\xE9k az eg\xE9sz falut."
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa Api\xE1b\xF3l! Meleg, tr\xF3pusi leveg\u0151 \xE9s \xFCnnepi dalok fogadtak minket a szigeten, mik\xF6zben a Vaea-hegy \xE9s a kik\xF6t\u0151 felett k\xF6r\xF6zt\xFCnk."
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bula Suv\xE1b\xF3l! Fidzsi buj\xE1n z\xF6ldell\u0151 dombjai \xE9s a kik\xF6t\u0151 f\xE9nyei var\xE1zslatosan festettek, mik\xF6zben aj\xE1nd\xE9kokat k\xE9zbes\xEDtett\xFCnk a szigeten."
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kia ora T\u0101maki Makaurau v\xE1ros\xE1b\xF3l! Elkorm\xE1nyoztuk a sz\xE1nt a magas, piros-z\xF6ld f\xE9nyben ragyog\xF3 torony, a csillog\xF3 l\xE1tk\xE9p \xE9s a ny\xFCzsg\u0151 Waitemat\u0101-kik\xF6t\u0151 mellett, ahol jachtok horgonyoztak az \xF6b\xF6lben."
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ma este m\xE9g csak nem is f\xFAj a sz\xE9l Wellingtonban! A r\xE9nszarvasok versenyt futottak a kis piros sikl\xF3val a kik\xF6t\u0151 feletti z\xF6ld dombokon. Egy orrhosszal nyert\xFCnk!"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Meg\xE9rkezett a ny\xE1r Christchurchbe! A sz\xE1n alatt egy r\xE9gi villamos haladt \xE1t az Avon foly\xF3 feletti h\xEDdon, mik\xF6zben f\u0171zf\xE1k hajladoztak a part ment\xE9n."
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Az Antarktiszon olyan, mintha otthon lenn\xE9k! Meleg \xFCnnepi finoms\xE1gokat dobtunk le a McMurdo kutat\xF3\xE1llom\xE1son, mik\xF6zben a r\xE9nszarvasok a hatalmas j\xE9ghegyeket b\xE1mult\xE1k."
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xD3, micsoda l\xE1tv\xE1ny Queenstownban! A The Remarkables csipk\xE9zett cs\xFAcsai t\xFCkr\xF6z\u0151dtek a Wakatipu-t\xF3ban. Majdnem meg\xE1ll\xEDtottam a sz\xE1nt, csak hogy b\xE1mulhassam."
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir Noum\xE9\xE1b\xF3l! A Place des Cocotiers ragyogott a k\xF3kuszp\xE1lm\xE1k alatt, f\xE9nyf\xFCz\xE9rek vil\xE1g\xEDtott\xE1k be a r\xE9gi zenepavilont, a t\xE9ren pedig egy hatalmas kar\xE1csonyfa \xE1llt!"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Csendes tr\xF3pusi meg\xE1ll\xF3 Giz\xF3ban! A lag\xFAna felett rep\xFClt\xFCnk, ahol kis c\xF6l\xF6ph\xE1zak \xE1lltak, m\xF6g\xF6tt\xFCk pedig a Kolombangara hatalmas vulk\xE1ni k\xFApja magasodott."
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Most a havas Szahalin-sziget felett! Juzsno-Szahalinszk sz\xE9l\xE9n s\xEDfelvon\xF3k emelkedtek a hegyre a v\xE1rosi h\xE1zt\xF6mb\xF6k felett. \xDAgy t\u0171nik, remek\xFCl lehet itt sz\xE1nk\xF3zni!"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cs\xEDp\u0151s tengeri leveg\u0151 Vlagyivosztokban! A kis feh\xE9r Tokarevszkij-vil\xE1g\xEDt\xF3torony a havas f\xF6ldnyelv cs\xFAcs\xE1n vil\xE1g\xEDtott, m\xEDg a Russzkij h\xEDd t\xE1voli tornyai a szoros t\xFAloldal\xE1n csillogtak."
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa a szubtr\xF3pusi Csicsidzsima sziget\xE9r\u0151l! \xDCst\xF6k\xF6s \xE9szrevett egy p\xE1r hossz\xFAsz\xE1rny\xFA b\xE1ln\xE1t, amint a Futami-\xF6b\xF6lben, a dombtet\u0151n l\xE9v\u0151, f\xE1b\xF3l k\xE9sz\xFClt kil\xE1t\xF3 alatt ugr\xE1lnak."
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE5fa Adai Hag\xE5t\xF1\xE1b\xF3l! Olyan meleg van itt, Guamon, hogy majdnem levettem a keszty\u0171met. A p\xE1lm\xE1k alatt \xE9szrevett\xFCk az \u0151si chamorro latte k\xF6veket, amelyek ki voltak vil\xE1g\xEDtva az \xE9jszak\xE1ra."
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv\xF6zlet Port Moresby v\xE1ros\xE1nak! A Waiganiban a magas p\xE1lm\xE1kkal k\xF6r\xFClvett Parliament Haus \xEDvelt teteje fens\xE9gesen festett az \xE9jszakai \xE9gbolt alatt."
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv a tr\xF3pusi Cairnsb\u0151l! M\xE9g \xE9jf\xE9lkor is meleg tengeri szell\u0151 f\xFAjt a k\xF3kuszp\xE1lm\xE1k k\xF6z\xF6tt a v\xEDzparti s\xE9t\xE1nyon, mik\xF6zben a csillagok szikr\xE1ztak a csendes \xF6b\xF6l felett. Itt nincs sz\xFCks\xE9g keszty\u0171re!"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kellemes ny\xE1ri szell\u0151 Townsville-ben! K\xF6zvetlen\xFCl a Castle-domb nagy, r\xF3zsasz\xEDn lejt\u0151i mellett rep\xFClt\xFCnk el a The Strand \xE9s a lent csillog\xF3 jachtkik\xF6t\u0151 felett."
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv\xF6zlet Mackay csillagos partvid\xE9k\xE9r\u0151l! Lent a szikl\xE1s fok melletti csendes homokos parton egy kis csapat kenguru ugr\xE1lt el\u0151, hogy n\xE9zze, ahogy elrep\xFCl\xFCnk!"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv a csillagos Brisbane-b\u0151l! A Story Bridge ac\xE9lv\xE1za \xFCnnepi piros \xE9s z\xF6ld sz\xEDnekben ragyogott a foly\xF3 felett, mik\xF6zben elhagytuk a Kangaroo Point v\xE1rosr\xE9szt."
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day a napos \u2013 vagyis ink\xE1bb csillagos \u2013 Sydney-b\u0151l! A r\xE9nszarvasok versenyezni pr\xF3b\xE1ltak egy komppal a hatalmas Harbour Bridge alatt, mik\xF6zben a h\xEDres feh\xE9r tet\u0151vitorl\xE1k beragyogt\xE1k az \xF6bl\xF6t. Sokkal jobb, mint a h\xF3torlaszok!"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "K\xE9nyelmes utaz\xE1s az Illawarra parti r\xE9gi\xF3ban Wollongong fel\xE9! Semmi sem hasonl\xEDthat\xF3 a meredek sziklafal mellett kanyarg\xF3 Sea Cliff Bridge \xEDv\xE9hez, k\xF6zvetlen\xFCl az \xF3ce\xE1n hull\xE1mai felett."
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Canberra ma este f\xE9nyesen ragyog! Alacsonyan suhantunk \xE1t a Burley Griffin-t\xF3 felett, mik\xF6zben a meleg v\xEDzparti f\xE9nyek \xE9s a ragyog\xF3 sz\xF6k\u0151k\xFAt csillogtak a nyugodt ny\xE1ri v\xEDzen!"
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sz\xE1guld\xE1s a Yarra foly\xF3 ment\xE9n Melbourne-ben! Egy z\xF6ld nosztalgiavillamos cs\xF6r\xF6mp\xF6lt \xE1t a Princes h\xEDdon a Flinders Street \xE1llom\xE1st\xF3l az Arts Centre ragyog\xF3 tornya fel\xE9."
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC9rkez\xE9s a hangulatos Hobartba Tasmani\xE1n! A Salamanca Place homokk\u0151b\u0151l \xE9p\xFClt rakt\xE1rai \xE9s a kik\xF6t\u0151ben horgonyz\xF3 vitorl\xE1s jachtok melegen f\xE9nylettek a Wellington-hegy szirtjei alatt."
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda \xFCnnepi l\xE1tv\xE1ny Adelaide-ben! Lent a Victoria t\xE9ren az \xF3ri\xE1si, feld\xEDsz\xEDtett fa csillogott a t\xF6rt\xE9nelmi postahivatal \xF3ratornya mellett."
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A csillagos \xE9g alatt Alice Springsben! A sz\xE1raz, homokos Todd foly\xF3t k\xF6vett\xFCk, k\xF6zvetlen\xFCl a Heavitree Gap v\xF6r\xF6s sziklafalai k\xF6z\xF6tt. Egy felh\u0151 sincs az \xE9gen!"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A Top End r\xE9gi\xF3ra jellemz\u0151 meleg szell\u0151 f\xFAjdog\xE1l a Darwin Harbour felett! A kik\xF6t\u0151i s\xE9tahaj\xF3k a Stokes Hill rakpart vil\xE1g\xEDt\xF3 rakt\xE1rai mellett ringat\xF3ztak ezen a kellemes \xE9szaki ter\xFCleti \xE9jszak\xE1n."
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat malam a f\u0171szersziget Ambonb\xF3l! A Merah Putih h\xEDd \xE9l\xE9nkv\xF6r\xF6s tornyai az Ambon-\xF6b\xF6l felett ragyognak, k\xF6zvetlen\xFCl a f\xE1b\xF3l k\xE9sz\xFClt, oldal\xFAsz\xF3s kenuk felett."
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3081\u3093\u305D\u30FC\u308C az okinavai Nah\xE1b\xF3l! A v\xF6r\xF6s Suri v\xE1rkast\xE9ly \xEDvelt k\u0151falai magasan a tr\xF3pusi p\xE1lm\xE1k \xE9s a sziget tiszta vizei f\xF6l\xE9 magasodtak. Itt mindenk\xE9ppen enyh\xE9bb az id\u0151, mint az \xC9szaki-sarkon!"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Milyen pezsg\u0151 \xE9jszaka Fukuok\xE1ban! \xC9l\xE9nk neonf\xE9nyek vil\xE1g\xEDtott\xE1k meg Nakasz\xFA l\xE1tk\xE9p\xE9t, k\xF6zvetlen\xFCl a Naka foly\xF3 ment\xE9n sorakoz\xF3, kivil\xE1g\xEDtott jatai t\xE9sztastandok m\xF6g\xF6tt. Itt fent finom illat volt!"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo Puszanb\xF3l! A hatalmas, k\xE9tszintes Gwangan h\xEDd az eg\xE9sz \xF6bl\xF6t megvil\xE1g\xEDtotta sz\xE1munkra, eg\xE9szen a Gwangalli strandt\xF3l a Marine City tornyaiig."
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda b\xE9k\xE9s l\xE1tv\xE1ny a havas Kiot\xF3ban! Meleg f\xE9ny\u0171 l\xE1mp\xE1sok \xE9s friss h\xF3 bor\xEDtotta az egyszer\u0171, f\xE1b\xF3l k\xE9sz\xFClt tet\u0151ket \xE9s a kivil\xE1g\xEDtott jap\xE1nkerteket \u2013 majdnem meg\xE1lltam egy forr\xF3 te\xE1ra!"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Milyen l\xE9legzetel\xE1ll\xEDt\xF3 t\xE9li \xE9jszaka a Fudzsi hegy felett! H\xF3f\xF6dte cs\xFAcsa tiszt\xE1n t\xFCkr\xF6z\u0151dik a Kavagucsi-t\xF3 nyugodt viz\xE9ben, a lak\xE1lyos t\xF3parti fogad\xF3k mellett."
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sz\xE1rnyal\xE1s a jokohamai Minato Mirai v\xEDzpart felett! Az \xF3ri\xE1sker\xE9k, a v\xF6r\xF6st\xE9gl\xE1s rakt\xE1r \xE9s a vitorla alak\xFA sz\xE1lloda megvil\xE1g\xEDtj\xE1k a t\xE9li \xF6bl\xF6t."
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa Toki\xF3b\xF3l! Az a magas, narancsv\xF6r\xF6s torony \xF3ri\xE1si \xFCnnepi gyertyak\xE9nt vil\xE1g\xEDtotta be a l\xE1tk\xE9pet a park f\xE1i felett. Milli\xF3nyi h\xE1ztet\u0151 van itt \u2013 szerencse, hogy gyorsak a r\xE9nszarvasok!"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Csillog\xF3 \xE9jszaka Szendai, a f\xE1k v\xE1rosa felett! A havas Dzs\xF3zendzsi-d\xF3ri sug\xE1r\xFAt t\xF6bb sz\xE1z kivil\xE1g\xEDtott gyerty\xE1nszilje beragyogta az eg\xE9sz t\xE9li eget k\xF6zvetlen\xFCl a sz\xE1nunk alatt!"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\xE1rja meg, am\xEDg megl\xE1tja Hakodat\xE9t innen fentr\u0151l! K\xF6zvetlen\xFCl a Hakodate-hegy \xE9s a sz\xE1nunk alatt a havas Gorj\xF3kaku er\u0151d \xFAgy ragyog, mint egy \xF3ri\xE1si aranycsillag. A legegyszer\u0171bb meg\xE1ll\xF3 a t\xE9rk\xE9pemen!"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annjonghaszejo a havas Sz\xF6ulb\xF3l! Elrep\xFClt\xFCnk a dombtet\u0151n \xE1ll\xF3, kivil\xE1g\xEDtott kil\xE1t\xF3torony mellett, \xE9s a r\xE9gi er\u0151d k\u0151fal\xE1t k\xF6vett\xFCk, amely a v\xE1ros felett, a feny\u0151f\xE1kkal bor\xEDtott Namszan-hegy ment\xE9n kanyarog."
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cs\xEDp\u0151s, fagyos \xE9jszaka volt, amikor Phenjan felett siklottunk! A jeges Tedong foly\xF3 ment\xE9n a t\xF6rt\xE9nelmi Tedong-kapu \xEDvelt tet\u0151i \xE9s az Okryu h\xEDd l\xE1mp\xE1i csendesen \xE1lltak a t\xE9li h\xF3ban."
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Brrr \u2013 m\xE9g a r\xE9nszarvasok is \xE9rezt\xE9k a m\xEDnusz negyven fokos szib\xE9riai fagyot Jakutszkban! Deres f\xE1k, az \xF3v\xE1ros fatornya \xE9s a f\xE9nyesen kivil\xE1g\xEDtott t\xE9v\xE9torony szikr\xE1ztak a havas v\xE1rosr\xE9szekben."
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Milyen hangulatos t\xE9li \xE9jszaka Irkutszkban! A 130. negyed t\xF6rt\xE9nelmi r\xF6nkh\xE1zainak csipk\xE9zett, feh\xE9r, f\xE1b\xF3l k\xE9sz\xFClt zsalug\xE1terei melegen ragyogtak a l\xE1mp\xE1kkal megvil\xE1g\xEDtott havas mell\xE9kutc\xE1ban."
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hideg \xE9szaki sz\xE9l Hohhotban! A havas cs\xFAcsok alatt \xE1ll\xF3, kerek, feh\xE9r jurt\xE1k \xE9s sz\xE1rny alak\xFA Bels\u0151-Mong\xF3liai M\xFAzeum mellett haladtunk el, \xE9s azt k\xEDv\xE1ntuk, b\xE1rcsak lenne id\u0151nk egy meleg tejes te\xE1ra \xE9s shaomaira."
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ni hao Pekingb\u0151l! Megker\xFClt\xFCk a havas feh\xE9r m\xE1rv\xE1nyteraszokon \xE1ll\xF3 \xC9g templom\xE1nak magas, kerek, k\xE9k tetej\xE9t. Micsoda pomp\xE1s l\xE1tv\xE1ny a t\xE9li \xE9jszak\xE1ban!"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Piros pap\xEDrl\xE1mp\xE1sok mindenhol az \u0151si Hszianban! K\xF6zvetlen\xFCl az \xF3ri\xE1si, k\u0151b\u0151l \xE9p\xFClt v\xE1rosfal ment\xE9n rep\xFClt\xFCnk a harangtoronyhoz. Az \xE9gb\u0151l is j\xF3l l\xE1that\xF3!"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda k\xE1pr\xE1zatos hegyi v\xE1ros Csungking! A Jialing foly\xF3 ment\xE9n, a meredek szikl\xE1ba \xE9p\xEDtett Hongya Cave t\xF6bbszintes, f\xE1b\xF3l k\xE9sz\xFClt c\xF6l\xF6ph\xE1zai a piros Csienszemen-h\xEDd mellett ragyogtak, mik\xF6zben elrep\xFClt\xFCnk felett\xFCk."
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sikl\xE1s a Huangpu foly\xF3 felett Sanghajban! A Bund t\xF6rt\xE9nelmi k\u0151homlokzata \xE9s Pudong ker\xFClet futurisztikus tornyai csillogtak a v\xEDzen."
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Rep\xFCl\xE9s a csangsai Hsziang foly\xF3 felett egy h\u0171v\xF6s t\xE9li \xE9jszak\xE1n! Alattunk az aranyf\xE9nyben \xFAsz\xF3 Du Fu-pavilon \xE9s a Narancs-sziget Vangcsiang-pavilonja ragyogtak az \xFCnnepi t\u0171zij\xE1t\xE9k \xE9s a J\xFCe-lu-hegy alatt."
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sz\xEDng d\xE1n f\xE1j lok Kaulunb\xF3l! Egy hagyom\xE1nyos, v\xF6r\xF6s vitorl\xE1s dzsunka siklik a Victoria kik\xF6t\u0151n, k\xF6zvetlen\xFCl a v\xEDzparton \xE1ll\xF3, t\xF6rt\xE9nelmi t\xE9gla \xF3ratorony mellett."
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv Tajpejb\u0151l! Az Elef\xE1nt-hegy buja p\xE1fr\xE1nyf\xE1i f\xF6l\xE9 emelkedve megcsod\xE1ltuk a v\xE1ros f\xF6l\xE9 magasod\xF3 Taipei 101 f\xE9nyl\u0151, bambuszszer\u0171 szintjeit."
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kellemes, h\u0171v\xF6s hegyi leveg\u0151 Bagui\xF3ban! A Burnham Park tava k\xF6r\xFCli feny\u0151f\xE1k mind \xFCnnepi f\xE9nyekbe vannak \xF6lt\xF6ztetve, a r\xE9nszarvasok pedig a kis hatty\xFAcs\xF3nakokat b\xE1mulj\xE1k!"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maligayang Pasko Manil\xE1b\xF3l! Nagy, csillag alak\xFA parol l\xE1mp\xE1sok vil\xE1g\xEDtott\xE1k meg az utunkat Intramuros felett, mik\xF6zben egy f\xE9nyes jeepney gurult az alattunk l\xE9v\u0151 macskak\xF6veken."
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maayong Pasko Cebub\xF3l! Csillag alak\xFA parol l\xE1mp\xE1sokat l\xE1ttunk l\xF3gni a hatalmas ak\xE1cf\xE1kon a Plaza Independencia t\xE9ren, k\xF6zvetlen\xFCl a r\xE9gi Fort San Pedro er\u0151d mellett."
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kellemes meleg este van ma Muara k\xF6zel\xE9ben, Bruneiben! A Brunei-\xF6b\xF6l felett \xE1t\xEDvel\u0151 hatalmas Haji Omar Ali Saifuddin szult\xE1n h\xEDd ment\xE9n sz\xE1guldottunk. A r\xE9nszarvasok im\xE1dtak a h\xEDd f\xE9nyei mellett rep\xFClni!"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat hari natal Balir\xF3l! Meleg k\u0151l\xE1mp\xE1sok vil\xE1g\xEDtj\xE1k meg a faragott, kett\xE9has\xEDtott Candi Bentar kaput, amely az Agung-hegy b\xE9k\xE9s cs\xFAcs\xE1t keretezi a sziget csillagos \xE9gboltja alatt."
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Milyen var\xE1zslatos l\xE1tv\xE1ny a Roebuck-\xF6b\xF6l felett Broome-ban! A \u201El\xE9pcs\u0151 a Holdhoz\u201D arany l\xE9tr\xE1hoz hasonl\xF3an csillogott a v\xEDzen, a v\xF6r\xF6s szikl\xE1k \xE9s a gy\xF6ngyhal\xE1sz haj\xF3k mellett."
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sz\xE9p ny\xE1ri este Perthben! Az Elizabeth Quay h\xEDd \xEDvelt, feh\xE9r bolt\xEDvei mellett kanyarodtunk el, k\xF6zvetlen\xFCl a belv\xE1ros f\xE9nyl\u0151 l\xE1tk\xE9pe el\u0151tt."
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Term\xE9szetesen meg kellett l\xE1togatnunk a Kar\xE1csony-szigetet! \xC9l\xE9nkv\xF6r\xF6s r\xE1kok m\xE1szk\xE1ltak a l\xE1mp\xE1sokkal megvil\xE1g\xEDtott \xF6sv\xE9nyen a Flying Fish Cove mellett."
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Forgalmas este Jakart\xE1ban! A Merdeka t\xE9r vil\xE1g\xEDt\xF3 sz\xF6k\u0151k\xFAtjai felett az eg\xE9sz v\xE1ros l\xE1tk\xE9pe melegen csillogott a tr\xF3pusi \xE9jszakai leveg\u0151ben. M\xE9g szerencse, hogy a r\xE9nszarvasok szeretik a szelet!"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv\xF6zlet a sz\xE9les Musi foly\xF3 ment\xE9r\u0151l, Palembangb\xF3l! Ragyog\xF3 l\xE1mp\xE1sok vil\xE1g\xEDtott\xE1k meg a hagyom\xE1nyos folyami fahaj\xF3kat \xE9s a v\xEDzparti r\xE9gi feh\xE9r er\u0151dfalakat. A r\xE9nszarvasok folyton a fodroz\xF3d\xF3 vizet lest\xE9k!"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda meleg, tr\xF3pusi meg\xE1ll\xF3 Szingap\xFArban! A r\xE9nszarvasok le sem tudt\xE1k venni a szem\xFCket az \xF6b\xF6l menti, haj\xF3tet\u0151s \xF3ri\xE1stornyokr\xF3l \xE9s a vil\xE1g\xEDt\xF3 faszer\u0171 tornyokr\xF3l. Majdnem elfelejtettem, hogy otthon t\xE9l van!"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Boldog \xFCnnepeket Kuala Lumpurb\xF3l! Micsoda l\xE1tk\xE9p \u2013 az ikonikus ikertornyok, a dombtet\u0151n \xE1ll\xF3 kil\xE1t\xF3torony \xE9s a karcs\xFA felh\u0151karcol\xF3 mind a z\xF6ld v\xE1rosi parkok f\xF6l\xE9 magasodtak."
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee Bangkokb\xF3l! A f\xE9nyl\u0151 Csaophraja foly\xF3 felett suhantunk \xE1t, k\xF6zvetlen\xFCl a r\xE9gi, feh\xE9r Phra Sumen er\u0151d mellett, mik\xF6zben alattunk l\xE1mp\xE1sokkal kivil\xE1g\xEDtott folyami haj\xF3k mozogtak ser\xE9nyen!"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Meleg tr\xF3pusi \xE9jszaka Sziemreapban! K\xF6zvetlen\xFCl Angkorvat \xF6t k\u0151tornya felett rep\xFClt\xFCnk, \xE9s \xE9szrevett\xFCk, hogy t\xFCkr\xF6z\u0151dnek az alattuk l\xE9v\u0151 nyugodt vizes\xE1rokban. Micsoda l\xE1tv\xE1ny!"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "L\xE1mp\xE1sok mindenhol Hanoi sz\xEDv\xE9ben! A Hoan Kiem-t\xF3 felett \xE1t\xEDvel\u0151, v\xF6r\xF6s f\xE1b\xF3l k\xE9sz\xFClt The Huc h\xEDd felett kanyarodtunk el, miel\u0151tt \xE1trep\xFClt\xFCnk volna az \xF3v\xE1ros s\xE1rga \xFCzleth\xE1zai \xE9s cser\xE9ptet\u0151i felett."
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv\xF6zlet Kunmingb\xF3l, az \xF6r\xF6k tavasz v\xE1ros\xE1b\xF3l! M\xE9g decemberben is enyhe az id\u0151 itt, mik\xF6zben az Arany L\xF3 \xE9s a J\xE1de Kakas faragott bolt\xEDvei felett rep\xFClt\xFCnk."
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Magasan a csillagos Himal\xE1j\xE1ban, Lh\xE1sza felett! A Potala palota lejt\u0151s, feh\xE9r-piros falai a h\xF3val bor\xEDtott Potala t\xE9r \xE9s a t\xE1voli hegycs\xFAcsok f\xF6l\xE9 magasodtak."
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cs\xEDp\u0151s t\xE9li \xE9jszaka \xDCr\xFCmcsiben! A V\xF6r\xF6s hegy havas szikl\xE1j\xE1r\xF3l a r\xE9gi t\xE9glapagoda melegen ragyogott a v\xE1ros csillog\xF3 f\xE9nyei felett, m\xF6g\xF6tt\xFCnk pedig a feh\xE9r Tien-san hegys\xE9g magasodott!"
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Szal\xE1m Asztan\xE1b\xF3l! A feh\xE9r Bajterek-kil\xE1t\xF3 tetej\xE9n \xFCl\u0151 aranyg\xF6mb \xE9s a Han Satir hatalmas s\xE1tra a befagyott Isim foly\xF3 t\xFAloldal\xE1n szikr\xE1ztak ma este!"
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Szalom Szamarkandb\xF3l! A Regiszt\xE1n t\xE9r t\xFCrkiz mozaikkupol\xE1i \xE9s magasba t\xF6r\u0151, csemp\xE9vel d\xEDsz\xEDtett bolt\xEDvei \xE9kk\xF6vekk\xE9nt szikr\xE1ztak a r\xE9gi selyem\xFAt ment\xE9n. M\xE9g a r\xE9nszarvasok is meg\xE1lltak egy pillanatra, hogy megcsod\xE1lj\xE1k!"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "S\xE1lom Dusanb\xE9b\u0151l! Elrep\xFClt\xFCnk a Navruz palota nagy, oszlopos rotund\xE1ja \xE9s sz\xE9les, bord\xE1zott, t\xFCrkizk\xE9k kupol\xE1ja mellett, amely a t\xF3parti pavilonok \xE9s a h\xF3val bor\xEDtott Hissar-dombok mellett ragyogott!"
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaszt\xE9 a vil\xE1g tetej\xE9r\u0151l! M\xE9g Pomp\xE1snak is extra magasra kellett m\xE1sznia, hogy \xE1tjusson a havas Mount Everesten l\xE9v\u0151 alapt\xE1bor apr\xF3, s\xE1rga exped\xEDci\xF3s s\xE1trai felett."
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar Kolkat\xE1b\xF3l! A hatalmas ac\xE9l Haora h\xEDd vil\xE1g\xEDtott alattunk, mik\xF6zben \xE1tkelt\xFCnk a H\xFAgli foly\xF3n, elhaladva a foly\xF3partra vezet\u0151 Prinsep l\xE9pcs\u0151sor \xE9s a f\xE1b\xF3l k\xE9sz\xFClt folyami haj\xF3k mellett."
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar \xE9s szal\xE1m Dhak\xE1b\xF3l! Integett\xFCnk egy kivil\xE1g\xEDtott lap\xE1tkerekes g\u0151zhaj\xF3nak a Buriganga foly\xF3n, k\xF6zvetlen\xFCl a r\xF3zsasz\xEDn kupol\xE1s Ahsan Manzil el\u0151tt."
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee Csiangmajb\xF3l! Pap\xEDrb\xF3l k\xE9sz\xFClt \xE9gi l\xE1mp\xE1sok sodr\xF3dtak felfel\xE9 az \xE9szaki dombok fel\xE9, mik\xF6zben kis l\xF3tuszgyerty\xE1k lebegtek el a v\xF6r\xF6s t\xE9gl\xE1b\xF3l \xE9p\xFClt Tha Phae-kapu mellett."
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mingalaba Jangonb\xF3l! Megpillantottam a Karaweik Hall arany kir\xE1lyi b\xE1rk\xE1j\xE1t a Kandawgyi-tavon, mik\xF6zben meleg f\xE9ny\u0171 l\xE1mp\xE1sok sorakoztak az alant l\xE9v\u0151 fapall\xF3s s\xE9t\xE1nyon."
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Meleg tengeri szell\u0151 f\xFAj a Mald\xEDv-szigeteken! Lassan rep\xFClt\xFCnk \xE1t a n\xE1dtet\u0151s v\xEDzi vill\xE1k felett egy f\xE1b\xF3l k\xE9sz\xFClt m\xF3l\xF3 ment\xE9n, mik\xF6zben egy dhoni haj\xF3 sodr\xF3dott alattunk. Majdnem elfelejtettem, hogy december van!"
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ayubowan G\xE1ll\xE9b\xF3l! A G\xE1lle-er\u0151d r\xE9gi k\u0151falainak tetej\xE9n \xE1ll\xF3 feh\xE9r vil\xE1g\xEDt\xF3torony a part menti meleg terrakotta tet\u0151k ment\xE9n vezette sz\xE1nunkat."
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaszk\xE1r a meleg Mumbaib\xF3l! Elsuhantunk az India-kapu nagy k\u0151\xEDve mellett, mik\xF6zben f\xE1b\xF3l k\xE9sz\xFClt kik\xF6t\u0151i haj\xF3k sodr\xF3dtak az \xF6b\xF6lben. Majdnem lecser\xE9ltem a neh\xE9z piros kab\xE1tomat egy ny\xE1ri ingre!"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda l\xE9legzetel\xE1ll\xEDt\xF3 l\xE1tv\xE1ny Agr\xE1ban! A T\xE1dzs Mahal elef\xE1ntcsontfeh\xE9r m\xE1rv\xE1nykupol\xE1i l\xE1gyan ragyogtak a csillagok alatt, \xE9s visszat\xFCkr\xF6z\u0151dtek a ciprusokkal szeg\xE9lyezett, nyugodt medence viz\xE9n!"
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Esti \xFCdv\xF6zlet \xDAjdelhib\u0151l! A f\xE1kkal szeg\xE9lyezett Kartavya \xFAtvonal\xE1t k\xF6vett\xFCk az India-kapu k\u0151\xEDv\xE9t\u0151l eg\xE9szen a Rashtrapati Bhavan nagy kupol\xE1j\xE1ig."
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Fent Mussoorie h\u0171v\xF6s dombjai k\xF6z\xF6tt! A havas garvali Himal\xE1ja alatt hangulatos h\xE1zik\xF3k \xE9s egy felvon\xF3 l\xE1that\xF3 a domboldalon. A mi \xE9szaki falunkra eml\xE9keztet!"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab Karacsib\xF3l! Meleg kerti l\xE1mp\xE1k vil\xE1g\xEDtott\xE1k meg a Mohatta palota r\xF3zsasz\xEDn \xE9s s\xE1rga k\u0151kupol\xE1it a p\xE1lm\xE1kkal szeg\xE9lyezett s\xE9t\xE1nyok \xE9s a csendes p\xE1zsitok k\xF6z\xF6tt Cliftonban."
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab Iszl\xE1m\xE1b\xE1db\xF3l! A z\xF6ld Margalla dombs\xE1g alatt, a Pakiszt\xE1n-eml\xE9km\u0171 vir\xE1gz\xF3 gr\xE1nitszirmai a nyugodt Rawal-t\xF3ra n\xE9ztek."
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u0150si dinoszaurusznyomok \xE9s legend\xE1s l\xF3tart\xF3 vid\xE9kek felett elhaladva ir\xE1ny A\u015Fgabat! Feh\xE9r m\xE1rv\xE1nyb\xF3l k\xE9sz\xFClt sug\xE1rutak, arany sz\xF6k\u0151kutak \xE9s egy csillag alak\xFA \xF3ri\xE1sker\xE9k felett rep\xFClt\xFCnk a K\xF6pet-dag hegys\xE9g mellett."
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gamarjoba Tbiliszib\u0151l! A szikl\xE1kon l\xE1that\xF3 faragott faerk\xE9lyek, a meleg t\xE9gl\xE1b\xF3l \xE9p\xFClt k\xE9nf\xFCrd\u0151k kupol\xE1i \xE9s a ragyog\xF3 B\xE9ke h\xEDdja var\xE1zslatosan festettek a Mtkvari foly\xF3 ment\xE9n!"
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Szeles \xE9jszaka a Kaszpi-tenger partj\xE1n, Bakuban! A l\xE1mp\xE1sokkal kivil\xE1g\xEDtott Baku sug\xE1r\xFAt ment\xE9n suhantunk el a r\xE9gi, k\u0151b\u0151l \xE9p\xFClt Sz\u0171z-torony \xE9s az \xF6b\xF6l felett t\xFCzes f\xE9nyben ragyog\xF3 L\xE1ngtornyok mellett. Fogd meg a sapk\xE1d!"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Barev Jerev\xE1nb\xF3l! Meleg \xFCnnepi f\xE9nyek ragyogtak a v\xE1ros h\xEDres r\xF3zsasz\xEDn k\u0151b\u0151l \xE9p\xFClt teraszain \xE9s bolt\xEDvein, mik\xF6zben a havas Arar\xE1t-hegy figyelt minket a h\u0171v\xF6s \xE9jszakai \xE9gbolton!"
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Szal\xE1m Teher\xE1nb\xF3l! A h\xF3f\xF6dte Alborz-hegys\xE9g alatt az Azadi-torony feh\xE9r \xEDve, a magas Mil\xE1d-torony \xE9s a dombtet\u0151n \xE1ll\xF3 Tabiat-h\xEDd vil\xE1g\xEDtott\xE1k meg a t\xE9li \xE9gboltot."
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba Kuvaitv\xE1rosb\xF3l! Elsuhantunk a Kuvait-tornyok csillog\xF3 k\xE9k csemp\xE9s g\xF6mbjei mellett, \xE9s integett\xFCnk a p\xE1lm\xE1kkal szeg\xE9lyezett part ment\xE9n sikl\xF3 hagyom\xE1nyos dhow fahaj\xF3nak!"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Szell\u0151s \xE9jszaka Doha felett! Hagyom\xE1nyos dhow fahaj\xF3k siklottak el a v\xEDzparti m\xFAzeum l\xE9pcs\u0151zetes m\xE9szk\u0151falai mellett, mik\xF6zben a West Bay f\xE9nyl\u0151 tornyai bevil\xE1g\xEDtott\xE1k az \xF6bl\xF6t. Egy h\xF3pehely sincs a l\xE1that\xE1ron!"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Commen i le Saint-Denisb\u0151l! A p\xE1lm\xE1kkal szeg\xE9lyezett Barachois v\xEDzpart ment\xE9n h\xFAz\xF3d\xF3 pasztell kreol verand\xE1k melegen ragyogtak a La Montagne meredek vulkanikus szikl\xE1i alatt, az Indiai-\xF3ce\xE1n mellett!"
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDCdv\xF6zlet a szubantarktiszi Prince Edward-szigetekr\u0151l! A havas Mascarin-cs\xFAcs alatt meleg \xE9s bar\xE1ts\xE1gos, \xE9l\xE9nk narancss\xE1rga kutat\xF3kunyh\xF3k \xE1lltak, amelyeket f\xE1b\xF3l k\xE9sz\xFClt pall\xF3k k\xF6t\xF6ttek \xF6ssze."
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Szal\xE1ma Taolagnar\xF3b\xF3l! Legyez\u0151 alak\xFA utaz\xF3k p\xE1lm\xE1i \xE9s egy feh\xE9r, tengerbe ny\xFAl\xF3 vil\xE1g\xEDt\xF3torony, amelyek f\xE1b\xF3l k\xE9sz\xFClt pirogokat kereteznek a z\xF6ld Pic Saint Louis alatt."
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Manahoana Antananariv\xF3b\xF3l! A hegygerincen \xE1ll\xF3, n\xE9gytorny\xFA, k\u0151b\u0151l \xE9p\xFClt Rova palota az Anosy-t\xF3 melletti, t\xE9gl\xE1b\xF3l \xE9p\xFClt, domboldali h\xE1zakra \xE9s jakaranda f\xE1kra n\xE9z."
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo Zanzib\xE1rb\xF3l! A f\xE1b\xF3l k\xE9sz\xFClt dhow-k vitorl\xE1i felett suhantunk el, k\xF6zvetlen\xFCl a Csod\xE1k H\xE1z\xE1nak sz\xE9les verand\xE1i \xE9s Stone Town korallk\u0151b\u0151l \xE9p\xFClt r\xE9gi er\u0151dje mellett."
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo Nairobib\xF3l! A Nairobi Nemzeti Park szavann\xE1j\xE1n k\xE9t zsir\xE1f \xE1ll az ak\xE1cf\xE1k alatt, m\xF6g\xF6tt\xFCk a terrakotta KICC-torony \xE9s a v\xE1ros l\xE1tk\xE9pe."
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Tiszta sivatagi \xE9gbolt Bagdad felett! Al-Qishla kivil\xE1g\xEDtott t\xE9gla\xEDvei \xE9s magas \xF3ratornya felett rep\xFClt\xFCnk, p\xE1lmakertek \xE9s a Tigris foly\xF3n \xE1t\xEDvel\u0151 f\xE9nyes h\xEDd felett."
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Havas \xE9jszaka a Don foly\xF3 ment\xE9n Rosztov-na-Donuban! A r\xE9nszarvasok k\xE9tszer is megn\xE9zt\xE9k a feh\xE9r, haj\xF3 alak\xFA folyami \xE1llom\xE1st a magas Vorosilovszkij h\xEDd mellett!"
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet a havas Moszkv\xE1b\xF3l! Arany \xFCnnepi f\xE9ny\xEDvek keretezt\xE9k a Nagysz\xEDnh\xE1z ragyog\xF3 oszlopait \u2013 szinte hallottuk, ahogy a Di\xF3t\xF6r\u0151 balett dallamai kisz\u0171r\u0151dnek a t\xE9li \xE9jszak\xE1ba."
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet a havas Szentp\xE9terv\xE1rr\xF3l! A befagyott Gribojedov-csatorna felett a Bank-h\xEDd n\xE9gy aranysz\xE1rny\xFA griffje \u0151rk\xF6d\xF6tt a s\xE1rga Asszign\xE1ci\xF3s Bank mellett \u2013 m\xE9g a r\xE9nszarvasok is megcsod\xE1lt\xE1k a sz\xE1rnyaikat!"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC9des otthoni \xC9szaki sarkk\xF6r! Z\xF6ld sarki f\xE9ny ragyogott a havas lappf\xF6ldi erd\u0151 felett, mik\xF6zben T\xE1ltos elvezetett minket Rovaniemi falu f\u0151ter\xE9nek meredek, k\xFApos, fagerend\xE1s tet\u0151i, meleg r\xF6nkh\xE1zai \xE9s l\xE1mpaoszlopai mellett."
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Helsinki d\xE9li kik\xF6t\u0151je \xFCnnepi hangulatban ragyogott! A piact\xE9r ragyog\xF3 b\xF3d\xE9i \xE9s \xFCnnepi feny\u0151f\xE1ja a kivil\xE1g\xEDtott \xF3ri\xE1sker\xE9k \xE9s a jeges \xF6b\xF6lben horgonyz\xF3 s\xE1rga finn j\xE9gt\xF6r\u0151 mellett t\xFCnd\xF6k\xF6ltek."
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Milyen hangulatos t\xE9li \xE9jszaka Tartu h\xF3val bor\xEDtott Raekoja ter\xE9n! A lazacr\xF3zsasz\xEDn v\xE1rosh\xE1za \xE9s \xF3ratorony melegen ragyogott az \xF3v\xE1ros \xFCnnepi, f\xE1b\xF3l k\xE9sz\xFClt piaci pavilonjai \xE9s a kivil\xE1g\xEDtott kar\xE1csonyfa felett."
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ziemassv\u0113tku \xFCdv\xF6zlet Rig\xE1b\xF3l! A V\xE1rosh\xE1za t\xE9r \xFAgy n\xE9zett ki, mint egy \xFCnnepi mesek\xF6nyv, a Feketefej\u0171ek h\xE1z\xE1nak l\xE9pcs\u0151zetes terrakotta oromzata pedig ki volt vil\xE1g\xEDtva egy \xFCnnepi lucfeny\u0151 mellett a h\xF3ban."
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A Nemunas \xE9s a Neris foly\xF3k \xF6sszefoly\xE1s\xE1n\xE1l a kaunasi v\xE1r kerek, v\xF6r\xF6s t\xE9gl\xE1b\xF3l \xE9p\xFClt b\xE1sty\xE1ja \xE9s az \xF3v\xE1ros h\xF3f\xF6dte oromzatai par\xE1zsk\xE9nt izzottak a litv\xE1n t\xE9li \xE9jszak\xE1ban!"
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A befagyott Szozs foly\xF3 felett magasod\xF3, arany sz\xEDn\u0171, neoklasszikus Rumjancev-Paszkievics-palota \xE9s \xF3ratornya f\xE9nyesen ragyogott a h\xF3val bor\xEDtott parkteraszok \xE9s az \xEDves folyami h\xEDd felett Homelben!"
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "T\xE9li \xFCdv\xF6zlet Odessz\xE1b\xF3l! Csendesen siklottunk \xE1t a Teatralna t\xE9ren, mik\xF6zben ropog\xF3s h\xF3 bor\xEDtotta az Operah\xE1z \xEDvelt boltozat\xE1t \xE9s z\xF6ld r\xE9zkupol\xE1j\xE1t."
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salut a havas Kolozsv\xE1rr\xF3l! Szorosan a nyakam k\xF6r\xE9 tekertem a s\xE1lamat, mik\xF6zben a Fellegv\xE1r felett rep\xFClt\xFCnk. Lent a F\u0151 t\xE9ren a Szent Mih\xE1ly-templom magas tornya egyenesen a sz\xE1nunkra mutatott!"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nagy t\xE9li \xE9jszaka Bukarestben! Megker\xFClt\xFCk az Athenaeum kupol\xE1j\xE1t \xE9s magas oszlopait a havas kertben, majd v\xE9gigsuhantunk a Gy\u0151zelem sug\xE1r\xFAt felett."
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Havas \xFCdv\xF6zlet Sz\xF3fi\xE1b\xF3l! A v\xE1ros m\xF6g\xF6tt magasod\xF3 nagy Vitosa-heggyel k\xF6zvetlen\xFCl az Ivan Vazov Nemzeti Sz\xEDnh\xE1z \xE9s a v\xE1rosi park sz\xF6k\u0151k\xFAtja mellett rep\xFClt\xFCnk el."
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "K\xE1liszpera Szalonikib\u0151l! A tengerparti s\xE9t\xE1ny ment\xE9n suhantunk el a r\xE9gi, k\u0151b\u0151l \xE9p\xFClt Feh\xE9r torony mellett, \xE9s megpillantottunk egy \xFCnnepi f\xE9nyekbe \xF6lt\xF6ztetett fahaj\xF3t az \xF6b\xF6lben. Im\xE1dom ezt a g\xF6r\xF6g hagyom\xE1nyt!"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Merhaba Isztambulb\xF3l, ahol k\xE9t kontinens tal\xE1lkozik! Elrep\xFClt\xFCnk a Boszporusz felett, elhaladva a Galata-torony k\xFAp alak\xFA k\u0151cs\xFAcsa, a szigeten \xE1ll\xF3 a Sz\u0171z tornya, egy klasszikus z\xF6ld-feh\xE9r komp \xE9s a kivil\xE1g\xEDtott h\xEDd mellett."
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Egy nagyon k\xFCl\xF6nleges meg\xE1ll\xF3 sz\xE1momra Demre, az \xF3kori Myra! Itt kezd\u0151d\xF6tt Szent Mikl\xF3s titkos aj\xE1nd\xE9koz\xE1s\xE1nak legend\xE1ja. Megemeltem a kalapomat a r\xE9gi k\u0151sz\xEDnh\xE1z \xE9s a sziklas\xEDrok el\u0151tt!"
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "T\xE9li var\xE1zslat Bejr\xFAt k\xF6zel\xE9ben! Libanon havas cs\xFAcsain \xE1tkelve Baalbek felett rep\xFClt\xFCnk, ahol hat tornyosul\xF3 r\xF3mai oszlop \xE9s Bacchus temploma magasodott a s\u0171r\u0171, h\xF3val bor\xEDtott h\xE1ztet\u0151k f\xF6l\xE9."
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba Damaszkuszb\xF3l! A narancs illata sz\xE1llt fel a hagyom\xE1nyos, cs\xEDkos ablaq k\u0151udvarb\xF3l \xE9s annak nyolcsz\xF6glet\u0171 sz\xF6k\u0151k\xFAtj\xE1b\xF3l, m\xF6g\xF6tte pedig a Qasioun-hegyet pettyez\u0151 t\xF6bb ezer, meleg f\xE9ny\u0171 h\xE1z l\xE1tszott."
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A Mishkenot Sha'ananim feh\xE9r k\u0151b\u0151l \xE9p\xFClt Montefiore sz\xE9lmalm\xE1t\xF3l \xE9s piros tet\u0151s h\xE1zait\xF3l a v\xF6lgy\xF6n \xE1tn\xE9zve a citadella \u0151si, arany m\xE9szk\u0151b\u0151l \xE9p\xFClt b\xE1sty\xE1i \xE9s n\xE9gysz\xF6gletes tornyai ragyogtak az \xE9jszak\xE1ban!"
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda l\xE1tv\xE1ny Alexandria keleti kik\xF6t\u0151j\xE9ben! A Kajtb\xE1j-citadella aranyl\xF3 k\u0151falai ragyogtak a f\xF6ldnyelven a ringat\xF3z\xF3 fa hal\xE1szcs\xF3nakok m\xF6g\xF6tt."
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A magasb\xF3l is hallottuk a Vikt\xF3ria-v\xEDzes\xE9s morajl\xE1s\xE1t! Egy ragyog\xF3 holdsziv\xE1rv\xE1ny \xEDvelt \xE1t a Mosi-oa-Tunya k\xF6d\xE9n, k\xF6zvetlen\xFCl a Vikt\xF3ria-v\xEDzes\xE9s kivil\xE1g\xEDtott h\xEDdja mellett."
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawubona Johannesburgb\xF3l! Lombos, z\xF6ld f\xE1k szeg\xE9lyezt\xE9k a ny\xE1ri belv\xE1rosi utc\xE1kat, mik\xF6zben sz\xE1nunk a Nelson Mandela h\xEDd k\xE9t ferdek\xE1beles pilonja \xE9s a f\xE9nyes v\xE1rosi l\xE1tk\xE9p felett siklott."
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Howzit Fokv\xE1rosb\xF3l! A lapos tetej\u0171 T\xE1bla-hegy mer\xE9szen emelkedett a ny\xE1ri csillagok alatt a v\xF6r\xF6s viktori\xE1nus \xF3ratorony, a kivil\xE1g\xEDtott \xF3ri\xE1sker\xE9k \xE9s a ny\xFCzsg\u0151 kik\xF6t\u0151partn\xE1l horgonyz\xF3 haj\xF3k m\xF6g\xF6tt."
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Meleg tengerparti leveg\u0151 Luand\xE1ban! A S\xE3o Miguel-er\u0151d feh\xE9r falai felett n\xE9zt\xFCk, ahogy a p\xE1lm\xE1kkal szeg\xE9lyezett Avenida Marginal kanyarog a Luanda-\xF6b\xF6l k\xF6r\xFCl."
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u1EB8 k\xFA \u1ECDd\xFAn Lagosb\xF3l! \xDCnnepi hangulat t\xF6lt\xF6tte be a leveg\u0151t, mik\xF6zben sz\xE1nunk az Ikoyit \xE9s a Lekkit \xF6sszek\xF6t\u0151 Lekki-Ikoyi h\xEDd arany k\xE1belei felett siklott Victoria sziget f\xE9nyes l\xE1tk\xE9pe fel\xE9."
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Az Aso Rock hatalmas gr\xE1nitkupol\xE1ja tornyosult a csillagok alatt, mik\xF6zben a letisztult, feh\xE9r, H alak\xFA Abuja v\xE1roskapu \xE9s a Millennium Park f\xE9nyl\u0151 sz\xF6k\u0151k\xFAtja felett rep\xFClt\xFCnk!"
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Asslema Tuniszb\xF3l! Sidi Bou Said magaslat\xE1n ragyog\xF3 k\xE9k erk\xE9lyes, h\xF3feh\xE9r h\xE1zak n\xE9ztek le a Tuniszi-\xF6b\xF6lre. Im\xE1dom azokat a k\xE9k ajt\xF3kat!"
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mer\u0127ba Goz\xF3b\xF3l! A dombtet\u0151n \xE1ll\xF3 Citadella ragyog\xF3, m\xE9zarany falai felett rep\xFClt\xFCnk, \xE9s n\xE9zt\xFCk, ahogy a teraszos mez\u0151k a F\xF6ldk\xF6zi-tenger fel\xE9 lejtenek."
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ciao Palerm\xF3b\xF3l! Megker\xFClt\xFCk a Monte Pellegrino magas szikl\xE1it, \xE9s integett\xFCnk a p\xE1lm\xE1kkal szeg\xE9lyezett kik\xF6t\u0151ben ringat\xF3z\xF3 hal\xE1szhaj\xF3knak\u2014a r\xE9nszarvasok im\xE1dt\xE1k a kellemes szic\xEDliai tengeri szell\u0151t!"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC9reztem a Sorrento szikl\xE1ir\xF3l felsz\xE1ll\xF3 friss citrom illat\xE1t! Lent, a kik\xF6t\u0151 kis \xF6bl\xE9ben pasztellsz\xEDn\u0171 h\xE1zak \xE9s hal\xE1szhaj\xF3k fogadtak minket."
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Buon Natale R\xF3m\xE1b\xF3l! K\xF6zvetlen\xFCl a ragyog\xF3 csillagf\xFCz\xE9rek \xE9s a hangulatos macskak\xF6ves utc\xE1csk\xE1k felett suhantunk el, a trattori\xE1kb\xF3l felsz\xE1ll\xF3 finom illatok pedig majdnem elterelt\xE9k az eg\xE9sz sz\xE1n figyelm\xE9t!"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Split p\xE1lmaf\xE1kkal szeg\xE9lyezett Riva korz\xF3ja ment\xE9n Diocletianus palot\xE1j\xE1nak \u0151si, feh\xE9r m\xE9szk\u0151b\u0151l k\xE9sz\xFClt \xE1rk\xE1djai \xE9s a kik\xF6t\u0151ben horgonyz\xF3 fahaj\xF3k aranyk\xE9nt t\xFCkr\xF6z\u0151dtek a nyugodt Adriai-tengerben!"
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gezuar Krishtlindjet Tiran\xE1b\xF3l! \xDCnnepi f\xE9nyek k\xFAsztak fel a tiranai piramis l\xE9pcs\u0151in, a l\xE1mp\xE1kkal megvil\xE1g\xEDtott sug\xE1rutak \xE9s a h\xF3f\xF6dte Dajti-hegy mellett."
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Havas \xFCdv\xF6zlet Belgr\xE1db\xF3l! Elrep\xFClt\xFCnk a kivil\xE1g\xEDtott barokk \xF3ratorony \xE9s a Kalemegd\xE1n-er\u0151d k\u0151falai mellett, amelyek a Sz\xE1va foly\xF3ra \xE9s az Ada h\xEDd f\xE9nyl\u0151 torny\xE1ra n\xE9znek."
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vesele praznike Ljubljan\xE1b\xF3l! H\xF3 lepte be a S\xE1rk\xE1ny-h\xEDd h\xEDres z\xF6ld s\xE1rk\xE1nyait, k\xF6zvetlen\xFCl a melegen vil\xE1g\xEDt\xF3 l\xE1mp\xE1k \xE9s az \xF3v\xE1ros csillog\xF3 kar\xE1csonyf\xE1ja mellett."
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A r\xE9nszarvasok im\xE1dtak a sz\xE9kesfeh\xE9rv\xE1ri Bory-v\xE1r felett rep\xFClni! Romantikus k\u0151\xE1rk\xE1djai \xE9s terrakotta tet\u0151s tornyai szikr\xE1ztak a h\xF3val bor\xEDtott \xF6r\xF6kz\xF6ldek k\xF6z\xF6tt ezen a fagyos magyar \xE9jszak\xE1n."
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sz\xE1rnyal\xE1s a Duna felett Pozsonyban! A havas dombon \xE1ll\xF3, feh\xE9rre meszelt pozsonyi v\xE1r n\xE9gy saroktornya ragyogott k\xF6zvetlen\xFCl az UFO h\xEDd futurisztikus, rep\xFCl\u0151 cs\xE9szealjra eml\xE9keztet\u0151 pilonja mellett."
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A sz\xE1ztorny\xFA Pr\xE1ga \xFCnnepi f\xE9nyben ragyogott! R\xE9gies, aranysz\xEDn\u0171 utcai l\xE1mp\xE1k vil\xE1g\xEDtott\xE1k meg a homokk\u0151b\u0151l k\xE9sz\xFClt K\xE1roly h\xEDd \xEDveit \xE9s a g\xF3tikus \xD3v\xE1rosi h\xEDdtornyot a jeges Moldva foly\xF3 felett."
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "N\xE9zd \u2013 egy m\xE1sik rep\xFCl\u0151 cs\xE9szealj az \xE9jszakai \xE9gbolton! Katowice ikonikus, d\xF6nt\xF6tt Spodek ar\xE9n\xE1ja \xE9l\xE9nk arany, k\xE9kesz\xF6ld \xE9s lila sz\xEDnekben ragyogott a kultur\xE1lis z\xF3na h\xF3val bor\xEDtott terei mellett."
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Csendes \xE9j, havas \xE9j Salzburgban! Magasan a Salzach foly\xF3 pasztellsz\xEDn\u0171, v\xEDzparti homlokzatai felett, Hohensalzburg v\xE1r\xE1nak feh\xE9rre meszelt falai csillogtak az alpesi cs\xFAcsok el\u0151tt."
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Friss sv\xE1jci leveg\u0151 Luzernben! A havas Pil\xE1tus-heggyel a h\xE1tunk m\xF6g\xF6tt k\xF6zvetlen\xFCl a Reuss foly\xF3n \xE1ll\xF3, kivil\xE1g\xEDtott, f\xE1b\xF3l k\xE9sz\xFClt Kapellbr\xFCcke \xE9s a nyolcsz\xF6glet\u0171 v\xEDztorony felett rep\xFClt\xFCnk el."
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mmm, f\u0171szeres m\xE9zeskal\xE1cs illata lengi be a havas leveg\u0151t N\xFCrnbergben! A Kaiserburg mellett elsuhanva egyenesen a Christkindlesmarkt piros-feh\xE9r b\xF3d\xE9ihoz rep\xFClt\xFCnk. Majdnem meg\xE1lltam egy kis nassol\xE1sra!"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frohe Weihnachten Berlinb\u0151l! A havas Pariser Platzon meleg f\xE9ny\u0171 reflektorok vil\xE1g\xEDtott\xE1k meg a Brandenburgi kapu hat homokk\u0151 oszlop\xE1t \xE9s a z\xF6ld, n\xE9gylovas szekeret az \xFCnnepi f\xE9nyekkel feld\xEDsz\xEDtett h\xE1rsf\xE1k mellett."
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Moin az Elba partj\xE1n fekv\u0151 Hamburgb\xF3l! Az Elbai Filharm\xF3nia hull\xE1malak\xFA \xFCvegkoron\xE1ja \xE9s a Speicherstadt v\xF6r\xF6s t\xE9gl\xE1s rakt\xE1rakkal \xF6vezett csatorn\xE1i megvil\xE1g\xEDtott\xE1k a h\u0171v\xF6s t\xE9li \xE9jszak\xE1t."
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glaedelig Jul \xE9s tiszta t\xE9li hygge Koppenh\xE1g\xE1ban! A Nyhavn-csatorna partj\xE1n sz\xEDnes, 17. sz\xE1zadi, oromzatos sorh\xE1zak \xE9s klasszikus fahaj\xF3k sorakoztak, meleg \xFCnnepi f\xE9nyekkel megvil\xE1g\xEDtva."
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sikl\xE1s Stockholm jeges vizei felett! A stockholmi v\xE1rosh\xE1za v\xF6r\xF6s t\xE9gl\xE1s torny\xE1nak tetej\xE9n l\xE9v\u0151 arany H\xE1rom Korona a k\u0151h\xEDdon \xE1t az \xF3v\xE1ros meleg h\xE1zoromjainak ir\xE1ny\xE1ba ragyogott."
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Havas \xE9jszaka Trondheimben! Az \xD3v\xE1rosi h\xEDd v\xF6r\xF6s fa\xEDve felett suhantunk el, \xE9s megcsod\xE1ltuk a Bryggene sz\xEDnes, c\xF6l\xF6p\xF6k\xF6n \xE1ll\xF3 rakpartjait a Nidelva ment\xE9n."
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vrolijk Kerstfeest Amszterdamb\xF3l! A f\xE9nyf\xFCz\xE9rekkel kivil\xE1g\xEDtott, t\xE9gl\xE1b\xF3l \xE9p\xFClt csatornah\xEDdon ker\xE9kp\xE1rok sorakoztak, m\xEDg a sz\xE1nunk alatt keskeny, l\xE9pcs\u0151s oromzat\xFA h\xE1zak \xE9s egy f\xE9nyl\u0151 cs\xF3nak vil\xE1g\xEDtottak."
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Milyen hangulatos piac Antwerpenben! Lent a Grote Markton fab\xF3d\xE9k \xE9s egy \xF3ri\xE1si fa vil\xE1g\xEDtotta meg a teret a c\xE9hh\xE1zak \xE9s a katedr\xE1lis tornya alatt. Majdnem meg\xE1lltam gofrizni!"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir P\xE1rizsb\xF3l! A Szajna k\u0151h\xEDdjai felett suhantunk, elhaladtunk a magas, s\xF6t\xE9t Eiffel-torony mellett, \xE9s \xE9rezt\xFCk a h\xE1ztet\u0151k fel\u0151l felsz\xE1ll\xF3 meleg s\xFCtem\xE9nyek illat\xE1t. Ne mondd el a man\xF3knak, hogy bekukkantottam!"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Micsoda mesebeli v\xF6lgy Luxembourg v\xE1ros\xE1ban! A Bock kazamat\xE1k k\u0151\xEDvei magasan ragyogtak a havas szikl\xE1n, az Alzette foly\xF3 ment\xE9n, a Grund palatetej\u0171 h\xE1zai felett."
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir Monte-Carl\xF3b\xF3l! A nagy szikl\xE1s szirtre \xE9p\xFClt r\xE9gi palota felett rep\xFClt\xFCnk, \xE9s sz\xE1molgattuk a Port Hercule-ban ringat\xF3z\xF3 t\xF6bb tucat feh\xE9r haj\xF3t. Egyetlen j\xE9gcsap sem l\xE1that\xF3!"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Magasan a havas Pireneusokban, Encampban! A r\xE9nszarvasok im\xE1dt\xE1k a friss hegyi leveg\u0151t, mik\xF6zben elhaladtunk a k\u0151b\u0151l \xE9s pal\xE1b\xF3l \xE9p\xFClt hegyi h\xE1zik\xF3k \xE9s a foly\xF3 felett \xE1t\xEDvel\u0151 r\xE9gi h\xEDd mellett."
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bones festes Barcelon\xE1b\xF3l! A G\xFCell park sz\xEDnes mozaikterasz\xE1r\xF3l kisz\xFArtuk a Sagrada Fam\xEDlia \xE9gbe t\xF6r\u0151 arany tornyait, amint a tenger fel\xE9 ragyogtak. Micsoda kil\xE1t\xE1s!"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC9jszakai csoda a madridi Retiro parkban! A nagy, \xFCveg Krist\xE1lypalota \xFAgy n\xE9zett ki, mint egy \xF3ri\xE1si arany l\xE1mp\xE1s, amely k\xF6zvetlen\xFCl a sz\xE1nunk alatt l\xE9v\u0151 t\xF3ban t\xFCkr\xF6z\u0151d\xF6tt."
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches a meleg Sevill\xE1b\xF3l! A Plaza de Espa\xF1a sz\xE9les t\xE9gla\xE1rk\xE1djai \xE9s ker\xE1miaburkolat\xFA gyalogh\xEDdjai felett kanyarodtunk el. Itt egyetlen h\xF3pehely sincs!"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Esz-Szav\xEDra ma este r\xE1szolg\xE1lt a Szeles V\xE1ros becen\xE9vre \u2013 az Atlanti-\xF3ce\xE1n fel\u0151l f\xFAj\xF3 sz\xE9l miatt izgalmas volt a landol\xE1s! Sz\xE1nunk alatt az arany Sqala du Port ragyogott az \xE9l\xE9nkk\xE9k, fa hal\xE1szhaj\xF3k sorai mellett."
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A Szahara csillagos \xE9gboltja alatt Kiff\xE1ban! Festett homokk\u0151 udvarok \xE9s datolyap\xE1lm\xE1k felett rep\xFClt\xFCnk, amelyek egy csendes o\xE1zis medenc\xE9je k\xF6r\xFCl csoportosultak a d\u0171n\xE9k mellett."
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg sz\xE1heli \xE9jszaka Koudougouban! A burkinai, geometrikus mint\xE1zat\xFA, agyagb\xF3l k\xE9sz\xFClt udvaros h\xE1zak \xE9s az \u0151si, sz\xE9les t\xF6rzs\u0171 baobabf\xE1k l\xE1mp\xE1kkal megvil\xE1g\xEDtott, v\xF6r\xF6s agyaggal bor\xEDtott sug\xE1rutak ment\xE9n ragyogtak."
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Afehyia pa Accr\xE1b\xF3l! A Black Star t\xE9ren a nemzeti f\xFCggetlens\xE9g eml\xE9km\u0171v\xE9nek hatalmas, feh\xE9r \xEDve f\xE9nyesen \xE1llt az arany reflektorok alatt, p\xE1lm\xE1kkal szeg\xE9lyezett sug\xE1rutak \xE9s festett hal\xE1szkenuk mellett."
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC9des kaka\xF3 a meleg szell\u0151ben Divo felett! Elrep\xFClt\xFCnk az \xFCnnepi f\xE9nyekkel kivil\xE1g\xEDtott terrakotta verand\xE1k, kaka\xF3\xFCltetv\xE9nyek \xE9s a z\xF6ld dombok alatti magas p\xE1lm\xE1k mellett."
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A z\xF6ldell\u0151 Bong-hegys\xE9gen \xE1t Gbarng\xE1ba! Megpillantottunk egy kerek, n\xE1dfedeles palava pavilont, meleg t\xE9gl\xE1b\xF3l \xE9p\xFClt verand\xE1kat \xE9s egy \xEDves hidat a Jor foly\xF3 felett."
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg tr\xF3pusi este B\xF3ban, Sierra Leon\xE9ban! A pasztellsz\xEDn\u0171 v\xE1rosi \xF3ratorony \xE9s a p\xE1lmasor ment\xE9n kivil\xE1g\xEDtott \xFCzletek verand\xE1i vid\xE1man \xFCdv\xF6z\xF6ltek minket."
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Guinea Futa Djalon-hegys\xE9g\xE9ben, Lab\xE9ban! L\xE1mp\xE1sokkal megvil\xE1g\xEDtott, kerek, n\xE1dfedeles tany\xE1k mellett haladtunk el, k\xF6zvetlen\xFCl a homokk\u0151szikl\xE1k \xE9s egy z\xFAg\xF3 v\xEDzes\xE9s mellett."
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg atlanti \xE9jszaka Dakarban! A Gor\xE9e sziget \xEDvelt kik\xF6t\u0151je ment\xE9n \xE1ll\xF3 pasztellokker \xE9s terrakotta h\xE1zak ragyogtak a sz\xEDnes, f\xE1b\xF3l k\xE9sz\xFClt szeneg\xE1li pirogok mellett a nyugodt tengeren."
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches Santa Cruz de Tenerif\xE9b\u0151l! Elsuhantunk a lend\xFCletes, hull\xE1m form\xE1j\xFA feh\xE9r koncertterem \xE9s a r\xE9gi, vulk\xE1ni k\u0151b\u0151l \xE9p\xFClt er\u0151d mellett, mik\xF6zben a p\xE1lm\xE1k m\xF6g\xF6tt hatalmas hegyek magasodtak!"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boa noite Lisszabonb\xF3l! A Bel\xE9m-torony faragott m\xE9szk\u0151 erk\xE9lyei \xE9s \u0151rtornyai meleg, aranysz\xEDn\u0171 f\xE9nyben ragyogtak a Tejo foly\xF3 partj\xE1n, a h\xE1tt\xE9rben az \xC1prilis 25. h\xEDddal."
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket Bilba\xF3b\xF3l! A Nervi\xF3n foly\xF3 ment\xE9n elsuhantunk a Teatro Arriaga kivil\xE1g\xEDtott bolt\xEDvei \xE9s az \xF3v\xE1ros csillog\xF3 kar\xE1csonyi f\xE9nyei mellett."
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bonsoir Toulouse-b\xF3l, a R\xF3zsasz\xEDn V\xE1rosb\xF3l! A meleg, r\xF3zsasz\xEDn t\xE9gl\xE1b\xF3l \xE9p\xFClt \xE9p\xFCletek \xE9s a Pont Neuf r\xE9gi k\u0151\xEDvei megvil\xE1g\xEDtott\xE1k sz\xE1munkra a Garonne foly\xF3 partj\xE1t."
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mintha egy kast\xE9ly emelkedne ki a csillagokb\xF3l! Mont Saint-Michel k\xF6z\xE9pkori k\u0151b\xE1sty\xE1i \xE9s zs\xFAfolt palatet\u0151i t\xFCkr\xF6z\u0151dtek a sz\xE1nunk alatt elter\xFCl\u0151 normandiai dag\xE1ly\xF6b\xF6l t\xFCk\xF6rsima viz\xE9ben."
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket Londonb\xF3l! M\xE9g T\xE1ltos is lelass\xEDtott, hogy megcsod\xE1lja a Temze felett k\xE9k \xE9s arany sz\xEDnben kivil\xE1g\xEDtott Tower Bridge-et, k\xF6zvetlen\xFCl a londoni Tower \u0151si k\u0151falai mellett."
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nadolig llawen Walesb\u0151l! A Swansea-\xF6b\xF6l cs\xFCcsk\xE9ben a feh\xE9rre meszelt, nyolcsz\xF6glet\u0171 Mumbles vil\xE1g\xEDt\xF3torony \xE9s a viktori\xE1nus m\xF3l\xF3 vezette sz\xE1nunkat a kanyarg\xF3s s\xE9t\xE1ny ment\xE9n."
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Liverpool v\xEDzpartja ragyogott a Mersey foly\xF3n! A Royal Albert Dock v\xF6r\xF6s t\xE9gl\xE1s oszlopsorai \xE9s a Pier Head grandi\xF3zus k\u0151homlokzatai melegen t\xFCkr\xF6z\u0151dtek a medenc\xE9ben."
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Egy fagyos sk\xF3t \xE9jszaka Edinburgh-ben! A vulkanikus Castle Rock tetej\xE9n az edinburgh-i v\xE1r kivil\xE1g\xEDtott k\u0151b\xE1sty\xE1i \u0151rizt\xE9k a Princes Street Gardens f\xE9nyf\xFCz\xE9res f\xE1it."
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "S\xF3s tengeri permet a Douglas-\xF6b\xF6l felett a Man-szigeten! Elsuhantunk a Conister Rockon \xE1ll\xF3 r\xE9gi k\u0151torony, a Tower of Refuge mellett a sz\xEDnesen ragyog\xF3 tengerparti s\xE9t\xE1ny fel\xE9."
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket Dublinb\xF3l! H\xE1rom r\xE9gi l\xE1mpa koron\xE1zza a Ha'penny h\xEDd feh\xE9r \xF6nt\xF6ttvas \xEDv\xE9t, amely a Temple Bar t\xF6rt\xE9nelmi utc\xE1it k\xF6ti \xF6ssze a Liffey foly\xF3 t\xFAlpartj\xE1val."
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boldog \xFCnnepeket Belfastb\xF3l! A Belfast-\xF6b\xF6l melletti t\xF6rt\xE9nelmi s\xF3ly\xE1kon a v\xEDzparton sorakoz\xF3 sz\xF6gletes, ez\xFCst\xF6s haj\xF3orrok meleg arany \xE9s t\xE9li k\xE9k f\xE9nyben csillogtak."
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A Shannon torkolat\xE1n\xE1l \xCDrorsz\xE1gban! Megker\xFClt\xFCk a Bunratty-kast\xE9ly n\xE9gy k\u0151torny\xE1t \xE9s a feh\xE9rre meszelt, n\xE1dfedeles h\xE1zakat az \xEDves folyami h\xEDd mellett."
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ileg j\xF3l a havas Akureyrib\u0151l! Z\xF6ld sarki f\xE9ny t\xE1ncolt a fjord felett, mik\xF6zben a v\xE1ros h\xEDres, piros sz\xEDv alak\xFA k\xF6zleked\xE9si l\xE1mp\xE1i arra biztattak, hogy lass\xEDtsunk \xE9s csod\xE1ljuk meg a kil\xE1t\xE1st!"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "S\xE3o Filipe felett, Fogo sziget\xE9n! Meleg f\xE9nyek fogadtak minket az \xF3ce\xE1n hull\xE1mai felett, a szikl\xE1k tetej\xE9n \xE1ll\xF3 pasztellsz\xEDn\u0171 h\xE1zakban, a v\xE1ros m\xF6g\xF6tt pedig a hatalmas vulkanikus Pico do Fogo magasodott."
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A szubantarktiszi D\xE9li-Georgia-szigeten a grytvikeni piros tet\u0151s sarki \xE1llom\xE1s \xE9s a King Edward-\xF6b\xF6lben horgonyz\xF3 kutat\xF3haj\xF3 a gleccserekkel bor\xEDtott, csipk\xE9zett hegycs\xFAcsok alatt ragyogott!"
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Patag\xF3nia sz\xE9l\xE9n, Punta Arenasban! A sz\xEDnes, b\xE1dogtet\u0151s, domboldali h\xE1zak \xE9s a r\xE9gi Loreto m\xF3l\xF3 viharvert fac\xF6l\xF6pjei ragyogtak a csillagf\xE9nyes Magell\xE1n-szoros ment\xE9n."
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad Buenos Airesb\u0151l! \xC1tsuhantunk a Nemzeti Kongresszus ragyog\xF3 t\xFCrkiz kupol\xE1ja felett, mik\xF6zben ny\xE1ri t\u0171zij\xE1t\xE9k \xE9s lila zsakarand\xE1k vil\xE1g\xEDtott\xE1k meg a Plaza del Congres\xF3t!"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg ny\xE1ri szell\u0151 f\xFAjt a R\xEDo de la Plata fel\u0151l Montevide\xF3ban! A Rambla z\xF6ld p\xE1zsitj\xE1t k\xF6vett\xFCk eg\xE9szen a szikl\xE1s cs\xFAcson \xE1ll\xF3 Punta Brava vil\xE1g\xEDt\xF3toronyig."
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A c\xF3rdobai Sarmiento park ma este f\xE9nyesen ragyogott! A Faro del Bicentenario \xF3ri\xE1si, csillog\xF3 kar\xE1csonyfak\xE9nt magasodott a jakaranda f\xE1k, a feh\xE9r \xEDvh\xEDd \xE9s a nyugodt lag\xFAna mellett."
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "S\xE3o Paulo tudja, hogyan kell feldobni egy ny\xE1ri \xE9jszak\xE1t! Az Estaiada h\xEDd ikonikus X alak\xFA pilonja \xE9s egym\xE1st keresztez\u0151 h\xEDdp\xE1ly\xE1i \xFCnnepi sz\xEDnekben szikr\xE1ztak a Pinheiros foly\xF3 felett."
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Rep\xFCl\xE9s Rio de Janeiro, a csod\xE1latos v\xE1ros felett! Kivil\xE1g\xEDtott felvon\xF3k siklottak fel a Cukors\xFCveg-hegyre, mik\xF6zben feh\xE9r vitorl\xE1sok \xE9s a p\xE1lm\xE1kkal szeg\xE9lyezett Botafogo-\xF6b\xF6l f\xE9nylettek a csillagok alatt."
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCdv a tengerparton Georgetownban! A piros-feh\xE9r cs\xEDkos vil\xE1g\xEDt\xF3toronynak \xE9s az Atlanti-\xF3ce\xE1n partj\xE1n \xE1ll\xF3, feh\xE9r zsalug\xE1teres verand\xE1knak k\xF6sz\xF6nhet\u0151en j\xF3l l\xE1ttuk, hogy merre kell menn\xFCnk."
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Suhan\xE1s Kingstown k\u0151\xEDvei mellett! Integett\xFCnk a r\xE9gi Fort Charlotte er\u0151dnek, mik\xF6zben a vitorl\xE1sok csendben pihentek Saint Vincent nyugodt \xF6bl\xE9ben."
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCnnepi \xFCdv\xF6zlet Saint Luci\xE1b\xF3l! Elrep\xFClt\xFCnk a p\xE1lm\xE1kkal szeg\xE9lyezett \xF6b\xF6l ment\xE9n \xE1ll\xF3, sz\xEDnes, verand\xE1s nyaral\xF3h\xE1zak mellett, mik\xF6zben a Piton-hegyek hatalmas ikercs\xFAcsai emelkedtek ki a tengerb\u0151l."
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Felices Fiestas San Juan \xF3v\xE1ros\xE1b\xF3l! Im\xE1dom ezt a meleg szell\u0151t. A Calle de la Fortaleza felett rep\xFClt\xFCnk, elhaladva a sz\xEDnes erk\xE9lyek \xE9s egy \xF3ri\xE1si kar\xE1csonyfa mellett."
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vissza az igazi sarkvid\xE9ki h\xF3ba, Nuuk f\xF6l\xE9! Z\xF6ld sarki f\xE9ny t\xE1ncolt a fej\xFCnk felett, mik\xF6zben \xE1tszelt\xFCk a Colonial Harbour sz\xEDnes h\xE1zait, az \xFAsz\xF3 j\xE9ghegyeket \xE9s a havas Sermitsiaqot."
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Fagyos \xFAj-fundlandi \xFCdv\xF6zlet Grand Falls-Windsorb\xF3l! Havas feny\u0151erd\u0151k \xE9s az Exploits foly\xF3 jeges, z\xFAg\xF3 v\xEDzes\xE9sein \xE1t\xEDvel\u0151, kivil\xE1g\xEDtott h\xEDd felett rep\xFClt\xFCnk el."
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg \xF6lt\xF6z\xE9k kell Labrador City felett! L\xE1mp\xE1kkal megvil\xE1g\xEDtott s\xEDp\xE1ly\xE1kat k\xF6vett\xFCnk a befagyott Little Wabush-t\xF3 mellett, a z\xF6ld sarki f\xE9ny \xE9s a h\xF3takar\xF3 alatt g\xF6rnyed\u0151 feny\u0151k felett."
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC9pp most rep\xFCltem v\xE9gig a havas Victoria Row felett Charlottetownban! A t\xE9gla\xE9p\xFCletekben l\xE9v\u0151 kirakatok, a kivil\xE1g\xEDtott bolt\xEDv \xE9s a f\xE9nyes kar\xE1csonyfa olyan h\xEDvogat\xF3v\xE1 tette ezt a kis szigeti utc\xE1t."
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoj \xE9s boldog kar\xE1csonyt Dartmouthb\xF3l! A Fisherman's Cove \xE9l\xE9nk sz\xEDn\u0171 hal\xE1szkunyh\xF3i v\xE9gigvil\xE1g\xEDtott\xE1k a jeges kik\xF6t\u0151t, mik\xF6zben egy kis f\xE9nyf\xFCz\xE9res hal\xE1szhaj\xF3 ringat\xF3zott a m\xF3l\xF3 mellett!"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Zene a havas leveg\u0151ben a Saint John-i King's Square felett! Megker\xFClt\xFCk a t\xE9li f\xE1k, a z\xF6ld parkpadok \xE9s a meleg f\xE9ny\u0171 l\xE1mpaoszlopok k\xF6z\xE9 \xE9kel\u0151d\xF6tt, k\xE9tszintes zenepavilont, amelynek a tetej\xE9n egy kis r\xE9zk\xFCrt van."
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad Caracasb\xF3l! A Cerro El \xC1vila l\xE1b\xE1n\xE1l a Plaza Altamira f\xE9nyf\xFCz\xE9res s\xE9t\xE1nya m\xE1r k\xE9szen \xE1ll a kar\xE1csonyi g\xF6rkorcsoly\xE1z\xE1sra\u2014a r\xE9nszarvasok majdnem felpr\xF3b\xE1lt\xE1k a padok mellett v\xE1rakoz\xF3 korcsoly\xE1kat!"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Az Amazonas sz\xEDv\xE9ben, Manausban! A korallr\xF3zsasz\xEDn Teatro Amazonas \xE9s z\xF6ld-arany cserepes kupol\xE1ja a hull\xE1mos mozaikokkal kirakott t\xE9r \xE9s az amazonasi \xF3ri\xE1s-t\xFCnd\xE9rr\xF3zs\xE1k felett ragyogott."
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boas Festas Mato Gross\xF3b\xF3l, Cuiab\xE1 k\xF6zel\xE9b\u0151l! V\xF6r\xF6s homokk\u0151 szikl\xE1k keretezt\xE9k a V\xE9u de Noiva-v\xEDzes\xE9s magasr\xF3l lez\xFAdul\xF3, feh\xE9r v\xEDzszalagj\xE1t, \xE9s m\xE9g a r\xE9nszarvasok is k\xF6zelebb hajoltak, hogy megn\xE9zz\xE9k!"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A perui Andok magaslatain, a Machu Picchu felett! Az \u0151si, l\xE9pcs\u0151zetes inka k\u0151teraszok \xE9s a Huayna Picchu meredek, z\xF6ld cs\xFAcsa var\xE1zslatosan festett a csillagos \xE9gbolt alatt a hegyekben."
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD3ce\xE1ni szell\u0151 a limai Miraflores magas, z\xF6ld szikl\xE1i ment\xE9n! Elrep\xFClt\xFCnk a Szerelmesek parkja f\xE9nyes mozaikfalai \xE9s a hull\xE1mok felett \xE1ll\xF3 cs\xEDkos vil\xE1g\xEDt\xF3torony mellett."
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg \xFCnnepi hangulat Guayaquilban! A ny\xFCzsg\u0151 foly\xF3parti Malec\xF3n ment\xE9n a hatalmas, f\xE9nyl\u0151 \xF3ri\xE1sker\xE9k csillogott a Cerro Santa Ana domboldal\xE1ra kapaszkod\xF3 sz\xEDnes h\xE1zak mellett!"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Magasan az Andokban, Bogot\xE1 felett! La Candelaria sz\xEDnes erk\xE9lyei \xE9s csillog\xF3 d\xEDszkivil\xE1g\xEDt\xE1sa felett siklottunk, mik\xF6zben a Monserrate felvon\xF3 felm\xE1szott a kivil\xE1g\xEDtott dombtet\u0151re."
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xE9zem, ahogy egy haj\xF3 \xE1thalad a Panama-csatorn\xE1n Coco Sol\xF3n\xE1l! \xC9l\xE9nk, aranysz\xEDn\u0171 f\xE9nyek szeg\xE9lyezik a hatalmas zsilipeket, m\xF6g\xF6tt\xFCk pedig a csatorn\xE1n \xE1t\xEDvel\u0151, eleg\xE1ns Atlanti-h\xEDd l\xE1that\xF3."
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Fr\xF6csk\xF6l\u0151 tr\xF3pusi meg\xE1ll\xF3 Montego Bay k\xF6zel\xE9ben! A Dunn's River Falls m\xE9szk\u0151l\xE9pcs\u0151i felett suhantunk \xE1t egyenesen egy nyugodt, holdf\xE9nyes \xF6b\xF6lbe."
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Rep\xFCl\xE9s Santo Domingo koloni\xE1lis negyede felett! Elhaladtunk az Alc\xE1zar de Col\xF3n r\xE9gi m\xE9szk\u0151\xEDvei, a p\xE1lmaf\xE1s t\xE9r \xE9s az Ozama foly\xF3 kivil\xE1g\xEDtott h\xEDdja felett."
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nagy mosolyok az orland\xF3i Eola-t\xF3 felett! Elrep\xFClt\xFCnk a sz\xEDnpomp\xE1s sz\xF6k\u0151k\xFAt, egy \xF3ri\xE1si t\xF3parti kar\xE1csonyfa \xE9s feh\xE9r hatty\xFAcs\xF3nakok mellett, amelyek apr\xF3 piros sapk\xE1t viseltek, ak\xE1rcsak \xE9n!"
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Most m\xE1r \xE9rtem, mi\xE9rt h\xEDvj\xE1k Atlant\xE1t az erd\u0151ben \xE9p\xFClt v\xE1rosnak! M\xE9g szerencse, hogy a r\xE9nszarvasaim profin ker\xFClgetik a f\xE1k tetej\xE9t \u2013 \xE1tsuhantunk a Piedmont Park felett, \xE9s majdnem meg is \xE1lltunk a h\xEDd kis pavilonj\xE1n\xE1l egy kaka\xF3sz\xFCnetre!"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Egy kellemes d\xE9l-karolinai tengerparti este Charlestonban! A Rainbow Row pasztellsz\xEDn\u0171, Gy\xF6rgy-korabeli sorh\xE1zai p\xE1lmaf\xE1k \xE9s r\xE9gies utcai l\xE1mp\xE1k m\xF6g\xF6tt ragyogtak a t\xF6rt\xE9nelmi macskak\xF6ves utca ment\xE9n."
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD3, a r\xE9nszarvasok im\xE1dt\xE1k a raleigh-i Pullen Parkot! Van ott egy kis \xFCnnepi vonat, \xE9s meg akartak \xE1llni, hogy fel\xFCljenek a k\xF6rhint\xE1ra. Tal\xE1n j\xF6v\u0151re, fi\xFAk!"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A dombokon \xE1t a nyugat-virginiai Charlestonba! Az \xE1llami parlament aranykupol\xE1ja olyan f\xE9nyes, hogy m\xE1r kilom\xE9terekr\u0151l \xE9szrevettem. Itt minden zokni tele van!"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCdv\xF6zlet Newport Newsb\xF3l! Valaki nagy, piros masnis \xFCnnepi koszor\xFAkat helyezett el az Oroszl\xE1n h\xEDd k\u0151oroszl\xE1njain. J\xF3t nevettem rajta. B\xE1rcsak l\xE1thatn\xE1d \u0151ket!"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Psszt, milyen csendes ma \xE9jjel a Tidal Basin Washingtonban! Le is lass\xEDtottam a sz\xE1nt a Jefferson-eml\xE9km\u0171n\xE9l, hogy a r\xE9nszarvasok megleshess\xE9k a t\xFCk\xF6rk\xE9p\xFCket a csillog\xF3 cseresznyef\xE1k mellett."
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoj Baltimore bels\u0151 kik\xF6t\u0151j\xE9b\u0151l! Elrep\xFClt\xFCnk egy \xFCnnepi f\xE9nyekbe borult, magas, r\xE9gi vitorl\xE1s \xE9s a v\xEDzparti, f\xE9nyl\u0151 \xFCvegpiramis alak\xFA akv\xE1rium mellett. Halkra fogtam a cseng\u0151ket, hogy a k\xE9k r\xE1kok aludhassanak!"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Micsoda pomp\xE1s l\xE1tv\xE1ny Wilmingtonban! Hat nagy, vil\xE1g\xEDt\xF3 kar\xE1csonyfa sorakozik a t\xF6rt\xE9nelmi kerti oszlopsor m\xE1rv\xE1nyoszlopai k\xF6z\xF6tt. Szerintem a man\xF3k is sz\xEDvesen feld\xEDsz\xEDten\xE9k \xEDgy a verand\xE1nkat!"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Itt, Hershey-ben t\xE9nyleg \xE9rezni lehet a csokol\xE1d\xE9 illat\xE1t a leveg\u0151ben! Elhaladtunk egy kis \xFCnnepi vonat mellett, amely az erd\u0151ben kanyargott, \xE9s most m\xE1r hat\xE1rozottan k\xE9szen \xE1llok a tejre \xE9s a s\xFCtire."
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Felt\xE1mad a sz\xE9l a havas Jersey tengerparton az Asbury Parkban! Klasszikus g\xF6mbl\xE1mp\xE1k vil\xE1g\xEDtott\xE1k meg a fapall\xF3s s\xE9t\xE1nyt, amely az Atlanti-\xF3ce\xE1n hull\xE1mai felett \xE1ll\xF3, r\xE9ztet\u0151s Convention Hall \xE1rk\xE1dj\xE1hoz vezet."
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCdv New Yorkb\xF3l! Megemeltem a kalapomat a Szabads\xE1g-szobor ragyog\xF3 f\xE1kly\xE1ja el\u0151tt a kik\xF6t\u0151ben, mik\xF6zben Manhattan eg\xE9sz l\xE1tk\xE9pe pirosan \xE9s z\xF6lden vil\xE1g\xEDtott el\u0151tt\xFCnk. Ny\xFCzsg\u0151 \xE9jszaka a Nagy Alm\xE1ban!"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Friss h\xF3 bor\xEDtja Hartfordot! Integettem Mark Twain r\xE9gi h\xE1z\xE1nak, amikor elrep\xFClt\xFCnk mellette. Tudtad, hogy egyszer \xEDrt egy \xFCnnepi levelet, amelyben \xFAgy tett, mintha \xE9n lenn\xE9k? Eg\xE9sz j\xF3 munk\xE1t v\xE9gzett!"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hull\xE1mok csap\xF3dtak a Rhode Island-i Newport Cliff Walk havas s\xE9t\xE1ny\xE1nak szikl\xE1ihoz! Az \xF3ce\xE1nparti mered\xE9ly tetej\xE9n a Breakers-kast\xE9ly grandi\xF3zus m\xE9szk\u0151 bolt\xEDvei meleg, arany f\xE9nyben ragyogtak."
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Milyen hangulatos, havas \xE9jszaka van Bostonban! M\xE1r messzir\u0151l kisz\xFArtam a State House csillog\xF3 aranykupol\xE1j\xE1t, az el\u0151tte \xE1ll\xF3 hatalmas kar\xE1csonyfa pedig a legmelegebb fogadtat\xE1st adta a sz\xE1nnak a Beacon Hillen."
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Havas \xFCdv\xF6zlet a New Hampshire-i Manchesterb\u0151l! Sz\xE1nunk a jeges Merrimack foly\xF3 ment\xE9n siklott, elhaladva az \xE9l\xE9nkv\xF6r\xF6s t\xE9gl\xE1s Amoskeag Millyard, a f\xE9nyf\xFCz\xE9rekkel d\xEDsz\xEDtett t\xE9li f\xE1k \xE9s a belv\xE1ros z\xF6ld koron\xE1j\xFA tornyai felett."
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A vermonti t\xE9l hamis\xEDtatlan var\xE1zsa Burlington k\xF6zel\xE9ben! Egy klasszikus, pajtav\xF6r\xF6s, f\xE1b\xF3l k\xE9sz\xFClt fedett h\xEDd meleg l\xE1mpaf\xE9nyben ragyogott egy befagyott patak felett a havas Z\xF6ld-hegys\xE9g alatt."
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoj a maine-i Portland havas Old Port negyed\xE9b\u0151l! Lent a macskak\xF6ves rakparton igazi hom\xE1rcsapd\xE1kb\xF3l, sz\xEDnes b\xF3j\xE1kb\xF3l \xE9s csillog\xF3 f\xE9nyekb\u0151l raktak \xF6ssze egy \xF3ri\xE1si \xFCnnepi f\xE1t \u2013 a tetej\xE9n pedig egy vil\xE1g\xEDt\xF3 piros hom\xE1r d\xEDszeleg!"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket a havas Qu\xE9becb\u0151l! Az OId Qu\xE9bec v\xE1rosnegyed z\xF6ld r\xE9ztet\u0151s tornyai \xE9s a Terrasse Dufferin kivil\xE1g\xEDtott, f\xE1b\xF3l k\xE9sz\xFClt sz\xE1nk\xF3p\xE1ly\xE1ja magasan a jeges Szent L\u0151rinc-foly\xF3 felett ragyogtak."
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Joyeux Noel Montr\xE9alb\xF3l! A Parc Jean-Drapeau-ban a Biosphere \xF3ri\xE1si, ac\xE9lr\xE1csos g\xF6mbje smaragd \xE9s arany sz\xEDnben ragyogott a befagyott korcsoly\xE1z\xF3t\xF3 \xE9s a Jacques Cartier h\xEDd mellett."
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket Kanada f\u0151v\xE1ros\xE1b\xF3l! A B\xE9ke-torony \xE9s a Parliament Hill z\xF6ld r\xE9ztet\u0151i magasan a befagyott Ottawa foly\xF3 felett ragyogtak. Ideje egy meleg t\xE9li s\xFCtem\xE9nynek, miel\u0151tt folytatjuk a rep\xFCl\xE9st!"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vissza az \xC9szaki-sarkvid\xE9kre, Iqaluit f\xF6l\xE9! Egy k\u0151b\u0151l k\xE9sz\xFClt inukshuk \xE1llt \u0151rt egy havas hegygerincen, a sarki f\xE9ny z\xF6ld szalagjai alatt, sz\xEDnes h\xE1zak \xE9s a Frobisher-\xF6b\xF6l jegs tengervize felett."
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Egy fagyos \xE9jszaka, ahol az Ontario-t\xF3 \xE9s a Szent L\u0151rinc-foly\xF3 tal\xE1lkozik Kingstonban! A t\xF6rt\xE9nelmi Murney-torony kerek m\xE9szk\u0151falai ki voltak vil\xE1g\xEDtva a havas dombon, a jeges t\xF3part mellett."
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cs\xEDp\u0151s \xE9jszaka Toronto felett! A magas, t\u0171szer\u0171 tornyot \xE9s a k\xE9k f\xE9nyben ragyog\xF3 stadionkupol\xE1t k\xF6vett\xFCk az Ontario-t\xF3 fel\u0151l. H\xF3 bor\xEDtja a partvonalat \xE9s a jeges \xF6bl\xF6t \u2013 pont az \xE9n id\u0151j\xE1r\xE1som!"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahol a Fels\u0151-t\xF3 \xE9s a Huron-t\xF3 tal\xE1lkozik Sault Ste. Marie-n\xE1l! A t\xF6rt\xE9nelmi, v\xF6r\xF6s homokk\u0151b\u0151l \xE9p\xFClt csatorna\xE9p\xFClet \xE9s az International h\xEDd kivil\xE1g\xEDtott ac\xE9l\xEDvei ragyogtak a jeges foly\xF3 felett."
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCdv Detroitb\xF3l! A Campus Martius Park kar\xE1csonyf\xE1ja hatalmas, a j\xE9gp\xE1lya pedig olyan sz\xF3rakoztat\xF3nak t\u0171nt, hogy majdnem korcsoly\xE1ra cser\xE9ltem a csizm\xE1mat. Vissza az aj\xE1nd\xE9koszt\xE1shoz!"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Micsoda \xFCnnepi t\xE9li fogadtat\xE1s az ohi\xF3i Sanduskyban! Egy hatalmas, szikr\xE1z\xF3 \xFCnnepi fa \xE9s hangulatos, piros tetej\u0171 v\xE1s\xE1ri b\xF3d\xE9k vil\xE1g\xEDtott\xE1k meg a havas belv\xE1rosi teret k\xF6zvetlen\xFCl az Erie-t\xF3 m\xF3l\xF3j\xE1n\xE1l!"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Milyen ragyog\xF3 \xFCnnepi fogadtat\xE1s Columbusban! Az art deco LeVeque-torony \xE9s a Broad Street h\xEDd \xEDvei pirosan \xE9s z\xF6lden ragyogtak a Scioto foly\xF3 felett, mik\xF6zben kivil\xE1g\xEDtott f\xE1k csillogtak a havas Scioto Mile ment\xE9n!"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho-ho-h\xF3 a havas Indianapolisb\xF3l! Az eg\xE9sz belv\xE1rosi eml\xE9km\u0171vet \xF3ri\xE1si f\xE9nyf\xFCz\xE9rekbe \xF6lt\xF6ztett\xE9k, hatalmas kar\xE1csonyf\xE1v\xE1 var\xE1zsolva\u2014m\xE1r m\xE9rf\xF6ldekr\u0151l kisz\xFArtuk a Monument Circle-t!"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho-ho-h\xF3 a saj\xE1t v\xE1rosomb\xF3l, az indianai Santa Clausb\xF3l! A r\xE9nszarvasok mindig ragaszkodnak egy r\xE1ad\xE1sk\xF6rh\xF6z a v\xE1ros mesebeli \xFCnnepi kast\xE9lya felett. Nem is csod\xE1lom!"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\xFAt-t\xFAt Louisville-b\u0151l! Nagyot intettem az alattunk zakatol\xF3 Belle of Louisville g\u0151zhaj\xF3nak, a r\xE9nszarvasok pedig szinte t\xE1ncra perd\xFCltek, amikor a Big Four h\xEDd piros-z\xF6ld f\xE9nyben ragyogott fel!"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Harmonikus \xE9jszaka a nashville-i Centennial Park felett! A Parthenon aranyf\xE9nyben \xFAsz\xF3 klasszikus oszlopai t\xFCkr\xF6z\u0151dtek a nyugodt Watauga-t\xF3ban, a park f\xE9nyf\xFCz\xE9rben \xFAsz\xF3 f\xE1i mellett."
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meg\xE9rkeztem St. Louis-ba! A r\xE9nszarvasok k\xF6ny\xF6r\xF6gtek, hogy rep\xFClj\xFCnk \xE1t a Gateway Arch alatt, \xFAgyhogy tett\xFCnk k\xF6r\xFCl\xF6tte egy gyors k\xF6rt. Ne agg\xF3dj, dr\xE1g\xE1m, er\u0151sen fogtam a sapk\xE1mat!"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "J\xF3 est\xE9t Montgomeryb\u0151l! Az Alabama foly\xF3t k\xF6vett\xFCk, elhaladva a f\xE9nyes lap\xE1tkerekes folyami haj\xF3, a feh\xE9r amfite\xE1trum \xE9s a Union Station felett. J\xF3 egy kicsit kiolvasztani a szak\xE1llamat!"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pura vida San Jos\xE9b\xF3l, Costa Ric\xE1b\xF3l! Meleg f\xE9nyek vil\xE1g\xEDtott\xE1k meg a Plaza de la Cultura kock\xE1s mozaikjait \xE9s k\u0151k\xFAtj\xE1t a kivil\xE1g\xEDtott Nemzeti Sz\xEDnh\xE1z el\u0151tt."
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Csendes szigeti meg\xE1ll\xF3 a Gal\xE1pagos-szigeteki Fernandin\xE1n! \xD3ri\xE1stekn\u0151s\xF6k \xE9s tengeri legu\xE1nok pihentek a La Cumbre vulk\xE1n alatti l\xE1vak\xF6veken. A sz\xE1ncseng\u0151ket is nagyon halkan sz\xF3laltattam meg!"
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Jazz \xE9s \xFCnnepi hangulat \xE1radt New Orleans francia negyed\xE9b\u0151l! P\xE1fr\xE1nyokkal \xE9s g\xE1zl\xE1mp\xE1kkal d\xEDsz\xEDtett, csipk\xE9zett kov\xE1csoltvas erk\xE9lyek ragyogtak, mik\xF6zben egy r\xE9gi villamos siklott el mellett\xFCk."
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg decemberi \xE9jszaka Jacksonban, Mississippi \xE1llamban! A kapit\xF3lium z\xF6ld-arany kupol\xE1j\xE1n l\xE9v\u0151 aranysas f\xE9nyesen ragyogott a belv\xE1ros v\xF6r\xF6sen izz\xF3 \xFCnnepi \xF3ratornya mellett. Minden zokni tele van!"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "M\xE1r kilom\xE9terekr\u0151l kisz\xFArtuk Fayetteville-t! A Lights of the Ozarks f\xE9nyfesztiv\xE1l a v\xE1ros eg\xE9sz f\u0151ter\xE9t beter\xEDti. Olyan vil\xE1gos van ott lent, hogy szinte meg se kellett n\xE9znem a t\xE9rk\xE9pet!"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Egy sziget Cedar Rapids kell\u0151s k\xF6zep\xE9n! A jeges foly\xF3 felett \xE1t\xEDvel\u0151 k\xE9t hidat k\xF6vetve \xE9rt\xFCk el a Mays-szigetet. A sz\xE1ncseng\u0151k gy\xF6ny\xF6r\u0171en sz\xF3ltak a hideg leveg\u0151ben."
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, nem viccelnek, amikor a szelek v\xE1ros\xE1nak h\xEDvj\xE1k! Alacsonyan suhantunk \xE1t a jeges Chicago foly\xF3 h\xEDdjai felett, mik\xF6zben k\xE9t k\xE9zzel fogtam a sapk\xE1mat. M\xE9g szerencse, hogy a r\xE9nszarvasokat nem zavarja a sz\xE9l!"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho-ho-h\xF3 a havas Milwaukee-b\xF3l! A t\xF6rt\xE9nelmi v\xE1rosh\xE1za magas harangtornya pont akkor kondult meg, amikor elsuhantunk a havas belv\xE1rosi tet\u0151k felett\u2014m\xE9g j\xF3, hogy ma este pontosan tartom az \xFCtemtervet!"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg \xF6lt\xF6zetre van sz\xFCks\xE9g, mert fagyos az id\u0151 itt, Minneapolisban! \xC1tkelt\xFCnk a jeges Mississippi felett, k\xF6zvetlen\xFCl a Stone Arch hidat k\xF6vetve. Az orrom ma este majdnem olyan piros, mint a kab\xE1tom!"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, Winnipegben cs\xEDp\u0151s az id\u0151! Meleg f\xE9ny\u0171 l\xE1mp\xE1sok sorakoztak a befagyott foly\xF3n kialak\xEDtott korcsolyap\xE1lya ment\xE9n a The Forksban, k\xF6zvetlen\xFCl az Esplanade Riel magas, feh\xE9r tornya alatt. \xD6r\xFCl\xF6k, hogy elhoztam a legmelegebb keszty\u0171met!"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, ma este fagyos az id\u0151 Farg\xF3ban! K\xF6zvetlen\xFCl az Old Main v\xF6r\xF6s tornya \xE9s az alatta l\xE9v\u0151 havas \xF6r\xF6kz\xF6ldek felett siklottunk el. M\xE9g szerencse, hogy a r\xE9nszarvasok szeretik a hideget!"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, a Sioux Falls-i Falls Parkban a k\xF6d majdnem r\xE1fagyott a bajszomra! A jeges v\xEDzes\xE9seket z\xF6ld \xE9s arany sz\xEDnben vil\xE1g\xEDtja meg a r\xE9gi k\u0151malom. \xD6r\xFCl\xF6k, hogy rep\xFCl\xFCnk!"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xE9gezt\xFCnk a nebraskai Lincolnban tett meg\xE1ll\xF3inkkal! Integett\xFCnk a kapit\xF3lium arany kupol\xE1j\xE1nak, \xE9s bepillantottunk a Haymarketen parkol\xF3 r\xE9gi g\u0151zmozdonyba \xE9s a piros tehervagonba, amelyeket f\xE9nyf\xFCz\xE9rek bor\xEDtottak."
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho-ho-h\xF3 a havas Lawrence-b\u0151l! A belv\xE1rosi \xF3ratorony t\xE9li kast\xE9lyk\xE9nt ragyogott k\xF6zvetlen\xFCl a South Park csillog\xF3 arany f\xE9nyalag\xFAtj\xE1val \xE9s sz\xEDnes \xFCnnepi f\xE1ival szemben!"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bejelentkez\xE9s Tulsa belv\xE1ros\xE1b\xF3l! A magas art deco tornyok ma este z\xF6ldben \xE9s aranyban pomp\xE1znak, \xE9s egy nagy kar\xE1csonyfa \xE1ll a t\xE9ren, k\xF6zvetlen\xFCl alattuk."
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCdv\xF6zlet Dallasb\xF3l! Texasban t\xE9nyleg minden hatalmas\u2014a Reunion Tower ragyog\xF3 g\xF6mbje \xE9s a neonf\xE9nyes l\xE1tk\xE9p pontosan az aranyf\xE9nyben t\xFCnd\xF6kl\u0151 f\xE1k lombkoron\xE1ja felett vil\xE1g\xEDtott, mik\xF6zben \xE1tsuhantunk a v\xE1ros f\xF6l\xF6tt!"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad Monterreyb\u0151l! A s\xE9t\xE1ny meleg f\xE9ny\u0171 l\xE1mp\xE1i a kanyarg\xF3s Paseo Santa Lucia csatorn\xE1t k\xF6vett\xE9k, elhaladva a Parque Fundidora t\xF6rt\xE9nelmi, t\xE9gl\xE1b\xF3l \xE9p\xFClt koh\xF3ja mellett, a Cerro de la Silla alatt."
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg mariachi dallamok sz\xE1lltak fel Guadalajar\xE1b\xF3l! A Hospicio Cabanas okkers\xE1rga bolt\xEDvei \xE9s egy d\xEDszes, kov\xE1csoltvasb\xF3l k\xE9sz\xFClt pavilon ragyogtak a k\xE9k agav\xE9k sorai mellett."
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz navidad Mexik\xF3v\xE1rosb\xF3l! A feh\xE9r m\xE1rv\xE1nyb\xF3l \xE9p\xFClt Palacio de Bellas Artes \xE9s annak k\xF6r\xF6mvir\xE1g \xE9s smaragdz\xF6ld csemp\xE9j\u0171 kupol\xE1ja ragyogott a mikul\xE1svir\xE1gok \xE9s a l\xE1mp\xE1kkal megvil\xE1g\xEDtott Alameda Central mellett."
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A Csendes-\xF3ce\xE1n d\xE9li r\xE9sz\xE9n, Rapa Nuin! Megemeltem a kalapomat \xF6t \u0151si, moai k\u0151szobor el\u0151tt, amelyek csendben \xE1lltak a tengerparti emelv\xE9ny\xFCk\xF6n a csillagok alatt."
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches, ahol a Csendes-\xF3ce\xE1n \xE9s a Kaliforniai-\xF6b\xF6l tal\xE1lkozik! Cabo San Lucasban a Lover\u2019s Beach aranysz\xEDn\u0171 homokos \xEDve az El Arco szikl\xE1ihoz \xE9s a szikl\xE1kon n\xF6v\u0151 kardon kaktuszokhoz vezetett."
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xE9zze meg az El Paso felett ragyog\xF3 Star on the Mountain nevezetess\xE9get! Meleg f\xE9ny\u0171 pap\xEDrzacsk\xF3-l\xE1mp\xE1sok sorakoztak a sivatagi v\xE1lyogfalak ment\xE9n, a Franklin-hegys\xE9g g\xF6r\xF6ngy\xF6s gerince alatt."
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vajon csak mi rep\xFCl\xFCnk ma \xE9jjel Roswell felett? Megemelt\xFCk a sapk\xE1nkat a Main Street z\xF6lden vil\xE1g\xEDt\xF3 \u0171rl\xE9nyes utcai l\xE1mp\xE1i \xE9s egy neonbolyg\xF3s kirakat el\u0151tt\u2014m\xE9g a r\xE9nszarvasok is vid\xE1man r\xE1juk kacsintottak!"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Egy h\u0171v\xF6s \xE9jszaka a Szikl\xE1s-hegys\xE9gben, Colorado Springs felett! Az Istenek kertj\xE9nek h\xF3val bor\xEDtott v\xF6r\xF6s homokk\u0151 szikl\xE1i melegen izzottak a fens\xE9ges Pikes Peak el\u0151tt."
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket a havas Boulderb\u0151l! A Chautauqua parkb\xF3l megl\xE1ttuk azt a hatalmas ragyog\xF3 csillagot a Flagstaff-hegyen k\xF6zvetlen\xFCl a Flatirons mellett\u2014micsoda jelz\u0151f\xE9ny a sz\xE1nnak!"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Magasan a h\u0171v\xF6s wyomingi \xE9jszak\xE1ban, Laramie felett! \xDCnnepi f\xE9nyek csillogtak a t\xF6rt\xE9nelmi, t\xE9gl\xE1b\xF3l \xE9p\xFClt vas\xFAt\xE1llom\xE1son \xE9s a r\xE9gi h\xF3ek\xE9s vonaton, a s\xEDks\xE1gb\xF3l pedig kiemelkedtek a Vedauwoo h\xF3f\xF6dte gr\xE1nitszikl\xE1i."
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cs\xEDp\u0151s t\xE9li \xE9jszaka Calgary felett! A Bow foly\xF3t k\xF6vett\xFCk, elhaladva az \xEDvelt, piros B\xE9ke h\xEDd mellett, mik\xF6zben a belv\xE1ros f\xE9nyei megvil\xE1g\xEDtott\xE1k a havas partokat."
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Havas foly\xF3v\xF6lgy Edmontonban ma este! Elsuhantunk a Muttart Conservatory n\xE9gy \xFCvegpiramisa mellett, amelyek arany, z\xF6ld \xE9s piros sz\xEDnekben ragyogtak a belv\xE1rosi toronyh\xE1zak el\u0151tt."
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Fagyos \xFCdv\xF6zlet Saskatoonb\xF3l, a Hidak V\xE1ros\xE1b\xF3l! Megker\xFClt\xFCk a kast\xE9lyszer\u0171, z\xF6ld r\xE9ztornyos foly\xF3parti sz\xE1llod\xE1t, \xE9s keresztezt\xFCk az \xEDves Broadway hidat a jeges foly\xF3 felett."
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC9szakon, az Echo-\xF6b\xF6lben, a Nagy-Medve-t\xF3n\xE1l! Csipk\xE9zett, havas szikl\xE1k, feny\u0151vel bor\xEDtott szigetek \xE9s hatalmas, k\xE9k, befagyott t\xF3 ter\xFClt el alattunk, mik\xF6zben az \xE9szaki f\xE9ny t\xE1ncolt felett\xFCnk."
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Csendes yukoni \xE9jszaka a t\xF6rt\xE9nelmi Forty Mile felett! \xD3vatosan elrep\xFClt\xFCnk a h\xF3val bor\xEDtott klondike-i r\xF6nkh\xE1zak felett, ahol a befagyott Fortymile \xE9s Yukon foly\xF3k tal\xE1lkoznak a csillagok alatt."
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xE1rjunk csak! A r\xE9nszarvasok majdnem meg\xE1ll\xEDtott\xE1k a sz\xE1nt Missoul\xE1ban. Megl\xE1tt\xE1k a Clark Fork foly\xF3 mellett f\xE9nyl\u0151 k\xF6rhint\xE1t, \xE9s szerettek volna menni egy fordul\xF3t. Ink\xE1bb extra r\xE9p\xE1t \xEDg\xE9rtem nekik."
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ma este meg\xE1lltunk Boise-ban! A r\xE9gi, 1925-\xF6s vas\xFAt\xE1llom\xE1s csod\xE1latosan n\xE9z ki a Platt Gardens befagyott tava felett, m\xF6g\xF6tte pedig havas dombok magasodnak. Itt minden k\xE9m\xE9nynek gondj\xE1t viselik!"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCdv a nevadai Elk\xF3b\xF3l! Itt, a havas Ruby-hegys\xE9g t\xF6v\xE9ben az \xE9g tele van csillagokkal. A grandi\xF3zus, k\u0151b\u0151l \xE9p\xFClt b\xEDr\xF3s\xE1g \xE9s a kivil\xE1g\xEDtott \xF6r\xF6kz\xF6ld ragyogott a t\xE9li \xE9jszak\xE1ban!"
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Friss h\xF3 bor\xEDtja a hegyeket Salt Lake Cityben! \xC1trep\xFClt\xFCnk a s\xEDp\xE1ly\xE1k \xE9s egy csendes s\xEDfelvon\xF3 felett, \xE9s a r\xE9nszarvasok m\xE1r majdnem k\xE9rt\xE9k, hogy cser\xE9lj\xFCk el a pat\xE1ikat s\xEDl\xE9cekre!"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Meleg sivatagi \xFCdv\xF6zlet Phoenixb\u0151l! Csak Arizon\xE1ban \xE9p\xEDtenek ezer csillog\xF3 feh\xE9r \xF6rd\xF6gszek\xE9rb\u0151l hatalmas \xFCnnepi f\xE1t a p\xE1lm\xE1k alatt\u2014m\xE9g a r\xE9nszarvasok sem b\xEDrt\xE1k abbahagyni a kuncog\xE1st!"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Csillagles a Sonora-sivatag felett Tucsonban! \xD3ri\xE1si, t\xF6bbkar\xFA saguaro kaktuszok \xE1lltak a szikl\xE1s lejt\u0151k\xF6n, a gerincen l\xE9v\u0151, feh\xE9ren izz\xF3 teleszk\xF3pkupol\xE1k alatt."
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "San Dieg\xF3ban nincs sz\xFCks\xE9g h\xF3tapos\xF3ra! Meglaz\xEDtottam a s\xE1lamat, mik\xF6zben a Balboa Park felett rep\xFClt\xFCnk. A botanikus kert \xE9p\xFClet\xE9nek piros, z\xF6ld \xE9s arany f\xE9nyei t\xFCkr\xF6z\u0151dtek a Lily Pondban."
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCdv Los Angelesb\u0151l! Integettem a p\xE1lm\xE1kkal bor\xEDtott dombokon \xE1ll\xF3, nagy, z\xF6ld kupol\xE1s csillagvizsg\xE1l\xF3nak \u2013 rem\xE9lem, senki sem vette \xE9szre a sz\xE1nunkat t\xE1vcs\u0151vel! A v\xE1ros f\xE9nyei a v\xE9gtelens\xE9gig ny\xFAlnak odalent."
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Micsoda k\xE1pr\xE1zatos fogadtat\xE1s Las Vegasban! A ragyog\xF3 retr\xF3 neonfelirat csillogott a sivatagi csillagok \xE9s a f\xE9nyf\xFCz\xE9res p\xE1lm\xE1k alatt \u2013 m\xE9g a r\xE9nszarvasok is k\xE9rtek egy gyors fot\xF3t!"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Micsoda l\xE9legzetel\xE1ll\xEDt\xF3 kil\xE1t\xE1s a Yosemite-v\xF6lgyre! A holdf\xE9nyben f\xFCrd\u0151 El Capitan, a havas Half Dome \xE9s az ez\xFCst\xF6s Bridalveil-v\xEDzes\xE9s magasodik a kivil\xE1g\xEDtott kunyh\xF3 \xE9s a Merced foly\xF3 f\xF6l\xE9."
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ma \xE9jjel egy sz\xE1l k\xF6d sincs San Francisc\xF3ban \u2013 micsoda szerencse! A r\xE9nszarvasok im\xE1dtak \xE1tsuhanni a Golden Gate h\xEDd felett, az Alcatraz f\xE9nyes vil\xE1g\xEDt\xF3tornya pedig remek\xFCl mutatta az utat a Coit-torony fel\xE9!"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDCnnepi \xFCdv\xF6zlet Reddingb\u0151l! A r\xE9nszarvasok majdnem meg\xE1lltak a leveg\u0151ben, hogy megn\xE9zz\xE9k a kis \xFCnnepi vonatot, ahogy a havas Mount Shasta alatt kanyarog a ragyog\xF3 foly\xF3parti f\xE9nyek k\xF6z\xF6tt!"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pontosan az \xFCtemterv szerint az oregoni Eugene felett! Az es\u0151t\u0151l cs\xFAsz\xF3s v\xE1g\xE1nyok mellett ragyogott a r\xE9gi, v\xF6r\xF6s t\xE9gl\xE1b\xF3l \xE9p\xFClt vas\xFAt\xE1llom\xE1s, az ajt\xF3kn\xE1l koszor\xFAkkal, a t\xE9ren pedig egy csillog\xF3 feny\u0151f\xE1val."
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket Portlandb\u0151l, Oregonb\xF3l! A Peacock Lane minden mesebeli Tudor-h\xE1za csillogott az es\u0151\xE1ztatta utc\xE1n a magas feny\u0151k alatt\u2014olyan volt, mintha egy cukorp\xE1lca-kifut\xF3p\xE1lya felett rep\xFCln\xE9nk!"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tacoma felett le kellett lass\xEDtanom a sz\xE1nt! A Foss Waterway felett a Murray Morgan h\xEDd a t\xE1volban l\xE9v\u0151 Rainier-hegyet keretezi. Micsoda l\xE1tv\xE1ny!"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC1lmatlan \xE9s ragyog\xF3 \xE9jszaka Seattle-ben! A f\xE9nyl\u0151, cs\xE9szealj tetej\u0171 torony, a kecses feh\xE9r \xEDvek \xE9s egy z\xF6ld-feh\xE9r komp ragyogt\xE1k be az Elliott-\xF6bl\xF6t."
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kellemes \xFCnnepeket Vancouver v\xEDzpartj\xE1r\xF3l! A Burrard-\xF6b\xF6l t\xFAloldal\xE1n l\xE9v\u0151 \xF6t, ragyog\xF3, v\xEDzparti vitorla l\xE1tt\xE1n ujjongtunk, amelyek \xFCnnepi piros \xE9s z\xF6ld sz\xEDnekben vil\xE1g\xEDtottak a havas hegycs\xFAcsok alatt."
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahol a Nechako \xE9s a Fraser foly\xF3k tal\xE1lkoznak Prince George-ban! Elhaladtunk a kivil\xE1g\xEDtott Fort George vas\xFAti h\xEDd \xE9s a havas feny\u0151k mellett, mik\xF6zben a fej\xFCnk felett z\xF6ld sarki f\xE9ny ragyogott."
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A part ment\xE9n az alaszkai Sitka fel\xE9! Integettem a kik\xF6t\u0151ben \xE1ll\xF3, kivil\xE1g\xEDtott hal\xE1szhaj\xF3knak, mik\xF6zben a H\xE1rom n\u0151v\xE9r havas cs\xFAcsai a magas szitka lucfeny\u0151k m\xF6g\xFCl figyeltek."
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\u0171zij\xE1t\xE9k a jeges Cook-\xF6b\xF6l felett Anchorage-ban! Elker\xFClt\xFCk a belv\xE1ros feletti f\xE9nyes robban\xE1sokat, \xE9s integett\xFCnk a havas Chugach-hegys\xE9gen ragyog\xF3 nagy csillagnak!"
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bar\xE1tot szereztem az alaszkai McGrathban! Egy kis piros, s\xEDtalpas rep\xFCl\u0151g\xE9p parkolt egy r\xF6nkh\xE1z mellett a befagyott Kuskokwim foly\xF3n. \xD6r\xFCl\xF6k, hogy l\xE1tok egy m\xE1sik t\xE9li rep\xFCl\u0151 alkalmatoss\xE1got!"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hajr\xE1, fi\xFAk, h\xFAzz\xE1tok! \xC9pp most rep\xFClt\xFCnk \xE1t az alaszkai Nome h\xEDres lucfeny\u0151b\u0151l k\xE9sz\xFClt c\xE9lkapuja felett, mik\xF6zben a fej\xFCnk felett z\xF6ld sarki f\xE9ny t\xE1ncolt, a tengeren pedig j\xE9g sodr\xF3dott."
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha Lihu\xE9b\xF3l, Kauai sziget\xE9r\u0151l! A r\xE9nszarvasok lelass\xEDtottak, hogy megcsod\xE1lj\xE1k a p\xE1lm\xE1kkal \xF6vezett dzsungelt\xF3ba z\xFAdul\xF3 Wailua-v\xEDzes\xE9s ikerzuhatag\xE1t. Tal\xE1n j\xF3lesik majd egy kis tengerparti szundi az \xFAt ut\xE1n!"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha Waipahub\xF3l! Oahu meleg szell\u0151i igen kellemesek Alaszka ut\xE1n. A Hawaii Plantation Village-ben \xFCnnepi f\xE9nyek szeg\xE9lyezik a v\xF6r\xF6s csarnokot, a r\xE9gi h\xE1zik\xF3kat \xE9s a p\xE1lmaf\xE1kat."
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha Moloka\u02BBir\xF3l! Visszaintegett\xFCnk a Kalaupapa-f\xE9lsziget magas, feh\xE9r vil\xE1g\xEDt\xF3torny\xE1nak, mik\xF6zben elsuhantunk a z\xF6ld tengerparti szikl\xE1k mellett."
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD3, micsoda csobban\xE1s Mauin! Hossz\xFAsz\xE1rny\xFA b\xE1ln\xE1k ugr\xE1ltak ki az \xF6b\xF6l viz\xE9b\u0151l, k\xF6zvetlen\xFCl a sz\xE1nunk alatt! A parton kivil\xE1g\xEDtott p\xE1lm\xE1k \xE9s egy feld\xEDsz\xEDtett fa \xE1lltak a Nyugat-Maui-hegys\xE9g alatt. Mindj\xE1rt v\xE9gz\xFCnk!"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha Hil\xF3b\xF3l, a legutols\xF3 meg\xE1ll\xF3nkb\xF3l! Ma este m\xE9g a Mauna Kea tetej\xE9n is h\xF3 van, k\xF6zvetlen\xFCl a piros h\xEDd \xE9s a p\xE1lmaf\xE1k m\xF6g\xF6tt. Tedd fel a teavizet, dr\xE1g\xE1m, indulok haza!"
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
    <h1>${"Mikul\xE1sk\xF6vet\u0151"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"Felfedez\xE9s"}</modvil-arrow>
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
      aria-label=${"Teljes k\xE9perny\u0151"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"Teljes k\xE9perny\u0151"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"K\xF6vesd a Mikul\xE1st!"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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