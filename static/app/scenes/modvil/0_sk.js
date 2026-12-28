// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_sk.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_sk.js";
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
  <button>${"Santa Claus"}</button>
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
    <h1>${"\u017Div\xFD informa\u010Dn\xFD kan\xE1l"}</h1>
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
    return "Santa \u010Doskoro pr\xEDde";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    return `Santa príde približne o ${floor} a pol hodiny`;
  }
  const raw = "Santa pr\xEDde pribli\u017Ene o\xA0{{hours}} hod.";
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
    <h1>${showArrivalHours ? "Pr\xEDlet" : "Precestovan\xE1 vzdialenos\u0165"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"Po\u010Det doru\u010Den\xFDch dar\u010Dekov"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "Aktu\xE1lna zast\xE1vka" : "\u010Eal\u0161ia zast\xE1vka"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "Odch\xE1dza o" : "Doraz\xED o"}</h1>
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
  mailboxLabel: () => "Santove poh\u013Eadnice",
  flip: () => "Oto\u010Di\u0165",
  flipToBack: () => "Oto\u010Di\u0165 a pre\u010D\xEDta\u0165 odkaz",
  flipToFront: () => "Oto\u010Di\u0165 na predn\xFA stranu",
  download: () => "Stiahnu\u0165 poh\u013Eadnicu",
  share: () => "Zdie\u013Ea\u0165 poh\u013Eadnicu",
  journalTitle: () => "Santov cestovn\xFD denn\xEDk",
  recipientName: () => "Pani Clausov\xE1",
  recipientStreet: () => "Ulica \u0161kriatkov 123",
  recipientCity: () => "888 88 Severn\xFD p\xF3l",
  madeWithGemini: () => "Vytvoren\xE9 s Gemini",
  nextStop: city => "\u010Eal\u0161ia zast\xE1vka: {city}!".replace('{city}', city),
  santaSignature: () => "Santa",
  emptyMailbox: () => "Zatia\u013E \u017Eiadne poh\u013Eadnice! Vr\xE1\u0165te sa nesk\xF4r, ke\u010F Santa nav\u0161t\xEDvi zast\xE1vky po svete.",
  previous: () => "Predch\xE1dzaj\xFAca poh\u013Eadnica",
  next: () => "\u010Eal\u0161ia poh\u013Eadnica",
  viewAll: () => "Zobrazi\u0165 v\u0161etky poh\u013Eadnice",
  back: () => "Sp\xE4\u0165 na poh\u013Eadnicu",
  close: () => "Zavrie\u0165 schr\xE1nku"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "Mesto {city} bolo naozaj milou zast\xE1vkou! Rozdal som v\u0161etky dar\u010Deky a potom ma tak rozpt\xFDlili lahodn\xE9 dobroty, \u017Ee som zabudol spravi\u0165 fotku na poh\u013Eadnicu. O rok fot\xEDm sk\xF4r, ne\u017E si vezmem kol\xE1\u010Dik!"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "Mesto {city} bolo dnes ve\u010Der tak\xE9 pokojn\xE9! S ka\u017Ed\xFDm dar\u010Dekom som kr\xE1\u010Dal po \u0161pi\u010Dk\xE1ch a musel som by\u0165 tak potichu, \u017Ee som sa neodv\xE1\u017Eil cvakn\xFA\u0165 fo\u0165\xE1kom. Neboj sa \u2013 o rok je prv\xE9 na zozname poh\u013Eadn\xEDc!"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "Mesto {city} bolo \xFA\u017Easn\xE9! Ve\u013Emi sme si u\u017Eili let nad strechami pri rozd\xE1van\xED dar\u010Dekov, no jeden zo sobov sa tak rozbl\xE1znil, \u017Ee n\xE1m sko\u010Dil do z\xE1beru na poh\u013Eadnicu! O rok budeme ma\u0165 s fotkou viac \u0161\u0165astia!"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "Mesto {city} sa len tak radostne mihlo! Soby leteli plnou r\xFDchlos\u0165ou, aby v\u0161etky dar\u010Deky dorazili na\u010Das, a tak som nemal ani chv\xED\u013Eku posla\u0165 poh\u013Eadnicu. Na bud\xFAci rok si odklad\xE1m \u0161peci\xE1lnu zn\xE1mku!"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "Pre mesto {city} som mal na zozname to\u013Eko dar\u010Dekov, \u017Ee mi fo\u0165\xE1k zapadol a\u017E na sam\xE9 dno san\xED! Ka\u017Ed\xFD dar\u010Dek dorazil v poriadku a o rok si fo\u0165\xE1k nech\xE1m rovno vo vrecku kab\xE1ta!"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Na\u0161a prv\xE1 no\u010Dn\xE1 zast\xE1vka v zasne\u017Eenej Provideniji! Cez z\xE1liv Emma Bay prebehol sob, zatia\u013E \u010Do sa svetl\xE1 pr\xEDstavu odr\xE1\u017Eali od \u013Eadu."
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Aj po\u010Das mrazivej zimnej noci \u017Eiaria pestro poma\u013Eovan\xE9 domy v\xA0Anadyre sviato\u010Dnou n\xE1ladou. Dasher a\xA0Dancer u\u017E naberaj\xFA tempo."
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xFD majest\xE1tny v\xFDh\u013Ead na Ava\u010Dsk\xFD z\xE1liv! Pod prikr\xFDvkou trblietav\xFDch hviezd sme sa k\u013Azali okolo zasne\u017Een\xFDch sopiek Kam\u010Datky."
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Yokwe z\xA0atolu Majuro! Let\xEDme pozd\u013A\u017E p\xE1su svetiel vin\xFAceho sa \xFAzkym koralov\xFDm atolom medzi pokojnou lag\xFAnou a\xA0\u0161\xEDrym Tich\xFDm oce\xE1nom."
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mauri z\xA0Tarawy! Palmov\xE9 listy \u0161u\u0161tia v\xA0teplom rovn\xEDkovom v\xE1nku, zatia\u013E \u010Do soby ved\xFA sane ponad jasn\xE9 koralov\xE9 \xFAtesy."
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa z\xA0mal\xE9ho Funafuti! Lag\xFAna je dnes v\xA0noci tak\xE1 pokojn\xE1, \u017Ee hviezdy na oblohe vyzeraj\xFA, akoby sa vzn\xE1\u0161ali priamo na vode."
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u0101l\u014D ni z\xA0mali\u010Dk\xE9ho atolu Atafu! Tento koralov\xFD prstenec kokosov\xFDch paliem obklopuje najpokojnej\u0161iu lag\xFAnu v\xA0Tokelau \u2014 soby obleteli cel\xFA dedinu jedn\xFDm rezk\xFDm obl\xFAkom."
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa z Apie! Ke\u010F sme kr\xFA\u017Eili nad vrchom Vaea a\xA0pr\xEDstavom, priv\xEDtal n\xE1s tepl\xFD tropick\xFD vzduch a\xA0sl\xE1vnostn\xE9 ostrovn\xE9 piesne."
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bula zo Suvy! Ke\u010F sme po celom ostrove doru\u010Dovali dar\u010Deky, svie\u017Ee zelen\xE9 kopce a\xA0svetl\xE1 pr\xEDstavu na Fid\u017Ei p\xF4sobili priam magicky."
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kia ora z T\u0101maki Makaurau! Viedli sme sane okolo vysokej mestskej ve\u017Ee rozsvietenej na\u010Derveno a nazeleno, trblietavej panor\xE1my aj ru\u0161n\xE9ho pr\xEDstavu Waitemat\u0101 s jachtami zakotven\xFDmi v z\xE1live."
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Dnes ve\u010Der vo Wellingtone ani nef\xFAka! Soby sa pretekali s\xA0malou \u010Dervenou lanovkou a\u017E hore na zelen\xE9 kopce nad pr\xEDstavom. Vyhrali sme iba o\xA0chlp!"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Do Christchurchu dorazilo leto! Pod sa\u0148ami po moste cez rieku Avon prech\xE1dzala star\xE1 elektri\u010Dka, k\xFDm pozd\u013A\u017E brehu sa k\xFDvali v\u0155by."
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "C\xEDtim sa tu \xFAplne ako doma v\xA0Antarkt\xEDde! Na stanici McMurdo sme vylo\u017Eili vo\u0148av\xE9 sviato\u010Dn\xE9 dobroty, zatia\u013E \u010Do soby s\xA0\xFA\u017Easom h\u013Eadeli na obrovsk\xE9 \u013Eadovce."
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\xA0Queenstowne teda je na \u010Do pozera\u0165! Zubat\xE9 vrcholy pohoria Remarkables sa odr\xE1\u017Eali na hladine jazera Wakatipu. Skoro som zastavil sane, len aby som sa na t\xFA kr\xE1su vynad\xEDval."
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir z Noum\xE9y! N\xE1mestie Place des Cocotiers sa trblietalo pod kokosov\xFDmi palmami, svetielka \u017Eiarili okolo star\xE9ho hudobn\xE9ho alt\xE1nku a na n\xE1mest\xED st\xE1l obrovsk\xFD viano\u010Dn\xFD strom\u010Dek!"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pokojn\xE1 tropick\xE1 zast\xE1vka v\xA0Gizo. Leteli sme ponad dom\u010Deky na koloch v\xA0lag\xFAne, za ktor\xFDmi sa do v\xFD\u0161ky vyp\xEDnal mohutn\xFD sope\u010Dn\xFD ku\u017Ee\u013E Kolombangara."
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pr\xE1ve let\xEDme nad zasne\u017Een\xFDm ostrovom Sachalin. Na okraji Ju\u017Eno-Sachalinska sa nad mestsk\xFDmi \u0161tvr\u0165ami vysoko na horu \u0161plhali ly\u017Eiarske lanovky. Vyzer\xE1 to na skvel\xFA s\xE1nkova\u010Dku!"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Svie\u017Ei morsk\xFD vzduch vo Vladivostoku! Mal\xFD biely Tokarevsk\xFD maj\xE1k svietil na konci zasne\u017Een\xE9ho v\xFDbe\u017Eku, zatia\u013E \u010Do vzdialen\xE9 ve\u017Ee Rusk\xE9ho mosta blikali \u010Faleko za prielivom."
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa zo subtropick\xE9ho ostrova \u010Ci\u010Did\u017Eima! Comet zbadal p\xE1r vr\xE1skavcov dlhoplutv\xFDch, ktor\xE9 sa vyn\xE1rali v\xA0z\xE1toke Futami pod drevenou vyhliadkou na vrchole kopca."
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE5fa Adai z\xA0Hag\xE5t\xF1e. Na Guame je tak teplo, \u017Ee som si takmer vyzliekol rukavice. Dole pri palm\xE1ch sme si v\u0161imli starobyl\xE9 \u010Damorsk\xE9 kamene latte, ktor\xE9 v\xA0noci svietili."
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zam\xE1vali sme na pozdrav mestu Port Moresby. Budova parlamentu obklopen\xE1 vysok\xFDmi palmami vo Waigani s\xA0roz\u013Eahlou strechou vyzerala na no\u010Dnej oblohe ve\u013Ekolepo."
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pozdravujeme z\xA0tropick\xE9ho Cairns. E\u0161te aj o\xA0polnoci sa tepl\xFD morsk\xFD v\xE1nok jemne pohr\xE1val s\xA0listami kokosov\xFDch paliem pozd\u013A\u017E n\xE1bre\u017Enej promen\xE1dy, zatia\u013E \u010Do sa nad tich\xFDm z\xE1livom trblietali hviezdy. Tu rukavice nepotrebujete!"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pr\xEDjemn\xFD letn\xFD v\xE1nok v\xA0Townsville. Preleteli sme priamo popri mohutn\xFDch ru\u017Eovkast\xFDch str\xE1\u0148ach Castle Hill nad promen\xE1dou The Strand a\xA0trblietaj\xFAcou sa mar\xEDnou dole."
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pozdrav z hviezdneho pobre\u017Eia Mackay! Dole na tichej pieso\u010Dnatej pl\xE1\u017Ei pri skalnatom v\xFDbe\u017Eku vysko\u010Dila mal\xE1 skupinka keng\xFAr, aby sa pozrela, ako let\xEDme okolo!"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pozdravujeme z\xA0hviezdnej oblohy Brisbane. Oce\u013Eov\xE9 nosn\xEDky mosta Story Bridge nad riekou \u017Eiarili vo sviato\u010Dn\xFDch farb\xE1ch, ke\u010F sme leteli ponad Kangaroo Point."
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day zo slne\u010Dn\xE9ho \u2013 teda hviezdneho \u2013 Sydney! Soby sa pretekali s trajektom priamo pod ve\u013Ek\xFDm mostom Harbour Bridge, zatia\u013E \u010Do tie sl\xE1vne biele stre\u0161n\xE9 plachty roz\u017Eiarili z\xE1liv. Rozhodne lep\u0161ie ne\u017E snehov\xE9 z\xE1veje!"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Plavba pozd\u013A\u017E pobre\u017Eia Illawarra do Wollongongu! Ni\u010D sa nevyrovn\xE1 mostu Sea Cliff Bridge, ktor\xFD sa tiahne pozd\u013A\u017E strm\xE9ho \xFAtesu priamo nad vlnami oce\xE1nu."
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Canberra dnes ve\u010Der \u017Eiari! N\xEDzko sme preleteli nad jazerom Burley Griffin, k\xFDm sa hrejiv\xE9 svetl\xE1 na brehu a\xA0\u017Eiariaca font\xE1na odr\xE1\u017Eali na pokojnej letnej hladine."
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Fujazdenie popri rieke Yarra v\xA0Melbourne. Zelen\xE1 historick\xE1 elektri\u010Dka hrkoce po moste Princes Bridge zo stanice Flinders Street Station smerom k\xA0\u017Eiariacej ve\u017Ei umeleck\xE9ho centra Arts Centre."
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vyr\xE1\u017Eame do \xFAtuln\xE9ho Hobartu v\xA0Tasm\xE1nii! Sklady z\xA0pieskovca na n\xE1mest\xED Salamanca Place a\xA0plachetnice v\xA0pr\xEDstave sa v teplom svetle leskli pod \xFAtesmi hory Mount Wellington."
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adelaide vyzer\xE1 skuto\u010Dne sviato\u010Dne! Dole na n\xE1mest\xED Victoria Square sa priamo ved\u013Ea historickej po\u0161tovej ve\u017Ee s\xA0hodinami ligotal obrovsk\xFD ozdoben\xFD strom."
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vonku pod hviezdami osvetlen\xFDm Outbackom v\xA0Alice Springs! Sledovali sme koryto suchej, pieso\u010Dnatej rieky Todd priamo pomedzi \u010Derven\xE9 skaln\xE9 steny Heavitree Gap. Na oblohe nie je ani mr\xE1\u010Dik."
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nad pr\xEDstavom Darwin Harbour f\xFAkal tepl\xFD vietor z Top Endu! Po\u010Das tejto pr\xEDjemnej noci v\xA0Severnom terit\xF3riu sa v\xFDletn\xE9 lode v\xA0pr\xEDstave pohojd\xE1vali ved\u013Ea \u017Eiariacich pr\xEDstre\u0161kov pr\xEDstaviska Stokes Hill Wharf."
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat malam z\xA0ostrova korenia Ambon! Jasno\u010Derven\xE9 ve\u017Ee mosta Merah Putih sa t\xFD\u010Dili nad z\xE1livom Ambon priamo nad dreven\xFDmi kanoe s\xA0bo\u010Dn\xFDmi plav\xE1kmi."
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3081\u3093\u305D\u30FC\u308C z\xA0mesta Naha na Okinawe. \u010Cerven\xFD hrad \u0160uri sa t\xFD\u010Di vysoko na zakriven\xFDch kamenn\xFDch hradb\xE1ch a\xA0pon\xFAka v\xFDh\u013Ead na tropick\xE9 palmy a\xA0priezra\u010Dn\xE9 vody ostrova. Tu je teda ove\u013Ea pr\xEDjemnej\u0161ie ne\u017E na severnom p\xF3le!"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "To je ale ru\u0161n\xE1 noc vo Fukuoke! Panor\xE1mu \u0161tvrte Nakasu roz\u017Eiarili jasn\xE9 ne\xF3nov\xE9 svetl\xE1 priamo za radmi l\xE1kav\xFDch st\xE1nkov s\xA0rezancami yatai, ktor\xE9 lemovali brehy rieky Naka. Zhora to vo\u0148alo l\xE1kavo."
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo z\xA0Busanu! Obrovsk\xFD dvojposchodov\xFD most Gwangan n\xE1m osvet\u013Eoval cel\xFD z\xE1liv, od pl\xE1\u017Ee Gwangalli a\u017E po ve\u017Ee Marine City."
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xFD pokojn\xFD poh\u013Ead na zasne\u017Een\xE9 Kj\xF3to! Z\xA0tich\xFDch dreven\xFDch striech a\xA0\u017Eiariacich z\xE1hrad s\xA0jazierkami pod nami d\xFDchal pokoj, ktor\xFD umoc\u0148ovalo hrejiv\xE9 svetlo lamp\xE1\u0161ov a\xA0popra\u0161ok \u010Derstv\xE9ho snehu \u2013 skoro som dostal chu\u0165 zastavi\u0165 sa na \u0161\xE1lku tepl\xE9ho \u010Daju."
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDAchvatn\xE1 zimn\xE1 noc nad horou Fud\u017Ei. Jej zasne\u017Een\xFD vrchol sa zrkadl\xED ako obr\xE1ten\xE1 Fud\u017Ei v\xA0pokojn\xFDch vod\xE1ch jazera Kawaguchiko ved\u013Ea \xFAtuln\xFDch hostincov na brehu jazera."
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Let nad n\xE1bre\u017E\xEDm Minato Mirai v\xA0Jokohame. Obrovsk\xE9 rusk\xE9 koleso, n\xE1kupn\xE9 a\xA0spolo\u010Densk\xE9 centrum Red Brick Warehouse a\xA0hotel v\xA0tvare plachty osvet\u013Euj\xFA zimn\xFD z\xE1liv."
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa z Tokia! T\xE1 vysok\xE1 oran\u017Eovo-\u010Derven\xE1 ve\u017Ea roz\u017Eiarila cel\xFA panor\xE1mu ako obrovsk\xE1 sviato\u010Dn\xE1 svie\u010Dka priamo nad stromami v parku. S\xFA tu mili\xF3ny striech \u2013 e\u0161te\u017Ee s\xFA soby tak\xE9 r\xFDchle!"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Trblietav\xE1 noc nad Sendai, Mestom stromov! Stovky rozsvieten\xFDch stromov zelkovy pozd\u013A\u017E zasne\u017Eenej triedy Jozenji-dori roz\u017Eiarili cel\xFA zimn\xFA oblohu priamo pod na\u0161imi sa\u0148ami!"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Po\u010Dkajte, k\xFDm odtia\u013Eto uvid\xEDte Hakodate! Pod sa\u0148ami n\xE1m \u017Eiari zasne\u017Een\xE1 pevnos\u0165 Gorj\xF3kaku ako obrovsk\xE1 zlat\xE1 hviezda priamo pod horou Hakodate. Tu sa mus\xEDm isto-iste zastavi\u0165!"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo zo zasne\u017Een\xE9ho Soulu! Preleteli sme popri \u017Eiariacej vyhliadkovej ve\u017Ei na kopci a\xA0leteli sme popri m\xFAroch starej kamennej pevnosti, ktor\xE1 sa vysoko nad mestom k\u013Eukat\xED po hore Namsan plnej borov\xEDc."
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Svie\u017Ea mraziv\xE1 noc, ke\u010F sme sa vzn\xE1\u0161ali nad Pchjongjangom. Pozd\u013A\u017E \u013Eadovej rieky Taedong sa v\xA0zimnom snehu ticho t\xFD\u010Dili zakriven\xE9 strechy historickej br\xE1ny Taedong a\xA0lampy mosta Okryu."
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Brrr, dokonca aj soby c\xEDtili v\xA0Jakutsku sib\xEDrsky mr\xE1z m\xEDnus \u0161tyridsa\u0165 stup\u0148ov! Zasne\u017Een\xE9 stromy, dreven\xE1 ve\u017Ea Star\xE9ho mesta a\xA0jasne osvetlen\xE1 telev\xEDzna ve\u017Ea sa trblietali nad zasne\u017Een\xFDmi mestsk\xFDmi blokmi."
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xE1 \xFAtuln\xE1 zimn\xE1 noc v\xA0Irkutsku! \u010Cipkovan\xE9 biele dreven\xE9 okenice na historick\xFDch zruboch v\xA0\u0161tvrti 130.\xA0kvartal hrejivo \u017Eiarili do zasne\u017Eenej uli\u010Dky osvetlenej lamp\xE1\u0161mi."
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\xA0Ch\xF6ch chote duje mraziv\xFD sever\xE1k! Preleteli sme okolo bielych okr\xFAhlych j\xFArt a\xA0M\xFAzea Vn\xFAtorn\xE9ho Mongolska v\xA0tvare kr\xEDdla pod zasne\u017Een\xFDmi \u0161t\xEDtmi h\xF4r a\xA0v\xA0duchu sme si priali, aby sme mali \u010Das na hor\xFAci mlie\u010Dny \u010Daj a\xA0\u0161aomaj."
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ni hao z\xA0Pekingu! Kr\xFA\u017Eili sme okolo okr\xFAhlej modrej strechy Olt\xE1ru nebies, ktor\xFD sa t\xFD\u010Di na zasne\u017Een\xFDch bielych mramorov\xFDch teras\xE1ch. Po\u010Das zimn\xE9ho ve\u010Dera ide o\xA0naozaj impozantn\xFD poh\u013Ead."
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u010Cerven\xE9 papierov\xE9 lampi\xF3ny v\u0161ade v\xA0starovekom meste Xi'an! Leteli sme pozd\u013A\u017E obrovsk\xE9ho kamenn\xE9ho mestsk\xE9ho m\xFAru k\xA0Zvonici. Z\xA0v\xFD\u0161ky je nepriehliadnute\u013En\xE1!"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xE9 oslniv\xE9 horsk\xE9 mesto v\xA0\u010Cchung-\u010Dchingu! Ke\u010F sme leteli okolo, videli sme, ako sa ved\u013Ea \u010Derven\xE9ho mosta \u010Cchiensimen vyn\xEDmaj\xFA stup\u0148ovit\xE9 dreven\xE9 domy na koloch v\xA0jaskyni Chung-ja, ktor\xE9 s\xFA postaven\xE9 priamo v\xA0strmom \xFAtese pozd\u013A\u017E rieky \u0164ia Ling."
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Plachtenie vysoko nad riekou Chuang-pchu v\xA0\u0160anghaji. Na hladine rieky sa odr\xE1\u017Eali historick\xE9 kamenn\xE9 fas\xE1dy n\xE1bre\u017Eia Bund a\xA0futuristick\xE9 ve\u017Ee \u0161tvrte Pudong."
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Let nad riekou Siang v\xA0meste \u010Cchang-\u0161a po\u010Das svie\u017Eej zimnej noci. Ni\u017E\u0161ie sa pod sl\xE1vnostn\xFDm oh\u0148ostrojom a\xA0horou J\xFCe-lu rozprestiera v\xA0zlatistom osvetlen\xED pavil\xF3n Tu Fu a\xA0pavil\xF3n Wang-\u0165iang na ostrove Orange Isle."
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sing Daan Faai Lok z\xA0Kowloonu! Tradi\u010Dn\xE1 d\u017Eunka s\xA0\u010Derven\xFDmi plachtami sa ladne k\u013Azala po pr\xEDstave Victoria Harbour priamo popri historickej tehlovej ve\u017Ei s\xA0hodinami na n\xE1bre\u017E\xED."
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Srde\u010Dn\xE9 pozdravy z\xA0Tchaj-peja! Pri v\xFDstupe nad bujn\xE9 stromov\xE9 paprade na Slonej hore sme obdivovali \u017Eiariace bambusov\xE9 poschodia mrakodrapu Tchaj-pej\xA0101 t\xFD\u010Diaceho sa nad mestom."
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pr\xEDjemn\xFD chladn\xFD horsk\xFD vzduch v\xA0Baguio. Borovice okolo lag\xFAny v\xA0parku Burnham s\xFA cel\xE9 ove\u0161an\xE9 sviato\u010Dn\xFDmi svetielkami a\xA0soby s\xA0\xFAdivom h\u013Eadia na mal\xE9 labutie \u010Dlny."
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maligayang Pasko z\xA0Manily! Ve\u013Ek\xE9 lamp\xE1\u0161e v\xA0tvare hviezd n\xE1m osvet\u013Eovali cestu nad \u0161tvr\u0165ou Intramuros, zatia\u013E \u010Do po dla\u017Eobn\xFDch kock\xE1ch uh\xE1\u0148al svetl\xFD jeepney."
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maayong Pasko z\xA0Cebu! Videli sme lampi\xF3ny v\xA0tvare hviezd visiace na obrovsk\xFDch ak\xE1ci\xE1ch na n\xE1mest\xED Plaza Independencia hne\u010F ved\u013Ea starej pevnosti Fort San Pedro."
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Dnes ve\u010Der je v\xA0okol\xED mesta Muara v\xA0Bruneji pr\xEDjemne teplo. Preleteli sme ponad obrovsk\xFD most sult\xE1na Hajiho Omara Aliho Saifuddiena, ktor\xFD sa tiahne ponad Brunejsk\xFD z\xE1liv. Sobom sa ve\u013Emi p\xE1\u010Dilo preletie\u0165 sa popri svetielkach na moste."
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat Hari Natal z\xA0Bali! Tepl\xE9 kamenn\xE9 lamp\xE1\u0161e osvet\u013Euj\xFA vyrez\xE1van\xFA br\xE1nu Candi Bentar, ktor\xE1 r\xE1muje pokojn\xFD vrchol hory Agung pod hviezdnou ostrovnou oblohou."
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "N\xE1dhern\xFD poh\u013Ead na z\xE1liv Roebuck Bay v\xA0meste Broome. Schodisko na Mesiac sa trblietalo ako zlat\xFD rebr\xEDk na hladine ved\u013Ea \u010Derven\xFDch \xFAtesov a\xA0lod\xED lovcov per\xE1l."
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kr\xE1sny letn\xFD ve\u010Der v\xA0Perthe! Preleteli sme okolo zakriven\xFDch bielych obl\xFAkov mosta Elizabeth Quay Bridge priamo pred jasnou panor\xE1mou centra mesta."
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Samozrejme, \u017Ee sme museli nav\u0161t\xEDvi\u0165 aj Viano\u010Dn\xFD ostrov. Jasno\u010Derven\xE9 kraby sa pon\xE1h\u013Eali po chodn\xEDku osvetlenom lamp\xE1\u0161mi nad z\xE1tokou Flying Fish Cove."
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ru\u0161n\xFD ve\u010Der v\xA0Jakarte. Nad \u017Eiariacimi font\xE1nami na N\xE1mest\xED nez\xE1vislosti sa v\xA0teplom tropickom no\u010Dnom vzduchu trblietala panor\xE1ma cel\xE9ho mesta. E\u0161te\u017Ee soby maj\xFA radi v\xE1nok!"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Srde\u010Dn\xE9 pozdravy od \u0161irokej rieky Musi v Palembangu! \u017Diariace lamp\xE1\u0161e osvet\u013Eovali tradi\u010Dn\xE9 dreven\xE9 rie\u010Dne \u010Dlny a star\xE9 biele hradby pozd\u013A\u017E brehu. Soby nevedeli odtrhn\xFA\u0165 o\u010Di od vlniek!"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xE1 tepl\xE1 tropick\xE1 zast\xE1vka v Singapure! Soby nevedeli odtrhn\xFA\u0165 o\u010Di od obrovsk\xFDch ve\u017E\xED s lo\u010Fou na vrchole a \u017Eiariacich ve\u017E\xED v tvare stromov pri z\xE1live. Skoro som zabudol, \u017Ee doma je zima!"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kr\xE1sne sviatky z Kuala Lumpuru! Ak\xE1 panor\xE1ma \u2013 sl\xE1vne dvoji\u010Dky, vyhliadkov\xE1 ve\u017Ea na kopci aj \u0161t\xEDhla supervysok\xE1 ve\u017Ea sa t\xFD\u010Dili nad zelen\xFDmi mestsk\xFDmi parkami."
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee z\xA0Bangkoku! Preleteli sme nad \u017Eiariacou riekou Chao Phraya priamo okolo starobylej bielej pevnosti Phra Sumen, zatia\u013E \u010Do pod nami sa svi\u017Ene plavili rie\u010Dne \u010Dlny osvetlen\xE9 lampi\xF3nmi."
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Tepl\xE1 tropick\xE1 noc v\xA0Siem Reape! Preleteli sme priamo nad piatimi kamenn\xFDmi ve\u017Eami Angkor Vatu a\xA0videli sme ich odraz v\xA0pokojnej priekope pod nimi. To je poh\u013Ead!"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Lampi\xF3ny v\u0161ade v\xA0srdci Hanoja! Preleteli sme ponad \u010Derven\xFD dreven\xFD most The Huc na jazere Hoan Kiem a\xA0potom sme sa presunuli ponad \u017Elt\xE9 obchod\xEDky a\xA0\u0161kridlov\xE9 strechy Star\xE9ho mesta."
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pozdravujeme z\xA0Kchun-mingu, mesta ve\u010Dnej jari! Aj v\xA0decembri je tu dole pr\xEDjemne teplo, k\xFDm prelietame ponad vyrez\xE1van\xE9 br\xE1ny Zlat\xE9ho ko\u0148a a\xA0Nefritov\xE9ho koh\xFAta."
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vysoko v\xA0hviezdnych Himal\xE1jach nad Lhasou! \u0160ikm\xE9 biele a\xA0\u010Derven\xE9 steny pal\xE1ca Potala sa t\xFD\u010Dili nad zasne\u017Een\xFDm n\xE1mest\xEDm Potala a\xA0horsk\xFDmi \u0161t\xEDtmi v\xA0dia\u013Eke."
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Svie\u017Ea zimn\xE1 noc v\xA0Urum\u010Di! Zo zasne\u017Een\xE9ho \xFAtesu Red Hill hrejivo \u017Eiarila star\xE1 tehlov\xE1 pagoda nad iskriv\xFDmi svetlami mesta a\xA0za nami sa t\xFD\u010Dili biele hory \u0164an\u0161an."
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salem z\xA0Astany! Zlat\xE1 gu\u013Ea na vrchole bielej ve\u017Ee Baiterek a\xA0roz\u013Eahl\xFD stan Khan Shatyr sa dnes ve\u010Der trblietaj\xFA nad zamrznutou riekou I\u0161im!"
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom zo Samarkandu! Tyrkysov\xE9 mozaikov\xE9 kupoly a\xA0vysok\xE9 obl\xFAky zdoben\xE9 kachli\u010Dkami na n\xE1mest\xED Registan sa trblietali ako drahokamy pozd\u013A\u017E starej Hodv\xE1bnej cesty. Dokonca aj soby na chv\xED\u013Eu zastali, aby si ten poh\u013Ead vychutnali!"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom z\xA0Du\u0161anbe! Preleteli sme okolo ve\u013Ekej st\u013Apovej rotundy pal\xE1ca Navruz a\xA0\u0161irokej rebrovanej tyrkysovej kupoly, ktor\xE1 sa leskne ved\u013Ea alt\xE1nkov pri jazere a\xA0zasne\u017Een\xFDch kopcov Hissar."
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaste zo strechy sveta! Dokonca aj Prancer musel vyletie\u0165 mimoriadne vysoko, aby preletel ponad zasne\u017Een\xFD Mount Everest nad mal\xFDmi \u017Elt\xFDmi expedi\u010Dn\xFDmi stanmi v\xA0z\xE1kladnom t\xE1bore."
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar z\xA0Kalkaty! Pod nami sa roz\u017Eiaril mohutn\xFD oce\u013Eov\xFD Howrah Bridge, k\xFDm sme ponad rieku Hooghly leteli okolo Prinsep Ghat a\xA0dreven\xFDch rie\u010Dnych \u010Dlnov."
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar a\xA0salam z\xA0Dh\xE1ky! Zam\xE1vali sme osvetlen\xE9mu kolesov\xE9mu parn\xEDku na rieke Buriganga priamo pred pal\xE1com Ahsan Manzil s\xA0ru\u017Eovou kupolou."
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee z\xA0mesta Chiang Mai! Papierov\xE9 lampi\xF3ny \u0161\u0165astia st\xFApali k\xA0severn\xFDm kopcom a\xA0mal\xE9 lotosov\xE9 svie\u010Dky pl\xE1vali okolo tehlovej br\xE1ny Tha Phae."
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mingalaba z\xA0Rang\xFAnu! Na jazere Kandawgyi som si v\u0161imol zlat\xFA kr\xE1\u013Eovsk\xFA lo\u010F Karaweik Hall, zatia\u013E \u010Do tepl\xE9 lamp\xE1\u0161e lemovali dreven\xFA promen\xE1du pod n\xEDm."
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Tepl\xFD morsk\xFD v\xE1nok na Maldiv\xE1ch! Z\u013Eahka sme sa vzn\xE1\u0161ali nad vodn\xFDmi vilami so slamen\xFDmi strechami pozd\u013A\u017E dreven\xE9ho m\xF3la, k\xFDm pod nami sa ticho kol\xEDsala lo\u010Fka dhoni. Skoro sme zabudli, \u017Ee je december."
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ayubowan z\xA0Galle! Biely maj\xE1k na vrchole star\xFDch kamenn\xFDch hradieb pevnosti Galle viedol na\u0161e sane priamo pozd\u013A\u017E tepl\xFDch terakotov\xFDch striech na pobre\u017E\xED."
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaskar z\xA0tepl\xE9ho Bombaja! Preleteli sme okolo ve\u013Ek\xE9ho kamenn\xE9ho obl\xFAka Br\xE1ny Indie, k\xFDm z\xE1liv vyp\u013A\u0148ali plachtiace sa \u010Dlny. Skoro som vymenil svoj hrub\xFD \u010Derven\xFD kab\xE1t za letn\xFA ko\u0161e\u013Eu."
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xFD \xFAchvatn\xFD poh\u013Ead v\xA0Agre! Slonovinovo-biele mramorov\xE9 kupoly T\xE1d\u017E Mahalu jemne \u017Eiaria pod hviezdami a odr\xE1\u017Eaj\xFA sa v tichom baz\xE9ne lemovanom cyprusmi!"
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ve\u010Dern\xFD pozdrav z\xA0Na\xED Dill\xED! Sledovali sme stromami lemovan\xFA cestu Kartavya Path priamo od kamenn\xE9ho obl\xFAka Br\xE1ny Indie k\xA0ve\u013Ekej kupole prezidentsk\xE9ho pal\xE1ca Rashtrapati Bhavan."
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\xA0chladn\xFDch kopcoch Mussoorie. \xDAtuln\xE9 dom\u010Deky na \xFAbo\u010D\xED a\xA0lanovka sa nach\xE1dzali priamo pod zasne\u017Een\xFDmi Garhwalsk\xFDmi Himal\xE1jami. Pripom\xEDna mi to na\u0161u dedinu na severe."
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab z\xA0Kar\xE1\u010Di! Tepl\xE9 z\xE1hradn\xE9 lamp\xE1\u0161e osvet\u013Euj\xFA ru\u017Eov\xE9 a\xA0\u017Elt\xE9 kamenn\xE9 kupoly pal\xE1ca Mohatta uprostred chodn\xEDkov lemovan\xFDch palmami a\xA0tich\xFDch tr\xE1vnikov v\xA0Cliftone."
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab z\xA0Islamab\xE1du! Pod zelen\xFDmi kopcami Margalla sa t\xFD\u010Di Pakistansk\xFD pam\xE4tn\xEDk s\xA0rozkvitnut\xFDmi \u017Eulov\xFDmi okvetn\xFDmi l\xEDstkami, ktor\xFD sa vyp\xEDna nad pokojn\xFDm jazerom Rawal."
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Popri prastar\xFDch stop\xE1ch dinosaurov a\xA0legend\xE1rnom kraji kon\xED rovno do A\u0161chabadu! Leteli sme ponad bulv\xE1ry z\xA0bieleho mramoru, zlat\xE9 font\xE1ny a\xA0rusk\xE9 koleso\xA0v\xA0tvare hviezdy pri pohor\xED Kopet Dag."
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gamarjoba z\xA0Tbilisi! Vyrez\xE1van\xE9 dreven\xE9 balk\xF3ny na \xFAtesoch, tepl\xE9 tehlov\xE9 kupoly s\xEDrnych k\xFApe\u013Eov a\xA0\u017Eiariaci Most mieru vyzeraj\xFA pozd\u013A\u017E rieky Mtkvari naozaj \u010Darovne!"
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vetern\xE1 noc pri Kaspickom mori v Baku! Preleteli sme pozd\u013A\u017E lamp\xE1\u0161mi osvetlen\xE9ho Bakusk\xE9ho bulv\xE1ru okolo starej kamennej Diev\u010Denskej ve\u017Ee a ohnivo \u017Eiariacich Ohniv\xFDch ve\u017E\xED nad z\xE1livom. Dr\u017E si klob\xFAk!"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Barev z\xA0Jerevanu! Tepl\xE9 sviato\u010Dn\xE9 svetl\xE1 roz\u017Eiarili sl\xE1vne terasy a\xA0obl\xFAky mesta z\xA0ru\u017Eov\xE9ho kame\u0148a, zatia\u013E \u010Do na svie\u017Eej no\u010Dnej oblohe nad nami dohliadal zasne\u017Een\xFD Ararat."
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salam z\xA0Teher\xE1nu! Pod zasne\u017Een\xFDmi vrcholkami pohoria Alborz sa v\xA0zimnej panor\xE1me vyn\xEDma roz\u013Eahl\xFD biely obl\xFAk ve\u017Ee Azadi, vysok\xE1 ve\u017Ea Milad a\xA0osvetlen\xFD most Tabiat Park Bridge na kopci."
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba z Kuvajtu! Preleteli sme okolo trblietav\xFDch g\xFA\u013E Kuvajtsk\xFDch ve\u017E\xED s modr\xFDm obkladom a zam\xE1vali tradi\u010Dnej drevenej plachetnici dau k\u013Azaj\xFAcej sa popri palmovom n\xE1bre\u017E\xED!"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vetern\xE1 noc nad Dauhou! Tradi\u010Dn\xE9 dreven\xE9 plachetnice dau pl\xE1vali okolo stup\u0148ovit\xFDch v\xE1pencov\xFDch m\xFArov n\xE1bre\u017En\xE9ho m\xFAzea, zatia\u013E \u010Do \u017Eiariace ve\u017Ee \u0161tvrte West Bay rozjasnili z\xE1liv. Ani vlo\u010Dka na doh\u013Ead!"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Commen i\xA0le zo Saint-Denis! Pastelov\xE9 kreolsk\xE9 verandy pozd\u013A\u017E palmov\xE9ho n\xE1bre\u017Eia Barachois hrejivo \u017Eiarili pod strm\xFDmi sope\u010Dn\xFDmi \xFAtesmi La Montagne pri Indickom oce\xE1ne."
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pozdravujeme zo subantarktick\xFDch Ostrovov princa Eduarda! Jasnooran\u017Eov\xE9 v\xFDskumn\xEDcke chatky prepojen\xE9 dreven\xFDmi most\xEDkmi boli tepl\xE9 a\xA0\xFAtuln\xE9 a\xA0st\xE1li pod zasne\u017Een\xFDm vrcholom Mascarin Peak."
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salama z\xA0mesta Taolagnaro! Vej\xE1rovit\xE9 palmy cestovate\u013Eov a\xA0biely maj\xE1k na myse ohrani\u010Duj\xFA dreven\xE9 kanoe pirogy pod zelen\xFDm vrchom Pic Saint Louis."
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Manahoana z\xA0Antananariva! Vysoko na hrebeni sa t\xFD\u010Di kamenn\xFD pal\xE1c Rova so \u0161tyrmi ve\u017Eami, z\xA0ktor\xE9ho je v\xFDh\u013Ead na kask\xE1dovit\xE9 tehlov\xE9 domy na svahu a\xA0stromy \u017Eakarandy pri jazere Anosy."
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo zo Zanzibaru! Preleteli sme ponad dreven\xE9 plachetnice dhowov, priamo okolo \u0161irok\xFDch ver\xE1nd Domu z\xE1zrakov a\xA0starej pevnosti z\xA0koralov\xE9ho kame\u0148a v\xA0Stone Towne."
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo z\xA0Nairobi! V\xA0savane Nairobsk\xE9ho n\xE1rodn\xE9ho parku sa pod ak\xE1ciami zastavili dve \u017Eirafy. Za nimi sa t\xFD\u010Di terakotov\xE1 ve\u017Ea KICC a\xA0silueta mesta."
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jasn\xE1 p\xFA\u0161tna obloha nad Bagdadom. Preleteli sme nad osvetlen\xFDmi tehlov\xFDmi obl\xFAkmi a\xA0vysokou hodinovou ve\u017Eou Al-Qishla s\xA0palmov\xFDmi z\xE1hradami a\xA0\u017Eiariacim mostom ponad rieku Tigris."
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zasne\u017Een\xE1 noc pri Done v\xA0Rostove nad Donom. Soby si \u0161li o\u010Di vyo\u010Di\u0165 nad bielou rie\u010Dnou stanicou v\xA0tvare lode hne\u010F ved\u013Ea vysok\xE9ho Voro\u0161ilovsk\xE9ho mosta."
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet zo zasne\u017Eenej Moskvy! Zlat\xE9 sviato\u010Dn\xE9 sveteln\xE9 obl\xFAky r\xE1movali \u017Eiariace st\u013Apy Ve\u013Ek\xE9ho divadla \u2013 takmer sme mohli po\u010Du\u0165, ako sa balet Lusk\xE1\u010Dik nesie zimnou nocou."
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet zo zasne\u017Een\xE9ho Petrohradu! Nad zamrznut\xFDm Gribojedovov\xFDm kan\xE1lom str\xE1\u017Eili \u0161tyri zlatokr\xEDdle gryfy Bankov\xE9ho mosta \u017Elt\xFA budovu Asigna\u010Dnej banky. Ich kr\xEDdla obdivovali dokonca aj soby!"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\u0161ade dobre, za pol\xE1rnym kruhom najlep\u0161ie! Nad zasne\u017Een\xFDm laponsk\xFDm lesom \u017Eiarila zelen\xE1 pol\xE1rna \u017Eiara a\xA0sob Dasher n\xE1s viedol popri strm\xFDch ku\u017Ee\u013Eovit\xFDch strech\xE1ch, \xFAtuln\xFDch zruboch a\xA0st\u013Apoch s\xA0lamp\xE1\u0161mi na n\xE1mest\xED v\xA0dedinke Rovaniemi."
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ju\u017En\xFD pr\xEDstav v\xA0Helsink\xE1ch d\xFDchal sviato\u010Dnou n\xE1ladou. \u017Diariv\xE9 st\xE1nky na Trhovom n\xE1mest\xED a\xA0ozdoben\xFD smrek sa ligotali ved\u013Ea osvetlen\xE9ho rusk\xE9ho kolesa a\xA0\u017Elt\xE9ho f\xEDnskeho \u013Eadoborca kotviaceho v\xA0zamrznutom z\xE1live."
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pr\xEDjemn\xE1 zimn\xE1 noc na zasne\u017Eenom n\xE1mest\xED Raekoja plats v\xA0meste Tartu. Lososovo ru\u017Eov\xE1 radnica a\xA0jej hodinov\xE1 ve\u017Ea hrejivo \u017Eiarili nad sl\xE1vnostn\xFDmi dreven\xFDmi trhov\xFDmi st\xE1nkami Star\xE9ho mesta a\xA0osvetlen\xFDm strom\u010Dekom."
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ziemassv\u0113tku z\xA0Rigy! Radni\u010Dn\xE9 n\xE1mestie vyzeralo ako z\xA0rozpr\xE1vkovej knihy. Stup\u0148ovit\xE9 terakotov\xE9 \u0161t\xEDty Domu \u010Ciernych hl\xE1v boli osvetlen\xE9 ved\u013Ea zasne\u017Een\xE9ho viano\u010Dn\xE9ho strom\u010Deka."
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Na s\xFAtoku riek Nemunas a\xA0Neris sa t\xFD\u010Di okr\xFAhla \u010Derven\xE1 tehlov\xE1 ve\u017Ea Kaunask\xE9ho hradu a\xA0zasne\u017Een\xE9 \u0161t\xEDty Star\xE9ho Mesta \u017Eiaria ako tepl\xE9 uhl\xEDky po\u010Das litovskej zimnej noci."
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vysoko nad zamrznutou riekou So\u017E sa t\xFD\u010Di zlat\xFD neoklasicistick\xFD pal\xE1c Rumjancevovcov a\xA0Paskevi\u010Dovcov. Jeho ve\u017Ea s\xA0hodinami sa jasne honos\xED nad zasne\u017Een\xFDmi terasami parku a\xA0obl\xFAkov\xFDm mostom cez rieku v\xA0Homele."
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zimn\xE9 pozdravy z\xA0Odesy! Ticho sme sa k\u013Azali ponad Divadeln\xE9 n\xE1mestie, zatia\u013E \u010Do \u010Derstv\xFD sneh pokr\xFDval obl\xFAky a\xA0zelen\xFA meden\xFA kupolu opery."
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salut zo zasne\u017Een\xE9ho mesta Klu\u017E! Ke\u010F sme leteli nad kopcom Cet\u0103\u021Buia, pevne som si utiahol \u0161\xE1l. Dole na n\xE1mest\xED Unirii mierila vysok\xE1 ve\u017Ea Kostola sv. Michala priamo na na\u0161e sane!"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ve\u013Ek\xE1 zimn\xE1 noc v\xA0Bukure\u0161ti! Obleteli sme obl\xFAk okolo kupoly a\xA0vysok\xFDch st\u013Apov Rumunsk\xE9ho at\xE9nia v\xA0jeho zasne\u017Eenej z\xE1hrade a\xA0potom sme sa vybrali priamo dolu ulicou Calea Victoriei."
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zasne\u017Een\xFD pozdrav zo Sofie! S\xA0mohutnou horou Vito\u0161a t\xFD\u010Diacou sa za mestom sme preleteli priamo popri N\xE1rodnom divadle Ivana Vazova a\xA0font\xE1ne v\xA0Mestskej z\xE1hrade."
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kalispera zo Sol\xFAna! Preleteli sme popri pr\xEDmorskej promen\xE1de okolo starej kamennej Bielej ve\u017Ee a\xA0v\xA0z\xE1live sme zbadali dreven\xFA lo\u010F zdoben\xFA sviato\u010Dn\xFDmi svetielkami. T\xFAto gr\xE9cku trad\xEDciu milujem!"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Merhaba z\xA0Istanbulu, kde sa stret\xE1vaj\xFA dva kontinenty! Preleteli sme nad Bosporom okolo ku\u017Ee\u013Eovit\xE9ho kamenn\xE9ho vrcholu Galatskej ve\u017Ee, Panenskej ve\u017Ee na ostrove, klasick\xE9ho zeleno-bieleho trajektu a\xA0osvetlen\xE9ho mosta."
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pre m\u0148a ve\u013Emi v\xFDnimo\u010Dn\xE1 zast\xE1vka v\xA0Demre, starovekej Myre. Pr\xE1ve tu sv\xE4t\xFD Mikul\xE1\u0161 polo\u017Eil z\xE1klady legendy o\xA0tajomnom obdar\xFAvan\xED. Na znak \xFActy som s\u0148al klob\xFAk pred starobyl\xFDm kamenn\xFDm divadlom a\xA0skaln\xFDmi hrobkami."
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zimn\xE9 \u010Daro ne\u010Faleko Bejr\xFAtu! Preleteli sme ponad zasne\u017Een\xE9 libanonsk\xE9 vrchy a\xA0Baalbek, kde sa nad husto zastavan\xFDmi zasne\u017Een\xFDmi strechami t\xFD\u010Dilo \u0161es\u0165 vysok\xFDch r\xEDmskych st\u013Apov a\xA0Bakchov chr\xE1m."
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba z\xA0Damasku! Z\xA0tradi\u010Dn\xE9ho pruhovan\xE9ho kamenn\xE9ho n\xE1dvoria ablaq s\xA0osemhrannou font\xE1nou sa \u0161\xEDrila v\xF4\u0148a pomaran\u010Dov a\xA0za n\xEDm sa t\xFD\u010Dila hora Qasioun posiata tis\xEDckami tepl\xFDch svetiel domov."
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pri poh\u013Eade cez \xFAdolie od bieleho kamenn\xE9ho mlyna Montefiore a\xA0dom\u010Dekov s\xA0\u010Derven\xFDmi strechami v\xA0\u0161tvrti Mi\u0161kenot \u0160a'ananim sa v\xA0noci jasne vyn\xEDmali starobyl\xE9 hradby zo zlat\xE9ho v\xE1penca a\xA0\u0161tvorcov\xE9 ve\u017Ee Citadely!"
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xFD poh\u013Ead na V\xFDchodn\xFD pr\xEDstav v Alexandrii! Zlat\xE9 kamenn\xE9 m\xFAry citadely Qaitbay \u017Eiarili na v\xFDbe\u017Eku za pohupuj\xFAcimi sa dreven\xFDmi ryb\xE1rskymi \u010Dlnmi."
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hukot Vikt\xF3riin\xFDch vodop\xE1dov sme po\u010Duli a\u017E vysoko na oblohe. Priamo nad hmlou Mosi-oa-Tunya sa hne\u010F ved\u013Ea osvetlen\xE9ho mosta Victoria Falls Bridge klenula \u017Eiariv\xE1 mesa\u010Dn\xE1 d\xFAha."
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawubona z\xA0Johannesburgu! Ulice v centre mesta lemovali letn\xE9 stromy so zelen\xFDmi listami, ke\u010F na\u0161e sane preleteli ponad dvojicu lanov\xFDch pilierov mosta Nelsona Mandelu a nad jasnou panor\xE1mou mesta."
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Howzit z\xA0Kapsk\xE9ho Mesta! Stolov\xE1 hora so svoj\xEDm ploch\xFDm vrcholom sa hrdo vyp\xEDnala pod letn\xFDmi hviezdami priamo za \u010Dervenou viktori\xE1nskou hodinovou ve\u017Eou, roz\u017Eiaren\xFDm rusk\xFDm kolesom a\xA0lo\u010Fami v\xA0ru\u0161nom pr\xEDstave."
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Tepl\xFD pobre\u017En\xFD vzduch v\xA0Luande! Z\xA0bielych hradieb pevnosti Fortaleza de S\xE3o Miguel sme sledovali, ako sa Avenida Marginal lemovan\xE1 palmami tiahne obl\xFAkom okolo cel\xE9ho Luandsk\xE9ho z\xE1livu."
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u1EB8 k\xFA \u1ECDd\xFAn z\xA0Lagosu! Vo vzduchu bolo c\xEDti\u0165 sviato\u010Dn\xFA atmosf\xE9ru, ke\u010F na\u0161e sane k\u013Azali po zlat\xFDch lan\xE1ch mosta Lekki-Ikoyi Link Bridge sp\xE1jaj\xFAceho Ikoyi a\xA0Lekki smerom k\xA0jasn\xE9mu horizontu ostrova Victoria."
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mas\xEDvna \u017Eulov\xE1 kupola Aso Rock sa t\xFD\u010Dila pod hviezdami, ke\u010F sme sa vzn\xE1\u0161ali nad elegantnou bielou mestskou br\xE1nou Abuja v\xA0tvare p\xEDsmena H\xA0a\xA0\u017Eiariacou font\xE1nou parku Millennium Park."
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Asslema z\xA0Tunisu! Vysoko v\xA0meste Sidi Bou Said sa nad Tunisk\xFDm z\xE1livom t\xFD\u010Dili biele domy s\xA0jasnomodr\xFDmi balk\xF3nmi. Ve\u013Emi sa mi p\xE1\u010Dia ich modr\xE9 dvere."
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mer\u0127ba z\xA0Goza! Preleteli sme ponad \u017Eiariv\xE9 medovozlat\xE9 hradby citadely na kopci a\xA0sledovali sme, ako sa terasovit\xE9 polia zva\u017Euj\xFA k\xA0Stredozemn\xE9mu moru."
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ciao z Palerma! Obleteli sme vysok\xE9 \xFAtesy Monte Pellegrino a zam\xE1vali pohupuj\xFAcim sa ryb\xE1rskym lo\u010Fk\xE1m v pr\xEDstave lemovanom palmami\u2014sobom sa tepl\xFD sic\xEDlsky morsk\xFD v\xE1nok ve\u013Emi p\xE1\u010Dil!"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "C\xEDtil som v\xF4\u0148u \u010Derstv\xFDch citr\xF3nov, ktor\xE1 sa \u0161\xEDrila priamo z\xA0\xFAtesov Sorrenta. V\xA0malej z\xE1toke Marina Grande n\xE1s priv\xEDtali pastelov\xE9 domy a\xA0ryb\xE1rske \u010Dlny."
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Buon Natale z R\xEDma! Plachtili sme priamo ponad \u017Eiariace hviezdne girlandy a \xFAtuln\xE9 dl\xE1\u017Eden\xE9 uli\u010Dky a tepl\xE9 v\xF4ne z trattori\xED zdola takmer rozpt\xFDlili cel\xE9 sane!"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pozd\u013A\u017E splitskej promen\xE1dy Riva lemovanej palmami sa v\xA0pokojnom Jadranskom mori odr\xE1\u017Eali starobyl\xE9 biele v\xE1pencov\xE9 ark\xE1dy Diokleci\xE1novho pal\xE1ca a\xA0dreven\xE9 pr\xEDstavn\xE9 \u010Dlny ako zlato."
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gezuar Krishtlindjet z\xA0Tirany! Sviato\u010Dn\xE9 svetl\xE1 sa \u0161plhali po stup\u0148ovit\xFDch schodisk\xE1ch pyram\xEDdy v\xA0Tirane ved\u013Ea bulv\xE1rov osvetlen\xFDch lampami a\xA0snehom pokrytej hory Dajti."
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zasne\u017Een\xE9 pozdravy z\xA0Belehradu! Preleteli sme okolo osvetlenej barokovej hodinovej ve\u017Ee a\xA0kamenn\xFDch hradieb pevnosti Kalemegdan s\xA0v\xFDh\u013Eadom na rieku S\xE1va a\xA0\u017Eiariacu ve\u017Eu mosta Ada."
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vesele praznike z \u013Dub\u013Eany! Sneh popr\xE1\u0161il sl\xE1vnych zelen\xFDch drakov na Dra\u010Dom moste, hne\u010F ved\u013Ea teplo svietiacich l\xE1mp a trblietav\xE9ho viano\u010Dn\xE9ho strom\u010Deka v Starom Meste."
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sobom sa ve\u013Emi p\xE1\u010Dilo lieta\u0165 nad hradom Bory v Sz\xE9kesfeh\xE9rv\xE1re! Jeho romantick\xE9 kamenn\xE9 ark\xE1dy a\xA0ve\u017Ei\u010Dky s\xA0terakotov\xFDmi strechami sa po\u010Das tejto mrazivej ma\u010Farskej noci trblietali medzi v\u017Edyzelen\xFDmi stromami pokryt\xFDmi snehom."
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Let nad Dunajom v\xA0Bratislave! \u0160tyri rohov\xE9 ve\u017Ei\u010Dky bieleho Bratislavsk\xE9ho hradu \u017Eiarili na zasne\u017Eenom kopci hne\u010F ved\u013Ea futuristick\xE9ho pyl\xF3nu Mosta SNP s\xA0vyhliadkovou plo\u0161inou mosta UFO."
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Stove\u017Eat\xE1 Praha \u017Eiarila v plnej sviato\u010Dnej kr\xE1se! Klasick\xE9 zlat\xE9 pouli\u010Dn\xE9 lampy osvet\u013Euj\xFA pieskovcov\xE9 obl\xFAky Karlovho mosta a\xA0gotick\xFA Staromestsk\xFA mostov\xFA ve\u017Eu nad zamrznutou Vltavou."
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pozri, \u010Fal\u0161\xED lietaj\xFAci tanier na no\u010Dnej oblohe! Ikonick\xE1 naklonen\xE1 ar\xE9na Spodek v\xA0Katoviciach \u017Eiarila v\xA0\u017Eiv\xFDch zlat\xFDch, modrozelen\xFDch a\xA0fialov\xFDch farb\xE1ch ved\u013Ea zasne\u017Een\xFDch n\xE1mest\xED kult\xFArnej z\xF3ny."
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Tich\xE1 noc, zasne\u017Een\xE1 noc v\xA0Salzburgu! Vysoko nad pastelov\xFDmi fas\xE1dami na n\xE1bre\u017E\xED rieky Salzach sa na pozad\xED alpsk\xFDch vrcholov leskli biele m\xFAry pevnosti Hohensalzburg."
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Svie\u017Ei \u0161vaj\u010Diarsky vzduch v\xA0Luzerne! So zasne\u017Eenou horou Pilatus za nami sme preleteli priamo nad osvetlen\xFDm dreven\xFDm Kaplnkov\xFDm mostom a\xA0osemhrannou vodnou ve\u017Eou na rieke Reuss."
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hmm, zasne\u017Een\xFDm vzduchom v\xA0Norimbergu sa niesla v\xF4\u0148a korenist\xFDch pern\xEDkov! Preleteli sme okolo cis\xE1rskeho hradu priamo k\xA0\u010Derveno-bielym st\xE1nkom viano\u010Dn\xE9ho trhu Christkindlesmarkt. Takmer som sa zastavil si nie\u010Do zahryzn\xFA\u0165."
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frohe Weihnachten z\xA0Berl\xEDna! Na zasne\u017Eenom n\xE1mest\xED Pariser Platz tepl\xE9 reflektory osvet\u013Eovali \u0161es\u0165 pieskovcov\xFDch st\u013Apov a\xA0zelen\xFA kvadrigu so \u0161tyrmi ko\u0148mi Brandenburskej br\xE1ny ved\u013Ea sviato\u010Dne osvetlen\xFDch l\xEDp."
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Moin z\xA0Hamburgu na Labe! Sklenen\xE1 strecha koncertnej siene Elbphilharmonie v\xA0tvare vlny a\xA0kan\xE1ly s\xA0tehlov\xFDmi skladmi v\xA0\u0161tvrti Speicherstadt osvet\u013Eovali mraziv\xFA zimn\xFA noc."
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glaedelig Jul a\xA0prav\xE9 zimn\xE9 hygge v\xA0Kodani! Farebn\xE9 mestsk\xE9 domy so \u0161t\xEDtmi zo 17.\xA0storo\u010Dia a\xA0klasick\xE9 dreven\xE9 lode lemovali kan\xE1l Nyhavn, ktor\xFD bol osvetlen\xFD tepl\xFDmi sviato\u010Dn\xFDmi svetlami."
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "K\u013Azanie po \u013Eadov\xFDch vod\xE1ch \u0160tokholmu! Zlat\xE9 tri koruny na vrchole ve\u017Ee z\xA0\u010Derven\xFDch teh\xE1l stockholmskej radnice sa leskli ponad kamenn\xFD most smerom k\xA0tepl\xFDm \u0161t\xEDtom Gamla Stanu."
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zasne\u017Een\xE1 noc v\xA0Trondheime. Preleteli sme ponad \u010Derven\xFD dreven\xFD obl\xFAk mosta Star\xE9ho mesta a\xA0obdivovali sme farebn\xE9 n\xE1bre\u017Eie Bryggene na koloch pozd\u013A\u017E rieky Nidelva."
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vrolijk Kerstfeest z\xA0Amsterdamu! Na tehlovom moste cez kan\xE1l, ktor\xFD bol osvetlen\xFD rozpr\xE1vkov\xFDmi svetielkami, boli zoraden\xE9 bicykle, zatia\u013E \u010Do pod na\u0161imi sa\u0148ami sa trblietali \xFAzke domy so stup\u0148ovit\xFDmi \u0161t\xEDtmi a\xA0\u017Eiariaca lo\u010F na kan\xE1li."
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xFD \xFAtuln\xFD trh v\xA0Antverp\xE1ch! Na n\xE1mest\xED Grote Markt osvet\u013Eovali dreven\xE9 st\xE1nky a\xA0obrovsk\xFD strom priestor pod cechov\xFDmi domami a\xA0ve\u017Eou katedr\xE1ly. Skoro som sa zastavil na vafle!"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir z\xA0Par\xED\u017Ea! Preleteli sme nad kamenn\xFDmi mostami ponad Seinu, vyhli sme sa vysokej tmavej Eiffelovej ve\u017Ei a\xA0zo striech sme zac\xEDtili v\xF4\u0148u tepl\xE9ho pe\u010Diva. \u0160kriatkom ani muk, \u017Ee som sa odv\xE1\u017Eil nakukn\xFA\u0165."
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ak\xE9 rozpr\xE1vkov\xE9 \xFAdolie v\xA0Luxemburgu! Kamenn\xE9 obl\xFAky pevnosti Casemates du Bock \u017Eiarili vysoko na zasne\u017Eenom \xFAtese nad domami s\xA0bridlicov\xFDmi strechami v\xA0\u0161tvrti Grund pozd\u013A\u017E rieky Alzette."
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir z\xA0Monte Carla! Preleteli sme priamo nad star\xFDm pal\xE1com usaden\xFDm na mohutnom skalnom \xFAtese a\xA0r\xE1tali sme desiatky bielych \u010Dlnov, ktor\xE9 sa pohojd\xE1vali dole v\xA0pr\xEDstave Port Hercule. Nikde ani jeden cenc\xFA\u013E!"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vysoko v\xA0zasne\u017Een\xFDch Pyrenejach v\xA0Encampe. Soby si u\u017E\xEDvali svie\u017Ei horsk\xFD vzduch, ke\u010F sme prelietali okolo kamenn\xFDch a\xA0bridlicov\xFDch ch\xE1t a\xA0star\xE9ho obl\xFAkov\xE9ho mosta cez rieku."
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bones Festes z Barcelony! Z pestrofarebnej mozaikovej terasy Parku G\xFCell sme zbadali vysok\xE9 zlat\xE9 ve\u017Ee Sagrady Fam\xEDlie \u017Eiariace smerom k moru. Ak\xFD v\xFDh\u013Ead!"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "No\u010Dn\xFD z\xE1zrak v\xA0madridskom parku Retiro! Ve\u013Ek\xFD sklenen\xFD pal\xE1c Palacio de Cristal vyzeral ako obrovsk\xFD zlat\xFD lamp\xE1\u0161, ktor\xFD sa odr\xE1\u017Eal priamo v\xA0jazierku pod na\u0161imi sa\u0148ami."
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches z\xA0teplej Sevilly! Preleteli sme nad \u0161irok\xFDmi tehlov\xFDmi ark\xE1dami a\xA0keramick\xFDmi most\xEDkmi n\xE1mestia Plaza de Espa\xF1a. Tu nen\xE1jdeme ani vlo\u010Dku snehu!"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Essaouira dnes ve\u010Der naozaj potvrdila svoju poves\u0165 \u201Evetern\xE9ho mesta\u201C \u2013 atlantick\xE9 poryvy sa postarali o\xA0poriadne divok\xE9 prist\xE1tie! Pod na\u0161imi sa\u0148ami \u017Eiarila zlatist\xE1 pevnos\u0165 Sqala du Port, obklopen\xE1 radmi jasnomodr\xFDch dreven\xFDch ryb\xE1rskych \u010Dlnov."
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pod prikr\xFDvkou saharsk\xFDch hviezd v\xA0Kiffe. Preleteli sme ponad ma\u013Eovan\xE9 pieskovcov\xE9 n\xE1dvoria a\xA0skupiny dat\u013Eov\xFDch paliem, ktor\xE9 obklopuj\xFA tich\xE9 o\xE1zov\xE9 jazierko hne\u010F ved\u013Ea d\xFAn."
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tepl\xE1 sahelsk\xE1 noc v\xA0Koudougou. Hlinen\xE9 dom\u010Deky s\xA0n\xE1dvoriami zdoben\xE9 geometrick\xFDmi burkinabsk\xFDmi vzormi a\xA0starobyl\xE9 baobaby s\xA0hrub\xFDmi kme\u0148mi \u017Eiarili pozd\u013A\u017E \u010Derven\xFDch hlinen\xFDch ciest osvetlen\xFDch lamp\xE1\u0161mi."
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Afehyia Pa z\xA0Akkry! Na N\xE1mest\xED \u010Ciernej hviezdy jasne \u017Eiaril biely obl\xFAk Nez\xE1vislosti, zaliaty zlat\xFDm svetlom reflektorov uprostred alej\xED lemovan\xFDch palmami a\xA0poma\u013Eovan\xFDch ryb\xE1rskych kanoe."
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sladk\xE9 kakao v\xA0teplom v\xE1nku nad mestom Divo. M\xED\u0148ali sme terakotov\xE9 verandy so sviato\u010Dn\xFDmi svetielkami, kakaov\xE9 h\xE1je a\xA0vysok\xE9 palmy pod zelen\xFDmi kopcami."
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cez zelen\xE9 pohorie Bong Range do mesta Gbarnga. V\u0161imli sme si okr\xFAhly pavil\xF3n palava so slamenou strechou, tepl\xE9 tehlov\xE9 verandy a\xA0obl\xFAkov\xFD most ponad rieku Jor."
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tepl\xFD tropick\xFD ve\u010Der v\xA0meste Bo v\xA0Sierre Leone! Mestsk\xE1 hodinov\xE1 ve\u017Ea v\xA0pastelov\xFDch farb\xE1ch a\xA0osvetlen\xE9 verandy obchod\xEDkov na palmovom bulv\xE1ri n\xE1s veselo priv\xEDtali."
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vysoko v\xA0guinejskej vyso\u010Dine Fouta Djallon v\xA0meste Lab\xE9. Preleteli sme okolo okr\xFAhlych usadlost\xED so slamenou strechou osvetlen\xFDch lamp\xE1\u0161mi hne\u010F ved\u013Ea pieskovcov\xFDch \xFAtesov a\xA0b\xFArliv\xE9ho vodop\xE1du."
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "To je ale hrejiv\xE1 atlantick\xE1 noc v\xA0Dakare! Domy v\xA0odtie\u0148och pastelov\xE9ho okru a\xA0terakoty lemuj\xFAce obl\xFAk pr\xEDstavu na ostrove Gor\xE9e \u017Eiarili na pokojnom mori hne\u010F ved\u013Ea pestrofarebn\xFDch dreven\xFDch senegalsk\xFDch pirog."
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches zo Santa Cruz de Tenerife! Preleteli sme okolo ladnej bielej koncertnej s\xE1ly v tvare vlny a starej pevnosti zo sope\u010Dn\xE9ho kame\u0148a, pri\u010Dom za palmami sa t\xFD\u010Dili mohutn\xE9 hory!"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boa noite z\xA0Lisabonu! Vyrez\xE1van\xE9 v\xE1pencov\xE9 balk\xF3ny a\xA0str\xE1\u017Ene ve\u017Ee Bel\xE9mskej ve\u017Ee \u017Eiaria v\xA0teplom zlatom svetle na brehu rieky Tajo a\xA0v\xA0pozad\xED sa vyn\xEDma Most 25.\xA0apr\xEDla."
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky z Bilbaa! Pozd\u013A\u017E rieky Nervi\xF3n sme sa vzn\xE1\u0161ali popri \u017Eiariacich ve\u013Ekolep\xFDch obl\xFAkoch divadla Teatro Arriaga a trblietav\xFDch viano\u010Dn\xFDch svetl\xE1ch Star\xE9ho Mesta."
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bonsoir z\xA0Toulouse, ru\u017Eov\xE9ho mesta! Hrejiv\xE9 budovy z\xA0ru\u017Eov\xFDch teh\xE1l a\xA0starobyl\xE9 kamenn\xE9 obl\xFAky mosta Pont Neuf n\xE1m kr\xE1sne roz\u017Eiarili brehy rieky Garonne."
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ako hrad, ktor\xFD sa t\xFD\u010Di k\xA0hviezdam! Stredovek\xE9 kamenn\xE9 hradby Mont Saint-Michel a zhluky bridlicov\xFDch striech sa odr\xE1\u017Eali v zrkadlovom povrchu normandsk\xE9ho pr\xEDlivov\xE9ho z\xE1livu pod na\u0161imi sa\u0148ami."
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky z\xA0Lond\xFDna! Dokonca aj Dasher spomalil, aby obdivoval most Tower Bridge osvetlen\xFD modrou a\xA0zlatou farbou nad Tem\u017Eou hne\u010F ved\u013Ea starobyl\xFDch kamenn\xFDch m\xFArov lond\xFDnskeho Toweru."
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nadolig Llawen z\xA0Walesu! Na \xFAplnom okraji z\xE1livu Swansea Bay viedol na\u0161e sane po k\u013Eukatej promen\xE1de nabielo natret\xFD osemhrann\xFD maj\xE1k Mumbles spolu s\xA0viktori\xE1nskym m\xF3lom."
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xE1bre\u017Eie Liverpoolu na rieke Mersey cel\xE9 \u017Eiarilo! Tehlovo\u010Derven\xE9 kolon\xE1dy dokov Royal Albert Dock a\xA0vzne\u0161en\xE9 kamenn\xE9 fas\xE1dy n\xE1bre\u017Eia Pier Head sa hrejivo zrkadlili na hladine pr\xEDstavu."
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mraziv\xE1 \u0161k\xF3tska noc v\xA0Edinburghu. Vysoko na sope\u010Dnom brale Castle Rock bdeli osvetlen\xE9 kamenn\xE9 hradby Edinbursk\xE9ho hradu nad rozpr\xE1vkovo roz\u017Eiaren\xFDmi stromami v\xA0z\xE1hrad\xE1ch Princes Street Gardens."
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Slan\xE1 morsk\xE1 trie\u0161\u0165 nad z\xE1livom Douglas Bay na Ostrove Man! Prefr\u010Dali sme okolo starej kamennej ve\u017Ee Tower of Refuge na skale Conister Rock priamo k\xA0pr\xEDmorskej promen\xE1de \u017Eiariacej mnoh\xFDmi farbami."
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky z\xA0Dublinu! Tri dobov\xE9 lamp\xE1\u0161e korunuj\xFA biely liatinov\xFD obl\xFAk mosta Ha'penny Bridge, ktor\xFD priamo ponad rieku Liffey prep\xE1ja historick\xE9 uli\u010Dky \u0161tvrte Temple Bar."
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky z Belfastu! Dolu na historick\xFDch lodn\xFDch sklzoch pri z\xE1live Belfast Lough sa hranat\xE9 strieborn\xE9 provy pozd\u013A\u017E n\xE1bre\u017Eia leskli v teplej zlatej a zimnej modrej."
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ne\u010Faleko \xFAstia rieky Shannon v\xA0\xCDrsku. Kr\xFA\u017Eili sme okolo \u0161tyroch kamenn\xFDch ve\u017E\xED hradu Bunratty a\xA0bielych dom\u010Dekov so slamenou strechou pri obl\xFAkovom moste ponad rieku."
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ileg j\xF3l zo zasne\u017Een\xE9ho Akureyri! Zelen\xE1 pol\xE1rna \u017Eiara tancovala nad fjordom, zatia\u013E \u010Do sl\xE1vne mestsk\xE9 semafory s \u010Derven\xFDm srdie\u010Dkom n\xE1m nazna\u010Dili, aby sme spomalili a pokochali sa v\xFDh\u013Eadom!"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nad mestom S\xE3o Filipe na ostrove Fogo. V\xEDtali n\xE1s tepl\xE9 svetl\xE1 pastelov\xFDch domov na \xFAtese nad vlnobit\xEDm oce\xE1nu a\xA0za mestom sa t\xFD\u010Dila ve\u013Ek\xE1 sopka Pico do Fogo."
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dolu v\xA0subantarktickej Ju\u017Enej Georgii sa pod ostr\xFDmi horsk\xFDmi \u0161t\xEDtmi zahalen\xFDmi do \u013Eadovcov roz\u017Eiarila pol\xE1rna stanica s\xA0\u010Dervenou strechou v\xA0Grytvikene a\xA0v\xFDskumn\xE1 lo\u010F v\xA0z\xE1toke King Edward Cove."
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Na okraji Patag\xF3nie v\xA0meste Punta Arenas. Pestrofarebn\xE9 dom\u010Deky s\xA0plechov\xFDmi strechami roztr\xFAsen\xE9 po svahu a\xA0zvetran\xE9 dreven\xE9 koly star\xE9ho m\xF3la Loreto \u017Eiarili pozd\u013A\u017E hviezdami zaliateho Magalhaesovho prielivu."
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad z Buenos Aires! Preleteli sme nad \u017Eiariacou tyrkysovou kupolou N\xE1rodn\xE9ho kongresu, zatia\u013E \u010Do letn\xFD oh\u0148ostroj a fialov\xE9 jakarandy osvet\u013Eovali Plaza del Congreso!"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tepl\xFD letn\xFD v\xE1nok od rieky R\xEDo de la Plata v\xA0Montevideu! Sledovali sme zelen\xE9 tr\xE1vniky ulice Rambla a\u017E k\xA0maj\xE1ku Punta Brava na skalnatom v\xFDbe\u017Eku."
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Parque Sarmiento v\xA0Cordobe dnes ve\u010Der \u017Eiaril! Ve\u017Ea Faro del Bicentenario sa vyp\xEDnala ako obrovsk\xFD roz\u017Eiaren\xFD strom\u010Dek uprostred stromov \u017Eakarandy, bieleho obl\xFAkov\xE9ho mosta a\xA0pokojnej lag\xFAny."
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sao Paulo vie, ako roz\u017Eiari\u0165 letn\xFA noc! Ikonick\xFD pyl\xF3n v\xA0tvare p\xEDsmena X\xA0a\xA0kr\xED\u017Eiace sa mostovky mosta Estaiada sa nad riekou Pinheiros trblietali vo sviato\u010Dn\xFDch farb\xE1ch."
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Let nad n\xE1dhern\xFDm mestom Rio de Janeiro! \u017Diariace lanovky sa k\u013Azali k\xA0vrchu Sugarloaf, zatia\u013E \u010Do biele plachetnice a\xA0palmov\xE1 z\xE1toka Botafogo sa trblietali pod hviezdami."
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozdravujem z\xA0pobre\u017Eia Georgetownu. \u010Cerveno-biely pruhovan\xFD maj\xE1k a\xA0biele verandy s\xA0okenicami lemuj\xFAce atlantick\xFA morsk\xFA hr\xE1dzu n\xE1m kr\xE1sne ukazovali cestu."
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Prelet ponad kamenn\xE9 obl\xFAky Kingstownu! Zam\xE1vali sme starej pevnosti Fort Charlotte, zatia\u013E \u010Do pod nami v\xA0pokojnom z\xE1live Sv\xE4t\xE9ho Vincenta ticho odpo\u010D\xEDvali plachetnice."
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sviato\u010Dn\xE9 pozdravy zo Sv\xE4tej Lucie! Preleteli sme okolo farebn\xFDch dom\u010Dekov s\xA0verandami pozd\u013A\u017E z\xE1livu lemovan\xE9ho palmami, pri\u010Dom z\xA0mora sa t\xFD\u010Dili obrovsk\xE9 dvojit\xE9 vrcholy Pitons."
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Felices Fiestas zo star\xE9ho San Juanu. Milujem tento tepl\xFD v\xE1nok. Preleteli sme priamo po Calle de la Fortaleza, popri v\u0161etk\xFDch t\xFDch pestrofarebn\xFDch balk\xF3noch a\xA0obrovskom strom\u010Deku."
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xE1vrat do prav\xE9ho arktick\xE9ho snehu nad mestom Nuuk! Nad hlavami n\xE1m tancovala zelen\xE1 pol\xE1rna \u017Eiara, ke\u010F sme prelietali ponad farebn\xE9 dom\u010Deky koloni\xE1lneho pr\xEDstavu, pl\xE1vaj\xFAce \u013Eadovce a\xA0zasne\u017Een\xFD vrch Sermitsiaq."
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mraziv\xE9 priv\xEDtanie v\xA0meste Grand Falls-Windsor na Newfoundlande. Preleteli sme ponad zasne\u017Een\xE9 smrekov\xE9 lesy a\xA0osvetlen\xFD most nad zamrznut\xFDmi vodop\xE1dmi rieky Exploits."
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nad mestom Labrador City sa zhlukuj\xFA oblaky. Sledovali sme ly\u017Eiarske trasy osvetlen\xE9 lampami popri zamrznutom jazere Little Wabush, pod zelenou pol\xE1rnou \u017Eiarou a\xA0smrekmi, ktor\xE9 o\u0165a\u017Eeli pod n\xE1nosmi snehu."
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pr\xE1ve sme preleteli nad zasne\u017Eenou ulicou Victoria Row v\xA0Charlottetowne! Tehlov\xE9 prie\u010Delia obchodov, osvetlen\xFD obl\xFAk a\xA0\u017Eiariv\xFD strom\u010Dek dod\xE1vaj\xFA tejto malej ostrovnej uli\u010Dke pr\xEDjemn\xFA atmosf\xE9ru."
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoj a vesel\xE9 Vianoce z Dartmouthu! Pestr\xE9 ryb\xE1rske chatky vo Fisherman's Cove \u017Eiarili nad \u013Eadov\xFDm pr\xEDstavom, zatia\u013E \u010Do pri m\xF3le sa pohojd\xE1vala mal\xE1 osvetlen\xE1 ryb\xE1rska lo\u010Fka!"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hudba v\xA0zasne\u017Eenom vzduchu nad n\xE1mest\xEDm King's Square v\xA0meste Saint John. Obi\u0161li sme dvojposchodov\xFD alt\xE1nok s\xA0malou mosadznou tr\xFAbkou na vrchu, ktor\xFD sa nach\xE1dza medzi zasne\u017Een\xFDmi stromami, zelen\xFDmi parkov\xFDmi lavi\u010Dkami a\xA0teplo svietiacimi lampami."
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad z Caracasu! Pod horou Cerro El \xC1vila je svetielkami ozdoben\xE1 promen\xE1da Plaza Altamira pripraven\xE1 na viano\u010Dn\xE9 kolieskov\xE9 kor\u010Du\u013Eovanie\u2014soby si takmer vysk\xFA\u0161ali kor\u010Dule \u010Dakaj\xFAce pri lavi\u010Dk\xE1ch!"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priamo v\xA0srdci Amaz\xF3nie v\xA0meste Manaus! Koralovo-ru\u017Eov\xE9 divadlo Teatro Amazonas a\xA0jeho zeleno-zlat\xE1 kachli\u010Dkov\xE1 kupola sa t\xFD\u010Dili nad dla\u017Ebou n\xE1mestia s\xA0vlnitou mozaikou a\xA0obrovsk\xFDmi leknami Victoria."
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boas Festas z\xA0braz\xEDlskeho \u0161t\xE1tu Mato Grosso ne\u010Faleko mesta Cuiab\xE1! \xDAtesy z\xA0\u010Derven\xE9ho pieskovca lemovali vysok\xFD biely pr\xFAd vodop\xE1du V\xE9u de Noiva a\xA0dokonca aj soby sa nakl\xE1\u0148ali, aby ho videli!"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vysoko v\xA0peru\xE1nskych And\xE1ch nad Machu Picchu! Starobyl\xE9 stup\u0148ovit\xE9 kamenn\xE9 terasy Inkov a\xA0strm\xFD zelen\xFD vrchol Huayna Picchu vyzerali pod hviezdnou horskou oblohou magicky."
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oce\xE1nsky v\xE1nok pozd\u013A\u017E vysok\xFDch zelen\xFDch \xFAtesov Miraflores v\xA0Lime. Preleteli sme okolo jasn\xFDch mozaikov\xFDch stien parku Parque del Amor a\xA0pruhovan\xE9ho maj\xE1ka nad vlnami."
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hrejiv\xE1 sviato\u010Dn\xE1 atmosf\xE9ra v Guayaquile! Pozd\u013A\u017E \u017Eiv\xE9ho rie\u010Dneho n\xE1bre\u017Eia Malec\xF3n sa obrovsk\xE9 \u017Eiariace rusk\xE9 koleso trblietalo priamo ved\u013Ea farebn\xFDch dom\u010Dekov \u0161plhaj\xFAcich sa po kopci Cerro Santa Ana!"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vysoko v\xA0And\xE1ch nad Bogotou. Plachtili sme nad pestrofarebn\xFDmi balk\xF3nmi \u0161tvrte La Candelaria a\xA0trblietavou v\xFDzdobou alumbrados, zatia\u013E \u010Do lanovka na Monserrate st\xFApala k\xA0osvetlen\xE9mu vrcholu."
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sledovanie lode plaviacej sa cez Panamsk\xFD prieplav v\xA0meste Coco Solo. Jasn\xE9 zlat\xE9 svetl\xE1 lemuj\xFA mas\xEDvne plavebn\xE9 komory a\xA0v\xA0pozad\xED sa nad kan\xE1lom t\xFD\u010Di elegantn\xFD most Puente Atl\xE1ntico."
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tropick\xE1 zast\xE1vka pri Montego Bay. Preleteli sme nad v\xE1pencov\xFDmi stup\u0148ami vodop\xE1dov na rieke Dunn, ktor\xE9 za svitu mesiaca padaj\xFA priamo do pokojn\xE9ho z\xE1livu."
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Let\xEDme nad \u0161tvr\u0165ou Zona Colonial v\xA0Santo Domingu! Preleteli sme okolo star\xFDch v\xE1pencov\xFDch obl\xFAkov pal\xE1ca Alc\xE1zar de Col\xF3n nad palmov\xFDm n\xE1mest\xEDm a\xA0osvetlen\xFDm mostom na rieke Ozama."
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u0160irok\xE9 \xFAsmevy nad jazerom Eola v\xA0Orlande. Preleteli sme okolo farebnej font\xE1ny, obrovsk\xE9ho strom\u010Deka pri jazere a\xA0bielych \u010Dlnov v\xA0tvare labut\xED s\xA0mal\xFDmi \u010Derven\xFDmi \u010Diapkami, ako je t\xE1 moja."
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Teraz u\u017E ch\xE1pem, pre\u010Do Atlante hovoria Mesto v lese! E\u0161te \u0161\u0165astie, \u017Ee moje soby vedia skvele k\u013Eu\u010Dkova\u0165 nad korunami stromov \u2013 preleteli sme ponad Piedmont Park a skoro sme sa zastavili v tom \xFAtulnom alt\xE1nku na moste na hor\xFAce kakao!"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pr\xEDjemn\xFD ve\u010Der v\xA0Charlestone v\xA0regi\xF3ne Lowcountry. Pastelov\xE9 georgi\xE1nske domy Rainbow Row hrejivo \u017Eiarili spoza paliem a\xA0retro pouli\u010Dn\xFDch l\xE1mp pozd\u013A\u017E historickej dl\xE1\u017Edenej ulice."
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sobom sa ve\u013Emi p\xE1\u010Dil park Pullen v\xA0Raleigh! Je tam mal\xFD sviato\u010Dn\xFD vl\xE1\u010Dik. Radi by sa zastavili a\xA0zajazdili si na koloto\u010Di. Chalani, mo\u017Eno nabud\xFAce."
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cez kopce do Charlestonu v\xA0Z\xE1padnej Virg\xEDnii. Zlat\xE1 kupola na budove State Capitol je tak\xE1 jasn\xE1, \u017Ee ju bolo vidno z\xA0dia\u013Eky nieko\u013Ek\xFDch kilometrov. V\u0161etky pan\u010Duchy s\xFA pln\xE9."
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozdravujeme z\xA0Newport News! Niekto dal na kamenn\xE9 levy na Levom moste ve\u013Ek\xE9 vence s\xA0\u010Derven\xFDmi ma\u0161\u013Eami. Dobre som sa na tom zasmial. Kie\u017Eby ste ich mohli vidie\u0165!"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pst, ako ticho je dnes v noci nad Tidal Basin vo Washingtone! Pri Jeffersonovom pam\xE4tn\xEDku som so sa\u0148ami spomalil, aby si soby mohli obzrie\u0165 svoj odraz pri t\xFDch trblietav\xFDch \u010Dere\u0161niach."
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoj z Inner Harbor v Baltimore! Preleteli sme okolo vysokej starej plachetnice plnej sviato\u010Dn\xFDch svetiel a \u017Eiariacej sklenenej pyram\xEDdy akv\xE1ria pri vode. St\xED\u0161il som zvon\u010Deky, aby modr\xE9 kraby mohli spa\u0165!"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak\xFD ve\u013Ekolep\xFD poh\u013Ead vo Wilmingtone! \u0160es\u0165 ve\u013Ek\xFDch roz\u017Eiaren\xFDch strom\u010Dekov zoraden\xFDch priamo medzi mramorov\xFDmi st\u013Apmi historickej z\xE1hradnej kolon\xE1dy. Mysl\xEDm, \u017Ee \u0161kriatkom by sa p\xE1\u010Dilo ma\u0165 takto ozdoben\xFA verandu."
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xA0meste Hershey je vo vzduchu skuto\u010Dne c\xEDti\u0165 \u010Dokol\xE1du. Minuli sme mal\xFD viano\u010Dn\xFD vl\xE1\u010Dik, ktor\xFD sa vinie lesom. Teraz som u\u017E definit\xEDvne pripraven\xFD na mlieko a\xA0kol\xE1\u010Diky."
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Zasne\u017Een\xE9 pobre\u017Eie Jersey Shore v\xA0Asbury Parku! Dreven\xFA promen\xE1du ved\xFAcu k\xA0ark\xE1de Convention Hall s\xA0medenou strechou nad vlnami Atlantiku osvet\u013Euj\xFA staro\u017Eitn\xE9 gu\u013Eov\xE9 lampy."
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozdravujeme z\xA0New Yorku. V\xA0pr\xEDstave som pozdravil som \u017Eiariacu pochode\u0148 Sochy slobody, zatia\u013E \u010Do sa pred nami \u010Dervenou a\xA0zelenou farbou roz\u017Eiarila cel\xE1 panor\xE1ma Manhattanu. Vo Ve\u013Ekom jablku je ru\u0161no."
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u010Cerstv\xFD sneh pokr\xFDva Hartford! Ke\u010F sme leteli okolo, zam\xE1val som star\xE9mu domu Marka Twaina. Vedeli ste, \u017Ee raz nap\xEDsal sviato\u010Dn\xFD list, v\xA0ktorom sa za m\u0148a vyd\xE1val? Celkom sa mu to podarilo."
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vlny nar\xE1\u017Eali na zasne\u017Een\xFD chodn\xEDk Cliff Walk v\xA0Newporte na Rhode Islande! Vysoko na \xFAtese nad oce\xE1nom sa v\xA0teplom zlatom svetle leskli ve\u013Ekolep\xE9 v\xE1pencov\xE9 obl\xFAky s\xEDdla The Breakers."
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak\xE1 \xFAtuln\xE1 zasne\u017Een\xE1 noc v Bostone! Leskl\xFA zlat\xFA kupolu budovy State House som zazrel u\u017E z dia\u013Eky a ten ve\u013Ek\xFD viano\u010Dn\xFD strom\u010Dek pred \u0148ou pripravil saniam to najvr\xFAcnej\u0161ie priv\xEDtanie na Beacon Hill."
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Zasne\u017Een\xE9 pozdravy z\xA0Manchestru v\xA0\u0161t\xE1te New Hampshire! Na\u0161e sane sa k\u013Azali po zamrznutej rieke Merrimack okolo \u017Eiariaceho komplexu Amoskeag Millyard z\xA0\u010Derven\xFDch teh\xE1l, rozpr\xE1vkovo osvetlen\xFDch zimn\xFDch stromov a\xA0ve\u017E\xED v\xA0centre mesta so zelen\xFDmi strechami."
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u010Cist\xE9 zimn\xE9 \u010Daro Vermontu ne\u010Faleko Burlingtonu! Klasick\xFD \u010Derven\xFD dreven\xFD kryt\xFD most patriaci k\xA0stodole \u017Eiaril tepl\xFDm svetlom lamp\xE1\u0161a nad zamrznut\xFDm potokom pod zasne\u017Een\xFDmi horami Green Mountains."
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoj zo zasne\u017Eenej \u0161tvrte Old Port v Portlande v \u0161t\xE1te Maine! Dole na dl\xE1\u017Edenom pr\xEDstavnom n\xE1bre\u017E\xED naskladali skuto\u010Dn\xE9 pasce na hom\xE1re s farebn\xFDmi b\xF3jami a trblietav\xFDmi svetielkami do podoby obrovsk\xE9ho sviato\u010Dn\xE9ho strom\u010Deka \u2013 a na samom vrchole \u017Eiari \u010Derven\xFD hom\xE1r!"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky zo zasne\u017Een\xE9ho Quebecu! Ve\u013Ekolep\xE9 zelen\xE9 meden\xE9 ve\u017Ei\u010Dky nad \u0161tvr\u0165ou Vieux-Qu\xE9bec a\xA0osvetlen\xE1 dreven\xE1 s\xE1nkarsk\xE1 dr\xE1ha na Dufferin Terrace sa t\xFD\u010Dili vysoko nad zamrznutou riekou sv\xE4t\xE9ho Vavrinca."
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Joyeux Noel z\xA0Montrealu! V\xA0parku Parc Jean-Drapeau sa ved\u013Ea zamrznut\xE9ho kor\u010Duliarskeho rybn\xEDka a\xA0mosta Jacques Cartier Bridge roz\u017Eiarila smaragdov\xE1 a\xA0zlat\xE1 obrovsk\xE1 oce\u013Eov\xE1 mrie\u017Ekov\xE1 gu\u013Ea Biosphere."
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky z\xA0hlavn\xE9ho mesta Kanady! Ve\u017Ea The Peace Tower a\xA0zelen\xE9 meden\xE9 strechy komplexu Parliament Hill \u017Eiarili vysoko nad zamrznutou riekou Ottawa. K\xFDm odlet\xEDme, doprajeme si e\u0161te tepl\xE9 kol\xE1\u010Diky!"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sp\xE4\u0165 v\xA0Arkt\xEDde nad mestom Iqaluit! Kamenn\xFD inuk\u0161uk str\xE1\u017Eil zasne\u017Een\xFD hrebe\u0148 pod zelen\xFDmi pruhmi pol\xE1rnej \u017Eiary, nad farebn\xFDmi domami a\xA0morsk\xFDm \u013Eadom v\xA0z\xE1toke Frobisher Bay."
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mraziv\xE1 noc v\xA0Kingstone, kde sa stret\xE1va jazero Ontario s\xA0riekou sv\xE4t\xE9ho Vavrinca. Okr\xFAhle v\xE1pencov\xE9 m\xFAry historickej ve\u017Ee Murney Tower sa leskli na zasne\u017Eenom kopci pri zamrznutom brehu jazera."
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mraziv\xE1 noc nad Torontom! Sledovali sme vysok\xFA \u0161t\xEDhlu ve\u017Eu a namodro \u017Eiariacu kupolu \u0161tadi\xF3na priamo od jazera Ont\xE1rio. Sneh pokr\xFDva pobre\u017Eie aj \u013Eadov\xFD z\xE1liv \u2013 presne moje po\u010Dasie!"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tam, kde sa Horn\xE9 jazero vlieva do Hur\xF3nskeho v\xA0Sault Ste. Marie! Historick\xE1 budova prieplavu z\xA0\u010Derven\xE9ho pieskovca a\xA0roz\u017Eiaren\xE9 oce\u013Eov\xE9 obl\xFAky mosta International Bridge sa vyn\xEDmaj\xFA nad hladinou \u013Eadovej rieky."
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozdravujeme z\xA0Detroitu! Strom\u010Dek v\xA0parku Campus Martius je obrovsk\xFD a\xA0klzisko vyzer\xE1 tak l\xE1kavo, \u017Ee som sa takmer prezul do kor\u010D\xFA\u013E. Sp\xE4\u0165 k\xA0doru\u010Dovaniu!"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak\xE9 sl\xE1vnostn\xE9 zimn\xE9 priv\xEDtanie v Sandusky v \u0161t\xE1te Ohio! Obrovsk\xFD trblietav\xFD sviato\u010Dn\xFD strom\u010Dek a \xFAtuln\xE9 trhov\xE9 st\xE1nky s \u010Derven\xFDmi strechami roz\u017Eiarili zasne\u017Een\xE9 n\xE1mestie v centre mesta priamo pri m\xF3le Erijsk\xE9ho jazera!"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak\xE9 \u017Eiariv\xE9 sviato\u010Dn\xE9 priv\xEDtanie v Columbuse! Art deco ve\u017Ea LeVeque a obl\xFAky mosta Broad Street \u017Eiarili na\u010Derveno a nazeleno nad riekou Scioto, zatia\u013E \u010Do vysvieten\xE9 stromy sa trblietali pozd\u013A\u017E zasne\u017Eenej Scioto Mile!"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho zo zasne\u017Een\xE9ho Indianapolisu! Cel\xFD pam\xE4tn\xEDk v centre obalili obrovsk\xFDmi sveteln\xFDmi re\u0165azami a premenili ho na gigantsk\xFD viano\u010Dn\xFD strom\u010Dek\u2014Monument Circle sme zbadali u\u017E z dia\u013Eky!"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho z m\xF4jho vlastn\xE9ho mesta Santa Claus v Indiane! Soby v\u017Edy trvaj\xFA na tom, \u017Ee si daj\xFA e\u0161te jedno koliesko nad rozpr\xE1vkov\xFDm sviato\u010Dn\xFDm z\xE1mkom v meste. A v\xF4bec sa im ne\u010Dudujem!"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\xFA-t\xFA z Louisville! Zvesela som zam\xE1val parn\xEDku Belle of Louisville pl\xE1vaj\xFAcemu pod nami a soby sa skoro roztancovali, ke\u010F sa most Big Four roz\u017Eiaril na\u010Derveno a nazeleno!"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Harmonick\xE1 noc nad parkom Centennial Park v\xA0Nashville. Klasick\xE9 st\u013Apy Parten\xF3nu zaliate zlatist\xFDm svetlom sa odr\xE1\u017Eali na pokojnej hladine jazera Watauga popri stromoch v\xA0parku roz\u017Eiaren\xFDch rozpr\xE1vkov\xFDmi svetielkami."
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dorazili sme do St. Louis! Soby ma prosili, aby sme preleteli priamo cez Gateway Arch, tak sme okolo neho urobili jednu r\xFDchlu slu\u010Dku. Neboj sa, drah\xE1, klob\xFAk mi neuletel!"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dobr\xFD ve\u010Der z\xA0Montgomery! Sledovali sme rieku Alabama okolo \u017Eiariaceho kolesov\xE9ho parn\xEDka, bieleho amfite\xE1tra a\xA0stanice Union Station. Je pr\xEDjemn\xE9, \u017Ee mi trocha odmrzla brada."
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pura vida zo San Jos\xE9 v\xA0Kostarike! Hrejiv\xE9 svetl\xE1 sa rozlievali po \u0161achovnicovej dla\u017Ebe a\xA0kamennej font\xE1ne na n\xE1mest\xED Plaza de la Cultura priamo pred \u017Eiariacim N\xE1rodn\xFDm divadlom."
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pokojn\xE1 ostrovn\xE1 zast\xE1vka na Fernandine na Galap\xE1goch! Obrovsk\xE9 korytna\u010Dky a\xA0morsk\xE9 legu\xE1ny neru\u0161ene oddychovali na l\xE1vov\xFDch skal\xE1ch pod sopkou La Cumbre. Zvon\u010Deky na saniach som st\xED\u0161il na minimum."
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Z\xA0Franc\xFAzskej \u0161tvrte v\xA0New Orleans sa k\xA0n\xE1m niesli t\xF3ny jazzu a\xA0prav\xE1 viano\u010Dn\xE1 n\xE1lada! Zdoben\xE9 kovan\xE9 balk\xF3ny ove\u0161an\xE9 papra\u010Fami a\xA0plynov\xFDmi lampami \u017Eiarili do noci, zatia\u013E \u010Do popri nich ladne prech\xE1dzala historick\xE1 elektri\u010Dka."
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tepl\xE1 decembrov\xE1 noc v\xA0Jacksone v\xA0Mississippi! Zlat\xFD orol na zeleno-zlatej kupole Kapitolu jasne \u017Eiaril hne\u010F ved\u013Ea na\u010Derveno osvetlenej sviato\u010Dnej hodinovej ve\u017Ee v\xA0centre mesta. V\u0161etky pan\u010Duchy s\xFA pln\xE9."
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Fayetteville sme videli u\u017E z\xA0dia\u013Eky. Sveteln\xE1 \u0161ou Lights of the Ozarks pokr\xFDva cel\xE9 n\xE1mestie. Je to tam tak\xE9 rozsvieten\xE9, \u017Ee som ani nemusel pozera\u0165 do mapy!"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ostrov priamo v\xA0srdci Cedar Rapids! Pre\u0161li sme dvoma mostami ponad zamrznut\xFA rieku, aby sme sa dostali na ostrov Mays Island. Zvonenie san\xED sa v\xA0mrazivom vzduchu rozliehalo priam \u010Darovne."
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, s t\xFDm Vetern\xFDm mestom naozaj ne\u017Eartuj\xFA! Preleteli sme n\xEDzko nad mostami \u013Eadovej rieky Chicago, zatia\u013E \u010Do som si oboma rukami dr\u017Eal \u010Diapku. E\u0161te\u017Ee sobom vetr\xEDk neprek\xE1\u017Ea!"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho zo zasne\u017Een\xE9ho Milwaukee! Vysok\xE1 zvonica historickej radnice odbila pr\xE1ve vo chv\xEDli, ke\u010F sme preleteli nad zasne\u017Een\xFDmi strechami centra\u2014e\u0161te\u017Ee dnes v noci idem presne pod\u013Ea pl\xE1nu!"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Teplo sa oble\u010Dte, preto\u017Ee tu v\xA0Minneapolise mrzne! Pre\u0161li sme cez zamrznut\xFA rieku Mississippi po moste Stone Arch Bridge. Dnes ve\u010Der m\xE1m nos skoro tak\xFD \u010Derven\xFD, ako kab\xE1t."
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "B\u0155\u0155\u0155, vo Winnipegu je svie\u017Eo! Tepl\xE9 lamp\xE1\u0161e lemovali zamrznut\xFA rie\u010Dnu kor\u010Duliarsku dr\xE1hu v\xA0parku The Forks priamo pod vysokou bielou ve\u017Eou mosta Esplanade Riel. Som r\xE1d, \u017Ee som si zbalil najteplej\u0161ie rukavice."
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "B\u0155\u0155\u0155, vo Fargu je dnes v\xA0noci poriadna zima. K\u013Azali sme sa priamo nad \u010Dervenou ve\u017Ei\u010Dkou budovy Old Main a\xA0mno\u017Estvom zasne\u017Een\xFDch ihli\u010Dnanov pod nami. E\u0161te\u017Ee soby miluj\xFA chlad!"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "B\u0155\u0155, z\xA0tej hmly vo\xA0Falls Parku v\xA0Sioux Falls mi skoro primrzli f\xFAzy! Z\u013Eadovaten\xE9 vodop\xE1dy pri starom kamennom mlyne \u017Eiaria v\xA0odtie\u0148och zelenej a\xA0zlatej. E\u0161te\u017Ee let\xEDme!"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dokon\u010Dili sme zast\xE1vky v\xA0Lincolne v\xA0Nebraske. M\xE1vali sme na zlat\xFA kupolu Kapitolu a\xA0pozreli sme sa na star\xFD parn\xFD vlak a\xA0\u010Derven\xFD n\xE1kladn\xFD voze\u0148 zaparkovan\xFD na trhu Haymarket, v\u0161etko pokryt\xE9 svetlami."
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho zo zasne\u017Een\xE9ho Lawrence! Hodinov\xE1 ve\u017Ea v centre \u017Eiarila ako zimn\xFD hrad priamo oproti trblietav\xE9mu zlat\xE9mu sveteln\xE9mu tunelu a farebn\xFDm sviato\u010Dn\xFDm stromom v South Parku!"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozdravujem z\xA0centra Tulsy! Vysok\xE9 ve\u017Ee v\xA0\u0161t\xFDle art deco s\xFA dnes ve\u010Der osvetlen\xE9 zelenou a\xA0zlatou farbou a\xA0priamo na n\xE1mest\xED pod nimi stoj\xED ve\u013Ek\xFD strom\u010Dek."
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozdrav z Dallasu! V Texase je naozaj v\u0161etko obrovsk\xE9\u2014\u017Eiariaca gu\u013Ea Reunion Tower a ne\xF3nov\xE1 panor\xE1ma mesta \u017Eiarili priamo nad zlatisto osvetlen\xFDmi korunami stromov, ke\u010F sme prelietali nad mestom!"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad z\xA0Monterrey! Hrejiv\xE9 lampy na promen\xE1de lemovali k\u013Eukat\xFD kan\xE1l Paseo Santa Lucia a\xA0viedli n\xE1s popri historickej tehlovej vysokej peci v\xA0parku Fundidora priamo pod majest\xE1tnym vrchom Cerro de la Silla."
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Z\xA0Guadalajary sa k\xA0n\xE1m niesli hrejiv\xE9 mel\xF3die mariachi! Okrov\xE9 obl\xFAky budovy Hospicio Caba\xF1as a\xA0zdoben\xFD kovan\xFD alt\xE1nok na n\xE1mest\xED hrejivo \u017Eiarili ved\u013Ea radov modrej ag\xE1vy."
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad z\xA0Mexico City! Palacio de Bellas Artes z\xA0bieleho mramoru so svojou kupolou z\xA0necht\xEDkovo-smaragdov\xFDch dla\u017Ed\xEDc \u017Eiaril ved\u013Ea viano\u010Dn\xFDch hviezd a\xA0lamp\xE1\u0161mi osvetlen\xE9ho parku Alameda Central."
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u010Ealeko v\xA0Ju\u017Enom Pacifiku na ostrove Rapa Nui! S\u0148al som klob\xFAk pred piatimi starobyl\xFDmi vyrez\xE1van\xFDmi kamenn\xFDmi sochami moai, ktor\xE9 pod hviezdami ticho st\xE1li na svojej pobre\u017Enej plo\u0161ine."
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches z\xA0miesta, kde sa Tich\xFD oce\xE1n stret\xE1va s\xA0Kalifornskym z\xE1livom. V\xA0Cabo San Lucas sa zlatist\xFD obl\xFAk pl\xE1\u017Ee Lover's Beach vln\xED a\u017E k\xA0skaln\xE9mu \xFAtvaru El Arco a\xA0kaktusom cardon na \xFAtesoch."
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozrite sa na hviezdu na vrchole, ktor\xE1 svieti nad mestom El Paso. Hrejiv\xE9 papierov\xE9 lampi\xF3ny lemovali p\xFA\u0161tne hlinen\xE9 m\xFAry pod \u010Dlenit\xFDm hrebe\u0148om pohoria Franklin Mountains."
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sme dnes v noci jedin\xED, kto let\xED nad Roswellom? S\u0148ali sme \u010Diapky pred zeleno svietiacimi mimozemsk\xFDmi lampami a v\xFDkladom s ne\xF3novou plan\xE9tou na Main Street\u2014dokonca aj soby na ne veselo \u017Emurkli!"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mraziv\xE1 noc v\xA0Skalnat\xFDch vrchoch nad mestom Colorado Springs. Zasne\u017Een\xE9 \u010Derven\xE9 pieskovcov\xE9 ve\u017Ee v\xA0parku Garden of the Gods hrejivo \u017Eiarili pred majest\xE1tnym \u0161t\xEDtom Pikes Peak."
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vesel\xE9 sviatky zo zasne\u017Een\xE9ho Boulderu! Z parku Chautauqua sme zbadali t\xFA obrovsk\xFA \u017Eiariv\xFA hviezdu na hore Flagstaff hne\u010F ved\u013Ea Flatirons\u2014ak\xFD skvel\xFD maj\xE1k pre sane!"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vysoko v\xA0mrazivej wyomingskej noci nad Laramie! Sviato\u010Dn\xE9 svetielka sa mihotali pozd\u013A\u017E historick\xE9ho tehlov\xE9ho depa a\xA0retro sne\u017En\xE9ho vlaku. Z\xA0pl\xE1n\xED vy\u010Dnievali \u017Eulov\xE9 balvany Vedauwoo popr\xE1\u0161en\xE9 snehom."
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Svie\u017Ea zimn\xE1 noc nad Calgary. Leteli sme pozd\u013A\u017E rieky Bow popri zakrivenom \u010Dervenom moste Peace Bridge, pri\u010Dom zasne\u017Een\xE9 brehy osvet\u013Eovala jasn\xE1 panor\xE1ma centra mesta."
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Zasne\u017Een\xE9 \xFAdolie rieky v\xA0Edmontone dnes ve\u010Der. Preleteli sme okolo \u0161tyroch sklenen\xFDch pyram\xEDd Muttart Conservatory, ktor\xE9 sa pred ve\u017Eami v\xA0centre mesta roz\u017Eiarili dozlata, nazeleno a\xA0na\u010Derveno."
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mraziv\xFD pozdrav zo Saskatoonu, mesta mostov! Obleteli sme n\xE1bre\u017En\xFD hotel pripom\xEDnaj\xFAci hrad s\xA0jeho zelenou medenou ve\u017Eou a\xA0ponad obl\xFAkov\xFD most Broadway Bridge sme preleteli nad zamrznutou riekou."
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u010Ealeko na severe v\xA0z\xE1live Echo Bay pri jazere Great Bear Lake! Drsn\xE9 zasne\u017Een\xE9 \xFAtesy, ostrovy zahalen\xE9 v\xA0smrekoch a\xA0nekone\u010Dn\xFD modr\xFD \u013Ead jazera sa rozprestierali pod nami, zatia\u013E \u010Do nad hlavami n\xE1m tancovala pol\xE1rna \u017Eiara."
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tich\xE1 noc v\xA0Yukone nad historick\xFDm mestom Forty Mile. Preleteli sme okolo zasne\u017Een\xFDch zrubov v\xA0Klondike, kde sa pod hviezdami zlieva\xFA zamrznut\xE9 rieky Fortymile a\xA0Yukon."
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Moment, soby v\xA0Missoule takmer zastavili sane! Zbadali roz\u017Eiaren\xFD koloto\u010D rieke Clark Fork a\xA0zat\xFA\u017Eili sa na \u0148om povozi\u0165. Namiesto toho som im s\u013E\xFAbil mrkvu navy\u0161e."
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dnes ve\u010Der som sa zastavil v\xA0Boise. Star\xE9 vlakov\xE9 depo z\xA0roku 1925 vyzer\xE1 n\xE1dherne nad zamrznut\xFDm rybn\xEDkom v\xA0z\xE1hrad\xE1ch Platt Gardens so zasne\u017Een\xFDmi kopcami v\xA0pozad\xED. O\xA0ka\u017Ed\xFD kom\xEDn je tu postaran\xE9."
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozdravujem z\xA0Elka v\xA0Nevade. Pod zasne\u017Een\xFDmi horami Ruby Mountains je obloha pokryt\xE1 hviezdami. Ve\u013Ekolep\xE1 kamenn\xE1 budova s\xFAdu a\xA0osvetlen\xFD ihli\u010Dnan \u017Eiarili v\xA0zimnej noci."
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u010Cerstv\xFD sneh na v\u0161etk\xFDch hor\xE1ch v\xA0Salt Lake City. Preleteli sme nad ly\u017Eiarskymi svahmi a\xA0tichou seda\u010Dkovou lanovkou a\xA0soby takmer po\u017Eiadali o\xA0prezutie kop\xFDt za ly\u017Ee."
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tepl\xE9 p\xFA\u0161tne pozdravy z Phoenixu! Len v Arizone naskladaj\xFA tis\xEDc trblietav\xFDch bielych stepn\xFDch be\u017Ecov pod palmami do obrovsk\xE9ho sviato\u010Dn\xE9ho strom\u010Deka\u2014ani soby sa nedok\xE1zali presta\u0165 chichota\u0165!"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pozorovanie hviezd nad Sonorskou p\xFA\u0161\u0165ou v\xA0Tucsone. Na skalnat\xFDch svahoch sa hrdo t\xFD\u010Dili obrovsk\xE9 rozvetven\xE9 kaktusy saguaro, priamo pod \u017Eiariacimi bielymi kupolami teleskopov na hrebeni."
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xA0San Diegu snehule nepotrebujete. Pri prelete ponad park Balboa som si uvo\u013Enil \u0161\xE1l. V\u0161etky \u010Derven\xE9, zelen\xE9 a\xA0zlat\xE9 svetl\xE1 na budove Botanical Building sa odr\xE1\u017Eali v\xA0jazierku Lily Pond."
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Zdrav\xEDm z\xA0Los Angeles! Zam\xE1val som ve\u013Ek\xE9mu observat\xF3riu so zelenou kupolou hore v\xA0palmami pokryt\xFDch\xA0kopcoch. D\xFAfam, \u017Ee na\u0161e sane cez teleskop nikto nezameral. Mestsk\xE9 svetl\xE1 sa dolu tiahnu a\u017E do nedoh\u013Eadna."
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak\xE9 oslniv\xE9 priv\xEDtanie v Las Vegas! \u017Diariaci retro ne\xF3nov\xFD n\xE1pis sa trblietal pod p\xFA\u0161tnymi hviezdami a osvetlen\xFDmi palmami \u2013 dokonca aj soby chceli r\xFDchlu fotku!"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak\xFD \xFAchvatn\xFD v\xFDh\u013Ead na Yosemitsk\xE9 \xFAdolie! Mesiacom zaliaty El Capitan, zasne\u017Een\xFD Half Dome a\xA0striebrist\xFD vodop\xE1d Bridalveil Fall sa majest\xE1tne vyp\xEDnali nad \u017Eiariacou chatou a\xA0riekou Merced."
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dnes v noci nie je v San Franciscu \u017Eiadna hmla \u2013 ak\xE9 \u0161\u0165astie! Soby si u\u017Eili let priamo ponad most Golden Gate a ten jasn\xFD maj\xE1k na Alcatraze n\xE1m skvele uk\xE1zal cestu k ve\u017Ei Coit Tower!"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky z Reddingu! Soby takmer zastali vo vzduchu, aby sledovali mal\xFD sviato\u010Dn\xFD vl\xE1\u010Dik, ako sa k\u013Eukat\xED medzi \u017Eiariacimi svetlami pri rieke pod zasne\u017Eenou horou Shasta!"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Na min\xFAtu presne nad mestom Eugene v\xA0Oregone! Star\xE9 depo z\xA0\u010Derven\xFDch teh\xE1l hrejivo \u017Eiarilo pri da\u017E\u010Fom zm\xE1\u010Dan\xFDch ko\u013Eajniciach, dvere zdobili vence a\xA0na n\xE1mest\xED sa trblietala jedli\u010Dka."
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vesel\xE9 sviatky z Portlandu v Oregone! Ka\u017Ed\xFD rozpr\xE1vkov\xFD tudorovsk\xFD dom\u010Dek na Peacock Lane \u017Eiaril na da\u017E\u010Fom zm\xE1\u010Danej ulici pod vysok\xFDmi jed\u013Eami\u2014mali sme pocit, \u017Ee let\xEDme po prist\xE1vacej dr\xE1he z cukrov\xFDch pali\u010Diek!"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nad mestom Tacoma som musel sane spomali\u0165. Most Murray Morgan Bridge nad vodnou cestou Foss Waterway r\xE1muje horu Mount Rainier v\xA0dia\u013Eke. N\xE1dhern\xFD poh\u013Ead!"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bezsenn\xE1 a trblietav\xE1 noc v Seattli! \u017Diariaca ve\u017Ea s tanierom na vrchole, ladn\xE9 biele obl\xFAky aj zeleno-biely trajekt osvet\u013Eovali z\xE1liv Elliott Bay."
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\xE1sne sviatky z\xA0vancouversk\xE9ho n\xE1bre\u017Eia! Nad z\xE1livom Burrard Inlet sme nad\u0161ene jasali pri poh\u013Eade na p\xE4\u0165 \u017Eiariacich plachetn\xEDc pri pobre\u017E\xED, ktor\xE9 pod zasne\u017Een\xFDmi horsk\xFDmi \u0161t\xEDtmi svietili sviato\u010Dnou \u010Dervenou a\xA0zelenou."
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xA0meste Prince George, kde sa zlievaj\xFA rieky Nechako a\xA0Fraser. Preleteli sme ponad vysvieten\xFD \u017Eelezni\u010Dn\xFD most Fort George Railway Bridge nad zasne\u017Een\xFDmi smrekmi, zatia\u013E \u010Do n\xE1m nad hlavami tancovala zelen\xE1 pol\xE1rna \u017Eiara."
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hor sa pobre\u017E\xEDm do Sitky na Alja\u0161ke! Zam\xE1val som rozsvieten\xFDm ryb\xE1rskym \u010Dlnom natla\u010Den\xFDm v\xA0pr\xEDstave, zatia\u013E \u010Do spoza vysok\xFDch smrekov sitkansk\xFDch n\xE1s ticho sledovali zasne\u017Een\xE9 \u0161t\xEDty Three Sisters."
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oh\u0148ostroj nad zamrznut\xFDm z\xE1livom Cook Inlet v\xA0Anchorage. Vyhli sme sa jasn\xFDm v\xFDbuchom nad centrom mesta a\xA0zam\xE1vali sme ve\u013Ekej hviezde \u017Eiariacej na zasne\u017Een\xFDch hor\xE1ch Chugach."
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xA0McGrathe na Alja\u0161ke som si na\u0161iel nov\xE9ho kamar\xE1ta. Priamo pri zrubovej chate na zamrznutej rieke Kuskokwim odpo\u010D\xEDvalo \u010Derven\xE9 lietadielko na ly\u017Eiach. R\xE1d vid\xEDm \u010Fal\u0161ieho zimn\xE9ho letca!"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hybajte, chlapci, hybajte! Pr\xE1ve sme preleteli nad sl\xE1vnym smrekov\xFDm cie\u013Eov\xFDm obl\xFAkom v\xA0Nome na Alja\u0161ke, zatia\u013E \u010Do n\xE1m nad hlavami tancovala zelen\xE1 pol\xE1rna \u017Eiara a\xA0na vln\xE1ch sa kol\xEDsal morsk\xFD \u013Ead."
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha z Lihue na Kauai! Soby hne\u010F spomalili, aby sledovali dvojit\xE9 vodop\xE1dy Wailua padaj\xFAce do jazierka v d\u017Eungli obklopen\xE9ho palmami. Po tejto trase si asi doprajem kr\xE1tky \u0161lof\xEDk na pl\xE1\u017Ei!"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha z\xA0Waipahu! Tepl\xFD v\xE1nok na Oahu je po Alja\u0161ke ve\u013Emi pr\xEDjemn\xFD. V\xA0m\xFAzeu Hawaii's Plantation Village lemuj\xFA sviato\u010Dn\xE9 svetl\xE1 \u010Derven\xFA halu, star\xE9 chaty a\xA0palmy."
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha z Moloka\u02BBi! Zam\xE1vali sme na pozdrav vysok\xE9mu bielemu maj\xE1ku na polostrove Kalaupapa, ke\u010F sme sa vzn\xE1\u0161ali okolo zelen\xFDch morsk\xFDch \xFAtesov."
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "To je ale \u0161plechot na Maui! Priamo pod na\u0161imi sa\u0148ami vyskakovali zo z\xE1livu obrovsk\xE9 vr\xE1skavce! Na brehu sa pod pohor\xEDm West Maui vyn\xEDmali roz\u017Eiaren\xE9 palmy a\xA0strom\u010Dek. Takmer hotovo!"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha z\xA0mesta Hilo, na\u0161ej poslednej zast\xE1vky! Dnes ve\u010Der m\xE1 snehov\xFA pokr\xFDvku na vrchole dokonca aj Mauna Kea. Je hne\u010F tam za \u010Derven\xFDm mostom a palmami. Mil\xE1\u010Dik, daj vari\u0165 vodu, u\u017E idem domov!"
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
    <h1>${"Kde je Santa"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"Presk\xFAma\u0165"}</modvil-arrow>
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
      aria-label=${"Cel\xE1 obrazovka"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"Cel\xE1 obrazovka"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"Sledova\u0165 Santu"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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