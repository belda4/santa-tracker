// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_sv.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_sv.js";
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
  <button>${"Jultomten"}</button>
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
    <h1>${"Livefl\xF6de"}</h1>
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
    return "Jultomten anl\xE4nder snart";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    return `Jultomten anländer om ungefär ${floor} och en halv timme`;
  }
  const raw = "Jultomten anl\xE4nder om ungef\xE4r {{hours}} timmar";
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
    <h1>${showArrivalHours ? "Ankomst" : "S\xE5 h\xE4r l\xE5ngt har tomten rest"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"Levererade paket"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "H\xE4r \xE4r tomten nu" : "N\xE4sta plats"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "Avresa om" : "Framme om"}</h1>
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
  mailboxLabel: () => "Tomtens vykort",
  flip: () => "V\xE4nd",
  flipToBack: () => "V\xE4nd f\xF6r att l\xE4sa h\xE4lsningen",
  flipToFront: () => "V\xE4nd till framsidan",
  download: () => "Ladda ned vykort",
  share: () => "Dela vykort",
  journalTitle: () => "Tomtens resedagbok",
  recipientName: () => "Tomtemor",
  recipientStreet: () => "Nissev\xE4gen 123",
  recipientCity: () => "888 88 Nordpolen",
  madeWithGemini: () => "Skapat med Gemini",
  nextStop: city => "Nu b\xE4r det av till {city}!".replace('{city}', city),
  santaSignature: () => "Tomten",
  emptyMailbox: () => "Inga vykort \xE4n! Titta in igen n\xE4r tomten bes\xF6ker platser runt om i v\xE4rlden.",
  previous: () => "F\xF6reg\xE5ende vykort",
  next: () => "N\xE4sta vykort",
  viewAll: () => "Visa alla vykort",
  back: () => "Tillbaka till vykortet",
  close: () => "St\xE4ng brevl\xE5dan"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city} var ett riktigt mysigt stopp! Jag delade ut alla paket, men blev s\xE5 frestad av alla godsaker att jag gl\xF6mde ta en vykortsbild. N\xE4sta \xE5r fotar jag innan jag tar en kaka!"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "{city} var s\xE5 fridfullt i kv\xE4ll! Jag sm\xF6g in p\xE5 t\xE5 med varje paket och fick vara s\xE5 tyst att jag inte v\xE5gade kn\xE4ppa med kameran. Oroa dig inte \u2013 platsen st\xE5r \xF6verst p\xE5 min vykortslista n\xE4sta \xE5r!"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "{city} var en riktig h\xF6jdare! Vi \xE4lskade att glida \xF6ver hustaken och dela ut paket, men en av renarna blev s\xE5 ivrig att den r\xE5kade hoppa rakt in i vykortsbilden! B\xE4ttre lycka med fotot n\xE4sta \xE5r!"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "{city} susade f\xF6rbi i en virvel av gl\xE4dje! Renarna fl\xF6g i toppfart f\xF6r att hinna l\xE4mna alla paket i tid, s\xE5 jag hann inte skicka n\xE5got vykort. Jag sparar ett speciellt frim\xE4rke till n\xE4sta \xE5r!"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "Till {city} hade jag s\xE5 m\xE5nga paket p\xE5 min lista att kameran hamnade l\xE4ngst ner i sl\xE4den! Alla presenter kom fram tryggt och s\xE4kert, och n\xE4sta \xE5r har jag kameran redo i rockfickan!"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nattens f\xF6rsta stopp var i sn\xF6iga Providenija. Renarna sprang r\xE4tt \xF6ver Komsomolskajabukten medan hamnljusen blinkade \xF6ver isen."
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Under den frostiga vinternatten ger de f\xE4rgglada husen i Anadyr en h\xE4rlig julst\xE4mning. Renarna har redan f\xE5tt upp farten."
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "En s\xE5dan majest\xE4tisk utsikt \xF6ver Avatjabukten! Vi gled f\xF6rbi Kamtjatkas sn\xF6t\xE4ckta vulkaner under en gnistrande stj\xE4rnhimmel."
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Yokwe fr\xE5n Majuro! Vi f\xF6ljer slingorna av ljus l\xE4ngs den smala korallatollen mellan den lugna lagunen och det vidstr\xE4ckta Stilla havet."
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mauri fr\xE5n Tarawa! Palmernas blad prasslar i den varma ekvatorialbrisen medan renarna leder sl\xE4den \xF6ver de ljusa korallreven."
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa fr\xE5n lilla Funafuti! Lagunen \xE4r s\xE5 stilla i kv\xE4ll att stj\xE4rnorna ovanf\xF6r ser ut att flyta p\xE5 vattnet."
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u0101l\u014D ni fr\xE5n lilla Atafu! Tokelaus stillaste lagun ligger omgiven av korallatollen med kokospalmer. Renarna springer runt hela byn i en enda svepande runda."
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa fr\xE5n Apia! Varm tropisk luft och juls\xE5nger fr\xE5n \xF6arna v\xE4lkomnade oss n\xE4r vi fl\xF6g \xF6ver Mount Vaea och hamnen."
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bula fr\xE5n Suva! Fijis lummiga gr\xF6na kullar och hamnens ljus s\xE5g magiska ut n\xE4r vi levererade julklappar runt \xF6n."
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kia ora fr\xE5n T\u0101maki Makaurau! Vi styrde sl\xE4den f\xF6rbi stadens h\xF6ga spira i r\xF6tt och gr\xF6nt ljus, den glittrande silhuetten och livliga Waitemat\u0101 Harbour med segelb\xE5tar f\xF6rt\xF6jda ute i bukten."
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Det \xE4r inte ens bl\xE5sigt i Wellington i kv\xE4ll! Renarna t\xE4vlade med den lilla r\xF6da linbanan uppf\xF6r de gr\xF6na kullarna ovanf\xF6r hamnen. Vi vann med en h\xE5rsm\xE5n!"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sommaren har kommit till Christchurch! Under sl\xE4den rullade en gammal sp\xE5rvagn p\xE5 bron \xF6ver floden Avon medan piltr\xE4den vajade l\xE4ngs str\xE4nderna."
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Det h\xE4r k\xE4nns precis som hemma p\xE5 Antarktis! Vi l\xE4mnade varma julgodsaker p\xE5 McMurdo Station medan renarna stirrade p\xE5 de gigantiska isbergen."
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Queenstown var en riktig syn! De taggiga topparna p\xE5 The Remarkables speglades i Lake Wakatipu. Jag stannade n\xE4stan sl\xE4den f\xF6r att se vyn."
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir fr\xE5n Noum\xE9a! Place des Cocotiers gnistrade under kokospalmerna, med ljusslingor runt den gamla musikpaviljongen och en gigantisk julgran p\xE5 torget!"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ett lugnt tropiskt stopp i Gizo! Vi fl\xF6g \xF6ver sm\xE5 stylthus i lagunen. Kolombangaras stora vulkan reste sig bakom dem."
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Flyger \xF6ver sn\xF6iga Sachalin nu! Precis i utkanten av Juzjno-Sachalinsk kl\xE4ttrar skidgondoler uppf\xF6r berget ovanf\xF6r stadskvarteren. Det ser ut som en riktigt bra pulkabacke!"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frisk havsluft i Vladivostok! Den lilla vita fyren Tokarevsky gl\xF6der p\xE5 spetsen av den sn\xF6t\xE4ckta udden medan Russkij-brons avl\xE4gsna torn glittrar l\xE5ngt borta p\xE5 andra sidan sundet."
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa fr\xE5n subtropiska Chichi-jima! Vi ser ett par kn\xF6lvalar hoppa i Futamibukten nedanf\xF6r utkiksplatsen i tr\xE4 p\xE5 kullen."
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE5fa Adai fr\xE5n Hag\xE5t\xF1a! Det var s\xE5 varmt i Guam att jag n\xE4stan tog av mig vantarna. Nere vid palmerna s\xE5g vi de gamla Chamorro-lattestenarna upplysta i natten."
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vinkade till Port Moresby! Omgivet av h\xF6ga palmer i Waigani ser det svepande taket p\xE5 Parliament Haus storslaget ut mot natthimlen."
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day fr\xE5n tropiska Cairns! \xC4ven vid midnatt bl\xE5ste den varma havsbrisen genom kokospalmerna l\xE4ngs strandpromenaden medan stj\xE4rnorna glimmade \xF6ver den lugna viken. H\xE4r beh\xF6vs inga vantar!"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ljumma sommarvindar i Townsville! Vi fl\xF6g f\xF6rbi de stora rosa sluttningarna p\xE5 Castle Hill ovanf\xF6r The Strand och den glittrande marinan nedanf\xF6r."
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hej fr\xE5n Mackays stj\xE4rnklara kust! Nere p\xE5 den lugna sandstranden vid den klippiga udden skuttade en liten flock k\xE4nguruer fram f\xF6r att se oss flyga f\xF6rbi!"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day fr\xE5n stj\xE4rnklara Brisbane! St\xE5lfackverken p\xE5 Story Bridge lyste i julens r\xF6da och gr\xF6na f\xE4rger \xF6ver floden n\xE4r vi fl\xF6g f\xF6rbi Kangaroo Point."
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day fr\xE5n soliga \u2013 eller ja, stj\xE4rnklara \u2013 Sydney! Renarna f\xF6rs\xF6kte t\xE4vla mot en f\xE4rja under stora Harbour Bridge medan de ber\xF6mda vita takseglen lyste upp bukten. Sl\xE5r sn\xF6drivor med h\xE4stl\xE4ngder!"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vi susade fram l\xE4ngs Illawarra-kusten till Wollongong! Inget kan m\xE4ta sig mot den svepande kurvan hos Sea Cliff Bridge som f\xF6ljer den branta klippan precis ovanf\xF6r havets v\xE5gor."
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Canberra \xE4r vackert upplyst i kv\xE4ll! Vi svepte l\xE5gt \xF6ver Lake Burley Griffin d\xE4r varma ljus l\xE4ngs stranden och den gl\xF6dande font\xE4nen skimrade \xF6ver det lugna sommarvattnet."
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "En sprint l\xE4ngs Yarra River i Melbourne! En gr\xF6n gammaldags sp\xE5rvagn skramlar \xF6ver Princes Bridge fr\xE5n Flinders Street Station mot Arts Centres gl\xF6dande spira."
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vi tog oss till trivsamma Hobart i Tasmanien! Magasinen i sandsten p\xE5 Salamanca Place och segelb\xE5tarna i hamnen lyste varmt under Mount Wellingtons klippor."
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken st\xE4mningsfull syn i Adelaide! Nere p\xE5 Victoria Square glittrade den gigantiska pyntade granen intill det historiska postkontorets klocktorn."
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Under den stora stj\xE4rnhimlen i Alice Springs! Vi f\xF6ljde den torra, sandiga Todd River precis mellan de r\xF6da klippv\xE4ggarna i Heavitree Gap. Inte ett moln i sikte!"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Varma vindar \xF6ver Darwin Harbour! Hamnkryssningsb\xE5tar guppade bredvid de belysta byggnaderna skjul i Stokes Hill Wharf denna ljumma natt i Northern Territory."
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat malam fr\xE5n krydd\xF6n Ambon! De klarr\xF6da tornen p\xE5 Merah Putih-bron lyser \xF6ver Ambonbukten precis ovanf\xF6r utriggarkanoterna i tr\xE4."
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3081\u3093\u305D\u30FC\u308C fr\xE5n Naha i Okinawa! H\xF6gt uppe p\xE5 b\xF6jda stenmurar blickade det r\xF6da Shuri-jo-slottet ut \xF6ver tropiska palmer och klara vatten. Det \xE4r helt klart mildare h\xE4r \xE4n p\xE5 Nordpolen!"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken str\xE5lande natt i Fukuoka! Starka neonljus lyste upp Nakasus skyline precis bakom rader av nudelst\xE5nd l\xE4ngs Naka-floden. Det luktade gott \xE4nda upp till sl\xE4den!"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo fr\xE5n Busan! Den enorma Gwangan-bron i tv\xE5 plan lyste upp hela bukten f\xF6r oss, hela v\xE4gen fr\xE5n Gwangalli Beach till tornen i Marine City."
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "En fridfull syn \xF6ver sn\xF6iga Kyoto! Varma lyktor och nysn\xF6 t\xE4ckte tr\xE4taken och de lysande dammtr\xE4dg\xE5rdarna nedanf\xF6r \u2013 jag blev sugen p\xE5 att stanna p\xE5 en kopp te!"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken fantastisk vinternatt \xF6ver berget Fuji! Dess sn\xF6kl\xE4dda topp speglas tydligt upp och ned som Sakasa-Fuji i sj\xF6n Kawaguchikos stilla vatten bredvid varma v\xE4rdshus."
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sv\xE4var \xF6ver Minato Mirai-kajen i Yokohama! Det gigantiska pariserhjulet, magasinet i r\xF6tt tegel och det segelformade hotellet lyser upp vinterviken."
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa fr\xE5n Tokyo! Det h\xF6ga oranger\xF6da tornet lyste upp hela stadssilhuetten som ett gigantiskt festligt ljus precis ovanf\xF6r parktr\xE4den. Miljontals hustak h\xE4r \u2013 tur att renarna \xE4r snabba!"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gnistrande natt \xF6ver Sendai, tr\xE4dens stad! Hundratals lysande zelkovatr\xE4d l\xE4ngs sn\xF6iga Jozenji-dori lyste upp hela vinterhimlen rakt under v\xE5r sl\xE4de!"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\xE4nta tills du ser Hakodate h\xE4ruppifr\xE5n! Under sl\xE4den lyste det sn\xF6t\xE4ckta Goryokaku-fortet som en gigantisk gyllene stj\xE4rna precis under berget Hakodate. Det enklaste stoppet p\xE5 min karta!"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo fr\xE5n sn\xF6iga Seoul! Vi fl\xF6g f\xF6rbi det lysande observationstornet p\xE5 kullen och f\xF6ljde den gamla stenf\xE4stningen som slingrar sig l\xE4ngs det tallt\xE4ckta berget Namsan ovanf\xF6r staden."
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Natten \xE4r klar och kall n\xE4r vi glider \xF6ver Pyongyang! L\xE4ngs den isiga Taedongfloden omh\xF6ljs de v\xE4lvda taken p\xE5 den historiska Taedongporten och lamporna p\xE5 Okryubron av tystnad i vintersn\xF6n."
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Brr! Det k\xE4nns att det \xE4r minus fyrtio i sibiriska Jakutsk! Nedisade tr\xE4d, tr\xE4tornet i Gamla Stan och det upplysta tv-tornet glittrar \xF6ver de sn\xF6t\xE4ckta kvarteren."
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken mysig vinterkv\xE4ll i Irkutsk! Genom de vita spetsliknande tr\xE4luckorna p\xE5 de historiska timmerhusen i 130:e kvarteret skiner varmt ljus p\xE5 den lyktbelysta sn\xF6n l\xE4ngs gatan."
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kylig nordlig vind i Hohhot! Vi passerade runda vita jurtor och det vingformade museet Inner Mongolia Museum under sn\xF6t\xE4ckta toppar och \xF6nskade att vi hade tid f\xF6r varmt mj\xF6lkte och shaomai."
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ni hao fr\xE5n Beijing! Vi cirkulerar \xF6ver det runda bl\xE5 taket p\xE5 Himmelens tempel h\xF6gt upp p\xE5 de sn\xF6t\xE4ckta vita marmorterrasserna. Vilken storslagen syn i vinternatten!"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "R\xF6da papperslyktor \xF6verallt i gamla Xi'an! Vi fl\xF6g l\xE4ngs den gigantiska stadsmuren i sten till klocktornet. Sv\xE5rt att missa fr\xE5n luften!"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Chongqing \xE4r en h\xE4pnadsv\xE4ckande bergsstad! Vi flyger \xF6ver de skinande stylthusen som \xE4r inbyggda i de branta klipporna l\xE4ngs Jialingfloden. De kallas f\xF6r Hongya-grottan och ligger bredvid den r\xF6da Qiansimen-bron."
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glider h\xF6gt \xF6ver Huangpu-floden i Shanghai! De historiska stenfasaderna p\xE5 gatan Bund och de futuristiska tornen i Pudong glittrar \xF6ver vattnet."
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Flyger \xF6ver Xiangfloden i Changsha en kylig vinternatt! Under sl\xE4den \xE4r den gyllene Du Fu-paviljongen och Wangjiang-paviljongen p\xE5 Juzizhou-\xF6n upplysta av festliga fyrverkerier."
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sjung Daan Faai Lok fr\xE5n Kowloon! En traditionell djonk med r\xF6da segel glider f\xF6rbi det historiska klocktornet i tegel vid vattnet i Victoriahamnen."
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Varma h\xE4lsningar fr\xE5n Taipei! Vi sv\xE4var \xF6ver de frodiga tr\xE4dormbunkarna p\xE5 Xiangshan-berget och beundrar de lysande bambuinspirerade v\xE5ningarna p\xE5 Taipei 101 som reser sig \xF6ver staden."
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE4rlig, sval bergsluft i Baguio! Tallarna runt Burnham Park Lagoon \xE4r helt insvepta i julbelysning. Renarna blev nyfikna p\xE5 de sm\xE5 svanb\xE5tarna!"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maligayang Pasko fr\xE5n Manila! Stora stj\xE4rnformade parol-lyktor lyste upp v\xE5r v\xE4g \xF6ver Intramuros medan en f\xE4rgglad jeepney rullade fram p\xE5 kullerstenarna nedanf\xF6r."
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maayong Pasko fr\xE5n Cebu! Vi s\xE5g stj\xE4rnformade parol-lyktor som h\xE4ngde i de enorma akaciatr\xE4den p\xE5 Plaza Independencia precis utanf\xF6r gamla Fort San Pedro."
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sk\xF6nt och varmt i kv\xE4ll n\xE4ra Muara i Brunei! Vi fl\xF6g l\xE4ngs den enorma Sultan Haji Omar 'Ali Saifuddien-bron \xF6ver Bruneibukten. Renarna \xE4lskade att flyga bredvid all brobelysning!"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat Hari Natal fr\xE5n Bali! Varma stenlyktor lyser upp en snidad Candi Bentar-port som ramar in Agungberget under \xF6ns stj\xE4rnklara himmel."
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken magisk syn \xF6ver Roebuck Bay i Broome! M\xE5nen skimrar som en gyllene stege \xF6ver vattnet mellan de r\xF6da klipporna och p\xE4rlfiskeb\xE5tarna."
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE4rlig sommarkv\xE4ll i Perth! Vi fl\xF6g f\xF6rbi de vita b\xE5garna p\xE5 Elizabeth Quay Bridge precis framf\xF6r den ljusa stadssilhuetten."
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sj\xE4lvklart var vi tvungna att bes\xF6ka Jul\xF6n! Klarr\xF6da krabbor kilar l\xE4ngs den lyktbelysta stigen ovanf\xF6r Flying Fish Cove."
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "En livlig kv\xE4ll i Jakarta! Ovanf\xF6r de lysande font\xE4nerna p\xE5 Merdeka-torget glittrade hela stadens silhuett varmt i den tropiska nattluften. Det \xE4r tur att renarna gillar bl\xE5st!"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Varma h\xE4lsningar l\xE4ngs den breda Musifloden i Palembang! Skimrande lyktor lyste upp traditionella tr\xE4b\xE5tar och de gamla vita f\xE4stningsmurarna vid vattenbrynet. Renarna kikade nyfiket p\xE5 krusningarna i vattnet!"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilket varmt och tropiskt stopp i Singapore! Renarna kunde inte sluta stirra p\xE5 de gigantiska tornen med ett skepp p\xE5 toppen och de lysande tr\xE4dformade tornen nere vid viken. Gl\xF6mde n\xE4stan att det \xE4r vinter hemma!"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "God helg fr\xE5n Kuala Lumpur! Vilken silhuett \u2013 de ikoniska tvillingtornen, utsiktstornet p\xE5 kullen och den slanka, skyh\xF6ga skyskrapan reser sig alla \xF6ver stadens gr\xF6na parker."
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee fr\xE5n Bangkok! Vi svepte \xF6ver den gl\xF6dande Chao Phraya-floden precis f\xF6rbi det gamla vita Phra Sumen-fortet medan lyktbelysta flodb\xE5tar skyndade fram nedanf\xF6r!"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Varm tropisk natt i Siem Reap! Vi fl\xF6g rakt \xF6ver de fem stentornen i Angkor Wat och s\xE5g dem speglas i den lugna vallgraven nedanf\xF6r. Vilken syn!"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "I hj\xE4rtat av Hanoi fanns det lyktor \xF6verallt! Vi sv\xE4ngde \xF6ver den r\xF6da tr\xE4bron The Huc Bridge p\xE5 Hoan Kiem-sj\xF6n innan vi susade \xF6ver de gula butikerna och tegeltaken i den gamla staden."
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE4lsningar fr\xE5n Kunming, den eviga v\xE5rens stad! Till och med i december k\xE4ndes det milt h\xE4r nere n\xE4r vi fl\xF6g \xF6ver de snidade taken p\xE5 Golden Horse och Jade Rooster Archways."
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xF6gt upp i det stj\xE4rnklara Himalaya ligger Lhasa! Potalapalatsets sluttande vita och r\xF6da v\xE4ggar reser sig \xF6ver det sn\xF6t\xE4ckta Potalatorget och de avl\xE4gsna bergstopparna."
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kylig vinternatt i \xDCr\xFCmqi! Fr\xE5n den sn\xF6t\xE4ckta klippan R\xF6da kullen lyste den gamla tegelpagoden varmt \xF6ver stadens glittrande ljus med de vita Tianshan-bergen bakom oss."
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salem fr\xE5n Astana! Den gyllene sf\xE4ren p\xE5 det vita Baiterektornet och det svepande t\xE4ltformade Khan Shatyr glittrar \xF6ver den frusna floden Isjim i natt."
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom fr\xE5n Samarkand! De turkosa mosaikkupolerna och de resliga kakelkl\xE4dda valvb\xE5garna p\xE5 Registantorget glittrade som juveler l\xE4ngs den gamla Sidenv\xE4gen. Till och med renarna stannade upp f\xF6r att ta in allt."
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom fr\xE5n Dusjanbe! Vi flyger f\xF6rbi Navruzpalatsets storslagna rotunda och den breda, r\xE4fflade turkosa kupolen som gl\xE4nser bredvid lusthusen vid sj\xF6n och de sn\xF6t\xE4ckta Gissarbergen."
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaste fr\xE5n v\xE4rldens tak! Vi fick flyga extra h\xF6gt f\xF6r att ta oss \xF6ver sn\xF6kl\xE4dda Mount Everest ovanf\xF6r de sm\xE5 gula expeditionst\xE4lten i basl\xE4gren."
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar fr\xE5n Kolkata! Den enorma Howrah-bron i st\xE5l lyste upp under oss n\xE4r vi korsade Hooghly-floden f\xF6rbi Prinsep Ghat och flodb\xE5tar i tr\xE4."
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar och salam fr\xE5n Dhaka! Vi vinkade till en upplyst hjul\xE5ngare p\xE5 floden Buriganga precis framf\xF6r Ahsan Manzil med sina rosa kupoler."
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee fr\xE5n Chiang Mai! Papperslyktor sv\xE4var upp mot bergen i norr medan sm\xE5 lotusljus flyter f\xF6rbi Tha Phae-porten i r\xF6tt tegel."
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mingalaba fr\xE5n Yangon! Jag s\xE5g den gyllene kungliga pr\xE5men Karaweik Hall ute p\xE5 Kandawgyisj\xF6n medan varma lyktor lyste upp tr\xE4promenaden nedanf\xF6r."
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Varma havsbrisar \xF6ver Maldiverna! Vi fl\xF6g \xF6ver hus med halmtak l\xE4ngs en tr\xE4brygga medan en dhonib\xE5t fl\xF6t nedanf\xF6r. Jag gl\xF6mde n\xE4stan att det \xE4r december."
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ayubowan fr\xE5n Galle! Den vita fyren p\xE5 Galle-fortets gamla stenmurar ledde v\xE5r sl\xE4de l\xE4ngs de varma terrakottataken vid kusten."
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaskar fr\xE5n varma Mumbai! Vi susade f\xF6rbi den stora stenb\xE5gen Gateway of India medan hamnb\xE5tar i tr\xE4 fl\xF6t \xF6ver bukten. Jag bytte n\xE4stan ut min tjocka r\xF6da rock mot en sommarskjorta!"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken fantastisk syn i Agra! Taj Mahals elfenbensvita marmorkupoler gl\xF6der mjukt under stj\xE4rnorna och speglar sig i det stilla vattnet nedanf\xF6r, som kantas av cypresser."
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kv\xE4llsh\xE4lsningar fr\xE5n New Delhi! Vi f\xF6ljde den tr\xE4dkantade Kartavya Path fr\xE5n India Gates stenb\xE5ge till Rashtrapati Bhavans stora kupol."
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Uppe i de kyliga bergen i Mussoorie! Mysiga stugor i sluttningen och en linbana l\xE5g precis nedanf\xF6r de sn\xF6iga Garhwal-Himalaya. P\xE5minner mig om v\xE5r by i norr!"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab fr\xE5n Karachi! Varma tr\xE4dg\xE5rdslyktor lyser upp Mohattapalatsets rosa och gula stenvalv och palmkantade g\xE5ngv\xE4gar i Clifton."
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab fr\xE5n Islamabad! Under de gr\xF6na Margallabergen st\xE5r Pakistanmonumentets blommande granitblad vid den lugna Rawalsj\xF6n."
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "F\xF6rbi ur\xE5ldriga dinosauriesp\xE5r och legendariska h\xE4stmarker till Ashgabat! Vi fl\xF6g \xF6ver boulevarder i vit marmor, gyllene font\xE4ner och ett stj\xE4rninramat pariserhjul vid Kopet Dag-bergen."
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gamarjoba fr\xE5n Tbilisi! De snidade tr\xE4balkongerna p\xE5 klipporna, svavelbadens tegelkupoler och den gl\xF6dande Fredsbron ser magiska ut intill floden Kura."
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bl\xE5sig natt vid Kaspiska havet i Baku! Vi svepte l\xE4ngs lyktupplysta Baku Boulevard f\xF6rbi det gamla Jungfrutornet i sten och de eldigt lysande Flame Towers ovanf\xF6r viken. H\xE5ll i hatten!"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Barev fr\xE5n Jerevan! Varm belysning lyste upp stadens ber\xF6mda terrasser och valv i rosa sten, medan det sn\xF6t\xE4ckta berget Ararat vakade \xF6ver oss p\xE5 den klara natthimlen."
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salam fr\xE5n Teheran! Nedanf\xF6r de sn\xF6t\xE4ckta Alborzbergen lyste Azaditornets svepande vita b\xE5ge, det h\xF6ga Miladtornet och Tabiatbron p\xE5 kullen upp den vintriga silhuetten."
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba fr\xE5n Kuwait City! Vi svepte f\xF6rbi de skimrande sf\xE4rerna i bl\xE5tt kakel p\xE5 Kuwait Towers och vinkade \xE5t en traditionell dhowb\xE5t i tr\xE4 som gled l\xE4ngs den palmkantade strandpromenaden!"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Fl\xE4ktande natt \xF6ver Doha! Traditionella dhowb\xE5tar i tr\xE4 gled f\xF6rbi de trappstegsformade kalkstensv\xE4ggarna p\xE5 museet vid vattnet medan West Bays lysande skyskrapor sken \xF6ver viken. Inte en sn\xF6flinga i sikte!"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Commen i le fr\xE5n Saint-Denis! Pastellf\xE4rgade kreolska verandor l\xE4ngs den palmkantade strandpromenaden Barachois badar i varmt ljus under La Montagnes branta vulkaniska klippor vid Indiska oceanen."
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hello fr\xE5n de subantarktiska Prins Edward\xF6arna! Varma och mysiga forskningsstugor i klarorange som \xE4r sammankopplade med tr\xE4broar st\xE5r under sn\xF6iga Mascarin Peak."
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salama fr\xE5n Taolagnaro! De resandes tr\xE4d med sina solfj\xE4derformade blad och en vit fyr p\xE5 en udde ramar in tr\xE4kanoter nedanf\xF6r det gr\xF6na berget Pic Saint Louis."
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Manahoana fr\xE5n Antananarivo! H\xF6gst upp p\xE5 \xE5sen tornar det fyrkantiga stenpalatset Rova upp sig \xF6ver de trappstegsformade tegelhusen p\xE5 sluttningen och jakarandatr\xE4den vid sj\xF6n Anosy."
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo fr\xE5n Zanzibar! Vi sveper \xF6ver dhow-b\xE5tarnas segel, f\xF6rbi de breda verandorna p\xE5 House of Wonders och stenstadens gamla fort i korallsten."
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo fr\xE5n Nairobi! Ute p\xE5 gr\xE4ssavannen i Nairobi nationalpark stannar tv\xE5 giraffer till under akaciatr\xE4den med det terrakottaf\xE4rgade KICC-tornet och stadssiluetten bakom dem."
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Klar \xF6kenhimmel \xF6ver Bagdad! Vi flyger \xF6ver de upplysta tegelvalven och det h\xF6ga klocktornet i Al-Qishla, med palmtr\xE4dg\xE5rdar och en ljus bro som korsar floden Tigris."
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "En sn\xF6ig natt l\xE4ngs Don i Rostov-na-Donu! Renarna tittade en extra g\xE5ng p\xE5 den vita, b\xE5tformade flodstationen precis bredvid den h\xF6ga Vorosjilovskijbron."
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet fr\xE5n sn\xF6iga Moskva! Gyllene ljusb\xE5gar ramade in de lysande pelarna p\xE5 Bolsjojteatern och vi kunde n\xE4stan h\xF6ra musiken till N\xF6tkn\xE4pparen i vinternatten."
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet fr\xE5n ett sn\xF6igt Sankt Petersburg! \xD6ver den frusna Gribojedovkanalen stod de fyra gyllene griparna p\xE5 Bankbron vakt bredvid den gula bankbyggnaden \u2013 till och med renarna beundrade deras vingar!"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hem ljuva polcirkel! Gr\xF6nt norrsken lyser \xF6ver den sn\xF6iga skogen i Lappland n\xE4r vi flyger \xF6ver de spetsiga timmertaken, varma timmerstugorna och lyktorna p\xE5 torget i Rovaniemi."
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Helsingfors s\xF6dra hamn gnistrade av julst\xE4mning! Salutorgets upplysta st\xE5nd och st\xE5tliga gran sken bredvid pariserhjulet och den gula finska isbrytaren som l\xE5g f\xF6rt\xF6jd i den isiga viken."
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken mysig vinterkv\xE4ll p\xE5 r\xE5dhustorget i Tartu! Det laxrosa r\xE5dhuset och dess klocktorn lyste varmt \xF6ver gamla stans julmarknadsst\xE5nd i tr\xE4 och den t\xE4nda julgranen."
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glad Ziemassv\u0113tku fr\xE5n Riga! R\xE5dhustorget ser ut som en julsaga i sn\xF6n med en t\xE4nd gran bredvid de upplysta trappstegsformade terrakottagavlarna p\xE5 Svarthuvudbr\xF6dernas hus."
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "D\xE4r floderna Nemunas och Neris m\xF6ts gl\xF6der Kaunas slotts runda r\xF6da tegeltorn och de sn\xF6t\xE4ckta gavlarna i gamla stan i den litauiska vinternatten."
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xF6gt \xF6ver den frusna floden Sozj lyser det gyllene nyklassicistiska Gomel-palatset och dess klocktorn klart \xF6ver de sn\xF6t\xE4ckta parkterrasserna och den v\xE4lvda flodbron i Homel!"
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vinterh\xE4lsningar fr\xE5n Odessa! Vi glider tyst \xF6ver Teatralna-torget och det sn\xF6t\xE4ckta operahusets v\xE4lvda b\xE5gar och gr\xF6na kopparkupol."
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salut fr\xE5n sn\xF6iga Cluj-Napoca! Jag drog upp halsduken n\xE4r vi fl\xF6g \xF6ver Cet\u0103\u021Buia-kullen. Nere p\xE5 Unirii-torget pekade den h\xF6ga spiran p\xE5 St. Michaels kyrka rakt upp mot v\xE5r sl\xE4de!"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "En m\xE4ktig vinternatt i Bukarest! Vi fl\xF6g runt kupolen och de h\xF6ga pelarna p\xE5 Athenaeum i dess sn\xF6t\xE4ckta tr\xE4dg\xE5rd innan vi fl\xF6g vidare l\xE4ngs Calea Victoriei."
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sn\xF6iga h\xE4lsningar fr\xE5n Sofia! Det stora berget Vitosha reste sig bakom staden n\xE4r fl\xF6g vi f\xF6rbi nationalteatern och font\xE4nen i stadstr\xE4dg\xE5rden."
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kalispera fr\xE5n Thessaloniki! Vi svepte l\xE4ngs strandpromenaden f\xF6rbi det gamla Vita tornet i sten och s\xE5g en tr\xE4b\xE5t som var smyckad med julljus ute p\xE5 viken. Jag \xE4lskar den grekiska traditionen!"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Merhaba fr\xE5n Istanbul, d\xE4r tv\xE5 kontinenter m\xF6ts! Vi sv\xE4vade \xF6ver Bosporen f\xF6rbi Galatatornets koniska stentopp, Jungfrutornet p\xE5 sin \xF6, en klassisk gr\xF6nvit f\xE4rja och den upplysta bron."
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ett mycket speciellt stopp f\xF6r mig i Demre, det antika Myra! Det \xE4r h\xE4rifr\xE5n som legenden om Nikolaus den heliges hemliga g\xE5vor kommer. Jag lyfte p\xE5 luvan mot den gamla stentornet och klippgravarna!"
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vintermagi strax utanf\xF6r Beirut! Vi sv\xE4var \xF6ver Libanons sn\xF6iga toppar och sveper \xF6ver Baalbek, d\xE4r sex h\xF6ga romerska pelare och Bacchustemplet reser sig h\xF6gt \xF6ver de sn\xF6t\xE4ckta hustaken nedanf\xF6r."
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba fr\xE5n Damaskus! Fr\xE5n en traditionell randig innerg\xE5rd i ablaq-m\xF6nster med en \xE5ttkantiga font\xE4n sprider sig doften av apelsiner medan ljusen fr\xE5n tusentals f\xF6nster lyser upp berget Qasioun i bakgrunden."
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "N\xE4r man tittar fr\xE5n den vita Montefiore-kvarnen \xF6ver dalen och de r\xF6da taken p\xE5 husen i Mishkenot Sha'ananim ser man de gamla gyllene kalkstensmurarna och de fyrkantiga tornen p\xE5 citadellet som lyser i natten."
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken syn l\xE4ngs Alexandrias \xF6stra hamn! De gyllene stenmurarna p\xE5 Qaitbay-citadellet lyste ute p\xE5 udden bakom guppande fiskeb\xE5tar i tr\xE4."
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vi h\xF6rde d\xE5net fr\xE5n Victoriafallen h\xF6gt uppe i skyn. En lysande m\xE5nb\xE5ge v\xE4lvde sig genom dimman i Mosi-oa-Tunya precis bredvid den upplysta Victoria Falls Bridge."
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawubona fr\xE5n Johannesburg! Gr\xF6na sommartr\xE4d kantade gatorna i centrum n\xE4r v\xE5r sl\xE4de gled \xF6ver Nelson Mandela-brons sneda kablar och den ljusa stadssilhuetten."
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Howzit fr\xE5n Kapstaden! Det platta Taffelberget reste sig under sommarstj\xE4rnorna bakom det r\xF6da viktorianska klocktornet, det upplysta pariserhjulet och b\xE5tarna i den livliga hamnen."
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Varm kustluft i Luanda! Fr\xE5n de vita murarna p\xE5 Fortaleza de S\xE3o Miguel s\xE5g vi den palmkantade Avenida Marginal som slingrar sig runt Luandabukten."
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u1EB8 k\xFA \u1ECDd\xFAn fr\xE5n Lagos! Julst\xE4mningen \xE4r p\xE5 topp n\xE4r sl\xE4den glider \xF6ver de gyllene kablarna p\xE5 Lekki-Ikoyi-bron som f\xF6rbinder Ikoyi och Lekki med Victoria\xF6ns upplysta silhuett."
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Aso Rocks enorma granitkupol tornar upp sig under stj\xE4rnorna n\xE4r vi flyger \xF6ver den eleganta vita H-formade Abuja City Gate och den lysande font\xE4nen i Millennium Park!"
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Asslema fr\xE5n Tunis! H\xF6gt upp i Sidi Bou Said blickar vita hus med klarbl\xE5 balkonger ut \xF6ver Tunisbukten. Jag \xE4lskar de d\xE4r bl\xE5 d\xF6rrarna!"
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mer\u0127ba fr\xE5n Gozo! Vi fl\xF6g \xF6ver de gl\xF6dande honungsgula murarna p\xE5 Cittadella uppe p\xE5 kullen och s\xE5g terrasserade f\xE4lt som sluttade ner mot Medelhavet."
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ciao fr\xE5n Palermo! Vi sv\xE4ngde runt de h\xF6ga klipporna vid Monte Pellegrino och vinkade \xE5t de guppande fiskeb\xE5tarna l\xE4ngs den palmkantade hamnen\u2014renarna \xE4lskade den ljumma sicilianska havsbrisen!"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jag kunde k\xE4nna doften av f\xE4rska citroner som kom fr\xE5n Sorrentos klippor! Nere i den lilla viken Marina Grande v\xE4lkomnades vi av pastellf\xE4rgade hus och fiskeb\xE5tar."
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Buon Natale fr\xE5n Rom! Vi gled fram alldeles \xF6ver gl\xF6dande stj\xE4rngirlanger och mysiga kullerstensgr\xE4nder, och de varma dofterna fr\xE5n trattoriorna nedanf\xF6r distraherade n\xE4stan hela sl\xE4den!"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "L\xE4ngs Splits palmkantade strandpromenad Riva speglades de antika vita kalkstensarkaderna i Diocletianus palats och hamnens tr\xE4b\xE5tar som guld i det stilla Adriatiska havet."
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gezuar Krishtlindjet fr\xE5n Tirana! Tiranas pyramid \xE4r kl\xE4dd i ljus bredvid lyktbelysta boulevarder och det sn\xF6t\xE4ckta Dajti-berget."
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sn\xF6iga h\xE4lsningar fr\xE5n Belgrad! Vi flyger f\xF6rbi det upplysta barockklocktornet och stenvallarna p\xE5 Kalemegdan-f\xE4stningen som blickar ut \xF6ver floden Sava och den gl\xF6dande spiran p\xE5 Ada-bron."
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vesele praznike fr\xE5n Ljubljana! Sn\xF6 pudrade de ber\xF6mda gr\xF6na drakarna p\xE5 Drakbron, precis intill varmt lysande lyktor och en gnistrande julgran i Gamla stan."
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Renarna \xE4lskade att flyga \xF6ver Bory-slottet i Sz\xE9kesfeh\xE9rv\xE1r! Dess romantiska stenarkader och torn med terrakottatak glittrade bland sn\xF6t\xE4ckta vintergr\xF6na v\xE4xter denna frostiga ungerska natt."
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vi sv\xE4vade fram \xF6ver Donau i Bratislava! De fyra h\xF6rntornen p\xE5 det vitkalkade Bratislava slott lyste p\xE5 den sn\xF6iga kullen precis intill den futuristiska pylonen p\xE5 UFO-bron."
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Prag gnistrade st\xE4mningsfullt. Gammaldags gyllene gatlyktor lyste upp sandstensvalven p\xE5 Karlsbron och det gotiska brotornet i gamla stan \xF6ver den isiga floden Moldau."
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Titta! \xC4nnu ett flygande tefat p\xE5 natthimlen! Katowices ikoniska lutande Spodek-arena lyste i guld, bl\xE5gr\xF6nt och violett bredvid de l\xE4tt sn\xF6t\xE4ckta torgen i kulturzonen."
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Stilla natt, sn\xF6ig natt i Salzburg! H\xF6gt \xF6ver de pastellf\xE4rgade fasaderna vid floden Salzach gl\xE4nser de vitkalkade murarna p\xE5 f\xE4stningen Hohensalzburg mot alptopparna."
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frisk schweizisk luft i Luzern! Med det sn\xF6t\xE4ckta berget Pilatus bakom oss fl\xF6g vi \xF6ver den upplysta Chapel Bridge i tr\xE4 och det \xE5ttkantiga vattentornet vid floden Reuss."
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mmm, doften av kryddiga pepparkakor fyllde den sn\xF6iga luften i N\xFCrnberg! Vi susade f\xF6rbi det kejserliga slottet rakt till de r\xF6d- och vitrandiga st\xE5nden p\xE5 Christkindlesmarkt. Vi stannade n\xE4stan f\xF6r ett mellanm\xE5l!"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frohe Weihnachten fr\xE5n Berlin! P\xE5 sn\xF6t\xE4ckta Pariser Platz lyste varma str\xE5lkastare upp de sex sandstenskolonnerna och det gr\xF6na Fyrspannet p\xE5 Brandenburger Tor intill lindarna med julbelysning."
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Moin fr\xE5n Hamburg vid Elbe! Elbphilharmonies v\xE5gformade glaskrona och Speicherstadts kanaler med sina lagerbyggnader i r\xF6tt tegel lyste upp den kalla vinternatten."
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glaedelig jul och \xE4kta vinterhygge i K\xF6penhamn! F\xE4rgglada gavelhus fr\xE5n 1600-talet och klassiska tr\xE4b\xE5tar l\xE4ngs Nyhavn i varm julbelysning."
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glider \xF6ver Stockholms isiga vatten! De tre gyllene kronorna som kr\xF6ner Stockholms stadshus r\xF6da tegeltorn lyser \xF6ver stenbron mot Gamla stans varma gavlar."
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sn\xF6ig natt i Trondheim! Vi sveper \xF6ver den r\xF6da tr\xE4b\xE5gen p\xE5 den gamla stadsbron och beundrar de f\xE4rgglada kajerna p\xE5 p\xE5lar i Bryggene l\xE4ngs Nid\xE4lven."
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vrolijk kerstfeest fr\xE5n Amsterdam! Cyklar stod uppradade p\xE5 den lampprydda tegelbron \xF6ver kanalen och smala hus med trappstegsgavlar och en lysande kanalb\xE5t glittrade under v\xE5r sl\xE4de."
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken mysig marknad i Antwerpen! Nere p\xE5 Grote Markt lyste tr\xE4st\xE5nd och en gigantisk gran upp torget under gillesstugorna och katedralens torn. Stannade n\xE4stan f\xF6r att \xE4ta v\xE5fflor!"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir fr\xE5n Paris! Vi susade \xF6ver Seines stenbroar, d\xF6k f\xF6rbi det h\xF6ga Eiffeltornet och k\xE4nde doften av varma bakverk stiga upp fr\xE5n hustaken. Ber\xE4tta inte f\xF6r nissarna att jag tjuvkikade!"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vilken sagolik dal i Luxemburg! Stenvalven i Casemates du Bock lyser h\xF6gt upp p\xE5 den sn\xF6t\xE4ckta klippan ovanf\xF6r husen med skiffertak i Grund l\xE4ngs floden Alzette."
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir fr\xE5n Monte Carlo! Vi gled \xF6ver det gamla palatset som ligger p\xE5 den stora klippan och r\xE4knade dussintals vita b\xE5tar som guppade i Port Hercule. Inte en istapp i sikte!"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xF6gt upp i de sn\xF6t\xE4ckta Pyren\xE9erna i Encamp! Renarna \xE4lskade den friska bergsluften n\xE4r vi passerade alpstugor i sten och skiffer och en gammal v\xE4lvd bro \xF6ver floden."
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bones Festes fr\xE5n Barcelona! Fr\xE5n den f\xE4rgglada mosaikterrassen i Park G\xFCell s\xE5g vi de h\xF6ga gyllene spirorna p\xE5 Sagrada Fam\xEDlia lysa ner mot havet. Vilken utsikt!"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nattligt underverk i Retiro-parken i Madrid! Det stora glaspalatset Palacio de Cristal s\xE5g ut som en gigantisk gyllene lykta som reflekterades i dammen under v\xE5r sl\xE4de."
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches fr\xE5n varma Sevilla! Vi fl\xF6g \xF6ver de breda tegelarkaderna och g\xE5ngbroarna i keramik p\xE5 Plaza de Espa\xF1a. Inte en sn\xF6flinga i sikte!"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Essaouira g\xF6r verkligen sk\xE4l f\xF6r smeknamnet Den bl\xE5siga staden i kv\xE4ll \u2013 det g\xE4ller att h\xE5lla tungan r\xE4tt i mun n\xE4r vi landar i vinden fr\xE5n Atlanten. Under v\xE5r sl\xE4de lyser den gyllene Sqala du Port bredvid rader av klarbl\xE5 fiskeb\xE5tar i tr\xE4."
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Under Saharas stj\xE4rnhimmel i Kiffa! Vi fl\xF6g \xF6ver m\xE5lade sandstensg\xE5rdar och dadelpalmer runt en lugn oas bredvid sanddynerna."
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En varm sahelisk natt i Koudougou! Hus i lera med innerg\xE5rdar dekorerade med geometriska burkinska m\xF6nster och ur\xE5ldriga baobabtr\xE4d med breda stammar lyser l\xE4ngs lyktbelysta r\xF6da leravenyer."
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Afehyia Pa fr\xE5n Accra! P\xE5 Black Star Square lyser Independence Archs svepande vita kurva starkt under gyllene str\xE5lkastare bredvid palmkantade avenyer och m\xE5lade fiskekanoter."
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "S\xF6t kakaodoft i den varma brisen \xF6ver Divo! Vi fl\xF6g f\xF6rbi terrakottaverandor med ljusslingor, kakaolundar och h\xF6ga palmer nedanf\xF6r de gr\xF6na kullarna."
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD6ver de gr\xF6na Bongbergen till Gbarnga! Vi s\xE5g en rund palava-paviljong med halmtak, tegelverandor och en v\xE4lvd bro \xF6ver floden Jor."
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Varm tropisk kv\xE4ll i Bo i Sierra Leone! Det pastellf\xE4rgade klocktornet och de upplysta butiksverandorna l\xE4ngs palmall\xE9n gav oss ett varmt v\xE4lkomnande."
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Uppe p\xE5 Guineas h\xF6gland Fouta Djallon i Lab\xE9! Vi fl\xF6g f\xF6rbi runda g\xE5rdar med halmtak upplysta av lyktor precis bredvid sandstensklippor och ett forsande vattenfall."
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vilken varm natt vid Atlanten i Dakar! De pastell- och terrakottaf\xE4rgade husen l\xE4ngs den b\xF6jda hamnen p\xE5 Gor\xE9e-\xF6n lyser bredvid f\xE4rgglada senegalesiska tr\xE4b\xE5tar p\xE5 det lugna havet."
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches fr\xE5n Santa Cruz de Tenerife! Vi susade f\xF6rbi det svepande, v\xE5gformade vita konserthuset och det gamla fortet i vulkansten med h\xF6ga berg som reser sig bakom palmerna!"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boa noite fr\xE5n Lissabon! De snidade kalkstensbalkongerna och vakttornen p\xE5 Bel\xE9mtornet skiner i ett varmt gyllene ljus p\xE5 stranden av Tajofloden, med 25 april-bron i bakgrunden."
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "God jul fr\xE5n Bilbao! L\xE4ngs floden Nervi\xF3n gled vi f\xF6rbi Teatro Arriagas upplysta praktfulla valv och de glittrande julbelysningarna i Gamla stan."
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bonsoir fr\xE5n Toulouse, den rosa staden! Byggnader i varmt rosa och de gamla stenvalven p\xE5 Pont Neuf lyste upp floden Garonnes str\xE4nder \xE5t oss."
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Som ett slott som rest sig ur stj\xE4rnorna! Mont Saint-Michels medeltida stenmurar och skiffertak reflekterades i den spegelblanka tidvattenviken i Normandie under v\xE5r sl\xE4de."
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Happy holidays fr\xE5n London! Till och med Dasher saktade ned f\xF6r att beundra Tower Bridge som lyste i bl\xE5tt och guld \xF6ver Themsen, strax intill Towerns gamla stenmurar."
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nadolig Llawen fr\xE5n Wales! L\xE4ngst ut i Swansea Bay lyser den vitkalkade \xE5ttkantiga Mumbles-fyren och sl\xE4den f\xF6ljer den viktorianska piren mot den slingrande strandpromenaden."
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Liverpools hamnomr\xE5de lyser upp floden Mersey! Kolonnerna i r\xF6tt tegel i Royal Albert Dock och de storslagna stenfasaderna i Pier Head reflekteras i vattnet."
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En kylig skotsk natt i Edinburgh! H\xF6gt uppe p\xE5 den vulkaniska klippan Castle Rock vakar Edinburgh Castles stenmurar \xF6ver de upplysta tr\xE4den i Princes Street Gardens."
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Salt havsskum \xF6ver Douglas Bay p\xE5 Isle of Man! Vi susade f\xF6rbi det gamla stentornet Tower of Refuge p\xE5 Conister Rock mot den f\xE4rgglada, gl\xF6dande strandpromenaden."
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Happy holidays fr\xE5n Dublin! Tre gammaldags lyktor prydde den vita gjutj\xE4rnsb\xE5gen p\xE5 Ha'penny Bridge, som f\xF6rbinder de historiska gatorna i Temple Bar direkt \xF6ver floden Liffey."
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "God helg fr\xE5n Belfast! Nere p\xE5 de historiska stapelb\xE4ddarna vid Belfast Lough skimrade de kantiga, silverf\xE4rgade st\xE4varna l\xE4ngs vattnet i varmt guld och vinterbl\xE5tt."
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xE4ra Shannons mynning i Irland! Vi cirkulerar runt de fyra stentornen p\xE5 Bunratty Castle och de vitkalkade stugorna med halmtak vid den v\xE4lvda flodbron."
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ileg j\xF3l fr\xE5n sn\xF6iga Akureyri! Gr\xF6nt norrsken dansade \xF6ver fjorden medan stadens ber\xF6mda lysande r\xF6da hj\xE4rt-trafikljus sa \xE5t oss att sakta ner och njuta av utsikten!"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD6ver S\xE3o Filipe p\xE5 \xF6n Fogo! Varma ljus v\xE4lkomnar oss \xF6ver de pastellf\xE4rgade husen p\xE5 klipptoppen ovanf\xF6r havets v\xE5gor, med den stora vulkanen Pico do Fogo som reser sig bakom staden."
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "L\xE4ngre s\xF6derut, i subantarktiska Sydgeorgien, lyser de r\xF6da taken p\xE5 polarstationen i Grytviken och lamporna p\xE5 ett forskningsfartyg i King Edward Cove under de glaci\xE4rt\xE4ckta bergstopparna."
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "I utkanten av Patagonien i Punta Arenas! F\xE4rgglada hus med pl\xE5ttak ligger p\xE5 sluttningen ned mot de v\xE4derbitna tr\xE4p\xE5larna p\xE5 den gamla Loreto-piren i Magellans sund."
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad fr\xE5n Buenos Aires! Vi svepte \xF6ver den lysande turkosa kupolen p\xE5 Nationalkongressen medan sommarfyrverkerier och lila jakarandor lyste upp Plaza del Congreso!"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En varm sommarbris fr\xE5n R\xEDo de la Plata i Montevideo! Vi f\xF6ljde de gr\xF6na gr\xE4smattorna p\xE5 Rambla \xE4nda ut till fyren Punta Brava p\xE5 den klippiga udden."
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cordobas Parque Sarmiento lyste starkt i kv\xE4ll! Faro del Bicentenario tornade upp sig som en gigantisk glittrande julgran bredvid jakarandatr\xE4d, den vita b\xE5gbron och den lugna lagunen."
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "I S\xE3o Paulo vet de hur man lyser upp en sommarnatt! Den ikoniska X-formade pylonen och korsande k\xF6rbanor p\xE5 Estaiada-bron glittrade i julf\xE4rger \xF6ver Pinheirosfloden."
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi fl\xF6g \xF6ver den fantastiska staden Rio de Janeiro. Upplysta linbanevagnar gled upp till Sockertoppen medan vita segelb\xE5tar och palmkantade Botafogobukten glittrade under stj\xE4rnorna."
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoy fr\xE5n kusten i Georgetown! Den r\xF6d- och vitrandiga fyren och de vita verandorna l\xE4ngs Atlantens strandvall gjorde det l\xE4tt att hitta v\xE4gen."
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi svepte f\xF6rbi stenb\xE5garna i Kingstown! Vi vinkade upp mot gamla Fort Charlotte medan segelb\xE5tar l\xE5g i Saint Vincents lugna vik nedanf\xF6r."
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "God jul och gott nytt \xE5r fr\xE5n Saint Lucia! Vi flyger f\xF6rbi f\xE4rgglada stugor med verandor l\xE4ngs den palmkantade viken, med Pitonernas enorma tvillingtoppar som reser sig ur havet."
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Felices fiestas fr\xE5n gamla San Juan! Jag \xE4lskar den h\xE4r varma brisen. Vi fl\xF6g rakt nedf\xF6r Calle de la Fortaleza f\xF6rbi alla f\xE4rgglada balkonger och en gigantisk julgran."
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tillbaka i riktig arktisk sn\xF6 \xF6ver Nuuk! Gr\xF6nt norrsken dansade ovanf\xF6r n\xE4r vi passerade de f\xE4rgglada husen i Colonial Harbour, flytande isberg och sn\xF6t\xE4ckta Sermitsiaq."
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Frostigt v\xE4lkomnande i Grand Falls-Windsor i Newfoundland! Vi susade \xF6ver sn\xF6t\xE4ckta granskogar och den upplysta bron \xF6ver de isiga, forsande vattenfallen i Exploits River."
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kl\xE4 dig varmt \xF6ver Labrador City! Vi f\xF6ljde lyktbelysta skidsp\xE5r l\xE4ngs den frusna Little Wabush Lake under gr\xF6nt norrsken och sn\xF6tunga granar."
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi fl\xF6g precis \xF6ver sn\xF6t\xE4ckta Victoria Row i Charlottetown. Butiksfasader i tegel, den upplysta valvg\xE5ngen och en f\xE4rggrann julgran fick den h\xE4r lilla \xF6n att k\xE4nnas s\xE5 v\xE4lkomnande."
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ohoj och god jul fr\xE5n Dartmouth! De f\xE4rgglada fiskebodarna l\xE4ngs Fisherman's Cove gl\xF6dde \xF6ver den isiga hamnen medan en liten ljussmyckad fiskeb\xE5t guppade vid kajen!"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Musik i den sn\xF6iga luften \xF6ver King's Square i Saint John! Vi gick runt den tv\xE5 v\xE5ningar h\xF6ga musikpaviljongen med en liten trumpet i m\xE4ssing p\xE5 toppen, inkl\xE4md mellan vintertr\xE4d, gr\xF6na parkb\xE4nkar och varmt lysande lyktstolpar."
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad fr\xE5n Caracas! Nedanf\xF6r Cerro El \xC1vila st\xE5r den ljussmyckade promenaden p\xE5 Plaza Altamira redo f\xF6r julens rullskridsko\xE5kning\u2014renarna provade n\xE4stan rullskridskorna vid b\xE4nkarna!"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mitt i hj\xE4rtat av Amazonas i Manaus! Den korallrosa Teatro Amazonas och dess gr\xF6n- och guldm\xF6nstrade kupol lyste \xF6ver torgstenar med v\xE5gmosaik och enorma j\xE4tten\xE4ckrosor."
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boas Festas fr\xE5n Mato Grosso n\xE4ra Cuiab\xE1! R\xF6da sandstensklippor ramar in det h\xF6ga vita vattenfallet V\xE9u de Noiva, och till och med renarna lutade sig fram f\xF6r att titta!"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xF6gt upp i de peruanska Anderna \xF6ver Machu Picchu! Inkafolkets gamla stenterrasser och den branta gr\xF6na toppen av Huayna Picchu s\xE5g magiska ut under bergens stj\xE4rnklara himmel."
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Havsbris l\xE4ngs de h\xF6ga gr\xF6na klipporna i Miraflores i Lima! Vi fl\xF6g f\xF6rbi de ljusa mosaikv\xE4ggarna i Parque del Amor och den randiga fyren ovanf\xF6r v\xE5gorna."
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Varm helgst\xE4mning i Guayaquil! L\xE4ngs den livliga strandpromenaden Malec\xF3n glittrade det j\xE4ttestora upplysta pariserhjulet precis bredvid de f\xE4rgglada husen som kl\xE4ttrar uppf\xF6r Cerro Santa Ana!"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xF6gt upp i Anderna ovanf\xF6r Bogot\xE1! Vi gled \xF6ver La Candelarias f\xE4rgglada balkonger och glittrande belysning medan linbanan Monserrate \xE5kte upp till den upplysta toppen."
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tittar p\xE5 ett fartyg som passerar genom Panamakanalen vid Coco Solo! De enorma slussarna kantas av starka gyllene lampor med den eleganta Atlantbron som str\xE4cker sig \xF6ver kanalen i bakgrunden."
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tropiskt stopp n\xE4ra Montego Bay! Vi svepte \xF6ver kalkstenstrapporna i Dunn's River Falls som rinner rakt ner i en lugn, m\xE5nbelyst vik."
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi fl\xF6g \xF6ver Zona Colonial i Santo Domingo! Vi passerade de gamla kalkstensvalven i Alc\xE1zar de Col\xF3n ovanf\xF6r palmtorget och den upplysta bron \xF6ver floden Ozama."
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Stora leenden \xF6ver Lake Eola i Orlando! Vi fl\xF6g f\xF6rbi den f\xE4rgglada font\xE4nen, en gigantisk julgran vid sj\xF6n och vita svanb\xE5tar med sm\xE5 r\xF6da luvor precis som min."
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nu fattar jag varf\xF6r folk kallar Atlanta f\xF6r Staden i en skog! Tur att mina renar \xE4r proffs p\xE5 att v\xE4ja f\xF6r tr\xE4dtoppar \u2013 vi susade \xF6ver Piedmont Park och stannade n\xE4stan vid den mysiga paviljongen p\xE5 bron f\xF6r en kakaopaus!"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En ljummen kv\xE4ll i Charleston! De pastellf\xE4rgade georgianska radhusen p\xE5 Rainbow Row skiner bakom n\xE5lpalmer och gammaldags gatlyktor l\xE4ngs den historiska kullerstensgatan."
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Renarna \xE4lskade Pullen Park i Raleigh! Det finns ett litet jult\xE5g d\xE4r nere och de ville \xE5ka karusell. Kanske n\xE4sta \xE5r, mina renar!"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD6ver kullarna och in i Charleston i West Virginia! Den gyllene kupolen p\xE5 State Capitol \xE4r s\xE5 ljus att jag s\xE5g den p\xE5 flera kilometers avst\xE5nd. Alla julstrumpor h\xE4r \xE4r fyllda!"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE4lsningar fr\xE5n Newport News! N\xE5gon har satt stora julkransar med r\xF6da rosetter p\xE5 stenlejonen p\xE5 Lions Bridge. Jag fick mig ett gott skratt. \xD6nskar att du kunde se dem!"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Schhh, s\xE5 tyst det \xE4r \xF6ver Tidal Basin i Washington, D.C. i natt! Jag saktade ner sl\xE4den f\xF6rbi Jefferson Memorial s\xE5 att renarna kunde kika p\xE5 sina spegelbilder vid de glittrande k\xF6rsb\xE4rstr\xE4den."
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ohoj fr\xE5n Inner Harbor i Baltimore! Vi fl\xF6g f\xF6rbi ett h\xF6gt gammalt segelfartyg kl\xE4tt i festliga ljus och akvariet med sin lysande glaspyramid vid vattnet. Jag h\xF6ll bj\xE4llrorna tysta s\xE5 bl\xE5krabborna fick sova!"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vilken storslagen syn i Wilmington! Sex stora, lysande julgranar stod p\xE5 rad mellan marmorpelarna i den historiska kolonnaden. Jag tror att tomtenissarna skulle \xE4lska att dekorera v\xE5r f\xF6rstubro likadant!"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Man kan faktiskt k\xE4nna doften av choklad i luften h\xE4r i Hershey! Vi passerade ett litet jult\xE5g som slingrade sig genom skogen, och nu \xE4r jag definitivt redo f\xF6r mj\xF6lk och kakor."
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Det bl\xE5ste friskt vid sn\xF6t\xE4ckta Jersey Shore i Asbury Park. Klassiska lyktstolpar lyste upp tr\xE4promenaden som leder till Convention Hall-arkaden med koppartak ovanf\xF6r Atlantens v\xE5gor."
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hej fr\xE5n New York City! Jag lyfte p\xE5 luvan mot Frihetsgudinnans gl\xF6dande fackla i hamnen medan hela Manhattans silhuett lyste i r\xF6tt och gr\xF6nt framf\xF6r oss. En hektisk natt i New York!"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nysn\xF6 t\xE4cker Hartford! Jag vinkade till Mark Twains gamla hus n\xE4r vi fl\xF6g f\xF6rbi. Visste du att han en g\xE5ng skrev ett brev och l\xE5tsades vara jag? Han gjorde ett ganska bra jobb!"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xE5gor slog mot Newports sn\xF6iga Cliff Walk i Rhode Island. H\xF6gt uppe p\xE5 klippan vid havet lyste de eleganta kalkstensvalven p\xE5 st\xE5tliga The Breakers med ett varmt gyllene sken."
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vilken mysig sn\xF6ig natt i Boston! Jag kunde se State Houses blanka guldkupol p\xE5 mils avst\xE5nd, och den stora julgranen d\xE4r utanf\xF6r gav sl\xE4den det varmaste v\xE4lkomnandet p\xE5 Beacon Hill."
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sn\xF6iga h\xE4lsningar fr\xE5n Manchester i New Hampshire! V\xE5r sl\xE4de gled l\xE4ngs den isiga Merrimack River f\xF6rbi det gl\xF6dande Amoskeag Millyard i r\xF6tt tegel, vintertr\xE4d med ljusslingor och de gr\xF6nkr\xF6nta tornen i centrum."
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ren vintermagi i n\xE4rheten av Burlington i Vermont. En klassisk r\xF6d \xF6vert\xE4ckt tr\xE4bro som lystes upp av lyktor \xF6ver en frusen \xE5 vid de sn\xF6iga Green Mountains."
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ohoj fr\xE5n sn\xF6t\xE4ckta Old Port i Portland, Maine! Nere p\xE5 kullerstenskajen har de staplat riktiga hummertinor med f\xE4rgglada bojar och tindrande ljus till en gigantisk festgran \u2013 toppad med en lysande r\xF6d hummer!"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Happy holidays fr\xE5n sn\xF6iga Quebec! De st\xE5tliga gr\xF6na koppartornen i Old Quebec och den upplysta k\xE4lkbacken i tr\xE4 p\xE5 Dufferin Terrace syntes h\xF6gt ovanf\xF6r den ist\xE4ckta Saint Lawrencefloden."
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Joyeux No\xEBl fr\xE5n Montr\xE9al! Ute i Parc Jean-Drapeau lyste Biosph\xE8res gigantiska st\xE5lsf\xE4r i smaragd och guld intill en skridskodamm och Jacques Cartier-bron."
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Happy holidays fr\xE5n Kanadas huvudstad! Fredstornet och de gr\xF6na koppartaken p\xE5 Parliament Hill lyser h\xF6gt \xF6ver den frusna Ottawafloden. Dags att \xE4ta ett varmt bakverk innan vi flyger vidare!"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tillbaka i Arktis \xF6ver Iqaluit! En inuksuk i sten stod p\xE5 vakt under gr\xF6na strimmor av norrsken ovanf\xF6r f\xE4rgglada hus och havsisen i Frobisher Bay."
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En frostig natt d\xE4r Ontariosj\xF6n m\xF6ter Saint Lawrencefloden i Kingston. De runda kalkstensv\xE4ggarna p\xE5 det historiska Murney Tower lyste p\xE5 den sn\xF6t\xE4ckta kullen vid den isiga sj\xF6stranden."
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kylig natt \xF6ver Toronto! Vi f\xF6ljde det h\xF6ga n\xE5ltornet och den lysande bl\xE5 arenakupolen precis intill Ontariosj\xF6n. Sn\xF6n t\xE4cker strandlinjen och den isiga viken \u2013 helt i min smak!"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "D\xE4r Lake Superior m\xF6ter Lake Huron vid Sault Ste. Marie! Den historiska kanalbyggnaden i r\xF6d sandsten och de upplysta st\xE5lb\xE5garna p\xE5 International Bridge skiner \xF6ver den isiga floden."
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hej fr\xE5n Detroit! Julgranen i Campus Martius Park \xE4r enorm och isbanan s\xE5g s\xE5 rolig ut att jag n\xE4stan bytte mina k\xE4ngor mot skridskor. \xC5ter till leveranserna!"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vilket festligt vinterv\xE4lkomnande i Sandusky, Ohio! En enorm, gnistrande vintergran och mysiga marknadsst\xE5nd med r\xF6da tak lyste upp det sn\xF6t\xE4ckta torget i centrum, precis vid Eriesj\xF6ns pir!"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vilket str\xE5lande julv\xE4lkomnande i Columbus! Art d\xE9co-tornet LeVeque och b\xE5garna p\xE5 Broad Street Bridge gl\xF6dde i r\xF6tt och gr\xF6nt \xF6ver Sciotofloden, medan upplysta tr\xE4d glittrade l\xE4ngs sn\xF6iga Scioto Mile!"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho fr\xE5n sn\xF6iga Indianapolis! De har kl\xE4tt hela monumentet i centrum med j\xE4ttelika ljusslingor och f\xF6rvandlat det till en gigantisk julgran\u2014vi s\xE5g Monument Circle p\xE5 l\xE5ngt h\xE5ll!"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho fr\xE5n min alldeles egna stad, Santa Claus i Indiana! Renarna insisterar alltid p\xE5 ett extra varv \xF6ver det festliga sagoslottet i staden. Det kan jag verkligen inte klandra dem f\xF6r!"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tut-tut fr\xE5n Louisville! Jag vinkade glatt till hjul\xE5ngaren Belle of Louisville nedanf\xF6r oss, och renarna dansade n\xE4stan i luften n\xE4r Big Four Bridge lyste upp i r\xF6tt och gr\xF6nt!"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En harmonisk kv\xE4ll \xF6ver Centennial Park i Nashville! Parthenons klassiska gyllene pelare reflekteras i den stilla Wataugasj\xF6n bredvid parktr\xE4d med ljusslingor."
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Du \xE4r framme i St. Louis! Renarna b\xF6nade och bad om att f\xE5 flyga rakt igenom Gateway Arch, s\xE5 vi gjorde en snabb loop runt den. Oroa dig inte, jag h\xF6ll i hatten!"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "God kv\xE4ll fr\xE5n Montgomery! Vi f\xF6ljde Alabamafloden f\xF6rbi den lysande hjul\xE5ngaren, den vita amfiteatern och Union Station. Sk\xF6nt att tina upp sk\xE4gget lite!"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pura vida fr\xE5n San Jos\xE9 i Costa Rica! Varmt ljus lyste \xF6ver de rutiga plattorna och stenfont\xE4nen p\xE5 Plaza de la Cultura framf\xF6r den upplysta nationalteatern."
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ett lugnt stopp p\xE5 \xF6n Fernandina i Gal\xE1pagos! J\xE4ttesk\xF6ldpaddor och havsleguaner vilade p\xE5 lavastenarna nedanf\xF6r vulkanen La Cumbre. Jag d\xE4mpade sl\xE4dens bj\xE4llror."
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Jazz och julst\xE4mning sprider sig fr\xE5n de franska kvarteren i New Orleans! Spetsliknande balkonger i smidesj\xE4rn med h\xE4ngande ormbunkar och gaslampor skiner medan en gammaldags sp\xE5rvagn k\xF6r f\xF6rbi."
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Varm decembernatt i Jackson i Mississippi! Kungs\xF6rnen p\xE5 den gr\xF6n- och guldf\xE4rgade Capitol-kupolen lyste klart bredvid stadens gl\xF6dande r\xF6da julklocktorn. Alla julstrumpor \xE4r fyllda!"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi s\xE5g Fayetteville p\xE5 flera kilometers h\xE5ll! Lights of the Ozarks t\xE4cker hela stadens torg. Det var s\xE5 ljust d\xE4r nere att jag knappt beh\xF6vde titta p\xE5 kartan!"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En \xF6 mitt i Cedar Rapids! Vi korsade de tv\xE5 broarna \xF6ver den isiga floden f\xF6r att n\xE5 Mays Island. Bj\xE4llerklangen l\xE4t underbart i den kalla luften."
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, de sk\xE4mtar inte n\xE4r de kallar den Bl\xE5siga staden! Vi susade l\xE5gt \xF6ver den isiga Chicagoflodens broar medan jag h\xF6ll i luvan med b\xE5da h\xE4nderna. Tur att renarna inte har n\xE5got emot lite vind!"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho fr\xE5n sn\xF6iga Milwaukee! Det historiska stadshusets h\xF6ga klocktorn slog precis n\xE4r vi susade \xF6ver de sn\xF6t\xE4ckta hustaken i centrum\u2014tur att jag ligger helt i fas med schemat i natt!"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kl\xE4 dig varmt, det \xE4r iskallt h\xE4r i Minneapolis! Vi korsade den isiga Mississippifloden precis \xF6ver Stone Arch Bridge. Min n\xE4sa \xE4r n\xE4stan lika r\xF6d som min rock i kv\xE4ll!"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, det \xE4r kallt i Winnipeg! Varma lyktor kantar den frusna flodens skridskobana vid The Forks precis under Esplanade Riels h\xF6ga vita torn. Jag \xE4r glad att jag packade mina varmaste vantar!"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Burr! Det \xE4r frostigt i Fargo i kv\xE4ll. Vi gled rakt \xF6ver det r\xF6da tornet p\xE5 Old Main och de sn\xF6t\xE4ckta barrtr\xE4den nedanf\xF6r. Det \xE4r tur att renarna gillar kyla!"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Burr! Mitt sk\xE4gg fr\xF6s n\xE4stan till is av dimman vid Falls Park i Sioux Falls. De isiga vattenfallen \xE4r upplysta i gr\xF6nt och guld vid den gamla stenkvarnen. Vad sk\xF6nt att vi flyger!"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi \xE4r klara med v\xE5ra stopp i Lincoln, Nebraska! Vi vinkade till den gyllene Capitol-kupolen och tittade p\xE5 det gamla \xE5ngt\xE5get och den r\xF6da godsvagnen som stod parkerad p\xE5 Haymarket, allt t\xE4ckt av ljus."
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho fr\xE5n sn\xF6iga Lawrence! Klocktornet i centrum gl\xF6dde som ett vinterslott mittemot den glittrande gyllene ljustunneln och de f\xE4rgglada jultr\xE4den i South Park!"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE4lsningar fr\xE5n Tulsa! De h\xF6ga art d\xE9co-tornen \xE4r upplysta i gr\xF6nt och guld i kv\xE4ll, och det st\xE5r en stor julgran p\xE5 torget nedanf\xF6r."
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Howdy fr\xE5n Dallas! Allt \xE4r verkligen stort i Texas\u2014Reunion Towers lysande klot och den neonupplysta silhuetten str\xE5lade precis ovanf\xF6r de gyllene ljusslingorna i tr\xE4dtopparna n\xE4r vi susade fram \xF6ver stan!"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad fr\xE5n Monterrey! Varma lampor kantar den slingrande Paseo Santa Lucia-kanalen f\xF6rbi den historiska masugnen i Parque Fundidora under Cerro de la Silla."
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Glada mariachil\xE5tar sv\xE4var upp fr\xE5n Guadalajara! De ockraf\xE4rgade valven i Hospicio Caba\xF1as och ett lusthus i gjutj\xE4rn skiner bredvid rader av bl\xE5 agave."
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad fr\xE5n Mexico City! Palatset f\xF6r de sk\xF6na konsterna med sin vita marmor och kupol kl\xE4dd i ringblomme- och smaragdf\xE4rgade plattor skiner bredvid julstj\xE4rnor och lyktor i Alameda Central."
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "L\xE5ngt ute i s\xF6dra Stilla havet p\xE5 Rapa Nui! Jag lyfte p\xE5 hatten f\xF6r fem gamla uthuggna moai-stenstatyer som stod tysta p\xE5 sin plattform vid kusten under stj\xE4rnorna."
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches d\xE4r Stilla havet m\xF6ter Californiaviken! I Cabo San Lucas leder den gyllene sandstranden Lover's Beach ut till El Arco och krusb\xE4rspelarkaktusarna p\xE5 klipporna."
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Titta p\xE5 Star on the Mountain som skiner \xF6ver El Paso! Varma papperslyktor lyser upp de lerputsade v\xE4ggarna i \xF6knen under Franklin Mountains karga bergskam."
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC4r vi de enda som flyger \xF6ver Roswell i natt? Vi lyfte p\xE5 hatten f\xF6r de gr\xF6ngl\xF6dande utomjordingarna p\xE5 gatlyktorna och ett f\xF6nster med en neonplanet l\xE4ngs Main Street\u2014till och med renarna blinkade glatt \xE5t dem!"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En kylig natt i Klippiga bergen \xF6ver Colorado Springs! De sn\xF6t\xE4ckta r\xF6da sandstensklipporna i Garden of the Gods gl\xE4nser varmt framf\xF6r majest\xE4tiska Pikes Peak."
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "God helg fr\xE5n sn\xF6iga Boulder! Fr\xE5n Chautauqua Park fick vi syn p\xE5 den j\xE4ttestora lysande stj\xE4rnan p\xE5 Flagstaff Mountain precis intill Flatirons\u2014vilken fyr f\xF6r sl\xE4den!"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xF6gt upp i den kalla Wyoming-natten \xF6ver Laramie! Julbelysningen glittrade l\xE4ngs den historiska t\xE5gdep\xE5n i tegel och det gamla sn\xF6t\xE5get, med de sn\xF6t\xE4ckta granitblocken i Vedauwoo som reser sig p\xE5 sl\xE4tterna."
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kylig vinternatt \xF6ver Calgary! Vi f\xF6ljer Bow River f\xF6rbi den v\xE4lvda r\xF6da Peace Bridge, med den ljusa stadssilhuetten som lyser upp de sn\xF6t\xE4ckta flodb\xE4ddarna."
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sn\xF6ig floddal i Edmonton i kv\xE4ll! Vi svepte f\xF6rbi Muttart Conservatorys fyra glaspyramider som lyste i guld, gr\xF6nt och r\xF6tt framf\xF6r tornen i stadsk\xE4rnan."
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Frostiga h\xE4lsningar fr\xE5n Saskatoon, broarnas stad! Vi fl\xF6g runt det slottsliknande hotellet med den gr\xF6na kopparspiran vid flodstranden och korsade den v\xE4lvda Broadway Bridge \xF6ver den isiga floden."
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "L\xE5ngt uppe i norr vid Echo Bay vid Great Bear Lake! Karga sn\xF6iga klippor, granbevuxna \xF6ar och vidstr\xE4ckt bl\xE5 sj\xF6is str\xE4ckte sig nedanf\xF6r medan norrskenet dansade ovanf\xF6r."
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "En stilla natt i Yukon \xF6ver historiska Forty Mile! Vi fl\xF6g f\xF6rsiktigt f\xF6rbi sn\xF6t\xE4ckta timmerbyggnader i Klondike d\xE4r de frusna floderna Fortymile och Yukon m\xF6ts under stj\xE4rnorna."
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Renarna stannade n\xE4stan i Missoula! De fick syn p\xE5 den lysande karusellen nere vid Clark Fork River och ville \xE5ka n\xE5gra varv. Jag lovade dem extra mor\xF6tter i st\xE4llet."
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Stannade till i Boise i kv\xE4ll! Den gamla t\xE5gdep\xE5n fr\xE5n 1925 ser underbar ut ovanf\xF6r den frusna dammen i Platt Gardens, med sn\xF6t\xE4ckta kullar bakom. Alla skorstenar h\xE4r \xE4r sotade!"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Howdy fr\xE5n Elko i Nevada! H\xE4r ute under de sn\xF6t\xE4ckta Ruby Mountains \xE4r himlen full av stj\xE4rnor. Den storslagna domstolsbyggnaden i sten och julgranen lyste upp vinternatten."
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nysn\xF6 \xF6ver hela bergen i Salt Lake City! Vi fl\xF6g \xF6ver skidbackarna och en stilla sittlift, och renarna ville n\xE4stan byta ut sina hovar mot skidor!"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Varma \xF6kenh\xE4lsningar fr\xE5n Phoenix! Bara i Arizona staplar man tusen glittrande vita markl\xF6pare till en gigantisk julgran under palmerna\u2014till och med renarna kunde inte sluta fnissa!"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Stj\xE4rnsk\xE5dning \xF6ver Sonora\xF6knen i Tucson! Enorma saguarokaktusar med m\xE5nga armar v\xE4xer p\xE5 de steniga sluttningarna nedanf\xF6r de gl\xF6dande vita teleskopkupolerna p\xE5 \xE5sen."
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Inga sn\xF6k\xE4ngor beh\xF6vs i San Diego! Jag lossade p\xE5 halsduken n\xE4r vi fl\xF6g \xF6ver Balboa Park. Alla r\xF6da, gr\xF6na och gyllene lampor p\xE5 Botanical Building reflekteras i Lily Pond."
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hej fr\xE5n Los Angeles! Jag vinkade till det stora observatoriet med gr\xF6n kupol uppe i de palmkl\xE4dda kullarna. Hoppas ingen s\xE5g v\xE5r sl\xE4de genom ett teleskop! Stadens ljus forts\xE4tter i o\xE4ndlighet d\xE4r nere."
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vilket bl\xE4ndande v\xE4lkomnande i Las Vegas! Den lysande retro-neonskylten gnistrade under \xF6kenstj\xE4rnorna och ljusslingekl\xE4dda palmer \u2013 till och med renarna ville ta en snabb bild!"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vilken fantastisk utsikt \xF6ver Yosemite Valley! M\xE5nupplysta El Capitan, sn\xF6t\xE4ckta Half Dome och silvriga Bridalveil Fall tornar upp sig \xF6ver stugan och Merced-floden."
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ingen dimma i San Francisco i natt \u2013 vilken tur! Renarna \xE4lskade att dyka rakt \xF6ver Golden Gate-bron, och den ljusa fyren p\xE5 Alcatraz var ett toppenbra riktm\xE4rke mot Coit Tower!"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "God jul fr\xE5n Redding! Renarna bromsade n\xE4stan mitt i luften f\xF6r att titta p\xE5 ett litet jult\xE5g som slingrade sig genom de glittrande ljusen l\xE4ngs floden nedanf\xF6r sn\xF6t\xE4ckta Mount Shasta!"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Enligt tidsschemat \xF6ver Eugene i Oregon! Den gamla t\xE5gdep\xE5n i r\xF6tt tegel lyste l\xE4ngs de regnv\xE5ta sp\xE5ren med kransar vid d\xF6rrarna och en glittrande gran p\xE5 torget."
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "God helg fr\xE5n Portland, Oregon! Varje sagolikt Tudor-hus l\xE4ngs Peacock Lane lyste upp den regnv\xE5ta gatan under de h\xF6ga granarna\u2014det k\xE4ndes som att flyga \xF6ver en landningsbana av polkagrisar!"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Jag var tvungen att sakta ned sl\xE4den \xF6ver Tacoma! Fr\xE5n Foss Waterway ramar Murray Morgan Bridge in Mount Rainier i fj\xE4rran. Vilken utsikt!"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "S\xF6mnl\xF6st och gnistrande i Seattle! Det lysande tornet med sitt tefat p\xE5 toppen, de eleganta vita b\xE5garna och en gr\xF6nvit f\xE4rja sken \xF6ver Elliott Bay."
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Happy holidays fr\xE5n Vancouvers kust! Vi jublade n\xE4r vi s\xE5g de fem seglen p\xE5 Canada Place som lyste i julens r\xF6da och gr\xF6na f\xE4rger under de sn\xF6iga bergstopparna p\xE5 andra sidan Burrard Inlet."
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "D\xE4r Nechako m\xF6ter Fraser River i Prince George! Vi korsade den upplysta Fort George Railway Bridge ovanf\xF6r sn\xF6t\xE4ckta granar med gr\xF6nt norrsken ovanf\xF6r."
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Upp l\xE4ngs kusten till Sitka i Alaska! Jag vinkade till de upplysta fiskeb\xE5tarna som l\xE5g t\xE4tt i hamnen, medan de sn\xF6t\xE4ckta Three Sisters-topparna tittade p\xE5 bakom de h\xF6ga sitkagranarna."
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Fyrverkerier \xF6ver isiga Cook Inlet i Anchorage! Vi styrde undan fr\xE5n de ljusa explosionerna ovanf\xF6r stadsk\xE4rnan och vinkade till den stora stj\xE4rnan som lyste p\xE5 de sn\xF6t\xE4ckta Chugachbergen."
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Jag fick en v\xE4n i McGrath i Alaska! Ett litet r\xF6tt bushflygplan p\xE5 skidor stod parkerat precis vid en timmerstuga vid den frusna Kuskokwim-floden. Kul att se \xE4nnu en vinterflygare!"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Spring vidare, alla mina renar! Vi fl\xF6g precis \xF6ver den ber\xF6mda m\xE5lb\xE5gen i gran i Nome i Alaska, d\xE4r det gr\xF6na norrskenet dansade ovanf\xF6r och havsisen drev p\xE5 vattnet."
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE5n Lihue p\xE5 Kauai! Renarna saktade ner f\xF6r att titta p\xE5 tvillingfallen i Wailua Falls som plaskade ner i en djungeldamm omgiven av palmer. Jag beh\xF6ver nog en snabb tupplur p\xE5 stranden efter den h\xE4r rundan!"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE5n Waipahu! De varma vindarna p\xE5 Oahu k\xE4nns s\xE5 sk\xF6na efter Alaska. Nere i Hawaii's Plantation Village kantar julljus den r\xF6da hallen, de gamla stugorna och palmerna."
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE5n Moloka\u02BBi! Vi vinkade tillbaka mot den h\xF6ga vita fyren p\xE5 Kalaupapahalv\xF6n n\xE4r vi sv\xE4vade f\xF6rbi de gr\xF6na havsklipporna."
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oj, vilket plask i Maui! Kn\xF6lvalar hoppade upp ur viken under v\xE5r sl\xE4de! P\xE5 stranden stod upplysta palmer och en julgran under West Maui Mountains. N\xE4stan klart!"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE5n Hilo, v\xE5rt allra sista stopp! Till och med Mauna Kea har sn\xF6 p\xE5 toppen i\xA0natt, precis bakom den r\xF6da bron och palmerna. V\xE4rm gr\xF6ten \u2013 jag \xE4r p\xE5 v\xE4g hem\xE5t!"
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
    <h1>${"F\xF6lj jultomten"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"Utforska"}</modvil-arrow>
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
      aria-label=${"Helsk\xE4rm"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"Helsk\xE4rm"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"F\xF6lj jultomten"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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