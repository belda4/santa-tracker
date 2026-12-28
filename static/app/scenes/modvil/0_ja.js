// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_ja.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_ja.js";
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
  <button>${"\u30B5\u30F3\u30BF\u30AF\u30ED\u30FC\u30B9"}</button>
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
    <h1>${"\u30E9\u30A4\u30D6\u30D5\u30A3\u30FC\u30C9"}</h1>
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
    return "\u30B5\u30F3\u30BF\u3055\u3093\u306F\u3082\u3046\u3059\u3050\u5230\u7740\u3057\u307E\u3059";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    return `サンタさんはあと${floor}時間半ほどで到着します`;
  }
  const raw = "\u30B5\u30F3\u30BF\u3055\u3093\u306F\u3042\u3068 {{hours}} \u6642\u9593\u307B\u3069\u3067\u5230\u7740\u3057\u307E\u3059";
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
    <h1>${showArrivalHours ? "\u5230\u7740\u60C5\u5831" : "\u98DB\u3073\u56DE\u3063\u305F\u8DDD\u96E2"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"\u914D\u3063\u305F\u30D7\u30EC\u30BC\u30F3\u30C8\u306E\u6570"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "\u73FE\u5728\u306E\u4F4D\u7F6E" : "\u6B21\u306E\u76EE\u7684\u5730"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "\u51FA\u767A\u307E\u3067\u3042\u3068\u2026" : "\u5230\u7740\u307E\u3067\u3042\u3068..."}</h1>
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
  mailboxLabel: () => "\u30B5\u30F3\u30BF\u306E\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9",
  flip: () => "\u88CF\u8FD4\u3059",
  flipToBack: () => "\u88CF\u8FD4\u3057\u3066\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u8AAD\u3080",
  flipToFront: () => "\u8868\u306B\u623B\u3059",
  download: () => "\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
  share: () => "\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u3092\u5171\u6709",
  journalTitle: () => "\u30B5\u30F3\u30BF\u306E\u65C5\u65E5\u8A18",
  recipientName: () => "\u30AF\u30ED\u30FC\u30B9\u592B\u4EBA",
  recipientStreet: () => "\u30A8\u30EB\u30D5\u901A\u308A 123",
  recipientCity: () => "\u5317\u6975 88888",
  madeWithGemini: () => "Gemini \u3067\u4F5C\u6210",
  nextStop: city => "\u6B21\u306F{city}\u3078\u51FA\u767A\uFF01".replace('{city}', city),
  santaSignature: () => "\u30B5\u30F3\u30BF",
  emptyMailbox: () => "\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u306F\u307E\u3060\u5C4A\u3044\u3066\u3044\u307E\u305B\u3093\u3002\u30B5\u30F3\u30BF\u304C\u4E16\u754C\u5404\u5730\u3092\u8A2A\u308C\u305F\u3089\u3001\u307E\u305F\u898B\u306B\u6765\u3066\u304F\u3060\u3055\u3044\u3002",
  previous: () => "\u524D\u306E\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9",
  next: () => "\u6B21\u306E\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9",
  viewAll: () => "\u3059\u3079\u3066\u306E\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u3092\u898B\u308B",
  back: () => "\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u306B\u623B\u308B",
  close: () => "\u30DD\u30B9\u30C8\u3092\u9589\u3058\u308B"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city}\u306F\u3068\u3066\u3082\u7D20\u6575\u306A\u8857\u3067\u3057\u305F\uFF01\u30D7\u30EC\u30BC\u30F3\u30C8\u3092\u5168\u90E8\u914D\u308A\u7D42\u3048\u305F\u3042\u3068\u3001\u304A\u3044\u3057\u3044\u304A\u83D3\u5B50\u306B\u5922\u4E2D\u306B\u306A\u3063\u3066\u3001\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u7528\u306E\u5199\u771F\u3092\u64AE\u308A\u5FD8\u308C\u3066\u3057\u307E\u3044\u307E\u3057\u305F\u3002\u6765\u5E74\u306F\u30AF\u30C3\u30AD\u30FC\u3092\u3064\u307E\u3080\u524D\u306B\u5199\u771F\u3092\u64AE\u308A\u307E\u3059\u306D\uFF01"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "\u4ECA\u591C\u306E{city}\u306F\u3068\u3066\u3082\u7A4F\u3084\u304B\u3067\u3057\u305F\uFF01\u3059\u3079\u3066\u306E\u30D7\u30EC\u30BC\u30F3\u30C8\u3092\u5FCD\u3073\u8DB3\u3067\u5C4A\u3051\u307E\u3057\u305F\u304C\u3001\u97F3\u3092\u7ACB\u3066\u306A\u3044\u3088\u3046\u306B\u30AB\u30E1\u30E9\u306E\u30B7\u30E3\u30C3\u30BF\u30FC\u3092\u5207\u308B\u306E\u306F\u6211\u6162\u3057\u307E\u3057\u305F\u3002\u3054\u5FC3\u914D\u306A\u304F\u3001\u6765\u5E74\u306E\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9 \u30EA\u30B9\u30C8\u306E\u4E00\u756A\u4E0A\u306B\u5165\u308C\u3066\u3042\u308A\u307E\u3059\u3088\uFF01"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "{city}\u306F\u6700\u9AD8\u306B\u697D\u3057\u304B\u3063\u305F\u3067\u3059\uFF01\u5C4B\u6839\u306E\u4E0A\u3092\u6ED1\u308B\u3088\u3046\u306B\u98DB\u3073\u306A\u304C\u3089\u30D7\u30EC\u30BC\u30F3\u30C8\u3092\u914D\u308A\u307E\u3057\u305F\u304C\u3001\u30C8\u30CA\u30AB\u30A4\u306E1\u982D\u304C\u5927\u306F\u3057\u3083\u304E\u3057\u3066\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u306E\u5199\u771F\u306B\u5199\u308A\u8FBC\u3093\u3067\u3057\u307E\u3044\u307E\u3057\u305F\uFF01\u6765\u5E74\u306F\u3046\u307E\u304F\u64AE\u308C\u308B\u3068\u3044\u3044\u3067\u3059\u306D\uFF01"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "{city}\u306F\u697D\u3057\u3044\u3046\u3061\u306B\u4E00\u77AC\u3067\u904E\u304E\u3066\u3044\u304D\u307E\u3057\u305F\uFF01\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u6642\u9593\u901A\u308A\u306B\u30D7\u30EC\u30BC\u30F3\u30C8\u3092\u5C4A\u3051\u3088\u3046\u3068\u5168\u901F\u529B\u3067\u98DB\u3093\u3060\u306E\u3067\u3001\u30DD\u30B9\u30C8\u30AB\u30FC\u30C9\u3092\u51FA\u3059\u6687\u3082\u3042\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u6765\u5E74\u306E\u305F\u3081\u306B\u7279\u5225\u306A\u5207\u624B\u3092\u53D6\u3063\u3066\u304A\u304D\u307E\u3059\u306D\uFF01"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "{city}\u306F\u30EA\u30B9\u30C8\u306B\u30D7\u30EC\u30BC\u30F3\u30C8\u304C\u304E\u3063\u3057\u308A\u3042\u3063\u3066\u3001\u30AB\u30E1\u30E9\u304C\u305D\u308A\u306E\u4E00\u756A\u5E95\u306B\u57CB\u3082\u308C\u3066\u3057\u307E\u3044\u307E\u3057\u305F\uFF01\u30D7\u30EC\u30BC\u30F3\u30C8\u306F\u3059\u3079\u3066\u7121\u4E8B\u306B\u5C4A\u3051\u307E\u3057\u305F\u3088\u3002\u6765\u5E74\u306F\u30B3\u30FC\u30C8\u306E\u30DD\u30B1\u30C3\u30C8\u306B\u30AB\u30E1\u30E9\u3092\u5165\u308C\u3066\u304A\u304D\u307E\u3059\u306D\uFF01"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4ECA\u591C\u6700\u521D\u306E\u76EE\u7684\u5730\u306F\u96EA\u306E\u30D7\u30ED\u30F4\u30A3\u30C7\u30CB\u30E4\u3067\u3059\u3002\u30C8\u30CA\u30AB\u30A4\u304C\u30A8\u30DE\u6E7E\u3092\u99C6\u3051\u629C\u3051\u308B\u4E2D\u3001\u6E2F\u306E\u706F\u308A\u304C\u6C37\u306E\u4E0A\u3067\u30AD\u30E9\u30AD\u30E9\u3068\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u51CD\u3066\u3064\u304F\u51AC\u306E\u591C\u3067\u3082\u3001\u30A2\u30CA\u30C7\u30A3\u30EA\u306E\u30AB\u30E9\u30D5\u30EB\u306A\u5BB6\u3005\u306F\u30DB\u30EA\u30C7\u30FC \u30B7\u30FC\u30BA\u30F3\u306E\u304A\u795D\u3044\u30E0\u30FC\u30C9\u3067\u6E29\u304B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3059\uFF01\u30C0\u30C3\u30B7\u30E3\u30FC\u3068\u30C0\u30F3\u30B5\u30FC\u306F\u3059\u3067\u306B\u7D76\u597D\u8ABF\u3067\u3059\u3002"
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30D0\u30C1\u30E3\u6E7E\u306E\u96C4\u5927\u306A\u666F\u8272\uFF01\u304D\u3089\u3081\u304F\u4E00\u9762\u306E\u661F\u7A7A\u306E\u4E0B\u3001\u96EA\u3092\u307E\u3068\u3063\u305F\u30AB\u30E0\u30C1\u30E3\u30C4\u30AB\u706B\u5C71\u3092\u6ED1\u308B\u3088\u3046\u306B\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30DE\u30B8\u30E5\u30ED\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u7A4F\u3084\u304B\u306A\u30E9\u30B0\u30FC\u30F3\u3068\u5E83\u5927\u306A\u592A\u5E73\u6D0B\u306E\u72ED\u9593\u306B\u3042\u308B\u7D30\u9577\u3044\u30B5\u30F3\u30B4\u74B0\u7901\u306B\u6CBF\u3063\u3066\u3001\u5149\u306E\u5E2F\u304C\u7D9A\u3044\u3066\u3044\u307E\u3059\u3002"
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30BF\u30E9\u30EF\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u8D64\u9053\u76F4\u4E0B\u306E\u6696\u304B\u3044\u98A8\u306B\u30E4\u30B7\u306E\u8449\u304C\u30B5\u30E9\u30B5\u30E9\u3068\u63FA\u308C\u308B\u4E2D\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u304D\u3089\u3081\u304F\u30B5\u30F3\u30B4\u7901\u306E\u4E0A\u3092\u305D\u308A\u3092\u5F15\u3044\u3066\u9032\u307F\u307E\u3059\u3002"
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5C0F\u3055\u306A\u30D5\u30CA\u30D5\u30C6\u30A3\u5CF6\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u4ECA\u591C\u306E\u30E9\u30B0\u30FC\u30F3\u306F\u3068\u3066\u3082\u7A4F\u3084\u304B\u3067\u3001\u591C\u7A7A\u306E\u661F\u304C\u6C34\u9762\u306B\u6D6E\u304B\u3093\u3067\u3044\u308B\u3088\u3046\u306B\u898B\u3048\u307E\u3059\u3002"
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5C0F\u3055\u306A\u30A2\u30BF\u30D5\u5CF6\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30B3\u30B3\u30E4\u30B7\u306E\u751F\u3044\u8302\u308B\u30B5\u30F3\u30B4\u74B0\u7901\u304C\u3001\u30C8\u30B1\u30E9\u30A6\u3067\u6700\u3082\u9759\u304B\u306A\u30E9\u30B0\u30FC\u30F3\u3092\u53D6\u308A\u56F2\u3093\u3067\u3044\u307E\u3059\u3002\u30C8\u30CA\u30AB\u30A4\u306F\u6751\u5168\u4F53\u3092\u8EFD\u5FEB\u306B\u5468\u56DE\u3057\u307E\u3057\u305F\u3002"
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30D4\u30A2\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30F4\u30A1\u30A8\u30A2\u5C71\u3068\u6E2F\u306E\u4E0A\u7A7A\u3092\u65CB\u56DE\u3057\u3066\u3044\u308B\u3068\u3001\u5357\u56FD\u306E\u6696\u304B\u306A\u7A7A\u6C17\u3068\u967D\u6C17\u306A\u5CF6\u306E\u6B4C\u304C\u8FCE\u3048\u3066\u304F\u308C\u307E\u3057\u305F\u3002"
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B9\u30D0\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u7DD1\u8C4A\u304B\u306A\u4E18\u3068\u6E2F\u306E\u706F\u308A\u306B\u5F69\u3089\u308C\u305F\u3001\u9B54\u6CD5\u306E\u3088\u3046\u306B\u7F8E\u3057\u3044\u30D5\u30A3\u30B8\u30FC\u306E\u5CF6\u4E2D\u306B\u3001\u30D7\u30EC\u30BC\u30F3\u30C8\u3092\u5C4A\u3051\u3066\u56DE\u308A\u307E\u3057\u305F\u3002"
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30BF\u30DE\u30AD \u30DE\u30AB\u30A6\u30E9\u30A6\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u8D64\u3068\u7DD1\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u9AD8\u3044\u5C16\u5854\u3068\u304D\u3089\u3081\u304F\u8857\u4E26\u307F\u3001\u305D\u3057\u3066\u30E8\u30C3\u30C8\u304C\u505C\u6CCA\u3059\u308B\u306B\u304E\u3084\u304B\u306A\u30EF\u30A4\u30C6\u30DE\u30BF\u6E7E\u306E\u4E0A\u7A7A\u3092\u3001\u305D\u308A\u3067\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002"
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4ECA\u591C\u306E\u30A6\u30A7\u30EA\u30F3\u30C8\u30F3\u306F\u98A8\u3082\u3042\u308A\u307E\u305B\u3093\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u3001\u6E2F\u306E\u4E0A\u306E\u7DD1\u306E\u4E18\u3092\u767B\u308B\u5C0F\u3055\u306A\u8D64\u3044\u30B1\u30FC\u30D6\u30EB\u30AB\u30FC\u3068\u304B\u3051\u3063\u3053\u3092\u3057\u3001\u9F3B\u306E\u5DEE\u3067\u52DD\u3061\u307E\u3057\u305F\uFF01"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30AF\u30E9\u30A4\u30B9\u30C8\u30C1\u30E3\u30FC\u30C1\u306B\u590F\u304C\u3084\u3063\u3066\u304D\u307E\u3057\u305F\u3002\u305D\u308A\u304B\u3089\u898B\u4E0B\u308D\u3059\u3068\u3001\u30A8\u30A4\u30DC\u30F3\u5DDD\u306B\u67B6\u304B\u308B\u6A4B\u3092\u53E4\u3044\u8DEF\u9762\u96FB\u8ECA\u304C\u3086\u3063\u304F\u308A\u3068\u6E21\u308A\u3001\u5DDD\u5CB8\u3067\u306F\u67F3\u306E\u6728\u304C\u63FA\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3053\u3053\u306F\u307E\u308B\u3067\u5357\u6975\u306E\u6211\u304C\u5BB6\u306B\u3044\u308B\u3088\u3046\u3067\u3059\uFF01\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u5DE8\u5927\u306A\u6C37\u5C71\u3092\u898B\u3064\u3081\u308B\u4E2D\u3001\u30DE\u30AF\u30DE\u30FC\u30C9\u57FA\u5730\u306B\u6E29\u304B\u3044\u30DB\u30EA\u30C7\u30FC\u306E\u8D08\u308A\u7269\u3092\u5C4A\u3051\u307E\u3057\u305F\u3002"
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30AF\u30A4\u30FC\u30F3\u30BA\u30BF\u30A6\u30F3\u306E\u773A\u3081\u306F\u3001\u307E\u3055\u306B\u7D76\u666F\u3067\u3059\u3002\u30EF\u30AB\u30C6\u30A3\u30D7\u6E56\u306E\u6C34\u9762\u306B\u3001\u30EA\u30DE\u30FC\u30AB\u30D6\u30EB\u30BA\u5C71\u8108\u306E\u967A\u3057\u3044\u5CF0\u3005\u304C\u6620\u3057\u51FA\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002\u3064\u3044\u3001\u305D\u308A\u3092\u505C\u3081\u3066\u898B\u3068\u308C\u3066\u3057\u307E\u3044\u305D\u3046\u306B\u306A\u308A\u307E\u3057\u305F\u3002"
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30CC\u30E1\u30A2\u304B\u3089\u30DC\u30F3\u30BD\u30EF\u30FC\u30EB\uFF01\u30B3\u30B3\u30C6\u30A3\u30A8\u5E83\u5834\u306F\u30B3\u30B3\u30E4\u30B7\u306E\u4E0B\u3067\u304D\u3089\u3081\u304D\u3001\u6B74\u53F2\u3042\u308B\u97F3\u697D\u5802\u306E\u307E\u308F\u308A\u306B\u306F\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u304C\u8F1D\u304D\u3001\u5E83\u5834\u306B\u306F\u5DE8\u5927\u306A\u30AF\u30EA\u30B9\u30DE\u30B9\u30C4\u30EA\u30FC\u304C\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3088\uFF01"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9759\u304B\u306A\u5357\u56FD\u306E\u5CF6\u3001\u30AE\u30BE\u3067\u3061\u3087\u3063\u3068\u4E00\u4F11\u307F\u3002\u30E9\u30B0\u30FC\u30F3\u306B\u5EFA\u3064\u5C0F\u3055\u306A\u9AD8\u5E8A\u5F0F\u306E\u5BB6\u3005\u306E\u4E0A\u7A7A\u3092\u98DB\u3076\u3068\u3001\u305D\u306E\u5411\u3053\u3046\u306B\u30B3\u30ED\u30F3\u30D0\u30F3\u30AC\u30E9\u5CF6\u306E\u5DE8\u5927\u306A\u5186\u9310\u72B6\u306E\u706B\u5C71\u304C\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306B\u8986\u308F\u308C\u305F\u30B5\u30CF\u30EA\u30F3\u5CF6\u306E\u4E0A\u7A7A\u3092\u901A\u904E\u3057\u3066\u3044\u307E\u3059\u3002\u30E6\u30B8\u30CE\u30B5\u30CF\u30EA\u30F3\u30B9\u30AF\u306E\u3059\u3050\u5916\u308C\u3067\u306F\u3001\u30B9\u30AD\u30FC\u30B4\u30F3\u30C9\u30E9\u304C\u8857\u4E26\u307F\u306E\u4E0A\u3092\u5C71\u306B\u5411\u304B\u3063\u3066\u767B\u3063\u3066\u3044\u307E\u3057\u305F\u3002\u305D\u308A\u3067\u6ED1\u3063\u305F\u3089\u3059\u3054\u304F\u697D\u3057\u305D\u3046\uFF01"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u723D\u3084\u304B\u306A\u6F6E\u98A8\u304C\u9999\u308B\u30A6\u30E9\u30B8\u30AA\u30B9\u30C8\u30AF\uFF01\u96EA\u306B\u8986\u308F\u308C\u305F\u5CAC\u306E\u5148\u3067\u3001\u5C0F\u3055\u306A\u767D\u3044\u30C8\u30AB\u30EC\u30D5\u30B9\u30AD\u30FC\u706F\u53F0\u304C\u8F1D\u304D\u3001\u6D77\u5CE1\u306E\u5411\u3053\u3046\u3067\u306F\u3001\u9060\u304F\u306B\u898B\u3048\u308B\u30EB\u30FC\u30B9\u30AD\u30FC\u6A4B\u306E\u4E3B\u5854\u304C\u77AC\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4E9C\u71B1\u5E2F\u306E\u7236\u5CF6\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u6728\u88FD\u306E\u5C55\u671B\u53F0\u304B\u3089\u898B\u4E0B\u308D\u3059\u4E8C\u898B\u6E7E\u3067\u30B6\u30C8\u30A6\u30AF\u30B8\u30E9\u306E\u3064\u304C\u3044\u304C\u30D6\u30EA\u30FC\u30C1\u30F3\u30B0\u3057\u3066\u3044\u308B\u306E\u3092\u3001\u30B3\u30E1\u30C3\u30C8\u304C\u898B\u3064\u3051\u307E\u3057\u305F\u3002"
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30CF\u30AC\u30CB\u30A2\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30B0\u30A2\u30E0\u306F\u3068\u3066\u3082\u6696\u304B\u304F\u3066\u3001\u3042\u3084\u3046\u304F\u624B\u888B\u3092\u8131\u3044\u3067\u3057\u307E\u3046\u3068\u3053\u308D\u3067\u3057\u305F\u3002\u30E4\u30B7\u306E\u6728\u7ACB\u3061\u306B\u6CBF\u3063\u3066\u98DB\u3093\u3067\u3044\u304F\u3068\u3001\u591C\u9593\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u53E4\u4EE3\u30C1\u30E3\u30E2\u30ED\u6587\u5316\u306E\u30E9\u30C3\u30C6\u30B9\u30C8\u30FC\u30F3\u3092\u898B\u3064\u3051\u307E\u3057\u305F\u3002"
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30DD\u30FC\u30C8\u30E2\u30EC\u30B9\u30D3\u30FC\u306B\u624B\u3092\u632F\u3063\u3066\u6328\u62F6\u3057\u307E\u3057\u305F\u3002\u30EF\u30A4\u30AC\u30CB\u306B\u3042\u308B\u9AD8\u3044\u30E4\u30B7\u306E\u6728\u306B\u56F2\u307E\u308C\u305F\u56FD\u4F1A\u8B70\u4E8B\u5802\u306E\u5927\u304D\u304F\u5E83\u304C\u308B\u5C4B\u6839\u304C\u3001\u591C\u7A7A\u306B\u6D6E\u304B\u3073\u4E0A\u304C\u3063\u3066\u5802\u3005\u3068\u3057\u3066\u898B\u3048\u307E\u3057\u305F\u3002"
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u71B1\u5E2F\u306E\u30B1\u30A2\u30F3\u30BA\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u771F\u591C\u4E2D\u3067\u3082\u3001\u6D77\u8FBA\u306E\u904A\u6B69\u9053\u306B\u6CBF\u3063\u305F\u30B3\u30B3\u30CA\u30C3\u30C4\u4E26\u6728\u3092\u6696\u304B\u3044\u6D77\u98A8\u304C\u901A\u308A\u629C\u3051\u3001\u9759\u304B\u306A\u5165\u308A\u6C5F\u306E\u4E0A\u306B\u306F\u661F\u304C\u307E\u305F\u305F\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u3053\u3053\u3067\u306F\u3001\u624B\u888B\u306F\u4E0D\u8981\u3067\u3057\u305F\u3002"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30BF\u30A6\u30F3\u30BA\u30D3\u30EB\u3067\u306F\u590F\u306E\u305D\u3088\u98A8\u304C\u5FC3\u5730\u826F\u304F\u5439\u3044\u3066\u3044\u307E\u3059\u3002\u6D77\u8FBA\u306E\u904A\u6B69\u9053\u3068\u773C\u4E0B\u3067\u304D\u3089\u3081\u304F\u30DE\u30EA\u30FC\u30CA\u306E\u4E0A\u306B\u305D\u3073\u3048\u308B\u30AD\u30E3\u30C3\u30B9\u30EB\u30D2\u30EB\u306E\u5927\u304D\u306A\u30D4\u30F3\u30AF\u8272\u306E\u659C\u9762\u306E\u3059\u3050\u6A2A\u3092\u901A\u904E\u3057\u307E\u3057\u305F\u3002"
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6E80\u5929\u306E\u661F\u304C\u5E83\u304C\u308B\u30DE\u30C3\u30AB\u30A4\u306E\u6D77\u5CB8\u304B\u3089\u3054\u3042\u3044\u3055\u3064\uFF01\u5CA9\u306E\u5CAC\u306E\u305D\u3070\u306E\u9759\u304B\u306A\u7802\u6D5C\u306B\u3001\u30AB\u30F3\u30AC\u30EB\u30FC\u306E\u5C0F\u3055\u306A\u7FA4\u308C\u304C\u3074\u3087\u3093\u3074\u3087\u3093\u51FA\u3066\u304D\u3066\u3001\u7A7A\u3092\u98DB\u3076\u307C\u304F\u305F\u3061\u3092\u898B\u4E0A\u3052\u3066\u3044\u305F\u3088\uFF01"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u661F\u306E\u8F1D\u304F\u30D6\u30EA\u30B9\u30D9\u30F3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30AB\u30F3\u30AC\u30EB\u30FC \u30DD\u30A4\u30F3\u30C8\u306E\u4E0A\u7A7A\u3092\u901A\u308A\u904E\u304E\u308B\u3068\u304D\u3001\u5DDD\u306B\u67B6\u304B\u308B\u30B9\u30C8\u30FC\u30EA\u30FC \u30D6\u30EA\u30C3\u30B8\u306E\u9244\u9AA8\u30C8\u30E9\u30B9\u304C\u795D\u796D\u611F\u3092\u5F69\u308B\u8D64\u3068\u7DD1\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u592A\u967D\u304C\u307E\u3076\u3057\u3044\u2026\u304A\u3063\u3068\u3001\u661F\u7A7A\u306E\u30B7\u30C9\u30CB\u30FC\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u6709\u540D\u306A\u767D\u3044\u5E06\u306E\u5C4B\u6839\u304C\u6E7E\u3092\u7167\u3089\u3059\u4E2D\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u5927\u304D\u306A\u30CF\u30FC\u30D0\u30FC \u30D6\u30EA\u30C3\u30B8\u306E\u4E0B\u3067\u30D5\u30A7\u30EA\u30FC\u3068\u304B\u3051\u3063\u3053\u3057\u3088\u3046\u3068\u3057\u3066\u3044\u307E\u3057\u305F\u3002\u96EA\u306E\u5439\u304D\u3060\u307E\u308A\u3088\u308A\u305A\u3063\u3068\u3044\u3044\u3067\u3059\u306D\uFF01"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A4\u30E9\u30EF\u30E9\u6D77\u5CB8\u3092\u30A6\u30ED\u30F3\u30B4\u30F3\u307E\u3067\u30AF\u30EB\u30FC\u30B8\u30F3\u30B0\uFF01\u6D77\u306E\u767D\u6CE2\u306E\u3059\u3050\u4E0A\u3067\u3001\u6025\u306A\u5D16\u306B\u6CBF\u3063\u3066\u5927\u304D\u306A\u66F2\u7DDA\u3092\u63CF\u304F\u30B7\u30FC \u30AF\u30EA\u30D5 \u30D6\u30EA\u30C3\u30B8\u306F\u3001\u4ED6\u3067\u306F\u898B\u3089\u308C\u306A\u3044\u7D76\u666F\u3067\u3059\u3002"
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4ECA\u591C\u306E\u30AD\u30E3\u30F3\u30D9\u30E9\u306F\u3001\u660E\u308B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3059\u3002\u30D0\u30FC\u30EA\u30FC \u30B0\u30EA\u30D5\u30A3\u30F3\u6E56\u306E\u4E0A\u3092\u4F4E\u7A7A\u98DB\u884C\u3059\u308B\u3068\u3001\u590F\u306E\u7A4F\u3084\u304B\u306A\u6C34\u9762\u306B\u6C34\u8FBA\u306E\u6E29\u304B\u306A\u706F\u308A\u3068\u307E\u3070\u3086\u304F\u8F1D\u304F\u5674\u6C34\u304C\u63FA\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E1\u30EB\u30DC\u30EB\u30F3\u306E\u30E4\u30E9\u5DDD\u6CBF\u3044\u3092\u75BE\u8D70\u3057\u307E\u3059\uFF01\u7DD1\u8272\u306E\u30D8\u30EA\u30C6\u30FC\u30B8 \u30C8\u30E9\u30E0\u304C\u3001\u30D5\u30EA\u30F3\u30C0\u30FC\u30B9 \u30B9\u30C8\u30EA\u30FC\u30C8\u99C5\u304B\u3089\u30D7\u30EA\u30F3\u30BB\u30B9 \u30D6\u30EA\u30C3\u30B8\u3092\u6E21\u308A\u3001\u30A2\u30FC\u30C8\u30BB\u30F3\u30BF\u30FC\u306E\u8F1D\u304F\u5C16\u5854\u306B\u5411\u304B\u3063\u3066\u30AC\u30BF\u30B4\u30C8\u3068\u8D70\u3063\u3066\u3044\u304D\u307E\u3057\u305F\u3002"
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30BF\u30B9\u30DE\u30CB\u30A2\u3092\u5357\u4E0B\u3057\u3066\u843D\u3061\u7740\u3044\u305F\u96F0\u56F2\u6C17\u306E\u30DB\u30D0\u30FC\u30C8\u3078\uFF01\u30A6\u30A7\u30EA\u30F3\u30C8\u30F3\u5C71\u306E\u5D16\u304B\u3089\u898B\u4E0B\u308D\u3059\u30B5\u30E9\u30DE\u30F3\u30AB \u30D7\u30EC\u30A4\u30B9\u306E\u7802\u5CA9\u306E\u5009\u5EAB\u3068\u6E2F\u306E\u30E8\u30C3\u30C8\u304C\u6E29\u304B\u3044\u8F1D\u304D\u3092\u653E\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30C7\u30EC\u30FC\u30C9\u306F\u306A\u3093\u3066\u83EF\u3084\u304B\u306A\u304A\u796D\u308A\u9A12\u304E\u306E\u5149\u666F\u3067\u3057\u3087\u3046\uFF01\u30D3\u30AF\u30C8\u30EA\u30A2 \u30B9\u30AF\u30A8\u30A2\u306E\u4E0A\u3092\u98DB\u3093\u3067\u884C\u304F\u3068\u3001\u6B74\u53F2\u3042\u308B\u90F5\u4FBF\u5C40\u306E\u6642\u8A08\u5854\u306E\u3059\u3050\u6A2A\u306B\u3001\u7F8E\u3057\u304F\u98FE\u308A\u4ED8\u3051\u3089\u308C\u305F\u5DE8\u5927\u306A\u30C4\u30EA\u30FC\u304C\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5E83\u5927\u306A\u30A2\u30A6\u30C8\u30D0\u30C3\u30AF\u306E\u661F\u7A7A\u306E\u4E0B\u3001\u30A2\u30EA\u30B9 \u30B9\u30D7\u30EA\u30F3\u30B0\u30B9\u306B\u3084\u3063\u3066\u304D\u307E\u3057\u305F\u3002\u5E72\u4E0A\u304C\u3063\u3066\u7802\u5730\u306B\u306A\u3063\u305F\u30C8\u30C3\u30C9\u5DDD\u306B\u6CBF\u3063\u3066\u3001\u30D8\u30D3\u30FC\u30C4\u30EA\u30FC \u30AE\u30E3\u30C3\u30D7\u306E\u8D64\u3044\u5CA9\u58C1\u306E\u9593\u3092\u901A\u308A\u629C\u3051\u307E\u3057\u305F\u3002\u7A7A\u306B\u306F\u96F2\u3072\u3068\u3064\u3042\u308A\u307E\u305B\u3093\u3002"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C8\u30C3\u30D7\u30A8\u30F3\u30C9\u306E\u6696\u304B\u306A\u98A8\u304C\u5439\u304F\u30C0\u30FC\u30A6\u30A3\u30F3 \u30CF\u30FC\u30D0\u30FC\u3002\u30CE\u30FC\u30B6\u30F3 \u30C6\u30EA\u30C8\u30EA\u30FC\u306E\u7A4F\u3084\u304B\u306A\u591C\u3001\u30B9\u30C8\u30FC\u30AF\u30B9 \u30D2\u30EB \u30EF\u30FC\u30D5\u306E\u7E41\u83EF\u8857\u306E\u305D\u3070\u3067\u3001\u6E2F\u306E\u30AF\u30EB\u30FC\u30BA\u8239\u304C\u3086\u3089\u3086\u3089\u3068\u63FA\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u9999\u6599\u8AF8\u5CF6\u306E\u30A2\u30F3\u30DC\u30F3\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u6728\u88FD\u306E\u30A2\u30A6\u30C8\u30EA\u30AC\u30FC \u30AB\u30CC\u30FC\u306E\u771F\u4E0A\u3067\u306F\u3001\u30A2\u30F3\u30DC\u30F3\u6E7E\u3092\u307E\u305F\u3050\u30E1\u30E9\u30D7\u30C6\u30A3\u6A4B\u306E\u9BAE\u3084\u304B\u306A\u8D64\u5854\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6C96\u7E04\u306E\u90A3\u8987\u304B\u3089\u3081\u3093\u305D\u30FC\u308C\uFF01\u66F2\u7DDA\u3092\u63CF\u304F\u77F3\u57A3\u306E\u4E0A\u306B\u306F\u3001\u6731\u8272\u306E\u9996\u91CC\u57CE\u304C\u9AD8\u304F\u305D\u3073\u3048\u3001\u71B1\u5E2F\u306E\u30E4\u30B7\u306E\u6728\u3068\u6F84\u3093\u3060\u5CF6\u306E\u6D77\u3092\u898B\u4E0B\u308D\u3057\u3066\u3044\u307E\u3057\u305F\u3002\u5317\u6975\u3088\u308A\u305A\u3063\u3068\u6696\u304B\u3044\u3067\u3059\u306D\uFF01"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u798F\u5CA1\u306E\u591C\u306F\u5927\u8CD1\u308F\u3044\u3067\u3059\u3002\u90A3\u73C2\u5DDD\u6CBF\u3044\u306B\u4E26\u3093\u3060\u706F\u308A\u304C\u3068\u3082\u308B\u30E9\u30FC\u30E1\u30F3\u5C4B\u53F0\u306E\u3059\u3050\u80CC\u5F8C\u3067\u3001\u4E2D\u6D32\u306E\u30D3\u30EB\u7FA4\u304C\u9BAE\u3084\u304B\u306A\u30CD\u30AA\u30F3\u306B\u7167\u3089\u3057\u51FA\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002\u7F8E\u5473\u3057\u305D\u3046\u306A\u5302\u3044\u304C\u7A7A\u307E\u3067\u6F02\u3063\u3066\u304D\u307E\u3057\u305F\u3002"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u91DC\u5C71\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u5DE8\u5927\u306A 2 \u968E\u5EFA\u3066\u306E\u5E83\u5B89\u5927\u6A4B\u304C\u3001\u5E83\u5B89\u91CC\u6D77\u6C34\u6D74\u5834\u304B\u3089\u30DE\u30EA\u30F3\u30B7\u30C6\u30A3\u306E\u9AD8\u5C64\u30D3\u30EB\u7FA4\u307E\u3067\u306E\u6E7E\u5168\u4F53\u3092\u7167\u3089\u3057\u3066\u304F\u308C\u307E\u3057\u305F\u3002"
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306E\u4EAC\u90FD\u306F\u5FC3\u5B89\u3089\u3050\u60C5\u666F\u3067\u3059\u3002\u63D0\u706F\u306E\u6E29\u304B\u3044\u5149\u3001\u9759\u8B10\u306A\u6728\u9020\u5BB6\u5C4B\u306E\u5C4B\u6839\u3092\u3046\u3063\u3059\u3089\u3068\u8986\u3046\u65B0\u96EA\u3001\u305D\u3057\u3066\u706F\u308A\u306B\u7167\u3089\u3055\u308C\u305F\u5EAD\u5712\u306E\u6C60\u3002\u601D\u308F\u305A\u71B1\u3044\u304A\u8336\u3067\u4E00\u670D\u3057\u305F\u304F\u306A\u3063\u3066\u3057\u307E\u3044\u307E\u3057\u305F\u3002"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u606F\u3092\u306E\u3080\u307B\u3069\u7F8E\u3057\u3044\u5BCC\u58EB\u5C71\u306E\u51AC\u306E\u591C\uFF01\u96EA\u3092\u51A0\u3057\u305F\u5C71\u9802\u304C\u6CB3\u53E3\u6E56\u306E\u9759\u304B\u306A\u6C34\u9762\u306B\u304F\u3063\u304D\u308A\u3068\u6620\u3057\u51FA\u3055\u308C\u3001\u6E56\u7554\u306E\u6E29\u304B\u306A\u5BBF\u306E\u508D\u3089\u3067\u7F8E\u3057\u3044\u9006\u3055\u5BCC\u58EB\u3068\u306A\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6A2A\u6D5C\u306E\u307F\u306A\u3068\u307F\u3089\u3044\u306E\u30A6\u30A9\u30FC\u30BF\u30FC\u30D5\u30ED\u30F3\u30C8\u4E0A\u7A7A\u3092\u99C6\u3051\u3066\u3044\u307E\u3059\uFF01\u5DE8\u5927\u306A\u89B3\u89A7\u8ECA\u3001\u8D64\u30EC\u30F3\u30AC\u5009\u5EAB\u3001\u5E06\u5F62\u306E\u30DB\u30C6\u30EB\u304C\u3001\u51AC\u306E\u6E7E\u3092\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6771\u4EAC\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u516C\u5712\u306E\u6728\u3005\u306E\u4E0A\u306B\u305D\u3073\u3048\u308B\u6731\u8272\u306E\u9AD8\u3044\u30BF\u30EF\u30FC\u304C\u3001\u307E\u308B\u3067\u5DE8\u5927\u306A\u30DB\u30EA\u30C7\u30FC \u30AD\u30E3\u30F3\u30C9\u30EB\u306E\u3088\u3046\u306B\u8857\u4E26\u307F\u5168\u4F53\u3092\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002\u5C4B\u6839\u304C\u6570\u3048\u304D\u308C\u306A\u3044\u307B\u3069\u3042\u308A\u307E\u3059\u304C\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u8DB3\u304C\u901F\u3044\u306E\u3067\u5B89\u5FC3\u3067\u3059\uFF01"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u300C\u675C\u306E\u90FD\u300D\u4ED9\u53F0\u306E\u4E0A\u7A7A\u306F\u304D\u3089\u3081\u304F\u591C\u3067\u3059\uFF01\u96EA\u306E\u5B9A\u7985\u5BFA\u901A\u306B\u4E26\u3076\u4F55\u767E\u672C\u3082\u306E\u30B1\u30E4\u30AD\u304C\u5149\u308A\u8F1D\u304D\u3001\u305D\u308A\u306E\u771F\u4E0B\u3067\u51AC\u306E\u591C\u7A7A\u3044\u3063\u3071\u3044\u3092\u660E\u308B\u304F\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3053\u3053\u304B\u3089\u898B\u4E0B\u308D\u3059\u51FD\u9928\u306E\u666F\u8272\u306B\u306F\u3001\u8AB0\u3082\u304C\u611F\u52D5\u3059\u308B\u306F\u305A\u3067\u3059\u3002\u305D\u308A\u306E\u4E0B\u3067\u306F\u3001\u51FD\u9928\u5C71\u306E\u3075\u3082\u3068\u3067\u96EA\u306B\u8986\u308F\u308C\u305F\u4E94\u7A1C\u90ED\u304C\u5DE8\u5927\u306A\u91D1\u8272\u306E\u661F\u306E\u3088\u3046\u306B\u8F1D\u3044\u3066\u3044\u307E\u3059\u3002\u79C1\u306E\u5730\u56F3\u306E\u4E2D\u3067\u4E00\u756A\u898B\u3064\u3051\u3084\u3059\u3044\u76EE\u7684\u5730\u3067\u3059\u3002"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306E\u30BD\u30A6\u30EB\u304B\u3089\u30A2\u30F3\u30CB\u30E7\u30F3\u30CF\u30BB\u30E8\uFF01\u4E18\u306E\u4E0A\u306B\u8F1D\u304F\u5C55\u671B\u5854\u3092\u901A\u308A\u904E\u304E\u3001\u8857\u3092\u898B\u4E0B\u308D\u3059\u677E\u304C\u751F\u3044\u8302\u308B\u5357\u5C71\u3068\u3001\u305D\u306E\u5C71\u808C\u306B\u9023\u306A\u308B\u66F2\u304C\u308A\u304F\u306D\u3063\u305F\u53E4\u3044\u77F3\u9020\u308A\u306E\u57CE\u90ED\u3092\u305F\u3069\u3063\u3066\u98DB\u3073\u307E\u3057\u305F\u3002"
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u7A7A\u6C17\u304C\u51B7\u305F\u304F\u6F84\u3093\u3060\u5E73\u58CC\u306E\u591C\u3092\u6ED1\u7A7A\u3057\u3066\u3044\u307E\u3059\u3002\u51CD\u3066\u3064\u304F\u5927\u540C\u6C5F\u306B\u6CBF\u3063\u3066\u3001\u6B74\u53F2\u3042\u308B\u5927\u540C\u9580\u306E\u6E7E\u66F2\u3057\u305F\u5C4B\u6839\u3068\u7389\u6D41\u6A4B\u306E\u8857\u706F\u304C\u3001\u51AC\u306E\u96EA\u306E\u4E2D\u3067\u9759\u304B\u306B\u4F47\u3093\u3067\u3044\u307E\u3057\u305F\u3002"
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E4\u30AF\u30FC\u30C4\u30AF\u3067\u306F\u3001\u30DE\u30A4\u30CA\u30B9 40 \u5EA6\u306E\u30B7\u30D9\u30EA\u30A2\u306E\u5BD2\u3055\u306B\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3067\u3055\u3048\u30D6\u30EB\u30D6\u30EB\u3068\u9707\u3048\u3066\u3044\u307E\u3057\u305F\u3002\u9280\u4E16\u754C\u306E\u8857\u4E26\u307F\u306E\u4E2D\u3001\u971C\u306B\u8986\u308F\u308C\u305F\u6728\u3005\u3001\u65E7\u5E02\u8857\u306E\u6728\u9020\u306E\u5854\u3001\u660E\u308B\u304F\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30C6\u30EC\u30D3\u5854\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3068\u3066\u3082\u5C45\u5FC3\u5730\u306E\u826F\u3044\u30A4\u30EB\u30AF\u30FC\u30C4\u30AF\u306E\u51AC\u306E\u591C\u3002130 \u5730\u533A\u306E\u6B74\u53F2\u7684\u306A\u30ED\u30B0\u30CF\u30A6\u30B9\u7FA4\u306E\u30EC\u30FC\u30B9\u306E\u3088\u3046\u306A\u767D\u3044\u6728\u88FD\u30B7\u30E3\u30C3\u30BF\u30FC\u304C\u3001\u30E9\u30F3\u30BF\u30F3\u306B\u7167\u3089\u3055\u308C\u305F\u96EA\u306E\u5C0F\u9053\u306B\u6CBF\u3063\u3066\u6E29\u304B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D5\u30D5\u30DB\u30C8\u3067\u306F\u51B7\u305F\u3044\u5317\u98A8\u304C\u5439\u3044\u3066\u3044\u307E\u3059\u3002\u96EA\u5316\u7CA7\u3057\u305F\u5C71\u3005\u306E\u3075\u3082\u3068\u3001\u4E38\u304F\u767D\u3044\u30B2\u30EB\u3068\u7FFC\u306E\u5F62\u3092\u3057\u305F\u5185\u30E2\u30F3\u30B4\u30EB\u535A\u7269\u9928\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002\u6E29\u304B\u3044\u30DF\u30EB\u30AF\u30C6\u30A3\u30FC\u3068\u713C\u58F2\u3092\u98DF\u3079\u308B\u6642\u9593\u304C\u3042\u308C\u3070\u3044\u3044\u306E\u306B\uFF01"
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5317\u4EAC\u304B\u3089\u30CB\u30FC\u30CF\u30AA\uFF01\u96EA\u306B\u8986\u308F\u308C\u305F\u767D\u3044\u5927\u7406\u77F3\u306E\u57FA\u58C7\u306E\u4E0A\u306B\u9AD8\u304F\u305D\u3073\u3048\u308B\u3001\u5929\u58C7\u306E\u5186\u5F62\u306E\u9752\u3044\u5C4B\u6839\u306E\u4E0A\u7A7A\u3092\u4E00\u56DE\u308A\u3057\u307E\u3057\u305F\u3002\u51AC\u306E\u591C\u306E\u58EE\u5927\u306A\u5149\u666F\u3067\u3057\u305F\u3002"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u53E4\u90FD\u897F\u5B89\u3067\u306F\u81F3\u308B\u3068\u3053\u308D\u3067\u63D0\u706F\u304C\u8D64\u304F\u706F\u3063\u3066\u3044\u307E\u3059\u3002\u5DE8\u5927\u306A\u77F3\u9020\u308A\u306E\u57CE\u58C1\u306B\u6CBF\u3063\u3066\u307E\u3063\u3059\u3050\u9418\u697C\u307E\u3067\u6ED1\u7A7A\u3057\u307E\u3057\u305F\u3002\u4E0A\u7A7A\u304B\u3089\u3082\u305D\u306E\u59FF\u306F\u306F\u3063\u304D\u308A\u3068\u898B\u3048\u307E\u3057\u305F\u3002"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u307E\u3070\u3086\u3044\u3070\u304B\u308A\u306E\u5C71\u5CB3\u90FD\u5E02\u3001\u91CD\u6176\u3002\u5609\u9675\u6C5F\u306E\u4E0A\u7A7A\u3092\u901A\u308A\u904E\u304E\u305F\u3068\u304D\u3001\u6025\u306A\u5D16\u306B\u5EFA\u3064\u6D2A\u5D16\u6D1E\u306E\u6728\u9020\u9AD8\u5E8A\u5F0F\u4F4F\u5C45\u304C\u8D64\u3044\u5343\u53AE\u9580\u5927\u6A4B\u306E\u6A2A\u3067\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4E0A\u6D77\u306E\u9EC4\u6D66\u6C5F\u306E\u4E0A\u7A7A\u3092\u99C6\u3051\u3066\u3044\u307E\u3059\uFF01\u6B74\u53F2\u3042\u308B\u77F3\u9020\u308A\u306E\u5916\u89B3\u304C\u7279\u5FB4\u7684\u306A\u5916\u7058\u3068\u3001\u672A\u6765\u7684\u306A\u9AD8\u5C64\u30D3\u30EB\u304C\u7ACB\u3061\u4E26\u3076\u6D66\u6771\u304C\u3001\u6C34\u9762\u3092\u631F\u3093\u3067\u307E\u3076\u3057\u304F\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u51B7\u305F\u304F\u6F84\u3093\u3060\u51AC\u306E\u591C\u3001\u9577\u6C99\u306E\u6E58\u6C5F\u4E0A\u7A7A\u3092\u98DB\u3093\u3067\u3044\u307E\u3059\u3002\u773C\u4E0B\u306B\u306F\u3001\u795D\u796D\u306E\u82B1\u706B\u3068\u5CB3\u9E93\u5C71\u3092\u80CC\u666F\u306B\u3001\u9EC4\u91D1\u8272\u306B\u8F1D\u304F\u675C\u752B\u6C5F\u95A3\u3068\u6A58\u5B50\u6D32\u306E\u671B\u6C5F\u4EAD\u304C\u7F8E\u3057\u304F\u6620\u3048\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4E5D\u9F8D\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u4F1D\u7D71\u7684\u306A\u8D64\u5E06\u306E\u30B8\u30E3\u30F3\u30AF\u8239\u304C\u3001\u30A6\u30A9\u30FC\u30BF\u30FC\u30D5\u30ED\u30F3\u30C8\u306B\u3042\u308B\u6B74\u53F2\u7684\u306A\u30EC\u30F3\u30AC\u9020\u308A\u306E\u6642\u8A08\u5854\u306E\u3059\u3050\u305D\u3070\u3092\u901A\u308A\u3001\u30D3\u30AF\u30C8\u30EA\u30A2 \u30CF\u30FC\u30D0\u30FC\u3092\u6ED1\u308B\u3088\u3046\u306B\u9032\u3093\u3067\u3044\u304D\u307E\u3059\u3002"
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u53F0\u5317\u3088\u308A\u5FC3\u304B\u3089\u306E\u304A\u795D\u3044\u3092\uFF01\u8C61\u5C71\u306B\u751F\u3044\u8302\u308B\u6728\u751F\u30B7\u30C0\u306E\u4E0A\u7A7A\u3078\u3068\u99C6\u3051\u4E0A\u304C\u308A\u306A\u304C\u3089\u3001\u8857\u306B\u305D\u3073\u3048\u7ACB\u3064\u53F0\u5317 101 \u306E\u8F1D\u304F\u7AF9\u306E\u7BC0\u306B\u898B\u5165\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D0\u30AE\u30AA\u306E\u5C71\u306E\u7A7A\u6C17\u306F\u5FC3\u5730\u3088\u3044\u6DBC\u3057\u3055\u3067\u3059\u3002\u30D0\u30FC\u30CA\u30E0 \u30D1\u30FC\u30AF \u30E9\u30B0\u30FC\u30F3\u306E\u5468\u308A\u306E\u677E\u306E\u6728\u306F\u3059\u3079\u3066\u30DB\u30EA\u30C7\u30FC \u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3067\u98FE\u3089\u308C\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u5C0F\u3055\u306A\u30B9\u30EF\u30F3\u30DC\u30FC\u30C8\u3092\u898B\u3064\u3081\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30DE\u30CB\u30E9\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u5927\u304D\u306A\u661F\u578B\u306E\u30D1\u30ED\u30EB\u30E9\u30F3\u30BF\u30F3\u304C\u30A4\u30F3\u30C8\u30E9\u30E0\u30ED\u30B9\u306E\u9053\u3092\u7167\u3089\u3057\u3001\u305D\u306E\u4E0B\u3067\u306F\u30AB\u30E9\u30D5\u30EB\u306A\u30B8\u30D7\u30CB\u30FC\u304C\u77F3\u7573\u3092\u8D70\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30BB\u30D6\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u53E4\u3044\u30B5\u30F3\u30DA\u30C9\u30ED\u8981\u585E\u306E\u3059\u3050\u5916\u306B\u3042\u308B\u72EC\u7ACB\u5E83\u5834\u306E\u5DE8\u5927\u306A\u30A2\u30AB\u30B7\u30A2\u306E\u6728\u306B\u306F\u3001\u661F\u578B\u306E\u30D1\u30ED\u30EB\u30E9\u30F3\u30BF\u30F3\u304C\u540A\u308B\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4ECA\u591C\u3001\u30D6\u30EB\u30CD\u30A4\u306E\u30E0\u30A2\u30E9\u8FD1\u304F\u306F\u904E\u3054\u3057\u3084\u3059\u3044\u6696\u304B\u3055\u3067\u3059\u3002\u30D6\u30EB\u30CD\u30A4\u6E7E\u306B\u67B6\u304B\u308B\u5DE8\u5927\u306A\u30B9\u30EB\u30BF\u30F3 \u30CF\u30B8 \u30AA\u30DE\u30FC\u30EB \u30A2\u30EA \u30B5\u30A4\u30D5\u30C7\u30A3\u30F3\u6A4B\u3092\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u3001\u6A4B\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306E\u305D\u3070\u3092\u98DB\u3076\u306E\u304C\u5927\u597D\u304D\u3067\u3059\uFF01"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D0\u30EA\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u661F\u964D\u308B\u5CF6\u306E\u7A7A\u306E\u4E0B\u3001\u7A4F\u3084\u304B\u306A\u30A2\u30B0\u30F3\u5C71\u9802\u3092\u7E01\u53D6\u308B\u3088\u3046\u306A\u3001\u5F6B\u523B\u3092\u65BD\u3057\u305F\u5272\u308C\u9580\u300C\u30C1\u30E3\u30F3\u30C7\u30A3 \u30D9\u30F3\u30BF\u30FC\u30EB\u300D\u3092\u77F3\u706F\u7C60\u306E\u512A\u3057\u3044\u660E\u304B\u308A\u304C\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5E7B\u60F3\u7684\u306A\u5149\u666F\u304C\u5E83\u304C\u308B\u30D6\u30EB\u30FC\u30E0\u306E\u30ED\u30FC\u30D0\u30C3\u30AF\u6E7E\u3002\u8D64\u3044\u5D16\u3068\u771F\u73E0\u63A1\u53D6\u8239\u306E\u305D\u3070\u3067\u3001\u300C\u6708\u3078\u306E\u968E\u6BB5\u300D\u304C\u6C34\u9762\u306B\u91D1\u8272\u306E\u68AF\u5B50\u306E\u3088\u3046\u306B\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D1\u30FC\u30B9\u306E\u590F\u306E\u591C\u306F\u7D20\u6575\u3067\u3059\u3002\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u304D\u3089\u3081\u304F\u30B9\u30AB\u30A4\u30E9\u30A4\u30F3\u306E\u3059\u3050\u524D\u306B\u3042\u308B\u3001\u30A8\u30EA\u30B6\u30D9\u30B9\u30AD\u30FC\u6A4B\u306E\u767D\u3044\u30A2\u30FC\u30C1\u306E\u5F27\u3092\u63CF\u304F\u3088\u3046\u306B\u3057\u3066\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u305D\u3057\u3066\u3082\u3061\u308D\u3093\u3001\u30AF\u30EA\u30B9\u30DE\u30B9\u5CF6\u3078\uFF01\u30E9\u30F3\u30BF\u30F3\u304C\u706F\u308B\u30D5\u30E9\u30A4\u30F3\u30B0 \u30D5\u30A3\u30C3\u30B7\u30E5 \u30B3\u30FC\u30D6\u306E\u5C0F\u9053\u3092\u3001\u771F\u3063\u8D64\u306A\u30AB\u30CB\u305F\u3061\u304C\u30AB\u30B5\u30AB\u30B5\u3068\u9019\u3044\u56DE\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B8\u30E3\u30AB\u30EB\u30BF\u306F\u8CD1\u3084\u304B\u306A\u591C\u3092\u8FCE\u3048\u3066\u3044\u307E\u3059\u3002\u30E0\u30EB\u30C7\u30AB\u5E83\u5834\u306E\u8F1D\u304F\u5674\u6C34\u306E\u4E0A\u7A7A\u304B\u3089\u898B\u4E0B\u308D\u3059\u3068\u3001\u8857\u5168\u4F53\u306E\u30D3\u30EB\u7FA4\u304C\u71B1\u5E2F\u306E\u591C\u98A8\u306B\u5439\u304B\u308C\u3066\u6E29\u304B\u304F\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u3001\u305D\u3088\u98A8\u304C\u5FC3\u5730\u3088\u3055\u305D\u3046\u3067\u3057\u305F\u3002"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D1\u30EC\u30F3\u30D0\u30F3\u306E\u96C4\u5927\u306A\u30E0\u30B7\u5DDD\u6CBF\u3044\u3088\u308A\u5FC3\u304B\u3089\u306E\u304A\u795D\u3044\u3092\uFF01\u5149\u308A\u8F1D\u304F\u30E9\u30F3\u30BF\u30F3\u304C\u3001\u4F1D\u7D71\u7684\u306A\u6728\u9020\u306E\u5DDD\u821F\u3068\u6C34\u8FBA\u306E\u53E4\u3044\u767D\u3044\u8981\u585E\u306E\u58C1\u3092\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u6C34\u9762\u306E\u3055\u3056\u6CE2\u3092\u305A\u3063\u3068\u306E\u305E\u304D\u8FBC\u3093\u3067\u3044\u307E\u3057\u305F\u3088\uFF01"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B7\u30F3\u30AC\u30DD\u30FC\u30EB\u306F\u6696\u304B\u306A\u5357\u56FD\u306E\u8857\u3067\u3059\u306D\uFF01\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u3001\u6E7E\u5CB8\u306B\u305D\u3073\u3048\u308B\u5DE8\u5927\u306A\u8239\u3092\u8F09\u305B\u305F\u30BF\u30EF\u30FC\u3068\u3001\u5149\u308A\u8F1D\u304F\u6728\u306E\u3088\u3046\u306A\u5F62\u306E\u30BF\u30EF\u30FC\u306B\u304F\u304E\u4ED8\u3051\u3067\u3057\u305F\u3002\u6545\u90F7\u304C\u51AC\u3060\u3068\u3044\u3046\u3053\u3068\u3092\u3046\u3063\u304B\u308A\u5FD8\u308C\u305D\u3046\u3067\u3057\u305F\uFF01"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30AF\u30A2\u30E9\u30EB\u30F3\u30D7\u30FC\u30EB\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u8C61\u5FB4\u7684\u306A\u30C4\u30A4\u30F3\u30BF\u30EF\u30FC\u3001\u4E18\u306E\u4E0A\u306E\u5C55\u671B\u30BF\u30EF\u30FC\u3001\u3059\u3089\u308A\u3068\u3057\u305F\u8D85\u9AD8\u5C64\u306E\u5C16\u5854\u304C\u7DD1\u8C4A\u304B\u306A\u516C\u5712\u306E\u4E0A\u306B\u305D\u3073\u3048\u308B\u3001\u898B\u4E8B\u306A\u30B9\u30AB\u30A4\u30E9\u30A4\u30F3\u3067\u3057\u305F\u3002"
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D0\u30F3\u30B3\u30AF\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u8F1D\u304F\u30C1\u30E3\u30AA\u30D7\u30E9\u30E4\u30FC\u5DDD\u306E\u4E0A\u3092\u4F4E\u7A7A\u98DB\u884C\u3057\u3001\u6B74\u53F2\u3042\u308B\u767D\u3044\u30D7\u30E9\u30B9\u30E1\u30F3\u7826\u306E\u3059\u3050\u6A2A\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002\u773C\u4E0B\u3067\u306F\u3001\u30E9\u30F3\u30BF\u30F3\u306E\u5149\u306B\u7167\u3089\u3055\u308C\u305F\u8CD1\u3084\u304B\u306A\u5DDD\u8239\u304C\u884C\u304D\u4EA4\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5357\u56FD\u30B7\u30A7\u30E0\u30EA\u30A2\u30C3\u30D7\u306E\u6696\u304B\u306A\u591C\u3067\u3059\u3002\u30A2\u30F3\u30B3\u30FC\u30EB \u30EF\u30C3\u30C8\u306E 5 \u3064\u306E\u77F3\u5854\u306E\u771F\u4E0A\u3092\u98DB\u3093\u3060\u3068\u304D\u3001\u9759\u304B\u306A\u5800\u306B\u6620\u308B\u59FF\u304C\u898B\u3048\u307E\u3057\u305F\u3002\u5B9F\u306B\u7F8E\u3057\u3044\u5149\u666F\u3067\u3057\u305F\uFF01"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30CF\u30CE\u30A4\u306E\u4E2D\u5FC3\u90E8\u3067\u306F\u3001\u3042\u3061\u3053\u3061\u306B\u30E9\u30F3\u30BF\u30F3\u304C\u98FE\u3089\u308C\u3066\u3044\u307E\u3059\u3002\u30DB\u30A2\u30F3\u30AD\u30A8\u30E0\u6E56\u306B\u67B6\u304B\u308B\u6728\u9020\u306E\u8D64\u3044\u30D5\u30C3\u30AF\u6A4B\u306E\u4E0A\u7A7A\u3067\u65CB\u56DE\u3057\u3066\u304B\u3089\u3001\u65E7\u5E02\u8857\u306E\u9EC4\u8272\u304C\u6620\u3048\u308B\u5546\u5E97\u3084\u74E6\u5C4B\u6839\u306E\u4E0A\u3092\u98DB\u3073\u8D8A\u3048\u3066\u3044\u304D\u307E\u3057\u305F\u3002"
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5E38\u6625\u306E\u8857\u3001\u6606\u660E\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF0112 \u6708\u3067\u3082\u3001\u5F6B\u523B\u304C\u65BD\u3055\u308C\u305F\u91D1\u99AC\u78A7\u9D8F\u574A\u306E\u4E0A\u7A7A\u3067\u306F\u7A4F\u3084\u304B\u306A\u6C17\u5019\u3092\u611F\u3058\u307E\u3057\u305F\u3002"
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E9\u30B5\u304B\u3089\u661F\u306E\u8F1D\u304F\u30D2\u30DE\u30E9\u30E4\u5C71\u8108\u306E\u4E0A\u7A7A\u3078\uFF01\u96EA\u3092\u307E\u3068\u3063\u305F\u30DD\u30BF\u30E9\u5E83\u5834\u3068\u9060\u304F\u306E\u5C71\u9802\u3092\u80CC\u666F\u306B\u3001\u30DD\u30BF\u30E9\u5BAE\u306E\u767D\u3068\u8D64\u306E\u50BE\u659C\u58C1\u304C\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A6\u30EB\u30E0\u30C1\u306F\u51B4\u3048\u8FD4\u308B\u51AC\u306E\u591C\u3092\u8FCE\u3048\u3066\u3044\u307E\u3059\u3002\u96EA\u306B\u8986\u308F\u308C\u305F\u7D05\u5C71\u306E\u65AD\u5D16\u306B\u306F\u3001\u30EC\u30F3\u30AC\u9020\u308A\u306E\u53E4\u3044\u4ECF\u5854\u304C\u6E29\u304B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u305D\u306E\u4E0B\u306B\u306F\u304D\u3089\u3081\u304F\u8857\u706F\u308A\u304C\u5E83\u304C\u308A\u3001\u5F7C\u65B9\u306B\u306F\u767D\u3044\u5929\u5C71\u5C71\u8108\u304C\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30B9\u30BF\u30CA\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u4ECA\u5BB5\u306F\u3001\u767D\u3044\u30D0\u30A4\u30C6\u30EC\u30AF \u30BF\u30EF\u30FC\u306E\u9802\u4E0A\u306B\u3042\u308B\u91D1\u8272\u306E\u7403\u4F53\u3068\u3001\u30CF\u30FC\u30F3 \u30B7\u30E3\u30C6\u30A3\u30FC\u30EB\u306E\u5E83\u5927\u306A\u30C6\u30F3\u30C8\u304C\u3001\u51CD\u3066\u3064\u304F\u30A4\u30B7\u30E0\u5DDD\u3092\u631F\u3093\u3067\u8F1D\u3044\u3066\u3044\u307E\u3059\u3002"
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B5\u30DE\u30EB\u30AB\u30F3\u30C9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30EC\u30AE\u30B9\u30BF\u30F3\u5E83\u5834\u3067\u306F\u3001\u30BF\u30FC\u30B3\u30A4\u30BA\u30D6\u30EB\u30FC\u306E\u30E2\u30B6\u30A4\u30AF\u30C9\u30FC\u30E0\u3068\u305D\u3073\u3048\u7ACB\u3064\u30BF\u30A4\u30EB\u5F35\u308A\u306E\u30A2\u30FC\u30C1\u304C\u3001\u304B\u3064\u3066\u306E\u30B7\u30EB\u30AF\u30ED\u30FC\u30C9\u6CBF\u3044\u3067\u5B9D\u77F3\u306E\u3088\u3046\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3067\u3055\u3048\u3001\u601D\u308F\u305A\u8DB3\u3092\u6B62\u3081\u3066\u898B\u3068\u308C\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C9\u30A5\u30B7\u30E3\u30F3\u30D9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u6E56\u7554\u306E\u6771\u5C4B\u3068\u96EA\u5316\u7CA7\u3057\u305F\u30D2\u30B5\u30FC\u30EB\u4E18\u9675\u3092\u80CC\u666F\u306B\u3001\u30CA\u30F4\u30EB\u30FC\u30BA\u5BAE\u6BBF\u306E\u5217\u67F1\u5186\u5F62\u5927\u30DB\u30FC\u30EB\u3068\u5927\u304D\u306A\u30BF\u30FC\u30B3\u30A4\u30BA\u30D6\u30EB\u30FC\u306E\u30EA\u30D6\u30C9\u30FC\u30E0\u304C\u8F1D\u304F\u4E0A\u7A7A\u3092\u901A\u308A\u629C\u3051\u307E\u3057\u305F\u3002"
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u300C\u4E16\u754C\u306E\u5C4B\u6839\u300D\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30D9\u30FC\u30B9\u30AD\u30E3\u30F3\u30D7\u306E\u5C0F\u3055\u306A\u9EC4\u8272\u3044\u9060\u5F81\u30C6\u30F3\u30C8\u306E\u4E0A\u65B9\u306B\u305D\u3073\u3048\u308B\u96EA\u306B\u8986\u308F\u308C\u305F\u30A8\u30D9\u30EC\u30B9\u30C8\u306E\u9802\u3092\u8D8A\u3048\u308B\u305F\u3081\u306B\u3001\u30D7\u30E9\u30F3\u30B5\u30FC\u3082\u3088\u308A\u4E00\u5C64\u9AD8\u304F\u98DB\u3070\u306A\u3051\u308C\u3070\u306A\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B3\u30EB\u30AB\u30BF\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30D7\u30EA\u30F3\u30BB\u30D7 \u30AC\u30FC\u30C8\u3068\u6728\u88FD\u306E\u5DDD\u8239\u3092\u901A\u308A\u904E\u304E\u3066\u30D5\u30FC\u30B0\u30EA\u30FC\u5DDD\u3092\u6E21\u308B\u3068\u304D\u3001\u5DE8\u5927\u306A\u92FC\u9244\u88FD\u306E\u30CF\u30A6\u30E9\u30FC\u6A4B\u304C\u773C\u4E0B\u3067\u7729\u3057\u304F\u8F1D\u304D\u307E\u3057\u305F\u3002"
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C0\u30C3\u30AB\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30D4\u30F3\u30AF\u8272\u306E\u30C9\u30FC\u30E0\u304C\u7F8E\u3057\u3044\u30A2\u30FC\u30B5\u30F3 \u30E2\u30F3\u30B8\u30FC\u30EB\u306E\u3059\u3050\u76EE\u306E\u524D\u3001\u30D6\u30EA\u30AC\u30F3\u30AC\u5DDD\u306B\u6D6E\u304B\u3076\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u5916\u8F2A\u8239\u306B\u5411\u304B\u3063\u3066\u3001\u624B\u3092\u632F\u308A\u307E\u3057\u305F\uFF01"
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C1\u30A7\u30F3\u30DE\u30A4\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u7D19\u88FD\u306E\u30B9\u30AB\u30A4\u30E9\u30F3\u30BF\u30F3\u304C\u5317\u306E\u4E18\u306B\u5411\u304B\u3063\u3066\u821E\u3044\u4E0A\u304C\u308A\u3001\u5C0F\u3055\u306A\u84EE\u306E\u30AD\u30E3\u30F3\u30C9\u30EB\u306F\u8D64\u30EC\u30F3\u30AC\u306E\u30BF\u30FC\u30DA\u30FC\u9580\u3092\u901A\u3063\u3066\u3086\u3089\u3086\u3089\u3068\u6D41\u308C\u3066\u3044\u304D\u307E\u3057\u305F\u3002"
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E4\u30F3\u30B4\u30F3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30AB\u30F3\u30C9\u30FC\u30B8\u30FC\u6E56\u306B\u306F\u30AB\u30E9\u30A6\u30A7\u30A4 \u30DB\u30FC\u30EB\u306E\u91D1\u8272\u306E\u738B\u5BA4\u5FA1\u5EA7\u8239\u304C\u6D6E\u304B\u3073\u3001\u305D\u306E\u4E0B\u306E\u6728\u88FD\u306E\u904A\u6B69\u9053\u306B\u6CBF\u3063\u3066\u6E29\u304B\u306A\u30E9\u30F3\u30BF\u30F3\u304C\u4E26\u3093\u3067\u3044\u307E\u3057\u305F\u3002"
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E2\u30EB\u30C7\u30A3\u30D6\u3092\u6696\u304B\u3044\u6D77\u98A8\u304C\u5439\u304D\u6E21\u3063\u3066\u3044\u307E\u3059\u3002\u6728\u88FD\u306E\u685F\u6A4B\u306B\u4E26\u3073\u5EFA\u3064\u8305\u847A\u304D\u5C4B\u6839\u306E\u6C34\u4E0A\u30F4\u30A3\u30E9\u306E\u4E0A\u3092\u3086\u3063\u304F\u308A\u3068\u98DB\u3093\u3067\u884C\u304D\u3001\u898B\u4E0B\u308D\u3059\u3068\u3001\u30C9\u30FC\u30CB\u8239\u304C\u6D6E\u304B\u3093\u3067\u3044\u307E\u3057\u305F\u3002\u4ECA\u306F 12 \u6708\u3060\u3068\u3044\u3046\u3053\u3068\u3092\u3001\u3042\u3084\u3046\u304F\u5FD8\u308C\u308B\u3068\u3053\u308D\u3067\u3057\u305F\u3002"
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B4\u30FC\u30EB\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30B4\u30FC\u30EB\u8981\u585E\u306E\u53E4\u3044\u77F3\u58C1\u306E\u4E0A\u306B\u7ACB\u3064\u767D\u706F\u53F0\u304C\u3001\u6D77\u5CB8\u6CBF\u3044\u306E\u6E29\u304B\u307F\u306E\u3042\u308B\u8D64\u8336\u5C4B\u6839\u306E\u8857\u4E26\u307F\u306B\u6CBF\u3063\u3066\u305D\u308A\u3092\u5C0E\u3044\u3066\u304F\u308C\u307E\u3057\u305F\u3002"
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6696\u304B\u3044\u30E0\u30F3\u30D0\u30A4\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u6E2F\u306E\u6728\u9020\u8239\u304C\u5165\u308A\u6C5F\u306B\u6D6E\u304B\u3076\u4E2D\u3001\u77F3\u9020\u308A\u306E\u30A4\u30F3\u30C9\u9580\u306E\u5927\u304D\u306A\u30A2\u30FC\u30C1\u306E\u8107\u3092\u30B9\u30D4\u30FC\u30C9\u306B\u4E57\u3063\u3066\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002\u771F\u3063\u8D64\u306A\u91CD\u3044\u30B3\u30FC\u30C8\u304B\u3089\u590F\u7528\u306E\u30B7\u30E3\u30C4\u306B\u7740\u66FF\u3048\u3088\u3046\u304B\u3068\u601D\u3063\u305F\u307B\u3069\u3067\u3059\u3002"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u606F\u3092\u306E\u3080\u3088\u3046\u306A\u30A2\u30B0\u30E9\u306E\u5149\u666F\uFF01\u30BF\u30FC\u30B8\u30DE\u30CF\u30EB\u306E\u8C61\u7259\u8272\u306E\u30C9\u30FC\u30E0\u304C\u661F\u7A7A\u306E\u4E0B\u3067\u6DE1\u304F\u8F1D\u304D\u3001\u7CF8\u6749\u304C\u4E26\u3076\u9759\u304B\u306A\u6C60\u306B\u6620\u3057\u51FA\u3055\u308C\u3066\u3044\u307E\u3059\u3002"
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30CB\u30E5\u30FC\u30C7\u30EA\u30FC\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u8857\u8DEF\u6A39\u304C\u4E26\u3076\u30AB\u30EB\u30BF\u30F4\u30A3\u30E4 \u30D1\u30B9\u306B\u6CBF\u3063\u3066\u3001\u77F3\u9020\u308A\u306E\u30A2\u30FC\u30C1\u304C\u7F8E\u3057\u3044\u30A4\u30F3\u30C9\u9580\u304B\u3089\u5927\u304D\u306A\u30C9\u30FC\u30E0\u3092\u6234\u304F\u30E9\u30B7\u30E5\u30C8\u30E9\u30D1\u30C6\u30A3 \u30D0\u30EF\u30F3\u307E\u3067\u307E\u3063\u3059\u3050\u98DB\u3093\u3067\u884C\u304D\u307E\u3057\u305F\u3002"
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5BD2\u3044\u30DE\u30B9\u30FC\u30EA\u30FC\u306E\u4E18\u306E\u4E0A\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u96EA\u306B\u8986\u308F\u308C\u305F\u30AC\u30EB\u30EF\u30FC\u30EB \u30D2\u30DE\u30E9\u30E4\u306E\u3059\u3050\u4E0B\u306B\u306F\u3001\u4E18\u9675\u5730\u306B\u5EFA\u3064\u5C45\u5FC3\u5730\u306E\u3088\u3055\u305D\u3046\u306A\u30B3\u30C6\u30FC\u30B8\u3068\u30B1\u30FC\u30D6\u30EB\u30AB\u30FC\u304C\u3042\u308A\u307E\u3057\u305F\u3002\u5317\u306E\u6545\u90F7\u3092\u601D\u3044\u51FA\u3057\u307E\u3059\u3002"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30AB\u30E9\u30C1\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30AF\u30EA\u30D5\u30C8\u30F3\u306E\u30E4\u30B7\u306E\u6728\u304C\u4E26\u3076\u904A\u6B69\u9053\u3068\u9759\u304B\u306A\u829D\u751F\u306B\u56F2\u307E\u308C\u305F\u30E2\u30CF\u30C3\u30BF\u5BAE\u6BBF\u3002\u305D\u306E\u5EAD\u5712\u306B\u3042\u308B\u30E9\u30F3\u30BF\u30F3\u306E\u706F\u308A\u304C\u3001\u30ED\u30FC\u30BA\u30D4\u30F3\u30AF\u3068\u9EC4\u8272\u306E\u77F3\u9020\u308A\u306E\u30C9\u30FC\u30E0\u3092\u512A\u3057\u304F\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A4\u30B9\u30E9\u30DE\u30D0\u30FC\u30C9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u7DD1\u306B\u8986\u308F\u308C\u305F\u30DE\u30EB\u30AC\u30E9\u4E18\u9675\u306E\u3075\u3082\u3068\u3067\u306F\u3001\u30D1\u30AD\u30B9\u30BF\u30F3 \u30E2\u30CB\u30E5\u30E1\u30F3\u30C8\u306E\u82B1\u3073\u3089\u3092\u6A21\u3057\u305F\u82B1\u5D17\u5CA9\u306E\u5EFA\u9020\u7269\u304C\u3001\u7A4F\u3084\u304B\u306A\u30E9\u30EF\u30EB\u6E56\u3092\u898B\u4E0B\u308D\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u53E4\u4EE3\u306E\u6050\u7ADC\u306E\u8DB3\u8DE1\u3084\u4F1D\u8AAC\u306E\u99AC\u306E\u56FD\u3092\u901A\u308A\u904E\u304E\u3066\u3001\u30A2\u30B7\u30AC\u30D0\u30FC\u30C8\u3078\uFF01\u30B3\u30DA\u30C8\u30C0\u30B0\u5C71\u8108\u306E\u305D\u3070\u306B\u3042\u308B\u3001\u767D\u5927\u7406\u77F3\u306E\u5927\u901A\u308A\u3001\u91D1\u8272\u306E\u5674\u6C34\u3001\u661F\u578B\u306E\u89B3\u89A7\u8ECA\u306E\u4E0A\u3092\u6ED1\u7A7A\u3057\u307E\u3057\u305F\u3002"
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C8\u30D3\u30EA\u30B7\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u5D16\u306B\u5EFA\u3064\u6728\u5F6B\u308A\u306E\u30D0\u30EB\u30B3\u30CB\u30FC\u3001\u6E29\u304B\u306A\u30EC\u30F3\u30AC\u9020\u308A\u306E\u786B\u9EC4\u6E29\u6CC9\u30C9\u30FC\u30E0\u3001\u8F1D\u304F\u5E73\u548C\u6A4B\u304C\u3001\u9B54\u6CD5\u306E\u3088\u3046\u306A\u30E0\u30C8\u30AF\u30F4\u30A1\u30EA\u5DDD\u6CBF\u3044\u306E\u5149\u666F\u3092\u4F5C\u308A\u51FA\u3057\u3066\u3044\u307E\u3059\u3002"
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30AB\u30B9\u30D4\u6D77\u6CBF\u3044\u306E\u30D0\u30AF\u30FC\u306F\u98A8\u306E\u5F37\u3044\u591C\u3067\u3059\uFF01\u8857\u706F\u304C\u706F\u308B\u30D0\u30AF\u30FC\u5927\u901A\u308A\u306B\u6CBF\u3063\u3066\u3001\u53E4\u3044\u77F3\u9020\u308A\u306E\u4E59\u5973\u306E\u5854\u3068\u3001\u6E7E\u306E\u4E0A\u306B\u708E\u306E\u3088\u3046\u306B\u8F1D\u304F\u30D5\u30EC\u30A4\u30E0 \u30BF\u30EF\u30FC\u30BA\u306E\u305D\u3070\u3092\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002\u5E3D\u5B50\u304C\u98DB\u3070\u3055\u308C\u306A\u3044\u3088\u3046\u306B\u6C17\u3092\u3064\u3051\u3066\u304F\u3060\u3055\u3044\u306D\uFF01"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A8\u30EC\u30D0\u30F3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30D4\u30F3\u30AF\u30B9\u30C8\u30FC\u30F3\u3067\u5EFA\u9020\u3055\u308C\u305F\u8857\u306E\u6709\u540D\u306A\u30C6\u30E9\u30B9\u3084\u30A2\u30FC\u30C1\u304C\u6E29\u304B\u3044\u30DB\u30EA\u30C7\u30FC \u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306B\u8F1D\u304D\u3001\u6F84\u3093\u3060\u591C\u7A7A\u306B\u306F\u96EA\u3092\u304B\u3076\u3063\u305F\u30A2\u30E9\u30E9\u30C8\u5C71\u304C\u79C1\u305F\u3061\u3092\u898B\u5B88\u308B\u3088\u3046\u306B\u305D\u3073\u3048\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C6\u30D8\u30E9\u30F3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u96EA\u306B\u8986\u308F\u308C\u305F\u30A2\u30EB\u30DC\u30EB\u30BA\u5C71\u8108\u306E\u4E0B\u3001\u30A2\u30B6\u30C7\u30A3\u30BF\u30EF\u30FC\u306E\u5927\u304D\u306A\u767D\u3044\u30A2\u30FC\u30C1\u3001\u9AD8\u3044\u30DF\u30E9\u30C9\u30BF\u30EF\u30FC\u3001\u4E18\u306E\u4E0A\u306E\u30BF\u30D3\u30A2\u30C8 \u30D1\u30FC\u30AF \u30D6\u30EA\u30C3\u30B8\u304C\u51AC\u306E\u30B9\u30AB\u30A4\u30E9\u30A4\u30F3\u3092\u7167\u3089\u3057\u3066\u3044\u307E\u3059\u3002"
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30AF\u30A6\u30A7\u30FC\u30C8 \u30B7\u30C6\u30A3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u9752\u3044\u30BF\u30A4\u30EB\u304C\u304D\u3089\u3081\u304F\u30AF\u30A6\u30A7\u30FC\u30C8 \u30BF\u30EF\u30FC\u306E\u7403\u4F53\u306E\u305D\u3070\u3092\u6ED1\u7A7A\u3057\u3001\u30E4\u30B7\u306E\u6728\u304C\u4E26\u3076\u6D77\u8FBA\u3092\u6ED1\u308B\u3088\u3046\u306B\u9032\u3080\u4F1D\u7D71\u7684\u306A\u6728\u9020\u30C0\u30A6\u8239\u306B\u624B\u3092\u632F\u308A\u307E\u3057\u305F\uFF01"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C9\u30FC\u30CF\u306E\u4E0A\u7A7A\u306F\u98A8\u306E\u5FC3\u5730\u3088\u3044\u591C\u3067\u3059\uFF01\u8F1D\u304F\u30A6\u30A8\u30B9\u30C8 \u30D9\u30A4\u306E\u30D3\u30EB\u7FA4\u304C\u6E7E\u3092\u7167\u3089\u3059\u4E2D\u3001\u6D77\u8FBA\u306B\u7ACB\u3064\u968E\u6BB5\u72B6\u306B\u91CD\u306A\u308B\u77F3\u7070\u5CA9\u306E\u7F8E\u8853\u9928\u306E\u305D\u3070\u3092\u4F1D\u7D71\u7684\u306A\u6728\u9020\u30C0\u30A6\u8239\u304C\u6ED1\u308B\u3088\u3046\u306B\u9032\u3093\u3067\u3044\u307E\u3057\u305F\u3002\u96EA\u306F\u3072\u3068\u3072\u3089\u3082\u898B\u5F53\u305F\u308A\u307E\u305B\u3093\uFF01"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B5\u30F3\uFF1D\u30C9\u30CB\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30A4\u30F3\u30C9\u6D0B\u306B\u9762\u3057\u305F\u30E9 \u30E2\u30F3\u30BF\u30FC\u30CB\u30E5\u306E\u967A\u3057\u3044\u706B\u5C71\u5D16\u306E\u4E0B\u3001\u30E4\u30B7\u306E\u6728\u304C\u4E26\u3076\u30D0\u30E9\u30B7\u30E7\u30EF\u306E\u6D77\u5CB8\u901A\u308A\u6CBF\u3044\u306B\u306F\u30D1\u30B9\u30C6\u30EB\u30AB\u30E9\u30FC\u306E\u30AF\u30EC\u30AA\u30FC\u30EB\u69D8\u5F0F\u306E\u30D9\u30E9\u30F3\u30C0\u304C\u6E29\u304B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u4E9C\u5357\u6975\u306E\u30D7\u30EA\u30F3\u30B9 \u30A8\u30C9\u30EF\u30FC\u30C9\u8AF8\u5CF6\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u96EA\u306B\u8986\u308F\u308C\u305F\u30DE\u30B9\u30AB\u30EA\u30F3\u5C71\u306E\u3075\u3082\u3068\u306B\u306F\u3001\u6728\u88FD\u306E\u30AD\u30E3\u30C3\u30C8\u30A6\u30A9\u30FC\u30AF\u3067\u3064\u306A\u304C\u308C\u305F\u9BAE\u3084\u304B\u306A\u30AA\u30EC\u30F3\u30B8\u8272\u306E\u89B3\u6E2C\u68DF\u304C\u3001\u6E29\u304B\u304F\u5FC3\u5730\u3088\u3055\u305D\u3046\u306B\u4F47\u3093\u3067\u3044\u307E\u3057\u305F\u3002"
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C8\u30E9\u30CB\u30E3\u30ED\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u7DD1\u8C4A\u304B\u306A\u30D4\u30AF \u30B5\u30F3 \u30EB\u30A4\u306E\u3075\u3082\u3068\u3067\u306F\u3001\u6247\u5F62\u306E\u30BF\u30D3\u30D3\u30C8\u30CE\u30AD\u3068\u767D\u3044\u5CAC\u306E\u706F\u53F0\u304C\u6728\u88FD\u306E\u30D4\u30ED\u30FC\u30B0 \u30AB\u30CC\u30FC\u3092\u5305\u307F\u8FBC\u3080\u3088\u3046\u306B\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30F3\u30BF\u30CA\u30CA\u30EA\u30DC\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u5C3E\u6839\u306E\u9802\u304B\u3089\u3001\u56DB\u5854\u306E\u77F3\u9020\u308A\u306E\u5973\u738B\u5BAE\u304C\u3001\u30EC\u30F3\u30AC\u9020\u308A\u306E\u5BB6\u3005\u304C\u5E83\u304C\u308B\u4E18\u9675\u5730\u5E2F\u3068\u3001\u30A2\u30CE\u30B7\u6E56\u306E\u307B\u3068\u308A\u306B\u54B2\u304F\u30B8\u30E3\u30AB\u30E9\u30F3\u30C0\u306E\u6728\u3005\u3092\u898B\u6E21\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B6\u30F3\u30B8\u30D0\u30EB\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u6728\u9020\u30C0\u30A6\u8239\u306E\u5E06\u3092\u3081\u304C\u3051\u3066\u6025\u964D\u4E0B\u3057\u3001\u9A5A\u5606\u306E\u5BB6\u306E\u5E83\u3044\u30D9\u30E9\u30F3\u30C0\u3068\u3001\u30B9\u30C8\u30FC\u30F3\u30BF\u30A6\u30F3\u306E\u30B5\u30F3\u30B4\u77F3\u3067\u5EFA\u9020\u3055\u308C\u305F\u65E7\u8981\u585E\u306E\u3059\u3050\u4E0A\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30CA\u30A4\u30ED\u30D3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30CA\u30A4\u30ED\u30D3\u56FD\u7ACB\u516C\u5712\u306E\u30B5\u30D0\u30F3\u30CA\u3067\u306F 2 \u982D\u306E\u30AD\u30EA\u30F3\u304C\u30A2\u30AB\u30B7\u30A2\u306E\u6728\u306E\u4E0B\u3067\u8DB3\u3092\u6B62\u3081\u3001\u305D\u306E\u5F8C\u308D\u306B\u306F\u8D64\u8336\u8272\u306E KICC \u30BF\u30EF\u30FC\u3068\u9AD8\u5C64\u30D3\u30EB\u7FA4\u304C\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D0\u30B0\u30C0\u30C3\u30C9\u306E\u7802\u6F20\u306E\u7A7A\u306F\u6674\u5929\u3067\u3059\u3002\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30EC\u30F3\u30AC\u9020\u308A\u306E\u30A2\u30FC\u30C1\u3068\u9AD8\u3044\u6642\u8A08\u5854\u304C\u7279\u5FB4\u306E\u30A2\u30EB\u30AD\u30B7\u30E5\u30E9\u306E\u4E0A\u7A7A\u3092\u98DB\u3073\u3001\u30E4\u30B7\u306E\u5EAD\u5712\u3068\u30C1\u30B0\u30EA\u30B9\u5DDD\u306B\u67B6\u304B\u308B\u8F1D\u304F\u6A4B\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30ED\u30B9\u30C8\u30D5 \u30CA \u30C9\u30CC\u30FC\u306E\u30C9\u30F3\u5DDD\u6CBF\u3044\u306E\u96EA\u964D\u308B\u591C\u3067\u3059\u3002\u9AD8\u3044\u30F4\u30A9\u30ED\u30B7\u30ED\u30D5\u30B9\u30AD\u30FC\u6A4B\u306E\u3059\u3050\u305D\u3070\u306B\u3042\u308B\u3001\u8239\u3092\u6A21\u3057\u305F\u767D\u3044\u30EA\u30D0\u30FC \u30B9\u30C6\u30FC\u30B7\u30E7\u30F3\u3092\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u601D\u308F\u305A\u4E8C\u5EA6\u898B\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306E\u30E2\u30B9\u30AF\u30EF\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30DC\u30EA\u30B7\u30E7\u30A4\u5287\u5834\u306E\u8F1D\u304F\u67F1\u3092\u7E01\u53D6\u308B\u3001\u9EC4\u91D1\u8272\u306E\u30DB\u30EA\u30C7\u30FC\u30E9\u30A4\u30C8\u306E\u30A2\u30FC\u30C1\u3002\u51AC\u306E\u591C\u306B\u6F02\u3046\u30D0\u30EC\u30A8\u300E\u304F\u308B\u307F\u5272\u308A\u4EBA\u5F62\u300F\u306E\u97F3\u697D\u304C\u805E\u3053\u3048\u3066\u304D\u305D\u3046\u3067\u3059\u3002"
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306E\u30B5\u30F3\u30AF\u30C8\u30DA\u30C6\u30EB\u30D6\u30EB\u30AF\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u51CD\u308A\u3064\u3044\u305F\u30B0\u30EA\u30DC\u30A8\u30FC\u30C9\u30D5\u904B\u6CB3\u306B\u67B6\u304B\u308B\u9280\u884C\u6A4B\u3067\u306F\u30014 \u982D\u306E\u91D1\u306E\u7FFC\u3092\u6301\u3064\u30B0\u30EA\u30D5\u30A3\u30F3\u304C\u9EC4\u8272\u3044\u30A2\u30C3\u30B7\u30B0\u30CA\u30C4\u30A3\u30AA\u30F3\u30CC\u30A4\u9280\u884C\u306E\u6A2A\u3067\u898B\u5B88\u308B\u3088\u3046\u306B\u4F47\u307F\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u305D\u306E\u7FFC\u306B\u898B\u3068\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u5317\u6975\u570F\u306B\u5E30\u3063\u3066\u304D\u307E\u3057\u305F\uFF01\u30C0\u30C3\u30B7\u30E3\u30FC\u306B\u5C0E\u304B\u308C\u3001\u30ED\u30F4\u30A1\u30CB\u30A8\u30DF\u306E\u6751\u306E\u5E83\u5834\u306B\u3042\u308B\u6728\u9020\u306E\u6025\u52FE\u914D\u306E\u5186\u9310\u5C4B\u6839\u3001\u6E29\u304B\u307F\u306E\u3042\u308B\u30ED\u30B0\u30CF\u30A6\u30B9\u3001\u5149\u308B\u67F1\u306E\u508D\u3089\u3092\u901A\u308A\u629C\u3051\u305F\u3068\u304D\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u30E9\u30C3\u30D7\u30E9\u30F3\u30C9\u306E\u68EE\u306E\u4E0A\u306B\u306F\u7DD1\u8272\u306E\u30AA\u30FC\u30ED\u30E9\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D8\u30EB\u30B7\u30F3\u30AD\u306E\u5357\u6E2F\u306F\u30DB\u30EA\u30C7\u30FC \u30B7\u30FC\u30BA\u30F3\u306E\u967D\u6C17\u3067\u83EF\u3084\u3044\u3067\u3044\u307E\u3057\u305F\u3002\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u5927\u89B3\u89A7\u8ECA\u3068\u3001\u51CD\u3063\u305F\u5165\u308A\u6C5F\u306B\u505C\u6CCA\u3057\u3066\u3044\u308B\u30D5\u30A3\u30F3\u30E9\u30F3\u30C9\u306E\u9EC4\u8272\u3044\u7815\u6C37\u8239\u306E\u3059\u3050\u8FD1\u304F\u3067\u3001\u30DE\u30FC\u30B1\u30C3\u30C8\u5E83\u5834\u306E\u304D\u3089\u3073\u3084\u304B\u306A\u5C4B\u53F0\u3068\u83EF\u3084\u304B\u306A\u30E2\u30DF\u306E\u6728\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306B\u8986\u308F\u308C\u305F\u30BF\u30EB\u30C8\u30A5\u306E\u30E9\u30A8\u30B3\u30E4\u5E83\u5834\u3067\u904E\u3054\u3059\u3001\u5FC3\u5730\u3088\u3044\u51AC\u306E\u591C\u3002\u30B5\u30FC\u30E2\u30F3\u30D4\u30F3\u30AF\u306E\u5E02\u5E81\u820E\u3068\u305D\u306E\u6642\u8A08\u5854\u304C\u3001\u65E7\u5E02\u8857\u306E\u83EF\u3084\u304B\u306A\u6728\u9020\u30DE\u30FC\u30B1\u30C3\u30C8 \u30D1\u30D3\u30EA\u30AA\u30F3\u3068\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30E2\u30DF\u306E\u6728\u3092\u6E29\u304B\u304F\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30EA\u30AC\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u5E02\u5E81\u820E\u5E83\u5834\u306F\u3001\u9280\u4E16\u754C\u306B\u7ACB\u3064\u30AF\u30EA\u30B9\u30DE\u30B9 \u30C4\u30EA\u30FC\u306E\u305D\u3070\u3067\u30D6\u30E9\u30C3\u30AF\u30D8\u30C3\u30C9 \u30CF\u30A6\u30B9\u306E\u968E\u6BB5\u72B6\u306E\u30C6\u30E9\u30B3\u30C3\u30BF\u306E\u5207\u59BB\u5C4B\u6839\u304C\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u3001\u307E\u308B\u3067\u30AF\u30EA\u30B9\u30DE\u30B9\u306E\u7D75\u672C\u306E\u3088\u3046\u3067\u3057\u305F\u3002"
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30CD\u30E0\u30CA\u30B9\u5DDD\u3068\u30CD\u30EA\u30B9\u5DDD\u306E\u5408\u6D41\u5730\u70B9\u306B\u7ACB\u3064\u30AB\u30A6\u30CA\u30B9\u57CE\u306E\u8D64\u30EC\u30F3\u30AC\u306E\u5186\u5F62\u9632\u5FA1\u5854\u3068\u3001\u96EA\u3092\u304B\u3076\u3063\u305F\u65E7\u5E02\u8857\u306E\u5207\u59BB\u5C4B\u6839\u304C\u3001\u30EA\u30C8\u30A2\u30CB\u30A2\u306E\u51AC\u306E\u591C\u306B\u6E29\u304B\u306A\u6B8B\u308A\u706B\u306E\u3088\u3046\u306B\u5149\u3092\u653E\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B4\u30E1\u30EA\u306E\u51CD\u3066\u3064\u304F\u30BD\u30B8\u5DDD\u3092\u898B\u4E0B\u308D\u3059\u9AD8\u53F0\u306B\u5EFA\u3064\u3001\u65B0\u53E4\u5178\u4E3B\u7FA9\u69D8\u5F0F\u306E\u9EC4\u91D1\u306E\u30EB\u30DF\u30E3\u30F3\u30C4\u30A7\u30D5 \u30D1\u30B9\u30B1\u30F4\u30A3\u30C1\u5BAE\u6BBF\u3068\u6642\u8A08\u5854\u304C\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u30C6\u30E9\u30B9\u72B6\u306E\u516C\u5712\u3068\u5DDD\u306B\u304B\u304B\u308B\u30A2\u30FC\u30C1\u6A4B\u3092\u660E\u308B\u304F\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30AA\u30C7\u30C3\u30B5\u304B\u3089\u5BD2\u4E2D\u304A\u898B\u821E\u3044\u7533\u3057\u4E0A\u3052\u307E\u3059\u3002\u30C6\u30A2\u30C8\u30E9\u30EB\u30CA\u5E83\u5834\u3092\u9759\u304B\u306B\u6ED1\u7A7A\u3057\u305F\u3068\u304D\u3001\u30AA\u30DA\u30E9\u30CF\u30A6\u30B9\u306E\u66F2\u7DDA\u3092\u63CF\u304F\u30A2\u30FC\u30C1\u3068\u9285\u88FD\u306E\u7DD1\u9752\u306E\u30C9\u30FC\u30E0\u304C\u3001\u771F\u3063\u767D\u306A\u96EA\u3067\u8986\u308F\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u304C\u821E\u3046\u30AF\u30EB\u30B8\u30E5 \u30CA\u30DD\u30AB\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30C1\u30A7\u30BF\u30C4\u30A3\u30A2\u306E\u4E18\u306E\u4E0A\u7A7A\u3092\u901A\u904E\u3059\u308B\u3068\u304D\u3001\u3068\u3063\u3055\u306B\u30DE\u30D5\u30E9\u30FC\u3092\u304D\u3064\u304F\u7DE0\u3081\u3066\u3044\u307E\u3057\u305F\u3002\u773C\u4E0B\u306E\u30E6\u30CB\u30EA\u5E83\u5834\u3067\u306F\u3001\u8056\u30DF\u30AB\u30A8\u30EB\u6559\u4F1A\u306E\u9AD8\u3044\u5C16\u5854\u304C\u305D\u308A\u306B\u5411\u304B\u3063\u3066\u307E\u3063\u3059\u3050\u4F38\u3073\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u53B3\u3057\u3044\u51AC\u306E\u591C\u3092\u8FCE\u3048\u305F\u30D6\u30AB\u30EC\u30B9\u30C8\u306B\u5230\u7740\u3067\u3059\u3002\u96EA\u306B\u8986\u308F\u308C\u305F\u5EAD\u5712\u306B\u7ACB\u3064\u3001\u30A2\u30C6\u30CD\u97F3\u697D\u5802\u306E\u30C9\u30FC\u30E0\u3068\u9AD8\u3044\u5186\u67F1\u306E\u307E\u308F\u308A\u3092 1 \u5468\u3057\u3066\u304B\u3089\u3001\u30F4\u30A3\u30AF\u30C8\u30EA\u30A8\u30A4\u901A\u308A\u306E\u4E0A\u3092\u4E00\u6C17\u306B\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002"
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306E\u30BD\u30D5\u30A3\u30A2\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u5411\u3053\u3046\u306B\u5927\u304D\u306A\u30F4\u30A3\u30C8\u30B7\u30E3\u5C71\u304C\u305D\u3073\u3048\u308B\u8857\u3067\u3001\u30A4\u30F4\u30A1\u30F3 \u30F4\u30A1\u30BE\u30D5\u56FD\u7ACB\u5287\u5834\u3068\u30B7\u30C6\u30A3\u30AC\u30FC\u30C7\u30F3\u306E\u5674\u6C34\u306E\u3059\u3050\u305D\u3070\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C6\u30C3\u30B5\u30ED\u30CB\u30AD\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u6D77\u6CBF\u3044\u306E\u904A\u6B69\u9053\u306B\u6CBF\u3063\u3066\u4F4E\u7A7A\u98DB\u884C\u3057\u3001\u53E4\u3044\u77F3\u9020\u308A\u306E\u30DB\u30EF\u30A4\u30C8\u30BF\u30EF\u30FC\u3092\u901A\u308A\u904E\u304E\u308B\u3068\u3001\u6E7E\u306B\u6D6E\u304B\u3076\u6728\u9020\u8239\u304C\u30DB\u30EA\u30C7\u30FC\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3067\u3059\u3063\u304B\u308A\u304A\u3081\u304B\u3057\u3057\u3066\u3044\u308B\u306E\u304C\u898B\u3048\u307E\u3057\u305F\u3002\u3053\u306E\u30AE\u30EA\u30B7\u30E3\u306E\u4F1D\u7D71\u304C\u5927\u597D\u304D\u3067\u3059\u3002"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "2 \u3064\u306E\u5927\u9678\u304C\u4EA4\u308F\u308B\u30A4\u30B9\u30BF\u30F3\u30D6\u30FC\u30EB\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30DC\u30B9\u30DD\u30E9\u30B9\u6D77\u5CE1\u306E\u4E0A\u7A7A\u3092\u821E\u3044\u4E0A\u304C\u308A\u3001\u5186\u9310\u5F62\u306E\u77F3\u9020\u308A\u306E\u30AC\u30E9\u30BF\u5854\u3001\u5CF6\u306B\u5EFA\u3064\u4E59\u5973\u306E\u5854\u3001\u30AF\u30E9\u30B7\u30C3\u30AF\u306A\u7DD1\u3068\u767D\u306E\u30D5\u30A7\u30EA\u30FC\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u6A4B\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u79C1\u306B\u3068\u3063\u3066\u7279\u5225\u306A\u76EE\u7684\u5730\u3001\u30C7\u30E0\u30EC\u306E\u53E4\u4EE3\u90FD\u5E02\u30DF\u30E5\u30E9\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u3053\u3053\u306F\u3001\u8056\u30CB\u30B3\u30E9\u30A6\u30B9\u304C\u300C\u5BC6\u304B\u306B\u8D08\u308A\u7269\u3092\u8D08\u308B\u300D\u3068\u3044\u3046\u4F1D\u8AAC\u3092\u59CB\u3081\u305F\u5834\u6240\u3067\u3059\u3002\u79C1\u306F\u6B74\u53F2\u7684\u306A\u77F3\u9020\u308A\u306E\u5287\u5834\u3068\u5CA9\u7A9F\u5893\u306B\u5411\u304B\u3063\u3066\u5E3D\u5B50\u3092\u53D6\u308A\u3001\u656C\u610F\u3092\u8868\u3057\u307E\u3057\u305F\u3002"
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D9\u30A4\u30EB\u30FC\u30C8\u306E\u3059\u3050\u5148\u306B\u5E83\u304C\u308B\u5E7B\u60F3\u7684\u306A\u51AC\u306E\u666F\u8272\uFF01\u30EC\u30D0\u30CE\u30F3\u306E\u767D\u9280\u306E\u5C71\u3005\u3092\u8D8A\u3048\u3001\u30D0\u30FC\u30EB\u30D9\u30C3\u30AF\u306E\u4E0A\u7A7A\u3092\u901A\u308A\u904E\u304E\u308B\u3068\u304D\u30016 \u672C\u306E\u30ED\u30FC\u30DE\u5DE8\u5186\u67F1\u3068\u30D0\u30C3\u30AB\u30B9\u795E\u6BBF\u304C\u3001\u96EA\u3092\u304B\u3076\u3063\u305F\u5BC6\u96C6\u3059\u308B\u5C4B\u6839\u306E\u4E0A\u306B\u9AD8\u304F\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C0\u30DE\u30B9\u30AB\u30B9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u4F1D\u7D71\u7684\u306A\u7E1E\u6A21\u69D8\u306E\u30A2\u30D6\u30E9\u30AF\u77F3\u306E\u4E2D\u5EAD\u3068\u516B\u89D2\u5F62\u306E\u5674\u6C34\u304B\u3089\u306F\u30AA\u30EC\u30F3\u30B8\u306E\u9999\u308A\u304C\u6F02\u3044\u3001\u80CC\u5F8C\u306E\u30AB\u30B7\u30AA\u30F3\u5C71\u306B\u306F\u5BB6\u3005\u306E\u6E29\u304B\u306A\u706F\u308A\u304C\u5E7E\u5343\u3082\u70B9\u5728\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u767D\u3044\u77F3\u9020\u308A\u306E\u30E2\u30F3\u30C6\u30D5\u30A3\u30AA\u30FC\u30EC\u98A8\u8ECA\u3068\u8D64\u3044\u5C4B\u6839\u306E\u30B3\u30C6\u30FC\u30B8\u304C\u4E26\u3076\u30DF\u30B7\u30E5\u30B1\u30CE\u30C3\u30C8 \u30B7\u30E3\u30A2\u30CA\u30CB\u30E0\u304B\u3089\u8C37\u3092\u631F\u3093\u3067\u3001\u9EC4\u91D1\u306B\u67D3\u307E\u308B\u77F3\u7070\u5CA9\u306E\u53E4\u4EE3\u57CE\u58C1\u3068\u57CE\u585E\u306E\u89D2\u5854\u304C\u591C\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30EC\u30AF\u30B5\u30F3\u30C9\u30EA\u30A2\u306E\u6771\u6E2F\u304B\u3089\u306E\u306A\u3093\u3068\u7D20\u6674\u3089\u3057\u3044\u773A\u3081\uFF01\u63FA\u308C\u308B\u6728\u9020\u306E\u6F01\u8239\u306E\u5411\u3053\u3046\u3001\u5CAC\u306E\u5148\u306B\u5EFA\u3064\u30AB\u30A4\u30C8\u30D9\u30A4\u8981\u585E\u306E\u9EC4\u91D1\u8272\u306E\u77F3\u58C1\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D3\u30AF\u30C8\u30EA\u30A2\u306E\u6EDD\u306E\u8F5F\u97F3\u304C\u3001\u4E0A\u7A7A\u306B\u307E\u3067\u805E\u3053\u3048\u3066\u304D\u307E\u3057\u305F\u3002\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30D3\u30AF\u30C8\u30EA\u30A2 \u30D5\u30A9\u30FC\u30EB\u30BA\u6A4B\u306E\u3059\u3050\u305D\u3070\u3067\u3001\u30E2\u30B7\u30AA\u30C8\u30A5\u30CB\u30E3\u306E\u9727\u306E\u4E2D\u306B\u3001\u8F1D\u304F\u6708\u8679\u304C\u5F27\u3092\u63CF\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E8\u30CF\u30CD\u30B9\u30D6\u30EB\u30B0\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u305D\u308A\u306F\u3001\u9752\u3005\u3068\u3057\u305F\u590F\u306E\u8857\u8DEF\u6A39\u304C\u7ACB\u3061\u4E26\u3076\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u901A\u308A\u3092\u629C\u3051\u30012 \u672C\u306E\u659C\u5F35\u6A4B\u306E\u4E3B\u5854\u304C\u305D\u3073\u3048\u308B\u30CD\u30EB\u30BD\u30F3 \u30DE\u30F3\u30C7\u30E9\u6A4B\u3092\u6E21\u308A\u3001\u8F1D\u304F\u6469\u5929\u697C\u3092\u8D8A\u3048\u3066\u9032\u307F\u307E\u3059\u3002"
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B1\u30FC\u30D7\u30BF\u30A6\u30F3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u8CD1\u3084\u304B\u306A\u6E2F\u6CBF\u3044\u306E\u8D64\u3044\u30D3\u30AF\u30C8\u30EA\u30A2\u671D\u306E\u6642\u8A08\u5854\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u89B3\u89A7\u8ECA\u3001\u30DC\u30FC\u30C8\u3002\u305D\u306E\u80CC\u666F\u306B\u306F\u3001\u590F\u306E\u661F\u7A7A\u306E\u4E0B\u3001\u9802\u4E0A\u304C\u5E73\u5766\u306A\u30C6\u30FC\u30D6\u30EB \u30DE\u30A6\u30F3\u30C6\u30F3\u304C\u5802\u3005\u3068\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3059\u3002"
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u6696\u304B\u3044\u6F6E\u98A8\u304C\u5439\u304F\u30EB\u30A2\u30F3\u30C0\u306B\u5230\u7740\u3057\u307E\u3057\u305F\u3002\u767D\u58C1\u306B\u56F2\u307E\u308C\u305F\u30B5\u30F3\u30DF\u30B2\u30EB\u8981\u585E\u306E\u4E0A\u7A7A\u304B\u3089\u3001\u30A2\u30D9\u30CB\u30FC\u30C0 \u30DE\u30EB\u30B8\u30CA\u30EB\u306E\u30E4\u30B7\u4E26\u6728\u304C\u5F27\u3092\u63CF\u304F\u3088\u3046\u306B\u30EB\u30A2\u30F3\u30C0\u6E7E\u3092\u7E01\u53D6\u3063\u3066\u3044\u308B\u306E\u304C\u898B\u3048\u307E\u3057\u305F\u3002"
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E9\u30B4\u30B9\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u30DB\u30EA\u30C7\u30FC\u30B7\u30FC\u30BA\u30F3\u306E\u71B1\u6C17\u304C\u8FBA\u308A\u4E00\u9762\u306B\u6E80\u3061\u3042\u3075\u308C\u308B\u4E2D\u3001\u30A4\u30B3\u30A4\u3068\u30EC\u30C3\u30AD\u3092\u7D50\u3076\u30EC\u30C3\u30AD \u30A4\u30B3\u30A4 \u30EA\u30F3\u30AF\u30D6\u30EA\u30C3\u30B8\u306E\u91D1\u8272\u306B\u8F1D\u304F\u30B1\u30FC\u30D6\u30EB\u306E\u4E0A\u3092\u6ED1\u308A\u3001\u30D3\u30AF\u30C8\u30EA\u30A2\u5CF6\u306E\u304D\u3089\u3073\u3084\u304B\u306A\u30B9\u30AB\u30A4\u30E9\u30A4\u30F3\u306B\u5411\u304B\u3063\u3066\u9032\u3093\u3067\u3044\u304D\u307E\u3057\u305F\u3002"
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30BD\u30ED\u30C3\u30AF\u306E\u5DE8\u5927\u306A\u82B1\u5D17\u5CA9\u306E\u30C9\u30FC\u30E0\u304C\u305D\u3073\u3048\u7ACB\u3064\u661F\u7A7A\u306E\u4E0B\u3001\u6D17\u7DF4\u3055\u308C\u305F\u767D\u3044 H \u5B57\u578B\u306E\u30A2\u30D6\u30B8\u30E3 \u30B7\u30C6\u30A3\u30B2\u30FC\u30C8\u3068\u30DF\u30EC\u30CB\u30A2\u30E0 \u30D1\u30FC\u30AF\u306E\u8F1D\u304F\u5674\u6C34\u306E\u4E0A\u3092\u6ED1\u7A7A\u3057\u3066\u3044\u304D\u307E\u3057\u305F\u3002"
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C1\u30E5\u30CB\u30B9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30B7\u30C7\u30A3\u30D6\u30B5\u30A4\u30C9\u306E\u4E18\u306B\u5EFA\u3061\u4E26\u3076\u3001\u9BAE\u3084\u304B\u306A\u9752\u3044\u30D0\u30EB\u30B3\u30CB\u30FC\u306E\u3042\u308B\u7D14\u767D\u306E\u5BB6\u3005\u304B\u3089\u306F\u3001\u30C1\u30E5\u30CB\u30B9\u6E7E\u3092\u4E00\u671B\u3067\u304D\u307E\u3057\u305F\u3002\u3042\u306E\u9752\u3044\u30C9\u30A2\u306F\u3001\u79C1\u306E\u304A\u6C17\u306B\u5165\u308A\u3067\u3059\u3002"
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B4\u30BE\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u4E18\u306E\u4E0A\u306B\u305D\u3073\u3048\u308B\u3001\u30CF\u30C1\u30DF\u30C4\u306E\u3088\u3046\u306A\u9EC4\u91D1\u8272\u306E\u57CE\u58C1\u306B\u56F2\u307E\u308C\u305F\u30C1\u30C3\u30BF\u30C7\u30C3\u30E9\u306E\u4E0A\u7A7A\u3092\u98DB\u3073\u306A\u304C\u3089\u3001\u5730\u4E2D\u6D77\u3078\u3068\u81F3\u308B\u6BB5\u3005\u7551\u3092\u773A\u3081\u307E\u3057\u305F\u3002"
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D1\u30EC\u30EB\u30E2\u304B\u3089\u30C1\u30E3\u30AA\uFF01\u305D\u3073\u3048\u7ACB\u3064\u30E2\u30F3\u30C6\u30FB\u30DA\u30C3\u30EC\u30B0\u30EA\u30FC\u30CE\u306E\u5D16\u3092\u3050\u308B\u308A\u3068\u56DE\u3063\u3066\u3001\u30E4\u30B7\u306E\u6728\u304C\u4E26\u3076\u6E2F\u306B\u6D6E\u304B\u3076\u6F01\u8239\u306B\u624B\u3092\u632F\u3063\u305F\u3088\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u6696\u304B\u3044\u30B7\u30C1\u30EA\u30A2\u306E\u6D77\u98A8\u304C\u3059\u3063\u304B\u308A\u304A\u6C17\u306B\u5165\u308A\uFF01"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30BD\u30EC\u30F3\u30C8\u306E\u5D16\u304B\u3089\u723D\u3084\u304B\u306A\u30EC\u30E2\u30F3\u306E\u9999\u308A\u304C\u6F02\u3063\u3066\u304D\u307E\u3059\u3002\u30DE\u30EA\u30FC\u30CA \u30B0\u30E9\u30F3\u30C7\u306E\u5C0F\u3055\u306A\u5165\u308A\u6C5F\u3092\u898B\u4E0B\u308D\u3059\u3068\u3001\u30D1\u30B9\u30C6\u30EB\u30AB\u30E9\u30FC\u306E\u5BB6\u3005\u3068\u6F01\u8239\u304C\u6696\u304B\u304F\u8FCE\u3048\u3066\u304F\u308C\u307E\u3057\u305F\u3002"
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30ED\u30FC\u30DE\u304B\u3089\u30D6\u30AA\u30F3\u30FB\u30CA\u30BF\u30FC\u30EC\uFF01\u304D\u3089\u3081\u304F\u661F\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3068\u77F3\u7573\u306E\u8DEF\u5730\u306E\u4E0A\u3092\u3059\u3079\u308B\u3088\u3046\u306B\u98DB\u3093\u3067\u3044\u305F\u3089\u3001\u4E0B\u306E\u30C8\u30E9\u30C3\u30C8\u30EA\u30A2\u304B\u3089\u6F02\u3046\u304A\u3044\u3057\u305D\u3046\u306A\u9999\u308A\u306B\u30BD\u30EA\u3054\u3068\u6C17\u3092\u53D6\u3089\u308C\u305D\u3046\u306B\u306A\u3063\u305F\u3088\uFF01"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B9\u30D7\u30EA\u30C8\u306E\u30EA\u30F4\u30A1\u904A\u6B69\u9053\u6CBF\u3044\u3067\u306F\u30E4\u30B7\u306E\u6728\u304C\u4E26\u3073\u7ACB\u3061\u3001\u53E4\u4EE3\u306E\u767D\u3044\u77F3\u7070\u5CA9\u3067\u3067\u304D\u305F\u30C7\u30A3\u30AA\u30AF\u30EC\u30C6\u30A3\u30A2\u30CC\u30B9\u5BAE\u6BBF\u306E\u30A2\u30FC\u30B1\u30FC\u30C9\u3068\u6E2F\u306E\u6728\u9020\u8239\u304C\u3001\u7A4F\u3084\u304B\u306A\u30A2\u30C9\u30EA\u30A2\u6D77\u306B\u91D1\u8272\u306B\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C6\u30A3\u30E9\u30CA\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u30E9\u30F3\u30BF\u30F3\u304C\u706F\u308B\u5927\u901A\u308A\u3068\u96EA\u5316\u7CA7\u3057\u305F\u30C0\u30B8\u30C6\u30A3\u5C71\u306E\u305D\u3070\u3067\u3001\u30C6\u30A3\u30E9\u30CA\u306E\u30D4\u30E9\u30DF\u30C3\u30C9\u306E\u968E\u6BB5\u3092\u795D\u796D\u306E\u5149\u304C\u5F69\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306E\u30D9\u30AA\u30B0\u30E9\u30FC\u30C9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30D0\u30ED\u30C3\u30AF\u69D8\u5F0F\u306E\u6642\u8A08\u5854\u3001\u30B5\u30F4\u30A1\u5DDD\u3092\u898B\u4E0B\u308D\u3059\u30AB\u30EC\u30E1\u30B0\u30C0\u30F3\u8981\u585E\u306E\u77F3\u9020\u308A\u306E\u57CE\u58C1\u3068\u30A2\u30C0\u6A4B\u306E\u8F1D\u304F\u5C16\u5854\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30EA\u30E5\u30D6\u30EA\u30E3\u30CA\u304B\u3089\u30F4\u30A7\u30BB\u30EC\u30FB\u30D7\u30E9\u30BA\u30CB\u30B1\uFF01\u6E29\u304B\u304F\u706F\u308B\u8857\u706F\u3068\u304D\u3089\u3081\u304F\u65E7\u5E02\u8857\u306E\u30AF\u30EA\u30B9\u30DE\u30B9\u30C4\u30EA\u30FC\u306E\u3059\u3050\u305D\u3070\u3067\u3001\u30C9\u30E9\u30B4\u30F3\u6A4B\u306B\u93AE\u5EA7\u3059\u308B\u6709\u540D\u306A\u7DD1\u306E\u30C9\u30E9\u30B4\u30F3\u305F\u3061\u306B\u96EA\u304C\u7A4D\u3082\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u3001\u30BB\u30FC\u30B1\u30B7\u30E5\u30D5\u30A7\u30D8\u30FC\u30EB\u30F4\u30A1\u30FC\u30EB\u306B\u3042\u308B\u30DC\u30EA\u57CE\u306E\u4E0A\u7A7A\u3092\u98DB\u3076\u306E\u304C\u5927\u597D\u304D\u3067\u3059\uFF01\u30CF\u30F3\u30AC\u30EA\u30FC\u306E\u51CD\u3066\u3064\u304F\u591C\u3001\u96EA\u5316\u7CA7\u3057\u305F\u5E38\u7DD1\u6A39\u306E\u9593\u3067\u30ED\u30DE\u30F3\u30C1\u30C3\u30AF\u306A\u77F3\u9020\u308A\u306E\u30A2\u30FC\u30B1\u30FC\u30C9\u3068\u30C6\u30E9\u30B3\u30C3\u30BF\u5C4B\u6839\u306E\u5C0F\u5854\u304C\u30AD\u30E9\u30AD\u30E9\u3068\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D6\u30E9\u30C1\u30B9\u30E9\u30F4\u30A1\u306E\u30C9\u30CA\u30A6\u5DDD\u306E\u4E0A\u7A7A\u3092\u99C6\u3051\u3066\u3044\u307E\u3059\uFF01\u672A\u6765\u7684\u306A\u7A7A\u98DB\u3076\u5186\u76E4\u306E\u5F62\u3092\u3057\u305F UFO \u6A4B\u306E\u4E3B\u5854\u306E\u3059\u3050\u6A2A\u3067\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u4E18\u306B\u7ACB\u3064\u767D\u5857\u308A\u306E\u30D6\u30E9\u30C1\u30B9\u30E9\u30F4\u30A1\u57CE\u306E 4 \u9685\u306E\u5854\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u767E\u5854\u306E\u8857\u30D7\u30E9\u30CF\u306F\u3001\u30DB\u30EA\u30C7\u30FC \u30B7\u30FC\u30BA\u30F3\u306E\u8F1D\u304D\u306B\u6E80\u3061\u3066\u3044\u307E\u3057\u305F\u3002\u51CD\u3066\u3064\u304F\u30F4\u30EB\u30BF\u30F4\u30A1\u5DDD\u306B\u67B6\u304B\u308B\u30AB\u30EC\u30EB\u6A4B\u306E\u7802\u5CA9\u306E\u30A2\u30FC\u30C1\u3068\u3001\u30B4\u30B7\u30C3\u30AF\u69D8\u5F0F\u306E\u65E7\u5E02\u8857\u6A4B\u5854\u3092\u3001\u30EC\u30C8\u30ED\u306A\u91D1\u8272\u306E\u8857\u706F\u304C\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u898B\u4E0A\u3052\u308C\u3070\u3001\u591C\u7A7A\u306B\u307E\u305F\u7A7A\u98DB\u3076\u5186\u76E4\uFF01\u30AB\u30C8\u30F4\u30A3\u30C4\u30A7\u3067\u306F\u3001\u50BE\u659C\u306E\u3042\u308B\u8C61\u5FB4\u7684\u306A\u30B9\u30DD\u30C7\u30AF \u30A2\u30EA\u30FC\u30CA\u304C\u3001\u96EA\u3092\u3046\u3063\u3059\u3089\u307E\u3068\u3063\u305F\u6587\u5316\u5730\u533A\u306E\u5E83\u5834\u306E\u6A2A\u3067\u3001\u9BAE\u3084\u304B\u306A\u91D1\u8272\u3001\u9752\u7DD1\u8272\u3001\u3059\u307F\u308C\u8272\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B6\u30EB\u30C4\u30D6\u30EB\u30AF\u306E\u9759\u304B\u306A\u96EA\u306E\u591C\u3002\u30B6\u30EB\u30C4\u30A1\u30C3\u30CF\u5DDD\u6CBF\u3044\u306E\u30D1\u30B9\u30C6\u30EB\u30AB\u30E9\u30FC\u306E\u8857\u4E26\u307F\u306E\u306F\u308B\u304B\u4E0A\u3001\u30A2\u30EB\u30D7\u30B9\u306E\u5C71\u3005\u3092\u80CC\u666F\u306B\u3001\u30DB\u30FC\u30A8\u30F3\u30B6\u30EB\u30C4\u30D6\u30EB\u30AF\u57CE\u306E\u767D\u58C1\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B9\u30A4\u30B9\u306E\u30EB\u30C4\u30A7\u30EB\u30F3\u306E\u7A7A\u6C17\u306F\u6F84\u307F\u6E21\u3063\u3066\u3044\u307E\u3059\u3002\u96EA\u306B\u8986\u308F\u308C\u305F\u30D4\u30E9\u30C8\u30A5\u30B9\u5C71\u3092\u80CC\u306B\u3001\u30ED\u30A4\u30B9\u5DDD\u306B\u67B6\u304B\u308B\u5149\u308A\u8F1D\u304F\u6728\u9020\u306E\u30AB\u30DA\u30EB\u6A4B\u3068\u516B\u89D2\u5F62\u306E\u7D66\u6C34\u5854\u306E\u771F\u4E0A\u3092\u75BE\u8D70\u3057\u307E\u3057\u305F\u3002"
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B9\u30D1\u30A4\u30B9\u306E\u52B9\u3044\u305F\u304A\u3044\u3057\u305D\u3046\u306A\u30B8\u30F3\u30B8\u30E3\u30FC\u30D6\u30EC\u30C3\u30C9\u306E\u9999\u308A\u304C\u3001\u96EA\u6DF7\u3058\u308A\u306E\u30CB\u30E5\u30EB\u30F3\u30D9\u30EB\u30AF\u3092\u6E80\u305F\u3057\u3066\u3044\u307E\u3059\u3002\u30AB\u30A4\u30B6\u30FC\u30D6\u30EB\u30AF\u57CE\u306E\u6A2A\u3092\u4E00\u6C17\u306B\u901A\u308A\u629C\u3051\u3001\u8D64\u3068\u767D\u306E\u5C4B\u53F0\u304C\u4E26\u3076\u30AF\u30EA\u30B9\u30DE\u30B9 \u30DE\u30FC\u30B1\u30C3\u30C8\u3078\u3068\u4E00\u76F4\u7DDA\u306B\u5411\u304B\u3044\u307E\u3057\u305F\u3002\u601D\u308F\u305A\u5BC4\u308A\u9053\u3057\u3066\u3064\u307E\u307F\u98DF\u3044\u3057\u305D\u3046\u306B\u306A\u308A\u307E\u3057\u305F\u3002"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D9\u30EB\u30EA\u30F3\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u96EA\u306E\u30D1\u30EA\u5E83\u5834\u3067\u306F\u3001\u30AF\u30EA\u30B9\u30DE\u30B9 \u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306B\u5F69\u3089\u308C\u305F\u83E9\u63D0\u6A39\u306E\u508D\u3089\u3067\u3001\u6E29\u304B\u306A\u6295\u5149\u7167\u660E\u304C\u30D6\u30E9\u30F3\u30C7\u30F3\u30D6\u30EB\u30AF\u9580\u306E 6 \u672C\u306E\u7802\u5CA9\u67F1\u3068\u3001\u7DD1\u9752\u306B\u8F1D\u304F 4 \u982D\u7ACB\u3066\u306E\u30AF\u30A2\u30C9\u30EA\u30AC\u3092\u9BAE\u3084\u304B\u306B\u7167\u3089\u3057\u51FA\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A8\u30EB\u30D9\u5DDD\u6CBF\u3044\u306E\u30CF\u30F3\u30D6\u30EB\u30AF\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30A8\u30EB\u30D7\u30D5\u30A3\u30EB\u30CF\u30FC\u30E2\u30CB\u30FC\u306E\u6CE2\u6253\u3064\u30AC\u30E9\u30B9\u306E\u5C4B\u6839\u3068\u3001\u30B7\u30E5\u30D1\u30A4\u30D2\u30E3\u30FC\u30B7\u30E5\u30BF\u30C3\u30C8\u306E\u8D64\u30EC\u30F3\u30AC\u5009\u5EAB\u306E\u904B\u6CB3\u304C\u3001\u51AC\u306E\u6F84\u3093\u3060\u591C\u7A7A\u306B\u6D6E\u304B\u3073\u4E0A\u304C\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B3\u30DA\u30F3\u30CF\u30FC\u30B2\u30F3\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\u3068\u672C\u5834\u306E\u51AC\u306E\u300C\u30D2\u30E5\u30C3\u30B2\u300D\u3092\uFF01\u30CB\u30E5\u30FC\u30CF\u30A6\u30F3\u904B\u6CB3\u6CBF\u3044\u306B\u4E26\u3076\u300117 \u4E16\u7D00\u306B\u5EFA\u3066\u3089\u308C\u305F\u30AB\u30E9\u30D5\u30EB\u306A\u5207\u59BB\u5C4B\u6839\u306E\u30BF\u30A6\u30F3\u30CF\u30A6\u30B9\u3068\u30AF\u30E9\u30B7\u30C3\u30AF\u306A\u6728\u9020\u8239\u304C\u3001\u6E29\u3082\u308A\u306E\u3042\u308B\u30AF\u30EA\u30B9\u30DE\u30B9 \u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306B\u7167\u3089\u3055\u308C\u3066\u3044\u307E\u3059\u3002"
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30B9\u30C8\u30C3\u30AF\u30DB\u30EB\u30E0\u306E\u51CD\u3066\u3064\u304F\u6C34\u9762\u3092\u6ED1\u7A7A\u3057\u3066\u3044\u304D\u307E\u3059\u3002\u30B9\u30C8\u30C3\u30AF\u30DB\u30EB\u30E0\u5E02\u5E81\u820E\u306E\u8D64\u30EC\u30F3\u30AC\u5854\u306E\u9802\u4E0A\u306B\u3042\u308B\u91D1\u8272\u306E\u30C8\u30EC \u30AF\u30ED\u30FC\u30CA\u304C\u3001\u77F3\u6A4B\u3092\u8D8A\u3048\u3066\u30AC\u30E0\u30E9\u30B9\u30BF\u30F3\u306E\u6E29\u304B\u306A\u5207\u59BB\u5C4B\u6839\u3092\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u964D\u308B\u591C\u306E\u30C8\u30ED\u30F3\u30CF\u30A4\u30E0\u3067\u3059\u3002\u65E7\u5E02\u8857\u6A4B\u306E\u8D64\u3044\u6728\u9020\u30A2\u30FC\u30C1\u306E\u4E0A\u3092\u75BE\u8D70\u3057\u3001\u30CB\u30C7\u30EB\u30F4\u30A1\u5DDD\u6CBF\u3044\u306E\u30D6\u30EA\u30C3\u30B2\u30F3\u5730\u533A\u306B\u3042\u308B\u30AB\u30E9\u30D5\u30EB\u306A\u9AD8\u5E8A\u5F0F\u5009\u5EAB\u7FA4\u306B\u898B\u5165\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30E0\u30B9\u30C6\u30EB\u30C0\u30E0\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u305D\u308A\u304B\u3089\u898B\u4E0B\u308D\u3059\u3068\u3001\u96FB\u98FE\u3092\u65BD\u3057\u305F\u30EC\u30F3\u30AC\u9020\u308A\u306E\u904B\u6CB3\u6A4B\u306B\u306F\u81EA\u8EE2\u8ECA\u304C\u4E26\u3073\u3001\u72ED\u3044\u968E\u6BB5\u72B6\u306E\u5207\u59BB\u5C4B\u6839\u306E\u5BB6\u3005\u3084\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F 1 \u96BB\u306E\u904B\u6CB3\u8239\u304C\u5149\u308A\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30A2\u30F3\u30C8\u30EF\u30FC\u30D7\u306E\u5E02\u5834\u306F\u3068\u3066\u3082\u5C45\u5FC3\u5730\u304C\u3088\u3055\u305D\u3046\uFF01\u30B0\u30ED\u30FC\u30C6 \u30DE\u30EB\u30AF\u30C8\u3067\u306F\u3001\u30AE\u30EB\u30C9\u30CF\u30A6\u30B9\u3068\u5927\u8056\u5802\u306E\u5C16\u5854\u306E\u4E0B\u3001\u6728\u88FD\u306E\u5C4B\u53F0\u3068\u5DE8\u5927\u306A\u30C4\u30EA\u30FC\u304C\u5E83\u5834\u3092\u660E\u308B\u304F\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002\u601D\u308F\u305A\u7ACB\u3061\u6B62\u307E\u3063\u3066\u30EF\u30C3\u30D5\u30EB\u306B\u624B\u304C\u4F38\u3073\u305D\u3046\u306B\u306A\u308A\u307E\u3057\u305F\u3002"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D1\u30EA\u304B\u3089\u30DC\u30F3\u30BD\u30EF\u30FC\u30EB\uFF01\u30BB\u30FC\u30CC\u5DDD\u306B\u304B\u304B\u308B\u77F3\u9020\u308A\u306E\u6A4B\u306E\u4E0A\u3092\u304B\u3059\u3081\u3001\u9ED2\u304F\u80CC\u306E\u9AD8\u3044\u30A8\u30C3\u30D5\u30A7\u30EB\u5854\u3092\u304B\u308F\u3059\u3068\u3001\u3042\u3061\u3053\u3061\u306E\u5C4B\u6839\u304B\u3089\u713C\u304D\u305F\u3066\u306E\u30DA\u30B9\u30C8\u30EA\u30FC\u306E\u9999\u308A\u304C\u6F02\u3063\u3066\u304D\u307E\u3057\u305F\u3002\u3053\u3063\u305D\u308A\u306E\u305E\u304D\u898B\u3057\u305F\u3053\u3068\u306F\u3001\u5996\u7CBE\u305F\u3061\u306B\u306F\u5185\u7DD2\u306B\u3057\u3066\u306D\uFF01"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30EB\u30AF\u30BB\u30F3\u30D6\u30EB\u30AF\u5E02\u306E\u6E13\u8C37\u306F\u307E\u308B\u3067\u7D75\u672C\u306E\u3088\u3046\u3067\u3059\u3002\u30A2\u30EB\u30BC\u30C3\u30C8\u5DDD\u6CBF\u3044\u306E\u30B0\u30EB\u30F3\u30C8\u5730\u533A\u306B\u3042\u308B\u30B9\u30EC\u30FC\u30C8\u5C4B\u6839\u306E\u5BB6\u3005\u306E\u4E0A\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u5D16\u4E0A\u306B\u306F\u30DC\u30C3\u30AF\u306E\u7832\u53F0\u306E\u77F3\u9020\u308A\u306E\u30A2\u30FC\u30C1\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30E2\u30F3\u30C6\u30AB\u30EB\u30ED\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u5927\u304D\u306A\u5CA9\u5D16\u306B\u305D\u3073\u3048\u7ACB\u3064\u53E4\u3044\u5BAE\u6BBF\u306E\u771F\u4E0A\u3092\u6ED1\u308B\u3088\u3046\u306B\u901A\u904E\u3057\u3001\u30A8\u30EB\u30AD\u30E5\u30FC\u30EB\u6E2F\u306B\u6D6E\u304B\u3076\u6570\u5341\u96BB\u306E\u767D\u3044\u8239\u306E\u6570\u3092\u304B\u305E\u3048\u307E\u3057\u305F\u3002\u3064\u3089\u3089\u306F 1 \u672C\u3082\u898B\u5F53\u305F\u308A\u307E\u305B\u3093\uFF01"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u96EA\u306B\u5305\u307E\u308C\u305F\u30D4\u30EC\u30CD\u30FC\u5C71\u8108\u306E\u30A8\u30F3\u30AB\u30F3\u30D7\u4E0A\u7A7A\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u77F3\u58C1\u3068\u30B9\u30EC\u30FC\u30C8\u5C4B\u6839\u306E\u5C71\u5C0F\u5C4B\u3084\u3001\u5DDD\u306B\u67B6\u304B\u308B\u53E4\u3044\u30A2\u30FC\u30C1\u6A4B\u306E\u4E0A\u7A7A\u3092\u901A\u308A\u904E\u304E\u306A\u304C\u3089\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u5C71\u306E\u6E05\u3005\u3057\u3044\u7A7A\u6C17\u3092\u697D\u3057\u3093\u3067\u3044\u307E\u3057\u305F\u3002"
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30D0\u30EB\u30BB\u30ED\u30CA\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u30B0\u30A8\u30EB\u516C\u5712\u306E\u8272\u9BAE\u3084\u304B\u306A\u30BF\u30A4\u30EB \u30E2\u30B6\u30A4\u30AF\u306E\u30C6\u30E9\u30B9\u304B\u3089\u3001\u6D77\u306E\u624B\u524D\u3067\u91D1\u8272\u306B\u8F1D\u304F\u30B5\u30B0\u30E9\u30C0 \u30D5\u30A1\u30DF\u30EA\u30A2\u306E\u305D\u3073\u3048\u7ACB\u3064\u5C16\u5854\u304C\u898B\u3048\u307E\u3057\u305F\u3002\u7D20\u6674\u3089\u3057\u3044\u773A\u3081\u3067\u3059\uFF01"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u30DE\u30C9\u30EA\u30FC\u30C9\u306E\u30EC\u30C6\u30A3\u30FC\u30ED\u516C\u5712\u306E\u591C\u306F\u5E7B\u60F3\u7684\u306A\u7F8E\u3057\u3055\u3067\u3059\u3002\u305D\u308A\u304B\u3089\u898B\u4E0B\u308D\u3059\u6C60\u306B\u306F\u3001\u30AC\u30E9\u30B9\u5F35\u308A\u306E\u5927\u304D\u306A\u30AF\u30EA\u30B9\u30BF\u30EB\u5BAE\u6BBF\u304C\u5DE8\u5927\u306A\u91D1\u8272\u306E\u30E9\u30F3\u30BF\u30F3\u306E\u3088\u3046\u306B\u304D\u3089\u304D\u3089\u3068\u6620\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6696\u304B\u3044\u30BB\u30D3\u30EA\u30A2\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u30B9\u30DA\u30A4\u30F3\u5E83\u5834\u306E\u5E83\u3005\u3068\u3057\u305F\u30EC\u30F3\u30AC\u9020\u308A\u306E\u30A2\u30FC\u30B1\u30FC\u30C9\u3068\u3001\u7F8E\u3057\u3044\u9676\u5668\u3067\u98FE\u3089\u308C\u305F\u6B69\u9053\u6A4B\u306E\u4E0A\u7A7A\u3092\u4E00\u56DE\u308A\u3057\u307E\u3057\u305F\u3002\u3053\u3053\u306B\u306F\u96EA\u306A\u3093\u3066\u3072\u3068\u3072\u3089\u3082\u964D\u3063\u3066\u3044\u307E\u305B\u3093\uFF01"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u591C\u306E\u30A8\u30C3\u30B5\u30A6\u30A3\u30E9\u306F\u3001\u307E\u3055\u306B\u300C\u98A8\u306E\u8857\u300D\u3068\u3044\u3046\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u306B\u3075\u3055\u308F\u3057\u3044\u5F37\u98A8\u304C\u5439\u304D\u8352\u308C\u3001\u5927\u897F\u6D0B\u304B\u3089\u306E\u7A81\u98A8\u3067\u7740\u9678\u306F\u304B\u306A\u308A\u30B9\u30EA\u30EA\u30F3\u30B0\u3067\u3057\u305F\u3002\u305D\u308A\u306E\u4E0B\u306B\u306F\u3001\u9BAE\u3084\u304B\u306A\u9752\u8272\u306E\u6728\u9020\u6F01\u8239\u304C\u3072\u3057\u3081\u304F\u6A2A\u3067\u9EC4\u91D1\u8272\u306E\u30B9\u30AB\u30E9 \u30C7\u30E5 \u30DD\u30FC\u30EB\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6E80\u5929\u306E\u661F\u7A7A\u304C\u5E83\u304C\u308B\u30B5\u30CF\u30E9\u7802\u6F20\u306E\u30AD\u30D5\u30A1\u306B\u5230\u7740\u3057\u307E\u3057\u305F\u3002\u7802\u4E18\u306E\u8FD1\u304F\u306E\u3001\u8272\u9BAE\u3084\u304B\u306A\u7802\u5CA9\u3067\u5F69\u3089\u308C\u305F\u5EAD\u5712\u3068\u3001\u30CA\u30C4\u30E1\u30E4\u30B7\u306B\u56F2\u307E\u308C\u305F\u9759\u304B\u306A\u30AA\u30A2\u30B7\u30B9\u306E\u6C60\u306E\u4E0A\u7A7A\u3092\u98DB\u3073\u307E\u3057\u305F\u3002"
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AF\u30C9\u30A5\u30B0\u306E\u30B5\u30D8\u30EB\u5730\u57DF\u306E\u6696\u304B\u306A\u591C\u3002\u30D6\u30EB\u30AD\u30CA\u30D5\u30A1\u30BD\u306E\u5E7E\u4F55\u5B66\u6A21\u69D8\u3067\u88C5\u98FE\u3055\u308C\u305F\u4E2D\u5EAD\u306E\u3042\u308B\u571F\u58C1\u306E\u5BB6\u3068\u6A39\u9F62\u3092\u91CD\u306D\u305F\u592A\u5E79\u306E\u30D0\u30AA\u30D0\u30D6\u304C\u3001\u8D64\u571F\u306E\u901A\u308A\u306B\u706F\u308B\u30E9\u30F3\u30BF\u30F3\u306E\u5149\u306B\u7167\u3089\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A2\u30AF\u30E9\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u30E4\u30B7\u306E\u4E26\u6728\u901A\u308A\u3068\u8272\u9BAE\u3084\u304B\u306A\u30D5\u30A3\u30C3\u30B7\u30F3\u30B0 \u30AB\u30CC\u30FC\u306E\u508D\u3089\u3067\u3001\u30D6\u30E9\u30C3\u30AF\u30B9\u30BF\u30FC\u5E83\u5834\u306B\u7ACB\u3064\u72EC\u7ACB\u9580\u306E\u767D\u3044\u66F2\u7DDA\u304C\u91D1\u8272\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C7\u30A3\u30DC\u306E\u6696\u304B\u3044\u305D\u3088\u98A8\u306B\u4E57\u3063\u3066\u3001\u7518\u3044\u30B3\u30B3\u30A2\u306E\u9999\u308A\u304C\u6F02\u3063\u3066\u304D\u305D\u3046\u3067\u3059\u3002\u7DD1\u306E\u4E18\u306E\u4E0B\u306B\u5E83\u304C\u308B\u3001\u83EF\u3084\u304B\u306A\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3067\u98FE\u3089\u308C\u305F\u30C6\u30E9\u30B3\u30C3\u30BF\u306E\u30D9\u30E9\u30F3\u30C0\u3084\u30AB\u30AB\u30AA\u306E\u6728\u7ACB\u3001\u80CC\u306E\u9AD8\u3044\u30E4\u30B7\u306E\u6728\u3005\u306E\u305D\u3070\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u7DD1\u8C4A\u304B\u306A\u30DC\u30F3\u5C71\u8108\u3092\u8D8A\u3048\u3066\u30D0\u30EB\u30F3\u30AC\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u4E38\u3044\u8305\u847A\u304D\u5C4B\u6839\u306E\u6771\u5C4B\u3001\u6E29\u304B\u307F\u306E\u3042\u308B\u30EC\u30F3\u30AC\u9020\u308A\u306E\u30D9\u30E9\u30F3\u30C0\u3001\u30B8\u30E7\u30FC\u30EB\u5DDD\u306B\u67B6\u304B\u308B\u30A2\u30FC\u30C1\u6A4B\u304C\u898B\u3048\u307E\u3057\u305F\u3002"
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B7\u30A8\u30E9\u30EC\u30AA\u30CD\u306E\u30DC\u30FC\u306F\u3001\u71B1\u5E2F\u306E\u6696\u304B\u306A\u591C\u3092\u8FCE\u3048\u3066\u3044\u307E\u3059\u3002\u30D1\u30B9\u30C6\u30EB\u30AB\u30E9\u30FC\u306E\u6642\u8A08\u5854\u3068\u3001\u30E4\u30B7\u4E26\u6728\u306E\u5927\u901A\u308A\u306B\u5EFA\u3061\u4E26\u3076\u5546\u5E97\u306E\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30D9\u30E9\u30F3\u30C0\u304C\u3001\u967D\u6C17\u306B\u8FCE\u3048\u3066\u304F\u308C\u307E\u3057\u305F\u3002"
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AE\u30CB\u30A2\u306E\u30D5\u30FC\u30BF\u30B8\u30E3\u30ED\u30F3\u5C71\u5730\u306B\u3042\u308B\u30E9\u30D9\u306B\u5230\u7740\u3057\u307E\u3057\u305F\u3002\u30E9\u30F3\u30BF\u30F3\u306B\u7167\u3089\u3055\u308C\u305F\u4E38\u3044\u8305\u847A\u304D\u5C4B\u6839\u306E\u5BB6\u3005\u3078\u3068\u6025\u964D\u4E0B\u3057\u3066\u901A\u308A\u904E\u304E\u3001\u7802\u5CA9\u306E\u65AD\u5D16\u3068\u6FC0\u3057\u304F\u6D41\u308C\u843D\u3061\u308B\u6EDD\u306E\u3059\u3050\u6A2A\u3092\u98DB\u3093\u3067\u884C\u304D\u307E\u3057\u305F\u3002"
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5927\u897F\u6D0B\u306B\u9762\u3057\u305F\u30C0\u30AB\u30FC\u30EB\u306E\u6696\u304B\u306A\u591C\u3002\u30B4\u30EC\u5CF6\u306E\u6E7E\u66F2\u3057\u305F\u6E2F\u306B\u4E26\u3073\u5EFA\u3064\u6DE1\u3044\u9EC4\u571F\u8272\u3084\u8D64\u8336\u8272\u306E\u5BB6\u3005\u304C\u3001\u7A4F\u3084\u304B\u306A\u6D77\u306B\u6D6E\u304B\u3076\u30AB\u30E9\u30D5\u30EB\u306A\u30BB\u30CD\u30AC\u30EB\u306E\u6728\u9020\u30D4\u30ED\u30FC\u30B0\u8239\u306E\u6A2A\u3067\u3084\u308F\u3089\u304B\u306A\u5149\u3092\u653E\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B5\u30F3\u30BF \u30AF\u30EB\u30B9 \u30C7 \u30C6\u30CD\u30EA\u30D5\u30A7\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u30E4\u30B7\u306E\u6728\u306E\u80CC\u5F8C\u306B\u9AD8\u3044\u5C71\u3005\u304C\u305D\u3073\u3048\u308B\u4E2D\u3001\u767D\u3044\u6CE2\u306E\u3088\u3046\u306A\u5F62\u306E\u30B3\u30F3\u30B5\u30FC\u30C8 \u30DB\u30FC\u30EB\u3068\u53E4\u3044\u706B\u5C71\u5CA9\u306E\u8981\u585E\u306E\u305D\u3070\u3092\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\uFF01"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30EA\u30B9\u30DC\u30F3\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u30C6\u30FC\u30B8\u30E7\u5DDD\u306E\u307B\u3068\u308A\u306B\u7ACB\u3064\u30D9\u30EC\u30F3\u306E\u5854\u3067\u306F\u3001\u5F6B\u523B\u304C\u65BD\u3055\u308C\u305F\u77F3\u7070\u5CA9\u306E\u30D0\u30EB\u30B3\u30CB\u30FC\u3068\u76E3\u8996\u5854\u304C\u6E29\u304B\u306A\u91D1\u8272\u306E\u5149\u306B\u7167\u3089\u3055\u308C\u3001\u305D\u306E\u5411\u3053\u3046\u306B\u306F 4 \u6708 25 \u65E5\u6A4B\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D3\u30EB\u30D0\u30AA\u304B\u3089\u30CF\u30C3\u30D4\u30FC\u30DB\u30EA\u30C7\u30FC\uFF01\u30CD\u30EB\u30D3\u30AA\u30F3\u5DDD\u6CBF\u3044\u306B\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30A2\u30EA\u30A2\u30AC\u5287\u5834\u306E\u58EE\u9E97\u306A\u30A2\u30FC\u30C1\u3068\u3001\u65E7\u5E02\u8857\u306E\u304D\u3089\u3081\u304F\u30AF\u30EA\u30B9\u30DE\u30B9\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306E\u305D\u3070\u3092\u6ED1\u7A7A\u3057\u307E\u3057\u305F\u3002"
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D4\u30F3\u30AF\u30B7\u30C6\u30A3\u3001\u30C8\u30A5\u30FC\u30EB\u30FC\u30BA\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u6E29\u304B\u307F\u306E\u3042\u308B\u30D0\u30E9\u8272\u306E\u30EC\u30F3\u30AC\u9020\u308A\u306E\u5EFA\u7269\u3068\u3001\u30DD\u30F3\u30CC\u30D5\u306E\u53E4\u3044\u77F3\u9020\u308A\u306E\u30A2\u30FC\u30C1\u304C\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u3001\u30AC\u30ED\u30F3\u30CC\u5DDD\u306E\u307B\u3068\u308A\u3092\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u304A\u57CE\u304C\u661F\u7A7A\u306B\u6D6E\u304B\u3073\u4E0A\u304C\u3063\u3066\u3044\u308B\u3088\u3046\u3067\u3059\uFF01\u305D\u308A\u304B\u3089\u898B\u4E0B\u308D\u3059\u3068\u3001\u30E2\u30F3\u30B5\u30F3\u30DF\u30C3\u30B7\u30A7\u30EB\u306E\u4E2D\u4E16\u306E\u77F3\u9020\u308A\u306E\u57CE\u58C1\u3068\u5BC6\u96C6\u3057\u305F\u30B9\u30EC\u30FC\u30C8\u5C4B\u6839\u3092\u30CE\u30EB\u30DE\u30F3\u30C7\u30A3\u30FC\u306E\u6F6E\u6C50\u6E7E\u304C\u93E1\u306E\u3088\u3046\u306B\u6620\u3057\u51FA\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30ED\u30F3\u30C9\u30F3\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u30C0\u30C3\u30B7\u30E3\u30FC\u3082\u30ED\u30F3\u30C9\u30F3\u5854\u306E\u53E4\u4EE3\u77F3\u58C1\u306E\u3059\u3050\u305D\u3070\u3067\u306F\u30B9\u30D4\u30FC\u30C9\u3092\u3086\u308B\u3081\u3001\u30C6\u30E0\u30BA\u5DDD\u306B\u67B6\u304B\u308B\u9752\u3068\u91D1\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30BF\u30EF\u30FC\u30D6\u30EA\u30C3\u30B8\u306B\u898B\u5165\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A6\u30A7\u30FC\u30EB\u30BA\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u30B9\u30A6\u30A9\u30F3\u30B8\u30FC\u6E7E\u306E\u5148\u7AEF\u306B\u3042\u308B\u3001\u516B\u89D2\u5F62\u3092\u3057\u305F\u767D\u5857\u308A\u306E\u30DE\u30F3\u30D6\u30EB\u30BA\u706F\u53F0\u3068\u30D3\u30AF\u30C8\u30EA\u30A2\u671D\u306E\u685F\u6A4B\u304C\u3001\u6E7E\u66F2\u3057\u305F\u904A\u6B69\u9053\u306B\u6CBF\u3063\u3066\u305D\u308A\u3092\u5C0E\u3044\u3066\u304F\u308C\u307E\u3057\u305F\u3002"
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30EA\u30D0\u30D7\u30FC\u30EB\u306E\u30A6\u30A9\u30FC\u30BF\u30FC\u30D5\u30ED\u30F3\u30C8\u304C\u30DE\u30FC\u30B8\u30FC\u5DDD\u306B\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u30ED\u30A4\u30E4\u30EB \u30A2\u30EB\u30D0\u30FC\u30C8 \u30C9\u30C3\u30AF\u306E\u8D64\u30EC\u30F3\u30AC\u306E\u5217\u67F1\u3068\u30D4\u30A2\u30D8\u30C3\u30C9\u306E\u58EE\u5927\u306A\u77F3\u9020\u308A\u306E\u5EFA\u7269\u304C\u3001\u6C34\u9762\u306B\u6E29\u304B\u304F\u6620\u3057\u51FA\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B9\u30B3\u30C3\u30C8\u30E9\u30F3\u30C9\u306E\u30A8\u30C7\u30A3\u30F3\u30D0\u30E9\u306E\u5BD2\u3044\u591C\u3002\u706B\u5C71\u5CA9\u306E\u30AD\u30E3\u30C3\u30B9\u30EB \u30ED\u30C3\u30AF\u306E\u9802\u4E0A\u306B\u305D\u3073\u3048\u308B\u30A8\u30C7\u30A3\u30F3\u30D0\u30E9\u57CE\u306E\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u77F3\u9020\u308A\u306E\u57CE\u58C1\u304C\u3001\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3067\u5F69\u3089\u308C\u305F\u30D7\u30EA\u30F3\u30BB\u30B9 \u30B9\u30C8\u30EA\u30FC\u30C8\u5EAD\u5712\u306E\u6728\u3005\u3092\u898B\u4E0B\u308D\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DE\u30F3\u5CF6\u306E\u30C0\u30B0\u30E9\u30B9\u6E7E\u3067\u306F\u3001\u6CE2\u3057\u3076\u304D\u304C\u821E\u3063\u3066\u3044\u307E\u3059\u3002\u30B3\u30CB\u30B9\u30BF\u30FC \u30ED\u30C3\u30AF\u306E\u6B74\u53F2\u7684\u306A\u77F3\u9020\u308A\u306E\u907F\u96E3\u5854\u306E\u4E0A\u7A7A\u3092\u4E00\u76F4\u7DDA\u306B\u901A\u308A\u904E\u304E\u3001\u8272\u3068\u308A\u3069\u308A\u306B\u8F1D\u304F\u6D77\u8FBA\u306E\u904A\u6B69\u9053\u3078\u3068\u5411\u304B\u3044\u307E\u3057\u305F\u3002"
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C0\u30D6\u30EA\u30F3\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u30EA\u30D5\u30A3\u5DDD\u3092\u6E21\u3063\u3066\u6B74\u53F2\u3042\u308B\u30C6\u30F3\u30D7\u30EB\u30D0\u30FC\u901A\u308A\u3092\u76F4\u63A5\u7D50\u3076\u30CF\u30FC\u30D5\u30DA\u30CB\u30FC \u30D6\u30EA\u30C3\u30B8\u306B\u306F\u3001\u305D\u306E\u767D\u3044\u92F3\u9244\u88FD\u306E\u30A2\u30FC\u30C1\u306E\u4E0A\u306B\u30D3\u30F3\u30C6\u30FC\u30B8 \u30E9\u30F3\u30BF\u30F3\u304C 3 \u3064\u98FE\u3089\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D9\u30EB\u30D5\u30A1\u30B9\u30C8\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u30D9\u30EB\u30D5\u30A1\u30B9\u30C8\u6E7E\u6CBF\u3044\u306E\u6B74\u53F2\u3042\u308B\u9020\u8239\u53F0\u306E\u8DE1\u3067\u306F\u3001\u6C34\u8FBA\u306B\u4E26\u3076\u89D2\u5F35\u3063\u305F\u9280\u8272\u306E\u8239\u9996\u306E\u3088\u3046\u306A\u5EFA\u7269\u304C\u3001\u6E29\u304B\u306A\u91D1\u8272\u3068\u51AC\u306E\u9752\u8272\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A2\u30A4\u30EB\u30E9\u30F3\u30C9\u306E\u30B7\u30E3\u30CE\u30F3\u6CB3\u53E3\u306E\u8FD1\u304F\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u30D0\u30F3\u30E9\u30C3\u30C6\u30A3\u57CE\u306E 4 \u3064\u306E\u77F3\u5854\u3068\u3001\u5DDD\u306B\u67B6\u304B\u308B\u30A2\u30FC\u30C1\u6A4B\u306E\u305D\u3070\u306B\u3042\u308B\u8305\u847A\u304D\u5C4B\u6839\u306E\u767D\u5857\u308A\u306E\u30B3\u30C6\u30FC\u30B8\u306E\u4E0A\u7A7A\u3092\u3050\u308B\u308A\u3068\u56DE\u308A\u307E\u3057\u305F\u3002"
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u306E\u30A2\u30FC\u30AF\u30EC\u30A4\u30EA\u304B\u3089Gle\xF0ileg j\xF3l\uFF01\u7DD1\u306E\u30AA\u30FC\u30ED\u30E9\u304C\u30D5\u30A3\u30E8\u30EB\u30C9\u306E\u4E0A\u3067\u821E\u3046\u4E2D\u3001\u8857\u306E\u540D\u7269\u3067\u3042\u308B\u8D64\u3044\u30CF\u30FC\u30C8\u5F62\u306E\u4FE1\u53F7\u6A5F\u304C\u300C\u3086\u3063\u304F\u308A\u666F\u8272\u3092\u697D\u3057\u3093\u3067\u306D\u300D\u3068\u8A9E\u308A\u304B\u3051\u3066\u304F\u308C\u307E\u3057\u305F\uFF01"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D5\u30A9\u30B4\u5CF6\u306E\u30B5\u30F3\u30D5\u30A3\u30EA\u30DA\u4E0A\u7A7A\u3067\u3059\u3002\u6CE2\u6253\u3061\u969B\u306E\u5D16\u4E0A\u306B\u5EFA\u3064\u30D1\u30B9\u30C6\u30EB\u30AB\u30E9\u30FC\u306E\u5BB6\u3005\u306E\u6696\u304B\u306A\u706F\u308A\u304C\u79C1\u305F\u3061\u3092\u8FCE\u3048\u3066\u304F\u308C\u307E\u3057\u305F\u3002\u8857\u306E\u80CC\u5F8C\u306B\u306F\u5DE8\u5927\u306A\u706B\u5C71\u3001\u30D5\u30A9\u30B4\u5C71\u304C\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5357\u6975\u570F\u306B\u8FD1\u3044\u30B5\u30A6\u30B9\u30B8\u30E7\u30FC\u30B8\u30A2\u5CF6\u3067\u306F\u3001\u967A\u3057\u304F\u5207\u308A\u7ACB\u3064\u6C37\u6CB3\u3092\u307E\u3068\u3063\u305F\u5C71\u9802\u306E\u4E0B\u3001\u30B0\u30EA\u30C8\u30D3\u30B1\u30F3\u306B\u3042\u308B\u8D64\u5C4B\u6839\u306E\u6975\u5730\u57FA\u5730\u3068\u30AD\u30F3\u30B0 \u30A8\u30C9\u30EF\u30FC\u30C9\u6E7E\u306B\u505C\u6CCA\u3059\u308B\u8ABF\u67FB\u8239\u304C\u5149\u3092\u653E\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D1\u30BF\u30B4\u30CB\u30A2\u306E\u679C\u3066\u3001\u30D7\u30F3\u30BF\u30A2\u30EC\u30CA\u30B9\u3078\uFF01\u4E18\u306E\u659C\u9762\u306B\u5EFA\u3064\u30AB\u30E9\u30D5\u30EB\u306A\u30C8\u30BF\u30F3\u5C4B\u6839\u306E\u8857\u4E26\u307F\u3084\u3001\u6B73\u6708\u3092\u91CD\u306D\u305F\u30ED\u30EC\u30FC\u30C8\u685F\u6A4B\u306E\u98A8\u5316\u3057\u305F\u6728\u676D\u304C\u3001\u661F\u7A7A\u306E\u4E0B\u3001\u30DE\u30BC\u30E9\u30F3\u6D77\u5CE1\u306B\u6CBF\u3063\u3066\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D6\u30A8\u30CE\u30B9\u30A2\u30A4\u30EC\u30B9\u304B\u3089\u30D5\u30A7\u30EA\u30B9\u30FB\u30CA\u30D3\u30C0\uFF01\u590F\u306E\u82B1\u706B\u3068\u7D2B\u8272\u306E\u30B8\u30E3\u30AB\u30E9\u30F3\u30C0\u304C\u56FD\u4F1A\u8B70\u4E8B\u5802\u524D\u5E83\u5834\u3092\u5F69\u308B\u4E2D\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30BF\u30FC\u30B3\u30A4\u30BA\u30D6\u30EB\u30FC\u306E\u56FD\u4F1A\u8B70\u4E8B\u5802\u306E\u30C9\u30FC\u30E0\u306E\u4E0A\u3092\u98DB\u3073\u8D8A\u3048\u307E\u3057\u305F\uFF01"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E2\u30F3\u30C6\u30D3\u30C7\u30AA\u306E\u30E9\u30D7\u30E9\u30BF\u5DDD\u304B\u3089\u3001\u590F\u306E\u6696\u304B\u3044\u98A8\u304C\u5439\u3044\u3066\u3044\u307E\u3059\u3002\u30E9\u30F3\u30D6\u30E9\u306E\u9752\u3005\u3068\u3057\u305F\u829D\u751F\u306B\u6CBF\u3063\u3066\u3001\u5CA9\u3060\u3089\u3051\u306E\u5CAC\u306B\u3042\u308B\u30D7\u30F3\u30BF\u30D6\u30E9\u30D0\u706F\u53F0\u307E\u3067\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002"
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u591C\u306E\u30B3\u30EB\u30C9\u30D0\u306E\u30B5\u30EB\u30DF\u30A8\u30F3\u30C8\u516C\u5712\u306F\u3001\u660E\u308B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u30B8\u30E3\u30AB\u30E9\u30F3\u30C0\u306E\u6728\u3001\u767D\u3044\u30A2\u30FC\u30C1\u6A4B\u3001\u7A4F\u3084\u304B\u306A\u30E9\u30B0\u30FC\u30F3\u306E\u305D\u3070\u3067\u3001\u30D5\u30A1\u30ED\u30FB\u30C7\u30EB\u30FB\u30D3\u30BB\u30F3\u30C6\u30CA\u30EA\u30AA\u304C\u8F1D\u304F\u5DE8\u5927\u306A\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u306E\u3088\u3046\u306B\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B5\u30F3\u30D1\u30A6\u30ED\u306E\u590F\u306E\u591C\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306F\u3044\u3064\u3082\u6700\u9AD8\uFF01\u30D4\u30CB\u30A7\u30A4\u30ED\u30B9\u5DDD\u306B\u67B6\u304B\u308B\u30A8\u30B9\u30BF\u30A4\u30A2\u30FC\u30C0\u6A4B\u306E\u8C61\u5FB4\u7684\u306A X \u5B57\u578B\u306E\u4E3B\u5854\u3068\u4EA4\u5DEE\u3059\u308B\u30C7\u30C3\u30AD\u304C\u3001\u30DB\u30EA\u30C7\u30FC \u30AB\u30E9\u30FC\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u300C\u7D20\u6674\u3089\u3057\u3044\u8857\u300D\u30EA\u30AA\u30C7\u30B8\u30E3\u30CD\u30A4\u30ED\u306E\u4E0A\u7A7A\u3092\u98DB\u3093\u3067\u3044\u307E\u3059\u3002\u5149\u308A\u8F1D\u304F\u30B1\u30FC\u30D6\u30EB\u30AB\u30FC\u304C\u30DD\u30F3 \u30C2 \u30A2\u30B9\u30FC\u30AB\u30EB\u3092\u4E0A\u3063\u3066\u3044\u304D\u3001\u767D\u3044\u30E8\u30C3\u30C8\u3068\u30E4\u30B7\u306E\u6728\u304C\u4E26\u3076\u30DC\u30BF\u30D5\u30A9\u30B4\u6E7E\u306F\u661F\u7A7A\u306E\u4E0B\u3067\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B8\u30E7\u30FC\u30B8\u30BF\u30A6\u30F3\u306E\u6D77\u8FBA\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u5927\u897F\u6D0B\u306E\u9632\u6CE2\u5824\u6CBF\u3044\u306B\u3042\u308B\u8D64\u3068\u767D\u306E\u7E1E\u6A21\u69D8\u306E\u706F\u53F0\u3068\u3001\u30B7\u30E3\u30C3\u30BF\u30FC\u4ED8\u304D\u306E\u767D\u3044\u30D9\u30E9\u30F3\u30C0\u306E\u304A\u304B\u3052\u3067\u3001\u98DB\u884C\u30EB\u30FC\u30C8\u304C\u3059\u3050\u308F\u304B\u308A\u307E\u3057\u305F\u3002"
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u77F3\u9020\u308A\u306E\u30A2\u30FC\u30C1\u304C\u9023\u306A\u308B\u30AD\u30F3\u30B0\u30B9\u30BF\u30A6\u30F3\u3092\u6025\u964D\u4E0B\u3057\u3066\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002\u30BB\u30F3\u30C8 \u30D3\u30F3\u30BB\u30F3\u30C8\u306E\u7A4F\u3084\u304B\u306A\u5165\u308A\u6C5F\u306B\u5E06\u8239\u304C\u9759\u304B\u306B\u6D6E\u304B\u3076\u4E2D\u3001\u53E4\u3044\u30B7\u30E3\u30FC\u30ED\u30C3\u30C8\u7826\u306B\u5411\u304B\u3063\u3066\u624B\u3092\u632F\u308A\u307E\u3057\u305F\u3002"
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30BB\u30F3\u30C8\u30EB\u30B7\u30A2\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u30AB\u30E9\u30D5\u30EB\u306A\u30D9\u30E9\u30F3\u30C0\u4ED8\u304D\u30B3\u30C6\u30FC\u30B8\u3068\u30E4\u30B7\u306E\u4E26\u6728\u304C\u7D9A\u304F\u6E7E\u6CBF\u3044\u3092\u629C\u3051\u3001\u6D77\u304B\u3089\u305D\u3073\u3048\u7ACB\u3064\u5DE8\u5927\u306A\u53CC\u5B50\u5CF0\u30D4\u30C8\u30F3\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B5\u30F3\u30D5\u30A1\u30F3\u65E7\u5E02\u8857\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u3053\u306E\u6696\u304B\u3044\u98A8\u304C\u304A\u6C17\u306B\u5165\u308A\u3067\u3059\u3002\u30AB\u30E9\u30D5\u30EB\u306A\u30D0\u30EB\u30B3\u30CB\u30FC\u3068\u5DE8\u5927\u306A\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u3092\u901A\u308A\u904E\u304E\u3001\u30D5\u30A9\u30EB\u30BF\u30EC\u30B5\u901A\u308A\u3092\u307E\u3063\u3059\u3050\u4E00\u6C17\u306B\u98DB\u3093\u3067\u3044\u304D\u307E\u3057\u305F\u3002"
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u5317\u6975\u5730\u65B9\u306E\u96EA\u306B\u8986\u308F\u308C\u305F\u30CC\u30FC\u30AF\u306B\u623B\u3063\u3066\u304D\u307E\u3057\u305F\u3002\u982D\u4E0A\u306B\u821E\u3046\u7DD1\u8272\u306E\u30AA\u30FC\u30ED\u30E9\u3092\u773A\u3081\u306A\u304C\u3089\u3001\u30AB\u30E9\u30D5\u30EB\u306A\u5BB6\u3005\u304C\u5EFA\u3061\u4E26\u3076\u30B3\u30ED\u30CB\u30A2\u30EB \u30CF\u30FC\u30D0\u30FC\u3001\u6D77\u4E0A\u3092\u6F02\u3046\u6C37\u5C71\u3001\u96EA\u5316\u7CA7\u3057\u305F\u30BB\u30EB\u30DF\u30C4\u30A3\u30A2\u30C3\u30AF\u5C71\u306E\u4E0A\u3092\u6A2A\u5207\u308A\u307E\u3057\u305F\u3002"
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6C37\u306E\u3088\u3046\u306B\u51B7\u305F\u3044\u30CB\u30E5\u30FC\u30D5\u30A1\u30F3\u30C9\u30E9\u30F3\u30C9\u306E\u30B0\u30E9\u30F3\u30C9 \u30D5\u30A9\u30FC\u30EB\u30BA \u30A6\u30A3\u30F3\u30B6\u30FC\u3078\u3088\u3046\u3053\u305D\uFF01\u96EA\u6DF1\u3044\u30C8\u30A6\u30D2\u306E\u68EE\u3068\u3001\u30A8\u30AF\u30B9\u30D7\u30ED\u30A4\u30C4\u5DDD\u306E\u51CD\u3066\u3064\u304F\u6EDD\u306E\u4E0A\u306B\u67B6\u304B\u308B\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u6A4B\u306E\u4E0A\u7A7A\u3092\u52E2\u3044\u3088\u304F\u901A\u904E\u3057\u307E\u3057\u305F\u3002"
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u3057\u3063\u304B\u308A\u7740\u8FBC\u3093\u3067\u3001\u30E9\u30D6\u30E9\u30C9\u30EB \u30B7\u30C6\u30A3\u4E0A\u7A7A\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u7DD1\u8272\u306E\u30AA\u30FC\u30ED\u30E9\u3068\u96EA\u3092\u304B\u3076\u3063\u305F\u30C8\u30A6\u30D2\u306E\u6728\u3005\u306E\u4E0B\u3001\u51CD\u308A\u3064\u3044\u305F\u30EA\u30C8\u30EB \u30EF\u30D6\u30C3\u30B7\u30E5\u6E56\u306E\u8107\u306E\u30E9\u30F3\u30BF\u30F3\u306B\u7167\u3089\u3055\u308C\u305F\u30B9\u30AD\u30FC\u30B3\u30FC\u30B9\u3092\u305F\u3069\u3063\u3066\u98DB\u884C\u3057\u307E\u3057\u305F\u3002"
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9280\u4E16\u754C\u306E\u30B7\u30E3\u30FC\u30ED\u30C3\u30C8\u30BF\u30A6\u30F3\u3067\u30D3\u30AF\u30C8\u30EA\u30A2 \u30ED\u30A6\u306E\u4E0A\u7A7A\u3092\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002\u3053\u306E\u5C0F\u3055\u306A\u5CF6\u306E\u8DEF\u5730\u3067\u306F\u3001\u30EC\u30F3\u30AC\u9020\u308A\u306E\u5E97\u5148\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30A2\u30FC\u30C1\u9580\u3001\u304D\u3089\u3081\u304F\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u304C\u3068\u3066\u3082\u6E29\u304B\u304F\u51FA\u8FCE\u3048\u3066\u304F\u308C\u307E\u3057\u305F\u3002"
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C0\u30FC\u30C8\u30DE\u30B9\u304B\u3089\u30A2\u30DB\u30A4\u3001\u30E1\u30EA\u30FC\u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u30D5\u30A3\u30C3\u30B7\u30E3\u30FC\u30DE\u30F3\u30BA\u30FB\u30B3\u30FC\u30D6\u6CBF\u3044\u306E\u30AB\u30E9\u30D5\u30EB\u306A\u6F01\u5E2B\u5C0F\u5C4B\u304C\u6C37\u306E\u6E2F\u3092\u7167\u3089\u3057\u3001\u6CE2\u6B62\u5834\u306E\u6A2A\u3067\u306F\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3092\u307E\u3068\u3063\u305F\u5C0F\u3055\u306A\u6F01\u8239\u304C\u3086\u3089\u3086\u3089\u63FA\u308C\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30BB\u30F3\u30C8\u30B8\u30E7\u30F3\u306E\u30AD\u30F3\u30B0\u30B9 \u30B9\u30AF\u30A8\u30A2\u3067\u306F\u96EA\u304C\u821E\u3046\u4E2D\u3001\u97F3\u697D\u304C\u6D41\u308C\u3066\u3044\u307E\u3059\u3002\u51AC\u6728\u7ACB\u3068\u7DD1\u8272\u306E\u516C\u5712\u306E\u30D9\u30F3\u30C1\u3001\u6E29\u304B\u307F\u306E\u3042\u308B\u8857\u706F\u306E\u9593\u306B\u5EFA\u3064\u3001\u5C0F\u3055\u306A\u771F\u936E\u306E\u30B3\u30EB\u30CD\u30C3\u30C8\u3092\u51A0\u3057\u305F 2 \u968E\u5EFA\u3066\u306E\u91CE\u5916\u97F3\u697D\u5802\u3092\u4E00\u5468\u3057\u307E\u3057\u305F\u3002"
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AB\u30E9\u30AB\u30B9\u304B\u3089\xA1Feliz Navidad\uFF01\u30BB\u30ED\u30FB\u30A8\u30EB\u30FB\u30A2\u30D3\u30E9\u306E\u3075\u3082\u3068\u3001\u30A2\u30EB\u30BF\u30DF\u30E9\u5E83\u5834\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u4E26\u6728\u306F\u30AF\u30EA\u30B9\u30DE\u30B9\u306E\u30ED\u30FC\u30E9\u30FC\u30B9\u30B1\u30FC\u30C8\u306E\u6E96\u5099\u4E07\u7AEF\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u30D9\u30F3\u30C1\u306E\u6A2A\u306E\u30B9\u30B1\u30FC\u30C8\u9774\u3092\u5C65\u304D\u305D\u3046\u306B\u306A\u3063\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A2\u30DE\u30BE\u30F3\u306E\u4E2D\u5FC3\u5730\u3001\u30DE\u30CA\u30A6\u30B9\u3067\u3059\uFF01\u73CA\u745A\u8272\u306E\u30C6\u30A2\u30C8\u30ED \u30A2\u30DE\u30BE\u30CA\u30B9\u3068\u7DD1\u3068\u91D1\u306E\u30BF\u30A4\u30EB\u3067\u98FE\u3089\u308C\u305F\u30C9\u30FC\u30E0\u304C\u3001\u6CE2\u6A21\u69D8\u306E\u30E2\u30B6\u30A4\u30AF\u304C\u65BD\u3055\u308C\u305F\u5E83\u5834\u306E\u77F3\u7573\u3068\u5DE8\u5927\u306A\u30AA\u30AA\u30AA\u30CB\u30D0\u30B9\u3092\u898B\u4E0B\u308D\u3059\u3088\u3046\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AF\u30A4\u30A2\u30D0\u8FD1\u90CA\u306E\u30DE\u30C8\u30B0\u30ED\u30C3\u30BD\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u8D64\u7802\u5CA9\u306E\u5D16\u306B\u7E01\u53D6\u3089\u308C\u305F\u3001\u30F4\u30A7\u30A6 \u30C7 \u30CE\u30A4\u30F4\u30A1\u6EDD\u306E\u9577\u304F\u767D\u3044\u30EA\u30DC\u30F3\u306E\u3088\u3046\u306A\u6C34\u306E\u6D41\u308C\u306B\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u4E00\u76EE\u898B\u3088\u3046\u3068\u8EAB\u3092\u4E57\u308A\u51FA\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DA\u30EB\u30FC\u306E\u30A2\u30F3\u30C7\u30B9\u5C71\u8108\u3001\u30DE\u30C1\u30E5\u30D4\u30C1\u30E5\u306E\u4E0A\u7A7A\u3067\u3059\u3002\u53E4\u4EE3\u30A4\u30F3\u30AB\u306E\u6BB5\u3005\u7551\u3068\u3001\u7DD1\u306B\u8986\u308F\u308C\u305F\u30EF\u30A4\u30CA\u30D4\u30C1\u30E5\u306E\u967A\u3057\u3044\u5C71\u9802\u304C\u3001\u661F\u7A7A\u306E\u4E0B\u3067\u5E7B\u60F3\u7684\u306A\u59FF\u3092\u898B\u305B\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30EA\u30DE\u306E\u30DF\u30E9\u30D5\u30ED\u30FC\u30EC\u30B9\u306B\u3042\u308B\u7DD1\u8C4A\u304B\u306A\u9AD8\u3044\u5D16\u3092\u306A\u305E\u308B\u3088\u3046\u306B\u3001\u5FC3\u5730\u3088\u3044\u6D77\u98A8\u304C\u5439\u3044\u3066\u3044\u307E\u3059\u3002\u30A2\u30E2\u30FC\u30EB\u516C\u5712\u306E\u9BAE\u3084\u304B\u306A\u30E2\u30B6\u30A4\u30AF\u58C1\u3068\u3001\u6CE2\u306E\u4E0A\u306B\u305D\u3073\u3048\u308B\u7E1E\u6A21\u69D8\u306E\u706F\u53F0\u306E\u4E0A\u7A7A\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B0\u30A2\u30E4\u30AD\u30EB\u306F\u6E29\u304B\u3044\u30DB\u30EA\u30C7\u30FC\u306E\u6D3B\u6C17\u306B\u5305\u307E\u308C\u3066\u3044\u307E\u3059\uFF01\u306B\u304E\u3084\u304B\u306A\u5DDD\u6CBF\u3044\u306E\u30DE\u30EC\u30B3\u30F3\u901A\u308A\u3067\u306F\u3001\u30B5\u30F3\u30BF \u30A2\u30CA\u306E\u4E18\u306B\u9023\u306A\u308B\u8272\u9BAE\u3084\u304B\u306A\u5BB6\u3005\u306E\u3059\u3050\u305D\u3070\u3067\u3001\u5149\u308A\u8F1D\u304F\u5DE8\u5927\u306A\u89B3\u89A7\u8ECA\u304C\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DC\u30B4\u30BF\u304B\u3089\u306F\u308B\u304B\u4E0A\u7A7A\u306E\u30A2\u30F3\u30C7\u30B9\u5C71\u8108\u3078\uFF01\u30E2\u30F3\u30BB\u30E9\u30FC\u30C8\u306E\u30B1\u30FC\u30D6\u30EB\u30AB\u30FC\u304C\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u5C71\u9802\u306B\u5411\u304B\u3063\u3066\u767B\u308B\u4E2D\u3001\u30E9 \u30AB\u30F3\u30C7\u30E9\u30EA\u30A2\u306E\u30AB\u30E9\u30D5\u30EB\u306A\u30D0\u30EB\u30B3\u30CB\u30FC\u3068\u3001\u304D\u3089\u3081\u304F\u4F1D\u7D71\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306E\u4E0A\u3092\u6ED1\u308B\u3088\u3046\u306B\u9032\u307F\u307E\u3057\u305F\u3002"
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B3\u30B3\u30BD\u30ED\u3067\u30D1\u30CA\u30DE\u904B\u6CB3\u3092\u901A\u308A\u629C\u3051\u308B 1 \u96BB\u306E\u8239\u3092\u773A\u3081\u3066\u3044\u307E\u3059\u3002\u5DE8\u5927\u306A\u30ED\u30C3\u30AF \u30C1\u30E3\u30F3\u30D0\u30FC\u306B\u6CBF\u3063\u3066\u660E\u308B\u3044\u91D1\u8272\u306E\u30E9\u30A4\u30C8\u304C\u4E26\u3073\u3001\u305D\u306E\u80CC\u5F8C\u306B\u306F\u904B\u6CB3\u3092\u307E\u305F\u3050\u6D41\u7DDA\u578B\u306E\u30A2\u30C8\u30E9\u30F3\u30C6\u30A3\u30C3\u30AF\u6A4B\u304C\u67B6\u304B\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E2\u30F3\u30C6\u30B4\u30D9\u30A4\u306E\u5357\u56FD\u306E\u6C34\u8FBA\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u6708\u660E\u304B\u308A\u306B\u7167\u3089\u3055\u308C\u305F\u7A4F\u3084\u304B\u306A\u6E7E\u3078\u3068\u6D41\u308C\u843D\u3061\u308B\u3001\u30C0\u30F3\u30BA\u30FB\u30EA\u30D0\u30FC\u30FB\u30D5\u30A9\u30FC\u30EB\u30BA\u306E\u77F3\u7070\u5CA9\u306E\u968E\u6BB5\u306E\u4E0A\u3092\u901A\u308A\u629C\u3051\u307E\u3057\u305F\u3002"
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B5\u30F3\u30C8\u30C9\u30DF\u30F3\u30B4\u306E\u30BD\u30CA \u30B3\u30ED\u30CB\u30A2\u30EB\u306E\u4E0A\u7A7A\u3092\u98DB\u3093\u3067\u3044\u307E\u3059\u3002\u30E4\u30B7\u306E\u6728\u304C\u4E26\u3076\u5E83\u5834\u306E\u4E0A\u7A7A\u3092\u629C\u3051\u3001\u30A2\u30EB\u30AB\u30B5\u30EB \u30C7 \u30B3\u30ED\u30F3\u306E\u6B74\u53F2\u3042\u308B\u77F3\u7070\u5CA9\u306E\u30A2\u30FC\u30C1\u3068\u3001\u30AA\u30B5\u30DE\u5DDD\u306B\u67B6\u304B\u308B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u6A4B\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AA\u30FC\u30E9\u30F3\u30C9\u306E\u30A8\u30AA\u30E9\u6E56\u3092\u898B\u4E0B\u308D\u3059\u3068\u3001\u6E80\u9762\u306E\u7B11\u307F\u304C\u3053\u307C\u308C\u307E\u3059\u3002\u30AB\u30E9\u30D5\u30EB\u306A\u5674\u6C34\u3001\u6E56\u7554\u306E\u5DE8\u5927\u306A\u30E2\u30DF\u306E\u6728\u3001\u305D\u3057\u3066\u79C1\u3068\u304A\u63C3\u3044\u306E\u5C0F\u3055\u306A\u8D64\u3044\u5E3D\u5B50\u3092\u304B\u3076\u3063\u305F\u767D\u3044\u30B9\u30EF\u30F3\u30DC\u30FC\u30C8\u306E\u4E0A\u3092\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002"
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A2\u30C8\u30E9\u30F3\u30BF\u304C\u300C\u68EE\u306E\u4E2D\u306E\u8857\u300D\u3063\u3066\u547C\u3070\u308C\u308B\u7406\u7531\u304C\u3088\u304F\u5206\u304B\u3063\u305F\u3088\uFF01\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u6728\u3005\u306E\u3066\u3063\u307A\u3093\u3092\u304B\u308F\u3059\u30D7\u30ED\u3067\u52A9\u304B\u3063\u305F\u306A\u3002\u30D4\u30FC\u30C9\u30E2\u30F3\u30C8\u516C\u5712\u306E\u4E0A\u3092\u3059\u3044\u3063\u3068\u629C\u3051\u3066\u3001\u6A4B\u306E\u4E0A\u306E\u7D20\u6575\u306A\u3042\u305A\u307E\u3084\u3067\u30B3\u30B3\u30A2\u4F11\u61A9\u3092\u3057\u305F\u304F\u306A\u3063\u3061\u3083\u3063\u305F\u3088\uFF01"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u7A4F\u3084\u304B\u306A\u30ED\u30FC\u30AB\u30F3\u30C8\u30EA\u30FC\u306E\u5915\u66AE\u308C\u3092\u611F\u3058\u308B\u30C1\u30E3\u30FC\u30EB\u30B9\u30C8\u30F3\u3002\u30EC\u30A4\u30F3\u30DC\u30FC\u30ED\u30A6\u3067\u306F\u3001\u6B74\u53F2\u3042\u308B\u77F3\u7573\u306E\u901A\u308A\u6CBF\u3044\u306E\u30D1\u30EB\u30E1\u30C3\u30C8\u30E4\u30B7\u306E\u4E26\u6728\u3068\u30D3\u30F3\u30C6\u30FC\u30B8\u306E\u8857\u706F\u306E\u5F8C\u308D\u3067\u3001\u30D1\u30B9\u30C6\u30EB\u30AB\u30E9\u30FC\u306E\u30B8\u30E7\u30FC\u30B8\u30A2\u30F3\u69D8\u5F0F\u306E\u30BF\u30A6\u30F3\u30CF\u30A6\u30B9\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u305D\u3046\u305D\u3046\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u3001\u30ED\u30FC\u30EA\u30FC\u306B\u3042\u308B\u30D7\u30FC\u30EC\u30F3\u30D1\u30FC\u30AF\u304C\u3059\u3063\u304B\u308A\u6C17\u306B\u5165\u3063\u305F\u3088\u3046\u3067\u3059\u3002\u30DB\u30EA\u30C7\u30FC \u30B7\u30FC\u30BA\u30F3\u306E\u5C0F\u3055\u306A\u5217\u8ECA\u304C\u8D70\u3063\u3066\u3044\u3066\u3001\u30E1\u30EA\u30FC\u30B4\u30FC\u30E9\u30F3\u30C9\u306B\u3082\u4E57\u308A\u305F\u304C\u3063\u3066\u3044\u307E\u3057\u305F\u3002\u307F\u3093\u306A\u3001\u307E\u305F\u6765\u5E74\u306D\uFF01"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4E18\u3092\u8D8A\u3048\u3066\u3001\u30A6\u30A7\u30B9\u30C8 \u30D0\u30FC\u30B8\u30CB\u30A2\u5DDE\u30C1\u30E3\u30FC\u30EB\u30B9\u30C8\u30F3\u3078\u5411\u304B\u3044\u307E\u3059\u3002\u5DDE\u8B70\u4E8B\u5802\u306E\u91D1\u8272\u306E\u30C9\u30FC\u30E0\u306F\u3068\u3066\u3082\u660E\u308B\u304F\u3001\u6570\u30DE\u30A4\u30EB\u96E2\u308C\u305F\u3068\u3053\u308D\u304B\u3089\u3067\u3082\u3088\u304F\u898B\u3048\u307E\u3057\u305F\u3002\u3053\u306E\u8857\u306E\u9774\u4E0B\u3082\u5168\u90E8\u30D7\u30EC\u30BC\u30F3\u30C8\u3067\u3044\u3063\u3071\u3044\u306B\u3067\u304D\u307E\u3057\u305F\uFF01"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30CB\u30E5\u30FC\u30DD\u30FC\u30C8 \u30CB\u30E5\u30FC\u30BA\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30E9\u30A4\u30AA\u30F3\u30BA \u30D6\u30EA\u30C3\u30B8\u306E\u77F3\u306E\u30E9\u30A4\u30AA\u30F3\u306B\u3001\u8AB0\u304B\u304C\u8D64\u3044\u30EA\u30DC\u30F3\u306E\u3064\u3044\u305F\u5927\u304D\u306A\u30DB\u30EA\u30C7\u30FC\u30EA\u30FC\u30B9\u3092\u98FE\u3063\u3066\u3044\u307E\u3057\u305F\u3002\u601D\u308F\u305A\u7B11\u3063\u3066\u3057\u307E\u3063\u305F\u307B\u3069\u3067\u3001\u307F\u3093\u306A\u306B\u3082\u898B\u305B\u3066\u3042\u3052\u305F\u3044\u3067\u3059\uFF01"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B7\u30FC\u30C3\u3001\u4ECA\u591C\u306E\u30EF\u30B7\u30F3\u30C8\u30F3D.C.\u306E\u30BF\u30A4\u30C0\u30EB\u30D9\u30A4\u30B9\u30F3\u306F\u3068\u3063\u3066\u3082\u9759\u304B\u3060\u3088\uFF01\u304D\u3089\u304D\u3089\u5149\u308B\u685C\u306E\u6728\u3005\u306E\u305D\u3070\u3067\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u6C34\u9762\u306B\u6620\u308B\u81EA\u5206\u305F\u3061\u306E\u59FF\u3092\u306E\u305E\u3051\u308B\u3088\u3046\u306B\u3001\u30B8\u30A7\u30D5\u30A1\u30FC\u30BD\u30F3\u8A18\u5FF5\u5802\u306E\u524D\u3067\u306F\u30BD\u30EA\u3092\u3050\u3063\u3068\u3086\u3063\u304F\u308A\u8D70\u3089\u305B\u305F\u3093\u3060\u3002"
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DC\u30EB\u30C1\u30E2\u30A2\u306E\u30A4\u30F3\u30CA\u30FC \u30CF\u30FC\u30D0\u30FC\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30DB\u30EA\u30C7\u30FC \u30E9\u30A4\u30C8\u306B\u5305\u307E\u308C\u305F\u80CC\u306E\u9AD8\u3044\u53E4\u3044\u5E06\u8239\u3068\u3001\u6C34\u8FBA\u3067\u8F1D\u304F\u30AC\u30E9\u30B9\u306E\u30D4\u30E9\u30DF\u30C3\u30C9\u578B\u306E\u6C34\u65CF\u9928\u306E\u305D\u3070\u3092\u98DB\u3073\u307E\u3057\u305F\u3002\u30EF\u30BF\u30EA\u30AC\u30CB\u304C\u7720\u308C\u308B\u3088\u3046\u306B\u3001\u305D\u308A\u306E\u9234\u306F\u9759\u304B\u306B\u3057\u3066\u304A\u304D\u307E\u3057\u305F\u3088\uFF01"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A6\u30A3\u30EB\u30DF\u30F3\u30C8\u30F3\u306F\u898B\u4E8B\u306A\u773A\u3081\u3067\u3059\u3002\u6B74\u53F2\u3042\u308B\u5EAD\u5712\u306E\u5217\u67F1\u306E\u9593\u306B\u30016 \u672C\u306E\u5927\u304D\u306A\u5149\u308A\u8F1D\u304F\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u304C\u4E26\u3093\u3067\u3044\u307E\u3057\u305F\u3002\u30DD\u30FC\u30C1\u3092\u3042\u3093\u306A\u98A8\u306B\u98FE\u3063\u305F\u3089\u5996\u7CBE\u305F\u3061\u3082\u304D\u3063\u3068\u6C17\u306B\u5165\u308B\u3067\u3057\u3087\u3046\u3002"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u3053\u3053\u30CF\u30FC\u30B7\u30FC\u3067\u306F\u3001\u672C\u5F53\u306B\u30C1\u30E7\u30B3\u30EC\u30FC\u30C8\u306E\u9999\u308A\u304C\u3057\u307E\u3059\uFF01\u68EE\u306E\u4E2D\u3092\u306C\u3046\u3088\u3046\u306B\u8D70\u308B\u3001\u5C0F\u3055\u306A\u30DB\u30EA\u30C7\u30FC\u5217\u8ECA\u306E\u8107\u3092\u901A\u308A\u904E\u304E\u305F\u3089\u3001\u7121\u6027\u306B\u30DF\u30EB\u30AF\u3068\u30AF\u30C3\u30AD\u30FC\u304C\u98DF\u3079\u305F\u304F\u306A\u3063\u3066\u304D\u307E\u3057\u305F\u3002"
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u306E\u30B8\u30E3\u30FC\u30B8\u30FC\u30B7\u30E7\u30A2\u3001\u30A2\u30BA\u30D9\u30EA\u30FC\u30D1\u30FC\u30AF\u3092\u99C6\u3051\u629C\u3051\u307E\u3059\uFF01\u5927\u897F\u6D0B\u306E\u6CE2\u304C\u6253\u3061\u5BC4\u305B\u308B\u3001\u9285\u5C4B\u6839\u306E\u30B3\u30F3\u30D9\u30F3\u30B7\u30E7\u30F3 \u30DB\u30FC\u30EB\u306E\u30A2\u30FC\u30B1\u30FC\u30C9\u3002\u305D\u3053\u3078\u3068\u7D9A\u304F\u6728\u88FD\u306E\u904A\u6B69\u9053\u3092\u30AF\u30E9\u30B7\u30AB\u30EB\u306A\u7403\u5F62\u8857\u706F\u304C\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30CB\u30E5\u30FC\u30E8\u30FC\u30AF\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30DE\u30F3\u30CF\u30C3\u30BF\u30F3\u306E\u6469\u5929\u697C\u304C\u8D64\u3068\u7DD1\u306B\u304D\u3089\u3081\u304F\u4E2D\u3001\u6E2F\u3067\u8F1D\u304F\u305F\u3044\u307E\u3064\u3092\u63B2\u3052\u305F\u81EA\u7531\u306E\u5973\u795E\u306B\u5E3D\u5B50\u3092\u8EFD\u304F\u6301\u3061\u4E0A\u3052\u3066\u6328\u62F6\u3057\u307E\u3057\u305F\u3002\u30D3\u30C3\u30B0\u30A2\u30C3\u30D7\u30EB\u306E\u591C\u306F\u5927\u5FD9\u3057\u3067\u3059\u3002"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30CF\u30FC\u30C8\u30D5\u30A9\u30FC\u30C9\u306F\u3001\u65B0\u96EA\u306B\u3059\u3063\u307D\u308A\u5305\u307E\u308C\u3066\u3044\u307E\u3059\u3002\u30DE\u30FC\u30AF \u30C8\u30A6\u30A7\u30A4\u30F3\u306E\u53E4\u3044\u5BB6\u306E\u6A2A\u3092\u901A\u308A\u904E\u304E\u308B\u3068\u304D\u3001\u624B\u3092\u632F\u308A\u307E\u3057\u305F\u3002\u30DE\u30FC\u30AF\u306F\u4EE5\u524D\u3001\u79C1\u306E\u3075\u308A\u3092\u3057\u3066\u30DB\u30EA\u30C7\u30FC\u306E\u624B\u7D19\u3092\u66F8\u3044\u305F\u3053\u3068\u3082\u3042\u308A\u307E\u3057\u305F\u3002\u3068\u3066\u3082\u7D20\u6575\u306A\u624B\u7D19\u3067\u3057\u305F\u3088\uFF01"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30ED\u30FC\u30C9\u30A2\u30A4\u30E9\u30F3\u30C9\u5DDE\u30CB\u30E5\u30FC\u30DD\u30FC\u30C8\u306E\u96EA\u306B\u8986\u308F\u308C\u305F\u30AF\u30EA\u30D5\u30A6\u30A9\u30FC\u30AF\u306B\u6CE2\u304C\u6253\u3061\u5BC4\u305B\u3066\u3044\u307E\u3059\u3002\u6D77\u8FBA\u306E\u65AD\u5D16\u306B\u5EFA\u3064\u3001\u30B6 \u30D6\u30EC\u30FC\u30AB\u30FC\u30BA\u306E\u5927\u90B8\u5B85\u306E\u58EE\u5927\u306A\u77F3\u7070\u5CA9\u306E\u30A2\u30FC\u30C1\u304C\u3001\u6E29\u304B\u307F\u306E\u3042\u308B\u9EC4\u91D1\u306E\u5149\u3067\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DC\u30B9\u30C8\u30F3\u306E\u96EA\u306E\u591C\u306F\u306A\u3093\u3066\u307B\u3063\u3053\u308A\u3059\u308B\u3093\u3060\u308D\u3046\uFF01\u5DDE\u8B70\u4E8B\u5802\u306E\u304D\u3089\u3081\u304F\u9EC4\u91D1\u306E\u30C9\u30FC\u30E0\u306F\u4F55\u30AD\u30ED\u3082\u5148\u304B\u3089\u898B\u3064\u3051\u305F\u3088\u3002\u6B63\u9762\u306E\u5927\u304D\u306A\u30AF\u30EA\u30B9\u30DE\u30B9\u30C4\u30EA\u30FC\u304C\u3001\u30D3\u30FC\u30B3\u30F3\u30D2\u30EB\u3067\u30BD\u30EA\u3092\u3044\u3061\u3070\u3093\u6E29\u304B\u304F\u8FCE\u3048\u3066\u304F\u308C\u305F\u3093\u3060\u3002"
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u306E\u30CB\u30E5\u30FC\u30CF\u30F3\u30D7\u30B7\u30E3\u30FC\u5DDE\u30DE\u30F3\u30C1\u30A7\u30B9\u30BF\u30FC\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u305D\u308A\u306F\u51CD\u3063\u305F\u30E1\u30EA\u30DE\u30C3\u30AF\u5DDD\u306B\u6CBF\u3063\u3066\u6ED1\u7A7A\u3057\u3001\u8F1D\u304F\u3088\u3046\u306A\u8D64\u30EC\u30F3\u30AC\u9020\u308A\u306E\u30A2\u30E2\u30B9\u30B1\u30A4\u30B0 \u30DF\u30EB\u30E4\u30FC\u30C9\u3001\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3067\u98FE\u3089\u308C\u305F\u51AC\u6728\u7ACB\u3001\u7DD1\u8272\u306E\u5C4B\u6839\u3092\u6234\u304F\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u9AD8\u5C64\u30D3\u30EB\u7FA4\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D0\u30FC\u30EA\u30F3\u30C8\u30F3\u8FD1\u90CA\u306B\u3042\u308B\u30D0\u30FC\u30E2\u30F3\u30C8\u306E\u51AC\u306E\u795E\u79D8\u7684\u306A\u666F\u8272\uFF01\u96EA\u306B\u8986\u308F\u308C\u305F\u30B0\u30EA\u30FC\u30F3\u5C71\u8108\u306E\u9E93\u3001\u51CD\u3063\u305F\u5C0F\u5DDD\u306B\u67B6\u304B\u308B\u4F1D\u7D71\u7684\u306A\u6DF1\u7D05\u306E\u6728\u9020\u5C4B\u6839\u4ED8\u304D\u6A4B\u304C\u3001\u30E9\u30F3\u30BF\u30F3\u306E\u6E29\u304B\u3044\u5149\u306B\u7167\u3089\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E1\u30A4\u30F3\u5DDE\u30DD\u30FC\u30C8\u30E9\u30F3\u30C9\u306E\u96EA\u3092\u307E\u3068\u3063\u305F\u30AA\u30FC\u30EB\u30C9 \u30DD\u30FC\u30C8\u304B\u3089\u3001\u30A2\u30DB\u30A4\uFF01\u77F3\u7573\u306E\u685F\u6A4B\u3067\u306F\u3001\u672C\u7269\u306E\u30ED\u30D6\u30B9\u30BF\u30FC\u6F01\u306E\u304B\u3054\u3092\u8272\u3068\u308A\u3069\u308A\u306E\u30D6\u30A4\u3068\u304D\u3089\u3081\u304F\u30E9\u30A4\u30C8\u3068\u4E00\u7DD2\u306B\u7A4D\u307F\u4E0A\u3052\u3066\u3001\u5DE8\u5927\u306A\u30DB\u30EA\u30C7\u30FC \u30C4\u30EA\u30FC\u304C\u4F5C\u3089\u308C\u3066\u3044\u307E\u3057\u305F\u3002\u3066\u3063\u307A\u3093\u306B\u306F\u8D64\u304F\u5149\u308B\u30ED\u30D6\u30B9\u30BF\u30FC\u304C\u8F1D\u3044\u3066\u3044\u307E\u3059\uFF01"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u306E\u30B1\u30D9\u30C3\u30AF\u30B7\u30C6\u30A3\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u65E7\u5E02\u8857\u306B\u305D\u3073\u3048\u308B\u58EE\u9E97\u306A\u7DD1\u9752\u306E\u5C0F\u5854\u7FA4\u3068\u3001\u30C6\u30E9\u30B9 \u30C7\u30E5\u30D5\u30E9\u30F3\u306B\u3042\u308B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u6728\u9020\u306E\u30C8\u30DC\u30AC\u30F3\u6ED1\u308A\u53F0\u304C\u3001\u51CD\u3066\u3064\u3044\u305F\u30BB\u30F3\u30C8 \u30ED\u30FC\u30EC\u30F3\u30B9\u5DDD\u306E\u4E0A\u3067\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E2\u30F3\u30C8\u30EA\u30AA\u30FC\u30EB\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u30B8\u30E3\u30F3 \u30C9\u30E9\u30DD\u30FC\u516C\u5712\u3067\u306F\u3001\u51CD\u3063\u305F\u30B9\u30B1\u30FC\u30C8\u6C60\u3068\u30B8\u30E3\u30C3\u30AF \u30AB\u30EB\u30C6\u30A3\u30A8\u6A4B\u306E\u305D\u3070\u3067\u3001\u5DE8\u5927\u306A\u9244\u683C\u5B50\u306E\u7403\u300C\u30D0\u30A4\u30AA\u30B9\u30D5\u30A3\u30A2\u300D\u304C\u30A8\u30E1\u30E9\u30EB\u30C9\u3068\u9EC4\u91D1\u306B\u307E\u3070\u3086\u304F\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AB\u30CA\u30C0\u306E\u9996\u90FD\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u51CD\u3063\u305F\u30AA\u30BF\u30EF\u5DDD\u3092\u898B\u4E0B\u308D\u3059\u9AD8\u53F0\u3067\u3001\u5E73\u548C\u306E\u5854\u3068\u30D1\u30FC\u30E9\u30E1\u30F3\u30C8 \u30D2\u30EB\u306E\u7DD1\u9752\u306E\u9285\u5C4B\u6839\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u51AC\u306E\u6E29\u304B\u3044\u30DA\u30B9\u30C8\u30EA\u30FC\u3092\u3044\u305F\u3060\u3044\u3066\u4E00\u4F11\u307F\u3057\u305F\u3089\u3001\u51FA\u767A\u3067\u3059\uFF01"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A4\u30AB\u30EB\u30A4\u30C8\u4E0A\u7A7A\u306E\u5317\u6975\u570F\u306B\u623B\u3063\u3066\u304D\u307E\u3057\u305F\u3002\u7DD1\u8272\u306E\u30AA\u30FC\u30ED\u30E9\u304C\u305F\u306A\u3073\u304F\u96EA\u306E\u5C3E\u6839\u306B\u7ACB\u3064\u77F3\u9020\u308A\u306E\u30A4\u30CC\u30AF\u30B7\u30E5\u30AF\u304C\u3001\u30AB\u30E9\u30D5\u30EB\u306A\u5BB6\u3005\u3084\u30D5\u30ED\u30D3\u30C3\u30B7\u30E3\u30FC\u6E7E\u306E\u6D77\u6C37\u3092\u898B\u5B88\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AA\u30F3\u30BF\u30EA\u30AA\u6E56\u304C\u30BB\u30F3\u30C8\u30ED\u30FC\u30EC\u30F3\u30B9\u5DDD\u306B\u5408\u6D41\u3059\u308B\u30AD\u30F3\u30B0\u30B9\u30C8\u30F3\u306E\u51CD\u3066\u3064\u304F\u591C\uFF01\u51CD\u3063\u305F\u6E56\u7554\u306E\u96EA\u306B\u8986\u308F\u308C\u305F\u4E18\u306B\u3001\u6B74\u53F2\u3042\u308B\u30DE\u30FC\u30CB\u30FC\u30BF\u30EF\u30FC\u306E\u4E38\u3044\u77F3\u7070\u5CA9\u306E\u58C1\u304C\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C8\u30ED\u30F3\u30C8\u306E\u4E0A\u7A7A\u306F\u51B7\u3048\u8FBC\u3080\u591C\u3067\u3059\uFF01\u30AA\u30F3\u30BF\u30EA\u30AA\u6E56\u306E\u3059\u3050\u305D\u3070\u3067\u3001\u91DD\u306E\u3088\u3046\u306B\u9AD8\u3044\u30BF\u30EF\u30FC\u3068\u9752\u304F\u5149\u308B\u30B9\u30BF\u30B8\u30A2\u30E0\u306E\u30C9\u30FC\u30E0\u3092\u76EE\u5370\u306B\u98DB\u3073\u307E\u3057\u305F\u3002\u5CB8\u8FBA\u3068\u51CD\u3066\u3064\u304F\u6E7E\u304C\u4E00\u9762\u306E\u96EA\u306B\u5305\u307E\u308C\u3066\u3044\u3066\u3001\u79C1\u597D\u307F\u306E\u5929\u6C17\u3067\u3059\uFF01"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B9\u30DA\u30EA\u30AA\u30EB\u6E56\u3068\u30D2\u30E5\u30FC\u30ED\u30F3\u6E56\u304C\u5408\u6D41\u3059\u308B\u30B9\u30FC\u30BB\u30F3\u30C8\u30DE\u30EA\u30FC\uFF01\u6B74\u53F2\u3042\u308B\u8D64\u7802\u5CA9\u306E\u904B\u6CB3\u65BD\u8A2D\u3068\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30A4\u30F3\u30BF\u30FC\u30CA\u30B7\u30E7\u30CA\u30EB \u30D6\u30EA\u30C3\u30B8\u306E\u92FC\u9244\u306E\u30A2\u30FC\u30C1\u304C\u3001\u51CD\u3066\u3064\u304F\u5DDD\u306E\u4E0A\u3067\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C7\u30C8\u30ED\u30A4\u30C8\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30AD\u30E3\u30F3\u30D1\u30B9 \u30DE\u30FC\u30B7\u30E3\u30B9\u516C\u5712\u306E\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u306F\u5DE8\u5927\u3067\u3001\u30A2\u30A4\u30B9\u30EA\u30F3\u30AF\u306F\u3068\u3066\u3082\u697D\u3057\u305D\u3046\u3067\u3057\u305F\u3002\u30D6\u30FC\u30C4\u3092\u30B9\u30B1\u30FC\u30C8\u9774\u306B\u5C65\u304D\u66FF\u3048\u3088\u3046\u304B\u3068\u601D\u3063\u305F\u307B\u3069\u3067\u3059\u3002\u3055\u3042\u3001\u30D7\u30EC\u30BC\u30F3\u30C8\u306E\u914D\u9054\u306B\u623B\u308A\u307E\u3057\u3087\u3046\u3002"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AA\u30CF\u30A4\u30AA\u5DDE\u30B5\u30F3\u30C0\u30B9\u30AD\u30FC\u3067\u3001\u3068\u3066\u3082\u83EF\u3084\u304B\u306A\u51AC\u306E\u6B53\u8FCE\u3092\u53D7\u3051\u307E\u3057\u305F\uFF01\u30A8\u30EA\u30FC\u6E56\u306E\u685F\u6A4B\u306E\u3059\u3050\u305D\u3070\u3067\u306F\u3001\u304D\u3089\u304D\u3089\u8F1D\u304F\u5DE8\u5927\u306A\u30DB\u30EA\u30C7\u30FC \u30C4\u30EA\u30FC\u3068\u8D64\u3044\u5C4B\u6839\u306E\u6E29\u304B\u306A\u30DE\u30FC\u30B1\u30C3\u30C8\u306E\u5C4B\u53F0\u304C\u3001\u96EA\u5316\u7CA7\u3057\u305F\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u5E83\u5834\u3092\u660E\u308B\u304F\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B3\u30ED\u30F3\u30D0\u30B9\u304B\u3089\u306E\u307E\u3070\u3086\u3044\u30DB\u30EA\u30C7\u30FC\u306E\u6B53\u8FCE\uFF01\u30A2\u30FC\u30EB\u30C7\u30B3\u8ABF\u306E\u30EC\u30D9\u30C3\u30AF\u30FB\u30BF\u30EF\u30FC\u3068\u30D6\u30ED\u30FC\u30C9\u30FB\u30B9\u30C8\u30EA\u30FC\u30C8\u6A4B\u306E\u30A2\u30FC\u30C1\u304C\u30B5\u30A4\u30AA\u30C8\u5DDD\u306E\u4E0A\u3067\u8D64\u3068\u7DD1\u306B\u8F1D\u304D\u3001\u96EA\u5316\u7CA7\u3057\u305F\u30B5\u30A4\u30AA\u30C8\u30FB\u30DE\u30A4\u30EB\u6CBF\u3044\u306E\u6728\u3005\u304C\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u306E\u30A4\u30F3\u30C7\u30A3\u30A2\u30CA\u30DD\u30EA\u30B9\u304B\u3089\u30DB\u30FC\u30FB\u30DB\u30FC\u30FB\u30DB\u30FC\uFF01\u8857\u306E\u4E2D\u5FC3\u306E\u8A18\u5FF5\u7891\u5168\u4F53\u304C\u5DE8\u5927\u306A\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3067\u98FE\u3089\u308C\u3001\u5927\u304D\u306A\u30AF\u30EA\u30B9\u30DE\u30B9\u30C4\u30EA\u30FC\u306B\u5909\u8EAB\u3057\u3066\u3044\u307E\u3057\u305F\u3002\u4F55\u30AD\u30ED\u3082\u5148\u304B\u3089\u30E2\u30CB\u30E5\u30E1\u30F3\u30C8\u30FB\u30B5\u30FC\u30AF\u30EB\u304C\u898B\u3048\u307E\u3057\u305F\u3088\uFF01"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DB\u30FC\u3001\u30DB\u30FC\u3001\u30DB\u30FC\uFF01\u79C1\u306E\u540D\u524D\u304C\u3064\u3044\u305F\u8857\u3001\u30A4\u30F3\u30C7\u30A3\u30A2\u30CA\u5DDE\u30B5\u30F3\u30BF\u30AF\u30ED\u30FC\u30B9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u3044\u3064\u3082\u3001\u8857\u306E\u7D75\u672C\u306E\u3088\u3046\u306A\u30DB\u30EA\u30C7\u30FC\u306E\u304A\u57CE\u306E\u4E0A\u3092\u3082\u3046\u4E00\u5468\u3057\u305F\u304C\u308B\u3093\u3067\u3059\u3002\u6C17\u6301\u3061\u306F\u3088\u304F\u308F\u304B\u308A\u307E\u3059\u3088\uFF01"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30EB\u30A4\u30D3\u30EB\u304B\u3089\u30DD\u30C3\u30DD\u30FC\uFF01\u4E0B\u3092\u9032\u3080\u5916\u8F2A\u8239\u30D9\u30EB\u30FB\u30AA\u30D6\u30FB\u30EB\u30A4\u30D3\u30EB\u306B\u5927\u304D\u304F\u624B\u3092\u632F\u3063\u305F\u3089\u3001\u30D3\u30C3\u30B0\u30FB\u30D5\u30A9\u30FC\u30FB\u30D6\u30EA\u30C3\u30B8\u304C\u8D64\u3068\u7DD1\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u3066\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u8E0A\u308A\u51FA\u3057\u305D\u3046\u306A\u304F\u3089\u3044\u559C\u3093\u3067\u3044\u305F\u3088\uFF01"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30CA\u30C3\u30B7\u30E5\u30D3\u30EB\u306E\u30BB\u30F3\u30C6\u30CB\u30A2\u30EB \u30D1\u30FC\u30AF\u3067\u306E\u5FC3\u5730\u3088\u3044\u591C\u3002\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u304C\u8F1D\u304F\u516C\u5712\u306E\u6728\u3005\u306E\u305D\u3070\u306E\u7A4F\u3084\u304B\u306A\u30EF\u30C8\u30FC\u30AC\u6E56\u306B\u306F\u3001\u9EC4\u91D1\u8272\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30D1\u30EB\u30C6\u30CE\u30F3\u795E\u6BBF\u306E\u53E4\u5178\u7684\u306A\u5186\u67F1\u304C\u6620\u3057\u51FA\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30BB\u30F3\u30C8\u30EB\u30A4\u30B9\u306B\u5230\u7740\u3057\u307E\u3057\u305F\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u30B2\u30FC\u30C8\u30A6\u30A7\u30A4 \u30A2\u30FC\u30C1\u3092\u304F\u3050\u308A\u629C\u3051\u305F\u3044\u3068\u305B\u304C\u3080\u306E\u3067\u30011 \u5468\u3060\u3051\u304F\u308B\u308A\u3068\u65CB\u56DE\u3057\u307E\u3057\u305F\u3002\u5E3D\u5B50\u306F\u3057\u3063\u304B\u308A\u63B4\u3093\u3067\u3044\u305F\u306E\u3067\u3054\u5FC3\u914D\u306A\u304F\uFF01"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E2\u30F3\u30B4\u30E1\u30EA\u30FC\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u30A2\u30E9\u30D0\u30DE\u5DDD\u306B\u6CBF\u3063\u3066\u3001\u3042\u304B\u308A\u306E\u706F\u3063\u305F\u5916\u8F2A\u8239\u3001\u767D\u3044\u5186\u5F62\u5287\u5834\u3001\u30E6\u30CB\u30AA\u30F3\u99C5\u3092\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002\u51CD\u3063\u305F\u3072\u3052\u3082\u3001\u5C11\u3057\u3060\u3051\u6E29\u3081\u308B\u3053\u3068\u304C\u3067\u304D\u3066\u307B\u3063\u3068\u4E00\u606F\uFF01"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B3\u30B9\u30BF\u30EA\u30AB\u306E\u30B5\u30F3\u30DB\u30BB\u304B\u3089\u3001\u3054\u304D\u3052\u3093\u3088\u3046\uFF01\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u56FD\u7ACB\u5287\u5834\u306E\u524D\u306E\u6587\u5316\u5E83\u5834\u3067\u306F\u3001\u5E02\u677E\u6A21\u69D8\u306E\u30BF\u30A4\u30EB\u3068\u77F3\u9020\u308A\u306E\u5674\u6C34\u3092\u6E29\u304B\u306A\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u304C\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AC\u30E9\u30D1\u30B4\u30B9\u306E\u9759\u304B\u306A\u30D5\u30A7\u30EB\u30CA\u30F3\u30C7\u30A3\u30CA\u5CF6\u306B\u7740\u304D\u307E\u3057\u305F\u3002\u30E9 \u30AF\u30F3\u30D6\u30EC\u706B\u5C71\u306E\u3075\u3082\u3068\u3067\u306F\u3001\u30BE\u30A6\u30AC\u30E1\u3084\u30A6\u30DF\u30A4\u30B0\u30A2\u30CA\u304C\u6EB6\u5CA9\u306E\u4E0A\u3067\u4F11\u3093\u3067\u3044\u307E\u3057\u305F\u3002\u305D\u308A\u306E\u9234\u306E\u97F3\u3092\u63A7\u3048\u3081\u306B\u3057\u3066\u304A\u304D\u307E\u3057\u305F\u3002"
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30CB\u30E5\u30FC\u30AA\u30FC\u30EA\u30F3\u30BA\u306E\u30D5\u30EC\u30F3\u30C1 \u30AF\u30AA\u30FC\u30BF\u30FC\u304B\u3089\u3001\u30B8\u30E3\u30BA\u3068\u795D\u796D\u306E\u83EF\u3084\u3044\u3060\u96F0\u56F2\u6C17\u304C\u6F02\u3063\u3066\u304D\u307E\u3059\u3002\u30F4\u30A3\u30F3\u30C6\u30FC\u30B8\u306A\u8DEF\u9762\u96FB\u8ECA\u304C\u901A\u308A\u904E\u304E\u308B\u508D\u3089\u3067\u3001\u30B7\u30C0\u304C\u540A\u308B\u3055\u308C\u305F\u3001\u7E4A\u7D30\u306A\u900F\u304B\u3057\u6A21\u69D8\u306E\u932C\u9244\u88FD\u30D0\u30EB\u30B3\u30CB\u30FC\u3068\u30AC\u30B9\u706F\u304C\u6E29\u304B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DF\u30B7\u30B7\u30C3\u30D4\u5DDE\u30B8\u30E3\u30AF\u30BD\u30F3\u306E 12 \u6708\u306E\u6696\u304B\u306A\u591C\u3067\u3059\u3002\u7DD1\u3068\u91D1\u306E\u5DDE\u8B70\u4F1A\u8B70\u4E8B\u5802\u306E\u30C9\u30FC\u30E0\u306B\u7ACB\u3064\u91D1\u8272\u306E\u30EF\u30B7\u304C\u3001\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u8D64\u304F\u8F1D\u304F\u30DB\u30EA\u30C7\u30FC\u306E\u6642\u8A08\u5854\u306E\u3059\u3050\u96A3\u3067\u30AD\u30E9\u30AD\u30E9\u3068\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002\u307F\u3093\u306A\u306E\u9774\u4E0B\u306B\u3082\u30D7\u30EC\u30BC\u30F3\u30C8\u3092\u914D\u308A\u7D42\u3048\u307E\u3057\u305F\uFF01"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D5\u30A7\u30A4\u30A8\u30C3\u30C8\u30D3\u30EB\u3092\u4F55\u30DE\u30A4\u30EB\u3082\u624B\u524D\u3067\u898B\u3064\u3051\u307E\u3057\u305F\u3002\u300C\u30E9\u30A4\u30C8 \u30AA\u30D6 \u30B6 \u30AA\u30B6\u30FC\u30AF\u30B9\u300D\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u304C\u8857\u306E\u5E83\u5834\u5168\u4F53\u3092\u5F69\u3063\u3066\u3044\u307E\u3059\u3002\u3068\u3066\u3082\u660E\u308B\u304B\u3063\u305F\u306E\u3067\u3001\u5730\u56F3\u3092\u307B\u3068\u3093\u3069\u898B\u305A\u306B\u3059\u307F\u307E\u3057\u305F\uFF01"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B7\u30FC\u30C0\u30FC \u30E9\u30D4\u30C3\u30BA\u306E\u3061\u3087\u3046\u3069\u771F\u3093\u4E2D\u306B\u3001\u5CF6\u304C\u3042\u308A\u307E\u3059\u3002\u51CD\u3063\u305F\u5DDD\u306B\u67B6\u304B\u308B 2 \u3064\u306E\u6A4B\u306E\u4E0A\u7A7A\u3092\u901A\u904E\u3057\u3066\u3001\u30E1\u30A4\u30BA\u5CF6\u306B\u5230\u7740\u3057\u307E\u3057\u305F\u3002\u3072\u3093\u3084\u308A\u3068\u3057\u305F\u7A7A\u6C17\u306B\u3001\u305D\u308A\u306E\u9234\u306E\u97F3\u304C\u5FC3\u5730\u3088\u304F\u97FF\u304D\u307E\u3057\u305F\u3002"
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D6\u30EB\u30C3\u3001\u300C\u98A8\u306E\u8857\u300D\u3068\u3044\u3046\u306E\u306F\u672C\u5F53\u3067\u3059\u306D\uFF01\u4E21\u624B\u3067\u5E3D\u5B50\u3092\u62BC\u3055\u3048\u306A\u304C\u3089\u3001\u51CD\u3066\u3064\u304F\u30B7\u30AB\u30B4\u5DDD\u306E\u6A4B\u306E\u4E0A\u3092\u4F4E\u304F\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u98A8\u3092\u6C17\u306B\u3057\u306A\u3044\u3067\u304F\u308C\u3066\u3088\u304B\u3063\u305F\u3067\u3059\uFF01"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u5316\u7CA7\u306E\u30DF\u30EB\u30A6\u30A9\u30FC\u30AD\u30FC\u304B\u3089\u30DB\u30FC\u30FB\u30DB\u30FC\u30FB\u30DB\u30FC\uFF01\u96EA\u306E\u7A4D\u3082\u3063\u305F\u8857\u306E\u5C4B\u6839\u306E\u4E0A\u3092\u30D3\u30E5\u30FC\u30F3\u3068\u98DB\u3073\u8D8A\u3048\u305F\u3061\u3087\u3046\u3069\u305D\u306E\u3068\u304D\u3001\u6B74\u53F2\u3042\u308B\u5E02\u5E81\u820E\u306E\u9418\u697C\u304C\u9CF4\u308A\u97FF\u3044\u305F\u3088\u3002\u4ECA\u591C\u3082\u4E88\u5B9A\u3069\u304A\u308A\u30D0\u30C3\u30C1\u30EA\u9806\u8ABF\u3060\uFF01"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u3053\u3053\u30DF\u30CD\u30A2\u30DD\u30EA\u30B9\u306F\u3068\u3066\u3082\u5BD2\u304F\u3066\u3001\u305F\u304F\u3055\u3093\u7740\u8FBC\u307E\u306A\u3044\u3068\u3044\u3051\u307E\u305B\u3093\uFF01\u77F3\u9020\u306E\u30A2\u30FC\u30C1\u6A4B\u306E\u771F\u4E0A\u304B\u3089\u3001\u51CD\u3066\u3064\u304F\u30DF\u30B7\u30B7\u30C3\u30D4\u5DDD\u3092\u6E21\u308A\u307E\u3057\u305F\u3002\u4ECA\u591C\u306F\u79C1\u306E\u9F3B\u3082\u30B3\u30FC\u30C8\u3068\u540C\u3058\u304F\u3089\u3044\u8D64\u304F\u306A\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u8EAB\u9707\u3044\u3059\u308B\u307B\u3069\u5BD2\u3055\u304C\u6C81\u307F\u308B\u30A6\u30A3\u30CB\u30DA\u30B0\u3067\u3059\u3002\u30A8\u30B9\u30D7\u30E9\u30CD\u30FC\u30C9 \u30EA\u30A8\u30EB\u306E\u9AD8\u304F\u767D\u3044\u5C16\u5854\u306E\u771F\u4E0B\u306B\u306F\u3001\u30B6 \u30D5\u30A9\u30FC\u30AF\u30B9\u306E\u51CD\u3063\u305F\u5DDD\u306E\u30B9\u30B1\u30FC\u30C8\u30EA\u30F3\u30AF\u306B\u6CBF\u3063\u3066\u3001\u6E29\u304B\u306A\u30E9\u30F3\u30BF\u30F3\u304C\u4E26\u3093\u3067\u3044\u307E\u3057\u305F\u3002\u6696\u304B\u3044\u624B\u888B\u3092\u6301\u3063\u3066\u304D\u3066\u5927\u6B63\u89E3\u3067\u3057\u305F\uFF01"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u591C\u306E\u30D5\u30A1\u30FC\u30B4\u306F\u9707\u3048\u308B\u307B\u3069\u306E\u5BD2\u3055\u3067\u3059\uFF01\u30AA\u30FC\u30EB\u30C9 \u30E1\u30A4\u30F3\u306E\u8D64\u3044\u5C0F\u5854\u3068\u3001\u4E00\u9762\u306E\u96EA\u306B\u8986\u308F\u308C\u305F\u5E38\u7DD1\u6A39\u6797\u306E\u771F\u4E0A\u3092\u3001\u6ED1\u308B\u3088\u3046\u306B\u98DB\u3073\u307E\u3057\u305F\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u3001\u5BD2\u3055\u304C\u5927\u597D\u304D\u3067\u52A9\u304B\u308A\u307E\u3057\u305F\u3002"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B9\u30FC\u30D5\u30A9\u30FC\u30EB\u30BA\u306E\u30D5\u30A9\u30FC\u30EB\u30BA \u30D1\u30FC\u30AF\u3067\u306F\u3001\u6C34\u3057\u3076\u304D\u3067\u3072\u3052\u304C\u51CD\u308A\u3064\u304D\u305D\u3046\u3067\u3057\u305F\uFF01\u6C37\u306E\u3088\u3046\u306B\u51B7\u305F\u3044\u6EDD\u304C\u3001\u53E4\u3044\u77F3\u9020\u308A\u306E\u6C34\u8ECA\u5C0F\u5C4B\u306E\u305D\u3070\u3067\u7DD1\u3068\u91D1\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u3066\u3044\u307E\u3059\u3002\u4E0A\u7A7A\u306B\u3044\u3066\u3088\u304B\u3063\u305F\uFF01"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u7ACB\u3061\u5BC4\u3063\u305F\u30CD\u30D6\u30E9\u30B9\u30AB\u5DDE\u30EA\u30F3\u30AB\u30FC\u30F3\u3092\u51FA\u767A\u3057\u307E\u3059\u3002\u91D1\u8272\u306E\u5DDE\u8B70\u4E8B\u5802\u306E\u30C9\u30FC\u30E0\u306B\u624B\u3092\u632F\u308A\u3001\u30D8\u30A4\u30DE\u30FC\u30B1\u30C3\u30C8\u306B\u505C\u307E\u3063\u3066\u3044\u308B\u53E4\u3044\u84B8\u6C17\u6A5F\u95A2\u8ECA\u3068\u8D64\u3044\u8CA8\u8ECA\u306B\u76EE\u3092\u5411\u3051\u308B\u3068\u3001\u3059\u3079\u3066\u304C\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306E\u5149\u3067\u5305\u307E\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u306E\u30ED\u30FC\u30EC\u30F3\u30B9\u304B\u3089\u30DB\u30FC\u30FB\u30DB\u30FC\u30FB\u30DB\u30FC\uFF01\u30B5\u30A6\u30B9\u30D1\u30FC\u30AF\u306E\u304D\u3089\u3081\u304F\u9EC4\u91D1\u306E\u5149\u306E\u30C8\u30F3\u30CD\u30EB\u3068\u8272\u3068\u308A\u3069\u308A\u306E\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u306E\u771F\u5411\u304B\u3044\u3067\u3001\u8857\u306E\u4E2D\u5FC3\u306E\u6642\u8A08\u5854\u304C\u51AC\u306E\u57CE\u306E\u3088\u3046\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30BF\u30EB\u30B5\u306E\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306B\u5230\u7740\u3057\u307E\u3057\u305F\uFF01\u4ECA\u591C\u306F\u30A2\u30FC\u30EB\u30C7\u30B3\u69D8\u5F0F\u306E\u9AD8\u3044\u5854\u304C\u7DD1\u3068\u91D1\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u3001\u305D\u306E\u4E0B\u306E\u5E83\u5834\u306B\u306F\u5927\u304D\u306A\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u304C\u98FE\u3089\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C0\u30E9\u30B9\u304B\u3089\u30CF\u30A6\u30C7\u30A3\uFF01\u30C6\u30AD\u30B5\u30B9\u306F\u672C\u5F53\u306B\u4F55\u3082\u304B\u3082\u30D3\u30C3\u30B0\u3060\u306D\u3002\u8857\u306E\u4E0A\u3092\u99C6\u3051\u629C\u3051\u308B\u3068\u3001\u9EC4\u91D1\u8272\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u304C\u8F1D\u304F\u6728\u7ACB\u306E\u3059\u3050\u5411\u3053\u3046\u306B\u3001\u30EA\u30E6\u30CB\u30AA\u30F3\u30FB\u30BF\u30EF\u30FC\u306E\u5149\u306E\u7403\u4F53\u3068\u30CD\u30AA\u30F3\u8F1D\u304F\u9AD8\u5C64\u30D3\u30EB\u7FA4\u304C\u307E\u3076\u3057\u304F\u5149\u3063\u3066\u3044\u305F\u3088\uFF01"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E2\u30F3\u30C6\u30EC\u30A4\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u6E29\u304B\u307F\u306E\u3042\u308B\u904A\u6B69\u9053\u306E\u660E\u304B\u308A\u304C\u3001\u66F2\u304C\u308A\u304F\u306D\u3063\u305F\u30D1\u30BB\u30AA \u30B5\u30F3\u30BF \u30EB\u30C1\u30A2\u904B\u6CB3\u306B\u6CBF\u3063\u3066\u3001\u30BB\u30ED \u30C7 \u30E9 \u30B7\u30FC\u30B8\u30E3\u306E\u9E93\u306B\u3042\u308B\u30D5\u30F3\u30C7\u30A3\u30C9\u30FC\u30E9\u516C\u5712\u306E\u6B74\u53F2\u3042\u308B\u30EC\u30F3\u30AC\u9020\u308A\u306E\u6EB6\u9271\u7089\u306E\u5411\u3053\u3046\u307E\u3067\u7D9A\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B0\u30A2\u30C0\u30E9\u30CF\u30E9\u304B\u3089\u3001\u30DE\u30EA\u30A2\u30C3\u30C1\u306E\u6E29\u304B\u306A\u30E1\u30ED\u30C7\u30A3\u30FC\u304C\u6D41\u308C\u3066\u304D\u307E\u3057\u305F\uFF01\u30AA\u30B9\u30D4\u30B7\u30AA\u30FB\u30AB\u30D0\u30FC\u30CB\u30E3\u30B9\u306E\u9EC4\u571F\u8272\u306E\u30A2\u30FC\u30C1\u3068\u3001\u88C5\u98FE\u3055\u308C\u305F\u932C\u9244\u88FD\u306E\u30AC\u30BC\u30DC\u304C\u3001\u30D6\u30EB\u30FC\u30A2\u30AC\u30D9\u304C\u9023\u306A\u308B\u6A2A\u3067\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E1\u30AD\u30B7\u30B3\u30B7\u30C6\u30A3\u304B\u3089\u30E1\u30EA\u30FC \u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u767D\u5927\u7406\u77F3\u306E\u30D9\u30B8\u30E3\u30B9 \u30A2\u30EB\u30C6\u30B9\u5BAE\u6BBF\u3068\u3001\u30DE\u30EA\u30FC\u30B4\u30FC\u30EB\u30C9\u3068\u30A8\u30E1\u30E9\u30EB\u30C9\u306E\u30BF\u30A4\u30EB\u8CBC\u308A\u306E\u30C9\u30FC\u30E0\u304C\u3001\u30DD\u30A4\u30F3\u30BB\u30C1\u30A2\u3068\u30E9\u30F3\u30BF\u30F3\u3067\u7167\u3089\u3055\u308C\u305F\u30A2\u30E9\u30E1\u30C0 \u30BB\u30F3\u30C8\u30E9\u30EB\u306E\u6A2A\u3067\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u3064\u3044\u306B\u5357\u592A\u5E73\u6D0B\u306E\u30E9\u30D1\u30CC\u30A4\u307E\u3067\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u661F\u7A7A\u306E\u4E0B\u3001\u6D77\u5CB8\u306E\u53F0\u5EA7\u306B\u9759\u304B\u306B\u7ACB\u3064 5 \u4F53\u306E\u53E4\u4EE3\u30E2\u30A2\u30A4\u50CF\u306B\u3001\u5E3D\u5B50\u3092\u53D6\u3063\u3066\u656C\u610F\u3092\u8868\u3057\u307E\u3057\u305F\u3002"
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u592A\u5E73\u6D0B\u3068\u30B3\u30EB\u30C6\u30B9\u6D77\u304C\u4EA4\u308F\u308B\u5730\u304B\u3089\u3053\u3093\u3070\u3093\u306F\uFF01\u30AB\u30DC \u30B5\u30F3 \u30EB\u30FC\u30AB\u30B9\u3067\u306F\u3001\u30E9\u30D0\u30FC\u30BA\u30D3\u30FC\u30C1\u306E\u63CF\u304F\u9EC4\u91D1\u8272\u306E\u7802\u6D5C\u306E\u30AB\u30FC\u30D6\u304C\u3001\u30A8\u30EB\u30A2\u30EB\u30B3\u3084\u5D16\u306E\u4E0A\u306B\u4F47\u3080\u30AB\u30EB\u30C9\u30F3 \u30B5\u30DC\u30C6\u30F3\u3078\u3068\u7D9A\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A8\u30EB\u30D1\u30BD\u3092\u7167\u3089\u3059\u300C\u5C71\u306E\u661F\u300D\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\uFF01\u30D5\u30E9\u30F3\u30AF\u30EA\u30F3\u5C71\u8108\u306E\u967A\u3057\u3044\u5C3E\u6839\u306E\u4E0B\u3001\u7802\u6F20\u306E\u30A2\u30C9\u30D9\u58C1\u306B\u6CBF\u3063\u3066\u3001\u6E29\u304B\u307F\u306E\u3042\u308B\u7D19\u888B\u306E\u30EB\u30DF\u30CA\u30EA\u30A2\u304C\u4E26\u3093\u3067\u3044\u307E\u3057\u305F\u3002"
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u591C\u30ED\u30BA\u30A6\u30A7\u30EB\u306E\u4E0A\u3092\u98DB\u3093\u3067\u3044\u308B\u306E\u306F\u308F\u3057\u3089\u3060\u3051\u304B\u306A\uFF1F\u30E1\u30A4\u30F3\u30B9\u30C8\u30EA\u30FC\u30C8\u306E\u7DD1\u306B\u5149\u308B\u5B87\u5B99\u4EBA\u8857\u706F\u3084\u30CD\u30AA\u30F3\u306E\u60D1\u661F\u304C\u8F1D\u304F\u7A93\u306B\u5E3D\u5B50\u3092\u53D6\u3063\u3066\u3042\u3044\u3055\u3064\u3057\u305F\u3089\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u307E\u3067\u3046\u308C\u3057\u305D\u3046\u306B\u30A6\u30A3\u30F3\u30AF\u3057\u3066\u3044\u305F\u3088\uFF01"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B3\u30ED\u30E9\u30C9 \u30B9\u30D7\u30EA\u30F3\u30B0\u30B9\u304B\u3089\u671B\u3080\u3001\u30ED\u30C3\u30AD\u30FC\u5C71\u8108\u306E\u3055\u308F\u3084\u304B\u306A\u591C\u3002\u96EA\u3092\u307E\u3068\u3063\u305F\u30AC\u30FC\u30C7\u30F3 \u30AA\u30D6 \u30B6 \u30B4\u30C3\u30BA\u306E\u8D64\u3044\u7802\u5CA9\u58C1\u304C\u3001\u96C4\u5927\u306A\u30D1\u30A4\u30AF\u30B9\u30D4\u30FC\u30AF\u306E\u524D\u3067\u6E29\u304B\u304F\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u96EA\u306E\u30DC\u30EB\u30C0\u30FC\u304B\u3089\u30CF\u30C3\u30D4\u30FC\u30DB\u30EA\u30C7\u30FC\uFF01\u30B7\u30E3\u30C8\u30FC\u30AF\u30A2\u30FB\u30D1\u30FC\u30AF\u304B\u3089\u3001\u30D5\u30E9\u30C3\u30C8\u30A2\u30A4\u30A2\u30F3\u30BA\u306E\u3059\u3050\u96A3\u306E\u30D5\u30E9\u30C3\u30B0\u30B9\u30BF\u30C3\u30D5\u5C71\u306B\u8F1D\u304F\u5DE8\u5927\u306A\u661F\u304C\u898B\u3048\u307E\u3057\u305F\u3002\u30BD\u30EA\u306E\u6700\u9AD8\u306A\u76EE\u5370\u3067\u3059\u306D\uFF01"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30EF\u30A4\u30AA\u30DF\u30F3\u30B0\u306E\u6F84\u307F\u304D\u3063\u305F\u591C\u7A7A\u3092\u629C\u3051\u3066\u30E9\u30E9\u30DF\u30FC\u3078\uFF01\u30DB\u30EA\u30C7\u30FC \u30B7\u30FC\u30BA\u30F3\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306B\u5F69\u3089\u308C\u3066\u3001\u6B74\u53F2\u3042\u308B\u30EC\u30F3\u30AC\u9020\u308A\u306E\u99C5\u820E\u3068\u30EC\u30C8\u30ED\u306A\u96EA\u304B\u304D\u5217\u8ECA\u304C\u8F1D\u304D\u3001\u5E73\u539F\u306B\u306F\u96EA\u5316\u7CA7\u3057\u305F\u30F4\u30A7\u30C0\u30A6\u30A6\u30FC\u306E\u5DE8\u5927\u306A\u82B1\u5D17\u5CA9\u7FA4\u304C\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AB\u30EB\u30AC\u30EA\u30FC\u306E\u51B7\u305F\u304F\u6F84\u3093\u3060\u51AC\u306E\u591C\u3067\u3059\u3002\u30DC\u30A6\u5DDD\u306B\u6CBF\u3063\u3066\u66F2\u7DDA\u72B6\u306E\u8D64\u3044\u30D4\u30FC\u30B9\u30D6\u30EA\u30C3\u30B8\u3092\u901A\u308A\u904E\u304E\u308B\u3068\u3001\u304D\u3089\u3081\u304F\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u30B9\u30AB\u30A4\u30E9\u30A4\u30F3\u304C\u96EA\u306B\u8986\u308F\u308C\u305F\u5DDD\u5CB8\u3092\u7167\u3089\u3057\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u591C\u306E\u30A8\u30C9\u30E2\u30F3\u30C8\u30F3\u306E\u6E13\u8C37\u306F\u9280\u4E16\u754C\u3067\u3059\u3002\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u9AD8\u5C64\u30D3\u30EB\u3092\u80CC\u306B\u3001\u91D1\u3001\u7DD1\u3001\u8D64\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30E0\u30BF\u30FC\u30C8\u690D\u7269\u5712\u306E 4 \u3064\u306E\u30AC\u30E9\u30B9\u88FD\u306E\u30D4\u30E9\u30DF\u30C3\u30C9\u306E\u4E0A\u7A7A\u3092\u99C6\u3051\u629C\u3051\u307E\u3057\u305F\u3002"
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u300C\u6A4B\u306E\u8857\u300D\u30B5\u30B9\u30AB\u30C8\u30A5\u30FC\u30F3\u304B\u3089\u3001\u51CD\u3048\u306A\u304C\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u7DD1\u9752\u306E\u5C16\u5854\u304C\u3042\u308B\u5DDD\u5CB8\u306E\u304A\u57CE\u306E\u3088\u3046\u306A\u30DB\u30C6\u30EB\u306E\u4E0A\u7A7A\u3092 1 \u5468\u3057\u3001\u51CD\u3066\u3064\u304F\u5DDD\u306B\u67B6\u304B\u308B\u30A2\u30FC\u30C1\u578B\u306E\u30D6\u30ED\u30FC\u30C9\u30A6\u30A7\u30A4\u6A4B\u3092\u6E21\u308A\u307E\u3057\u305F\u3002"
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u9032\u8DEF\u3092\u5317\u306B\u53D6\u308A\u3001\u30B0\u30EC\u30FC\u30C8\u30D9\u30A2\u6E56\u306E\u30A8\u30B3\u30FC\u30D9\u30A4\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u96EA\u306B\u8986\u308F\u308C\u305F\u967A\u3057\u3044\u5D16\u3001\u30C8\u30A6\u30D2\u304C\u5E83\u304C\u308B\u5CF6\u3005\u3001\u6C37\u306E\u5F35\u3063\u305F\u5E83\u5927\u306A\u9752\u3044\u6E56\u304C\u773C\u4E0B\u306B\u5E83\u304C\u308A\u3001\u982D\u4E0A\u3067\u306F\u30AA\u30FC\u30ED\u30E9\u304C\u821E\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E6\u30FC\u30B3\u30F3\u306E\u6B74\u53F2\u3092\u523B\u3080\u30D5\u30A9\u30FC\u30C6\u30A3\u30DE\u30A4\u30EB\u306F\u9759\u304B\u306A\u591C\u3092\u8FCE\u3048\u3066\u3044\u307E\u3059\u3002\u661F\u7A7A\u306E\u4E0B\u3001\u51CD\u3063\u305F\u30D5\u30A9\u30FC\u30C6\u30A3\u30DE\u30A4\u30EB\u5DDD\u3068\u30E6\u30FC\u30B3\u30F3\u5DDD\u306E\u5408\u6D41\u5730\u70B9\u306B\u3042\u308B\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u30AF\u30ED\u30F3\u30C0\u30A4\u30AF\u306E\u4E38\u592A\u5C0F\u5C4B\u306E\u4E0A\u3092\u305D\u3063\u3068\u901A\u308A\u904E\u304E\u307E\u3057\u305F\u3002"
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u304A\u3063\u3068\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u30DF\u30BA\u30FC\u30E9\u3067\u30BD\u30EA\u3092\u6B62\u3081\u305D\u3046\u306B\u306A\u308A\u307E\u3057\u305F\uFF01\u30AF\u30E9\u30FC\u30AF \u30D5\u30A9\u30FC\u30AF\u5DDD\u306E\u307B\u3068\u308A\u3067\u5149\u308A\u8F1D\u304F\u30E1\u30EA\u30FC\u30B4\u30FC\u30E9\u30F3\u30C9\u3092\u898B\u3064\u3051\u3066\u3001\u4E57\u3063\u3066\u307F\u305F\u3044\u3068\u601D\u3063\u305F\u3088\u3046\u3067\u3059\u3002\u4EE3\u308F\u308A\u306B\u3001\u3054\u307B\u3046\u3073\u306E\u30CB\u30F3\u30B8\u30F3\u3092\u5897\u3084\u3057\u3066\u3042\u3052\u308B\u3068\u7D04\u675F\u3057\u307E\u3057\u305F\u3002"
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u591C\u306F\u30DC\u30A4\u30B7\u306B\u3082\u8DB3\u3092\u904B\u3073\u307E\u3057\u305F\u30021925 \u5E74\u306B\u5EFA\u3066\u3089\u308C\u305F\u7F8E\u3057\u3044\u65E7\u99C5\u820E\u304C\u30D7\u30E9\u30C3\u30C8 \u30AC\u30FC\u30C7\u30F3\u306E\u51CD\u3063\u305F\u6C60\u3092\u898B\u4E0B\u308D\u3057\u3001\u305D\u306E\u80CC\u5F8C\u306B\u306F\u96EA\u306B\u8986\u308F\u308C\u305F\u4E18\u304C\u5E83\u304C\u3063\u3066\u3044\u307E\u3057\u305F\u3002\u3053\u3053\u3067\u306F\u3059\u3079\u3066\u306E\u7159\u7A81\u304C\u7DBA\u9E97\u306B\u624B\u5165\u308C\u3055\u308C\u3066\u3044\u307E\u3057\u305F\uFF01"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30CD\u30D0\u30C0\u5DDE\u30A8\u30EB\u30B3\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u96EA\u3092\u304B\u3076\u3063\u305F\u30EB\u30D3\u30FC\u5C71\u8108\u306E\u3075\u3082\u3068\u304B\u3089\u898B\u4E0A\u3052\u308B\u3068\u3001\u6E80\u5929\u306E\u661F\u7A7A\u3067\u3059\u3002\u8358\u53B3\u306A\u77F3\u9020\u308A\u306E\u88C1\u5224\u6240\u3068\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u5E38\u7DD1\u6A39\u306E\u6728\u3005\u304C\u3001\u51AC\u306E\u591C\u306B\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30BD\u30EB\u30C8\u30EC\u30A4\u30AF\u30B7\u30C6\u30A3\u306E\u5C71\u3005\u306F\u65B0\u96EA\u306B\u8986\u308F\u308C\u3066\u3044\u307E\u3059\u3002\u30B9\u30AD\u30FC\u5834\u3068\u9759\u304B\u306A\u30EA\u30D5\u30C8\u306E\u4E0A\u3092\u98DB\u3093\u3067\u3044\u305F\u3068\u304D\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u3001\u3072\u3065\u3081\u3092\u30B9\u30AD\u30FC\u677F\u306B\u4EA4\u63DB\u3057\u3066\u6B32\u3057\u305D\u3046\u3067\u3057\u305F\u3002"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D5\u30A7\u30CB\u30C3\u30AF\u30B9\u304B\u3089\u6696\u304B\u3044\u7802\u6F20\u306E\u3054\u6328\u62F6\uFF01\u30E4\u30B7\u306E\u6728\u306E\u4E0B\u306B\u767D\u304F\u304D\u3089\u3081\u304F\u5343\u500B\u306E\u30BF\u30F3\u30D6\u30EB\u30A6\u30A3\u30FC\u30C9\u3092\u7A4D\u307F\u4E0A\u3052\u3066\u5DE8\u5927\u306A\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u3092\u4F5C\u308B\u306A\u3093\u3066\u3001\u3055\u3059\u304C\u30A2\u30EA\u30BE\u30CA\u3002\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u304F\u3059\u304F\u3059\u7B11\u3044\u304C\u6B62\u307E\u308A\u307E\u305B\u3093\u3067\u3057\u305F\uFF01"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C4\u30FC\u30BD\u30F3\u306E\u30BD\u30CE\u30E9\u7802\u6F20\u3067\u661F\u7A7A\u3092\u773A\u3081\u3066\u3044\u307E\u3059\u3002\u5C3E\u6839\u306B\u7ACB\u3064\u767D\u304F\u8F1D\u304F\u671B\u9060\u93E1\u30C9\u30FC\u30E0\u306E\u4E0B\u306E\u5CA9\u3060\u3089\u3051\u306E\u659C\u9762\u306B\u306F\u3001\u5DE8\u5927\u306A\u30B5\u30EF\u30ED\u30B5\u30DC\u30C6\u30F3\u304C\u591A\u304F\u306E\u679D\u3092\u4F38\u3070\u3057\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30B5\u30F3\u30C7\u30A3\u30A8\u30B4\u3067\u306F\u3001\u30B9\u30CE\u30FC\u30D6\u30FC\u30C4\u306F\u3044\u308A\u307E\u305B\u3093\u3002\u30D0\u30EB\u30DC\u30A2\u30D1\u30FC\u30AF\u306E\u4E0A\u7A7A\u3092\u98DB\u3093\u3067\u3044\u305F\u3068\u304D\u3001\u30B9\u30AB\u30FC\u30D5\u3092\u7DE9\u3081\u305F\u307B\u3069\u3067\u3059\u3002\u30DC\u30BF\u30CB\u30AB\u30EB \u30D3\u30EB\u30C7\u30A3\u30F3\u30B0\u306E\u8D64\u3001\u7DD1\u3001\u91D1\u306E\u3059\u3079\u3066\u306E\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u304C\u30EA\u30EA\u30FC\u30DD\u30F3\u30C9\u306B\u6620\u3057\u51FA\u3055\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30ED\u30B5\u30F3\u30BC\u30EB\u30B9\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30E4\u30B7\u306E\u6728\u304C\u8302\u308B\u4E18\u306E\u4E0A\u306B\u7ACB\u3064\u3001\u5927\u304D\u306A\u7DD1\u306E\u30C9\u30FC\u30E0\u5C4B\u6839\u306E\u5929\u6587\u53F0\u306B\u5411\u304B\u3063\u3066\u624B\u3092\u632F\u308A\u307E\u3057\u305F\u3002\u8AB0\u304B\u304C\u671B\u9060\u93E1\u3067\u79C1\u305F\u3061\u306E\u305D\u308A\u3092\u898B\u3064\u3051\u3066\u3044\u306A\u3044\u3068\u3044\u3044\u306E\u3067\u3059\u304C\uFF01\u8857\u706F\u308A\u304C\u3069\u3053\u307E\u3067\u3082\u5E83\u304C\u3063\u3066\u3044\u307E\u3059\u3002"
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E9\u30B9\u30D9\u30AC\u30B9\u3067\u306E\u307E\u3070\u3086\u3044\u6B53\u8FCE\uFF01\u7802\u6F20\u306E\u661F\u7A7A\u3068\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u304C\u8F1D\u304F\u30E4\u30B7\u306E\u6728\u306E\u4E0B\u3067\u3001\u30EC\u30C8\u30ED\u306A\u30CD\u30AA\u30F3\u30B5\u30A4\u30F3\u304C\u304D\u3089\u3081\u3044\u3066\u3044\u3066\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3082\u601D\u308F\u305A\u5199\u771F\u3092\u64AE\u308A\u305F\u304C\u3063\u3066\u3044\u307E\u3057\u305F\u3088\uFF01"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E8\u30BB\u30DF\u30C6\u6E13\u8C37\u306E\u606F\u3092\u306E\u3080\u3088\u3046\u306A\u7D76\u666F\uFF01\u6708\u660E\u304B\u308A\u306B\u7167\u3089\u3055\u308C\u305F\u30A8\u30EB\u30AD\u30E3\u30D4\u30BF\u30F3\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u30CF\u30FC\u30D5\u30C9\u30FC\u30E0\u3001\u9280\u8272\u306B\u8F1D\u304F\u30D6\u30E9\u30A4\u30C0\u30EB\u30D9\u30FC\u30EB\u6EDD\u304C\u3001\u5149\u308A\u8F1D\u304F\u30ED\u30C3\u30B8\u3068\u30DE\u30FC\u30BB\u30C9\u5DDD\u306E\u4E0A\u306B\u305D\u3073\u3048\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u4ECA\u591C\u306E\u30B5\u30F3\u30D5\u30E9\u30F3\u30B7\u30B9\u30B3\u306F\u9727\u304C\u307E\u3063\u305F\u304F\u306A\u3044\u305E\u3001\u30E9\u30C3\u30AD\u30FC\u3060\uFF01\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u306F\u30B4\u30FC\u30EB\u30C7\u30F3\u30B2\u30FC\u30C8\u30D6\u30EA\u30C3\u30B8\u306E\u3059\u3050\u4E0A\u3092\u6C17\u6301\u3061\u3088\u3055\u305D\u3046\u306B\u6ED1\u7A7A\u3057\u3066\u3001\u30A2\u30EB\u30AB\u30C8\u30E9\u30BA\u306E\u660E\u308B\u3044\u706F\u53F0\u304C\u30B3\u30A4\u30C8\u30BF\u30EF\u30FC\u3078\u306E\u6700\u9AD8\u306E\u76EE\u5370\u306B\u306A\u3063\u3066\u304F\u308C\u305F\u3088\uFF01"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30EC\u30C7\u30A3\u30F3\u30B0\u304B\u3089\u30E1\u30EA\u30FC\u30AF\u30EA\u30B9\u30DE\u30B9\uFF01\u96EA\u3092\u304B\u3076\u3063\u305F\u30B7\u30E3\u30B9\u30BF\u5C71\u306E\u4E0B\u3067\u3001\u5DDD\u8FBA\u306E\u307E\u3070\u3086\u3044\u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u306E\u4E2D\u3092\u8D70\u308B\u5C0F\u3055\u306A\u30DB\u30EA\u30C7\u30FC\u30C8\u30EC\u30A4\u30F3\u306B\u898B\u3068\u308C\u3066\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u7A7A\u4E2D\u3067\u6B62\u307E\u308A\u305D\u3046\u306B\u306A\u3063\u305F\u3088\uFF01"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AA\u30EC\u30B4\u30F3\u5DDE\u30E6\u30FC\u30B8\u30FC\u30F3\u306E\u4E0A\u7A7A\u306B\u4E88\u5B9A\u3069\u304A\u308A\u5230\u7740\u3057\u307E\u3057\u305F\uFF01\u96E8\u306B\u6FE1\u308C\u305F\u7DDA\u8DEF\u6CBF\u3044\u306B\u306F\u3001\u30C9\u30A2\u306B\u30EA\u30FC\u30B9\u304C\u98FE\u3089\u308C\u305F\u53E4\u3081\u304B\u3057\u3044\u8D64\u30EC\u30F3\u30AC\u306E\u99C5\u820E\u304C\u8F1D\u304D\u3001\u5E83\u5834\u3067\u306F\u30E2\u30DF\u306E\u6728\u304C\u304D\u3089\u3081\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AA\u30EC\u30B4\u30F3\u5DDE\u30DD\u30FC\u30C8\u30E9\u30F3\u30C9\u304B\u3089\u30CF\u30C3\u30D4\u30FC\u30DB\u30EA\u30C7\u30FC\uFF01\u80CC\u306E\u9AD8\u3044\u30E2\u30DF\u306E\u6728\u306E\u4E0B\u3001\u96E8\u306B\u6FE1\u308C\u305F\u30D4\u30FC\u30B3\u30C3\u30AF\u30FB\u30EC\u30FC\u30F3\u6CBF\u3044\u306E\u7D75\u672C\u306E\u3088\u3046\u306A\u30C1\u30E5\u30FC\u30C0\u30FC\u69D8\u5F0F\u306E\u5BB6\u3005\u304C\u8F1D\u304D\u3001\u307E\u308B\u3067\u30AD\u30E3\u30F3\u30C7\u30A3\u30B1\u30A4\u30F3\u306E\u6ED1\u8D70\u8DEF\u3092\u98DB\u3093\u3067\u3044\u308B\u3088\u3046\u3067\u3057\u305F\uFF01"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30BF\u30B3\u30DE\u306E\u4E0A\u7A7A\u3067\u306F\u3001\u601D\u308F\u305A\u305D\u308A\u306E\u30B9\u30D4\u30FC\u30C9\u3092\u7DE9\u3081\u3066\u3057\u307E\u3044\u307E\u3057\u305F\u3002\u30D5\u30A9\u30B9\u6C34\u8DEF\u3092\u898B\u4E0B\u308D\u3059\u30DE\u30EC\u30FC\u30E2\u30FC\u30AC\u30F3\u6A4B\u304C\u3001\u306F\u308B\u304B\u9060\u304F\u306E\u30DE\u30A6\u30F3\u30C8 \u30EC\u30FC\u30CB\u30A2\u3092\u7E01\u53D6\u3063\u3066\u3044\u307E\u3057\u305F\u3002\u306A\u3093\u3066\u7D20\u6575\u306A\u773A\u3081\u3067\u3057\u3087\u3046\uFF01"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u7720\u3089\u305A\u306B\u304D\u3089\u3081\u304F\u30B7\u30A2\u30C8\u30EB\u3067\u3059\uFF01\u5186\u76E4\u3092\u8F09\u305B\u305F\u5149\u308A\u8F1D\u304F\u30BF\u30EF\u30FC\u3068\u512A\u7F8E\u306A\u767D\u3044\u30A2\u30FC\u30C1\u3001\u305D\u3057\u3066\u7DD1\u3068\u767D\u306E\u30D5\u30A7\u30EA\u30FC\u304C\u3001\u30A8\u30EA\u30AA\u30C3\u30C8\u6E7E\u306E\u5411\u3053\u3046\u3067\u8F1D\u3044\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D0\u30F3\u30AF\u30FC\u30D0\u30FC\u306E\u30A6\u30A9\u30FC\u30BF\u30FC\u30D5\u30ED\u30F3\u30C8\u304B\u3089\u30CF\u30C3\u30D4\u30FC \u30DB\u30EA\u30C7\u30FC\uFF01\u30D0\u30E9\u30FC\u30C9\u5165\u308A\u6C5F\u3092\u6E21\u308B\u3068\u3001\u96EA\u3092\u304B\u3076\u3063\u305F\u5C71\u9802\u306E\u4E0B\u3001\u30DB\u30EA\u30C7\u30FC\u30AB\u30E9\u30FC\u306E\u8D64\u3068\u7DD1\u306B\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30A6\u30A9\u30FC\u30BF\u30FC\u30D5\u30ED\u30F3\u30C8\u306E 5 \u3064\u306E\u5E06\u306B\u6B53\u58F0\u304C\u4E0A\u304C\u308A\u307E\u3057\u305F\u3002"
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D7\u30EA\u30F3\u30B9 \u30B8\u30E7\u30FC\u30B8\u306E\u30CD\u30C1\u30E3\u30B3\u5DDD\u3068\u30D5\u30EC\u30FC\u30B6\u30FC\u5DDD\u304C\u5408\u6D41\u3059\u308B\u5730\u70B9\u306B\u3084\u3063\u3066\u6765\u307E\u3057\u305F\u3002\u982D\u4E0A\u306B\u7DD1\u8272\u306E\u30AA\u30FC\u30ED\u30E9\u304C\u821E\u3046\u4E2D\u3001\u96EA\u3092\u304B\u3076\u3063\u305F\u30C8\u30A6\u30D2\u306E\u6728\u3005\u306E\u4E0A\u7A7A\u3092\u901A\u904E\u3057\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30D5\u30A9\u30FC\u30C8 \u30B8\u30E7\u30FC\u30B8\u9244\u9053\u6A4B\u3092\u6E21\u308A\u307E\u3057\u305F\u3002"
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u6D77\u5CB8\u3092\u5317\u4E0A\u3057\u3066\u30A2\u30E9\u30B9\u30AB\u5DDE\u30B7\u30C8\u30AB\u306B\u5411\u304B\u3044\u307E\u3057\u305F\u3002\u6E2F\u306B\u505C\u6CCA\u3059\u308B\u706F\u308A\u306B\u7167\u3089\u3055\u308C\u305F\u6F01\u8239\u306B\u624B\u3092\u632F\u308B\u3068\u3001\u80CC\u306E\u9AD8\u3044\u30B7\u30C8\u30AB\u30C8\u30A6\u30D2\u6728\u7ACB\u3061\u306E\u5411\u3053\u3046\u304B\u3089\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u30B9\u30EA\u30FC \u30B7\u30B9\u30BF\u30FC\u30BA\u306E\u5C71\u9802\u304C\u3053\u3061\u3089\u3092\u898B\u5B88\u3063\u3066\u3044\u308B\u3088\u3046\u3067\u3057\u305F\u3002"
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A2\u30F3\u30AB\u30EC\u30C3\u30B8\u306E\u6C37\u306B\u8986\u308F\u308C\u305F\u30AF\u30C3\u30AF\u6E7E\u306E\u4E0A\u7A7A\u306B\u82B1\u706B\u304C\u4E0A\u304C\u3063\u3066\u3044\u307E\u3059\uFF01\u30C0\u30A6\u30F3\u30BF\u30A6\u30F3\u306E\u4E0A\u7A7A\u3067\u660E\u308B\u304F\u5F3E\u3051\u308B\u82B1\u706B\u3092\u3088\u3051\u306A\u304C\u3089\u3001\u96EA\u306B\u8986\u308F\u308C\u305F\u30C1\u30E5\u30AC\u30C3\u30C1\u5C71\u8108\u306B\u8F1D\u304F\u5927\u304D\u306A\u661F\u306B\u624B\u3092\u632F\u308A\u307E\u3057\u305F\u3002"
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30A2\u30E9\u30B9\u30AB\u5DDE\u30DE\u30AF\u30B0\u30E9\u30B9\u3067\u53CB\u3060\u3061\u304C\u3067\u304D\u307E\u3057\u305F\uFF01\u51CD\u7D50\u3057\u305F\u30AB\u30B9\u30B3\u30AF\u30A6\u30A3\u30E0\u5DDD\u306E\u5CB8\u8FBA\u306B\u5EFA\u3064\u4E38\u592A\u5C0F\u5C4B\u306E\u3059\u3050\u305D\u3070\u306B\u3001\u30B9\u30AD\u30FC\u3092\u5C65\u3044\u305F\u5C0F\u3055\u306A\u8D64\u3044\u30D6\u30C3\u30B7\u30E5 \u30D7\u30EC\u30FC\u30F3\u304C\u505C\u307E\u3063\u3066\u3044\u307E\u3057\u305F\u3002\u51AC\u306E\u7A7A\u3092\u98DB\u3076\u4EF2\u9593\u306B\u307E\u305F\u4E00\u4EBA\u51FA\u4F1A\u3048\u3066\u5B09\u3057\u3044\u3067\u3059\u3002"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u3088\u3001\u9032\u3081\u3001\u9032\u3081\uFF01\u30A2\u30E9\u30B9\u30AB\u5DDE\u30CE\u30FC\u30E0\u306E\u3001\u30C8\u30A6\u30D2\u3067\u9020\u3089\u308C\u305F\u6709\u540D\u306A\u30B4\u30FC\u30EB\u5730\u70B9\u306E\u30A2\u30FC\u30C1\u306E\u4E0A\u7A7A\u3092\u901A\u904E\u3057\u305F\u3068\u3053\u308D\u3067\u3059\u3002\u982D\u4E0A\u306B\u306F\u7DD1\u8272\u306E\u30AA\u30FC\u30ED\u30E9\u304C\u821E\u3044\u3001\u6D77\u306B\u306F\u6D41\u6C37\u304C\u6F02\u3063\u3066\u3044\u307E\u3059\u3002"
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30AB\u30A6\u30A2\u30A4\u5CF6\u30EA\u30D5\u30A8\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30E4\u30B7\u306E\u6728\u306B\u56F2\u307E\u308C\u305F\u30B8\u30E3\u30F3\u30B0\u30EB\u306E\u6EDD\u3064\u307C\u306B\u843D\u3061\u308B\u30EF\u30A4\u30EB\u30A2\u306E\u53CC\u5B50\u306E\u6EDD\u3092\u898B\u3088\u3046\u3068\u3001\u30C8\u30CA\u30AB\u30A4\u305F\u3061\u304C\u3050\u3063\u3068\u901F\u5EA6\u3092\u843D\u3068\u3057\u307E\u3057\u305F\u3002\u3053\u306E\u65C5\u304C\u7D42\u308F\u3063\u305F\u3089\u3001\u30D3\u30FC\u30C1\u3067\u5C11\u3057\u304A\u663C\u5BDD\u3057\u305F\u304F\u306A\u308A\u305D\u3046\u3067\u3059\uFF01"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30EF\u30A4\u30D1\u30D5\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u30A2\u30E9\u30B9\u30AB\u306E\u5F8C\u306F\u3001\u30AA\u30A2\u30D5\u5CF6\u3067\u3068\u3066\u3082\u5FC3\u5730\u3088\u3044\u6696\u304B\u306A\u98A8\u3092\u611F\u3058\u3066\u3044\u307E\u3059\u3002\u30CF\u30EF\u30A4 \u30D7\u30E9\u30F3\u30C6\u30FC\u30B7\u30E7\u30F3 \u30D3\u30EC\u30C3\u30B8\u3067\u306F\u3001\u8D64\u3044\u5EFA\u7269\u3001\u53E4\u3044\u30B3\u30C6\u30FC\u30B8\u3001\u30E4\u30B7\u306E\u6728\u304C\u30AF\u30EA\u30B9\u30DE\u30B9 \u30A4\u30EB\u30DF\u30CD\u30FC\u30B7\u30E7\u30F3\u3067\u98FE\u3089\u308C\u3066\u3044\u307E\u3057\u305F\u3002"
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30E2\u30ED\u30AB\u30A4\u5CF6\u304B\u3089\u3053\u3093\u306B\u3061\u306F\uFF01\u7DD1\u8C4A\u304B\u306A\u6D77\u5CB8\u306E\u65AD\u5D16\u3092\u98DB\u3073\u8D8A\u3048\u306A\u304C\u3089\u3001\u30AB\u30E9\u30A6\u30D1\u30D1\u534A\u5CF6\u306B\u7ACB\u3064\u80CC\u306E\u9AD8\u3044\u767D\u3044\u706F\u53F0\u306B\u5411\u304B\u3063\u3066\u3001\u79C1\u305F\u3061\u3082\u624B\u3092\u632F\u3063\u3066\u6328\u62F6\u3057\u307E\u3057\u305F\u3002"
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30DE\u30A6\u30A4\u3067\u306F\u3001\u8C6A\u5FEB\u306A\u6C34\u3057\u3076\u304D\u306B\u5927\u306F\u3057\u3083\u304E\u3067\u3059\u3002\u305D\u308A\u304B\u3089\u6E7E\u3092\u898B\u4E0B\u308D\u3059\u3068\u3001\u30B6\u30C8\u30A6\u30AF\u30B8\u30E9\u304C\u52E2\u3044\u3088\u304F\u98DB\u3073\u51FA\u3057\u3066\u304D\u307E\u3057\u305F\uFF01\u6D77\u5CB8\u3067\u306F\u3001\u30E9\u30A4\u30C8\u30A2\u30C3\u30D7\u3055\u308C\u305F\u30E4\u30B7\u306E\u6728\u3068\u30DB\u30EA\u30C7\u30FC\u30C4\u30EA\u30FC\u304C\u3001\u30A6\u30A8\u30B9\u30C8 \u30DE\u30A6\u30A4\u5C71\u8108\u3092\u80CC\u306B\u7ACB\u3063\u3066\u3044\u307E\u3057\u305F\u3002\u305D\u308A\u306E\u65C5\u3082\u3042\u3068\u5C11\u3057\u3067\u3059\u3002"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u30D2\u30ED\u304B\u3089\u30A2\u30ED\u30CF\uFF01\u3064\u3044\u306B\u6700\u5F8C\u306E\u7ACB\u3061\u5BC4\u308A\u5148\u3068\u306A\u308A\u307E\u3057\u305F\uFF01\u8D64\u3044\u6A4B\u3068\u30E4\u30B7\u306E\u6728\u306E\u3059\u3050\u5411\u3053\u3046\u306B\u305D\u3073\u3048\u308B\u30DE\u30A6\u30CA\u30B1\u30A2\u306E\u5C71\u9802\u3082\u3001\u4ECA\u591C\u306F\u96EA\u5316\u7CA7\u3067\u3059\u3002\u304A\u8336\u306E\u652F\u5EA6\u3092\u3057\u3066\u304A\u3044\u3066\u306D\u3002\u4ECA\u304B\u3089\u5E30\u308B\u3088\uFF01"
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
    <h1>${"\u30B5\u30F3\u30BF\u3092\u8FFD\u3044\u304B\u3051\u3088\u3046"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"\u63A2\u3059"}</modvil-arrow>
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
      aria-label=${"\u5168\u753B\u9762\u8868\u793A"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"\u5168\u753B\u9762\u8868\u793A"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"\u30B5\u30F3\u30BF\u3055\u3093\u3092\u8FFD\u3044\u304B\u3051\u308B"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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