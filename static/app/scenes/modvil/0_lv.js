// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_lv.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_lv.js";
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
  <button>${"Ziemassv\u0113tku vec\u012Btis"}</button>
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
    <h1>${"Re\u0101llaika pl\u016Bsma"}</h1>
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
    return "Dr\u012Bz ierad\u012Bsies Ziemassv\u0113tku vec\u012Btis";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    const unit = floor % 10 === 1 && floor % 100 !== 11 ? "stundas" : "stundām";
    return `Ziemassvētku vecītis ieradīsies apmēram pēc ${floor} ${unit} un 30 minūtēm`;
  }
  const raw = "Ziemassv\u0113tku vec\u012Btis ierad\u012Bsies apm\u0113ram p\u0113c {{hours}}\xA0stund\u0101m";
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
    <h1>${showArrivalHours ? "Ielido\u0161ana" : "Veiktais att\u0101lums"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"Pieg\u0101d\u0101t\u0101s d\u0101vanas"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "Pa\u0161reiz\u0113j\u0101 apst\u0101\u0161an\u0101s vieta" : "N\u0101kam\u0101 apst\u0101\u0161an\u0101s vieta"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "Dosies ce\u013C\u0101 p\u0113c" : "Ierad\u012Bsies p\u0113c"}</h1>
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
  mailboxLabel: () => "Ziemassv\u0113tku vec\u012B\u0161a pastkartes",
  flip: () => "Apgriezt",
  flipToBack: () => "Apgriezt un las\u012Bt zi\u0146u",
  flipToFront: () => "Apgriezt uz priek\u0161pusi",
  download: () => "Lejupiel\u0101d\u0113t pastkarti",
  share: () => "Kop\u012Bgot pastkarti",
  journalTitle: () => "Ziemassv\u0113tku vec\u012B\u0161a \u017Eurn\u0101ls",
  recipientName: () => "Klausa kundze",
  recipientStreet: () => "R\u016B\u0137u iela 123",
  recipientCity: () => "Zieme\u013Cpols, 88888",
  madeWithGemini: () => "Rad\u012Bts ar Gemini",
  nextStop: city => "N\u0101kam\u0101 pietura \u2014 {city}!".replace('{city}', city),
  santaSignature: () => "Ziemassv\u0113tku vec\u012Btis",
  emptyMailbox: () => "Pastkar\u0161u v\u0113l nav! Iegriezieties v\u0113l\u0101k, kad Ziemassv\u0113tku vec\u012Btis apce\u013Cos pasauli.",
  previous: () => "Iepriek\u0161\u0113j\u0101 pastkarte",
  next: () => "N\u0101kam\u0101 pastkarte",
  viewAll: () => "Skat\u012Bt visas pastkartes",
  back: () => "Atpaka\u013C pie pastkartes",
  close: () => "Aizv\u0113rt pastkast\u012Bti"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city} bija tik jauka pieturvieta! Izdal\u012Bju visas d\u0101vanas, bet tad t\u0101 aizr\u0101vos ar gardajiem k\u0101rumiem, ka aizmirsu uz\u0146emt foto pastkartei. N\u0101kamgad vispirms uz\u0146em\u0161u bildi un tikai tad \u0137er\u0161os pie cepuma!"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "{city} \u0161onakt bija tik mier\u012Bga vieta! Ar katru d\u0101vanu ielav\u012Bjos uz pirkstgaliem un biju tik kluss, ka neuzdro\u0161in\u0101jos nospiest fotoapar\u0101ta pogu. Neuztraucies \u2014 n\u0101kamgad t\u0101 b\u016Bs mana pastkar\u0161u saraksta aug\u0161gal\u0101!"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "{city} bija \u012Bsts piedz\u012Bvojums! Mums \u013Coti patika sl\u012Bd\u0113t p\u0101ri jumtiem un dal\u012Bt d\u0101vanas, bet viens no zieme\u013Cbrie\u017Eiem t\u0101 sapriec\u0101j\u0101s, ka iel\u0113ca kadr\u0101 un saboj\u0101ja pastkartes foto! Cerams, n\u0101kamgad ar bildi paveiksies lab\u0101k!"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "{city} palidoja gar\u0101m vien\u0101 priec\u012Bg\u0101 mirkl\u012B! Zieme\u013Cbrie\u017Ei trauc\u0101s piln\u0101 \u0101trum\u0101, lai laik\u0101 nog\u0101d\u0101tu visas d\u0101vanas, t\u0101p\u0113c nebija ne sekundes, lai nos\u016Bt\u012Btu pastkarti. Taupu \u012Bpa\u0161u pastmarku n\u0101kamajam gadam!"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "{city} \u2014 mans d\u0101vanu saraksts tur bija tik gar\u0161, ka fotoapar\u0101ts pazuda pa\u0161\u0101 kamanu apak\u0161\u0101! Visas d\u0101vanas dro\u0161i non\u0101ca gal\u0101, un n\u0101kamgad tur\u0113\u0161u fotoapar\u0101tu tie\u0161i m\u0113te\u013Ca kabat\u0101!"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u016Bsu pirm\u0101 pieturvieta \u0161aj\u0101 sniegotaj\u0101 nakt\u012B\xA0\u2014 Providenija! Zieme\u013Cbrie\u017Ei strauji trauc\u0101s p\u0101ri Emmas l\u012Bcim, zem mums ostas gaismas mirdz\u0113ja uz ledus."
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pat \u0161\u0101d\u0101 salt\u0101 ziemas nakt\u012B Anadiras ko\u0161i kr\u0101sot\u0101s m\u0101jas laist\u0101s sv\u0113tku gaism\u0101s. Da\u0161ers un Dansers jau ir spar\u012Bgi uz\u0146\u0113mu\u0161i tempu!"
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik kr\u0101\u0161\u0146\u0161 skats uz Ava\u010Das l\u012Bci! M\u0113s sl\u012Bd\u0113j\u0101m gar Kam\u010Datkas sniegotajiem vulk\u0101niem zem mirdzo\u0161u zvaig\u017E\u0146u segas."
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jokve no Mad\u017Euro! M\u016Bsu ce\u013C\u0161 seko gaismas joslai gar \u0161auro kora\u013C\u013Cu atolu starp r\u0101mo lag\u016Bnu un pla\u0161o Kluso oke\u0101nu."
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mauri no Taravas! Palmu lapas \u0161alc siltaj\u0101 ekvatori\u0101laj\u0101 v\u0113j\u0101, tikm\u0113r zieme\u013Cbrie\u017Ei vada kamanas p\u0101ri ko\u0161ajiem kora\u013C\u013Cu rifiem."
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa no s\u012Bks\u012Bk\u0101s Funafuti! \u0160onakt lag\u016Bna ir tik mier\u012Bga, ka \u0161\u0137iet\xA0\u2014 zvaigznes mirdz tie\u0161i no oke\u0101na dz\u012Bl\u0113m."
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u0101lo ni no s\u012Bks\u012Bk\u0101s Atafu! \u0160is kora\u013C\u013Cu atols ar kokospalm\u0101m ieskauj klus\u0101ko lag\u016Bnu Tokelau\xA0\u2014 zieme\u013Cbrie\u017Ei apri\u0146\u0137oja visu ciematu ar vienu v\u0113zienu."
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa no Apijas! M\u0113s lidoj\u0101m p\u0101ri Vaea kalnam un ostai, kur m\u016Bs sagaid\u012Bja un pavad\u012Bja siltais tropu gaiss un iesk\u0101va sv\u0113tku melodijas."
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bula no Suvas! Fid\u017Ei leknie za\u013Cie pakalni un ostas gaismi\u0146as izskat\u012Bj\u0101s glu\u017Ei ma\u0123iski, kam\u0113r m\u0113s pieg\u0101d\u0101j\u0101m d\u0101vanas vis\u0101 sal\u0101!"
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kia ora no T\u0101maki Makaurau! M\u0113s vad\u012Bj\u0101m kamanas gar\u0101m augstajai, sarkan\u0101 un za\u013C\u0101 kr\u0101s\u0101 izgaismotajai pils\u0113tas smailei, dzirksto\u0161ajai panor\u0101mai un ros\u012Bgajai Vaitematas ostai, kur l\u012Bc\u012B \u0161\u016Bpoj\u0101s jahtas."
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u0160onakt Velington\u0101 viss tik mier\u012Bgs! Zieme\u013Cbrie\u017Ei sacent\u0101s ar mazo sarkano vagoni\u0146u, kas trauc\u0101s aug\u0161up za\u013Cajos kalnos virs ostas. M\u0113s uzvar\u0113j\u0101m par mata tiesu!"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kraist\u010D\u0113r\u010D\u0101 ir iest\u0101jusies vasara! Zem kaman\u0101m pa tiltu p\u0101r Eivonas upi l\u0113ni ripoja senlaic\u012Bgs tramvajs, bet upes krastos v\u012Btoli l\u012Bgani \u0161\u016Bpoj\u0101s v\u0113j\u0101."
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nu gan te j\u016Btos k\u0101 m\u0101j\u0101s\xA0\u2014 pa\u0161\u0101 Antarktik\u0101! Siltie sv\u0113tku gardumi palika Makmerdo stacij\u0101, kur zieme\u013Cbrie\u017Ei v\u0113roja milz\u012Bgos aisbergus."
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Oho, kas par skatu Kv\u012Bnstaun\u0101! Smail\u0101s un klin\u0161ain\u0101s Rim\u0101rkablu kalnu virsotnes spogu\u013Coj\u0101s Vakatipu ezera dzidrajos \u016Bde\u0146os. Es gandr\u012Bz aptur\u0113ju kamanas, lai v\u0113l mazliet papriec\u0101tos par \u0161o skatu!"
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir no Numeas! Place des Cocotiers mirdz\u0113ja zem kokospalm\u0101m, gaismi\u0146as sp\u012Bd\u0113ja ap veco m\u016Bzikas paviljonu, un laukum\u0101 sl\u0113j\u0101s milz\u012Bga Ziemassv\u0113tku egle!"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Klusa tropu pietura Gizo! M\u0113s p\u0101rlidoj\u0101m p\u0101ri neliel\u0101m m\u0101ji\u0146\u0101m uz p\u0101\u013Ciem lag\u016Bn\u0101, aiz kur\u0101m slej\u0101s varenais Kolombangaras vulk\u0101na konuss."
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Tagad lidojam p\u0101r sniegoto Sahal\u012Bnu! Pie pa\u0161as Ju\u017Enosaha\u013Cinskas p\u0101r pils\u0113tu gais\u0101 pac\u0113l\u0101s vagoni\u0146i ar sl\u0113pot\u0101jiem. Izskat\u0101s, ka \u0161eit var lieliski izvizin\u0101ties ar ragavi\u0146\u0101m!"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Malks svaiga j\u016Bras gaisa Vladivostok\u0101! Maz\u0101, balt\u0101 Tokarevska b\u0101ka mirdz\u0113ja sniegot\u0101 zemesraga gal\u0101, un t\u0101lum\u0101 p\u0101ri \u0161aurumam mirgoja Krievu tilta tor\u0146i."
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanva no subtropu salas \u010Ci\u010Did\u017Eimas! M\u0113s laid\u0101mies p\u0101r koka skatu laukumi\u0146u kalna gal\u0101, un Kom\u0113ta paman\u012Bja divus kuprva\u013Cus, kas iznira no Futami l\u012B\u010Da \u016Bde\u0146iem."
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\u0101fa Adai no Hagat\u0146as! Guam\u0101 ir tik silts, ka es gandr\u012Bz novilku savus d\u016Brai\u0146us! Tur lej\u0101, pie palm\u0101m, paman\u012Bj\u0101m senos \u010Damoru latde akmens stabus, kas nakts gaism\u0101 skaisti mirdz\u0113ja."
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pam\u0101j\u0101m ar roku Portmorsbi! Augstu palmu ieskautais Parlamenta \u0113kas pla\u0161ais jumts Vaigani rajon\u0101 izskat\u012Bj\u0101s iespaid\u012Bgi pret tum\u0161aj\u0101m nakts debes\u012Bm."
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Labdienas no tropisk\u0101s K\u0113rnsas! Pat pusnakt\u012B siltais j\u016Bras v\u0113ji\u0146\u0161 viegli \u0161\u016Bpoj\u0101s cauri kokosriekstu palm\u0101m gar piekrastes promen\u0101di, kam\u0113r virs klus\u0101 l\u012B\u010Da mirdz\u0113ja zvaigznes. Te nu gan d\u016Brai\u0146i nav vajadz\u012Bgi!"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maigas vasaras v\u0113smas Taunsvil\u0101! M\u0113s palidoj\u0101m gar\u0101m lielaj\u0101m, roz\u0101 Pils kalna nog\u0101z\u0113m virs The Strand promen\u0101des un lej\u0101 mirdzo\u0161\u0101s jahtu ostas."
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sveicieni no zvaig\u017E\u0146ot\u0101s Makejas piekrastes! Lej\u0101, klusaj\u0101 smil\u0161u pludmal\u0113 pie klin\u0161ain\u0101 zemesraga, mazs \u0137enguru bari\u0146\u0161 izleca paskat\u012Bties, k\u0101 m\u0113s lidojam gar\u0101m!"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Labdienas no zvaig\u017E\u0146ot\u0101s Brisbenas! Kad lidoj\u0101m gar\u0101m Kangurpointai, var\u0113j\u0101m v\u0113rot, k\u0101 p\u0101ri upei stiep\u0101s tilta Story Bridge t\u0113rauda kopnes, kas mirdz\u0113ja sv\u0113tku sarkanaj\u0101 un za\u013Caj\u0101 kr\u0101s\u0101."
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day no saulain\u0101s \u2014 pareiz\u0101k sakot, zvaig\u017E\u0146ot\u0101s \u2014 Sidnejas! Zieme\u013Cbrie\u017Ei m\u0113\u0123in\u0101ja sacensties ar pr\u0101mi tie\u0161i zem liel\u0101 Ostas tilta, kam\u0113r slaven\u0101s balt\u0101s jumta buras izgaismoja l\u012Bci. Noteikti lab\u0101k par sniega kupen\u0101m!"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Turpin\u0101m ce\u013Cu gar Ilavaras piekrasti uz Volongongu! Nekas nel\u012Bdzin\u0101s tilta Sea Cliff Bridge pla\u0161ajam lokam, kas piek\u013Caujas st\u0101vajai kraujai tie\u0161i virs oke\u0101na bangojo\u0161ajiem vi\u013C\u0146iem."
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u0160aj\u0101 vakar\u0101 Kanbera mirdz \u012Bpa\u0161i spo\u017Ei! M\u0113s zemu p\u0101rlidoj\u0101m p\u0101ri B\u0113rlija Grifina ezeram, kur silt\u0101s krastmalas gaismi\u0146as un mirdzo\u0161\u0101 str\u016Bklaka atsp\u012Bd\u0113ja r\u0101majos vasaras \u016Bde\u0146os!"
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Traucoties gar Jaras upi Melburn\u0101! Za\u013C\u0161 v\u0113sturiskais tramvajs grab\u0113dams brauca p\u0101ri tiltam Princes Bridge no Flindersstr\u012Btas stacijas un dev\u0101s virzien\u0101 uz M\u0101kslas centra mirdzo\u0161o smaili."
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "T\u0101l\u0101k uz m\u0101j\u012Bgo Hob\u0101rtu Tasm\u0101nij\u0101! Salamanca Place smil\u0161akmens noliktavas un ost\u0101 noenkurot\u0101s jahtas silti mirdz Velingtona kalna klin\u0161u pak\u0101j\u0113."
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik svin\u012Bgs skats Adelaid\u0101! Turpat Viktorijas laukum\u0101 milz\u012Bga, izrot\u0101ta Ziemassv\u0113tku egle mirdz\u0113ja l\u012Bdz\u0101s v\u0113sturiskajam pasta \u0113kas pulkste\u0146a tornim."
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pla\u0161aj\u0101 Alises Springsas apk\u0101rtn\u0113, zem spo\u017Eaj\u0101m Austr\u0101lijas iek\u0161zemes debesu zvaigzn\u0113m! M\u0113s sekoj\u0101m sausajai, smil\u0161ainajai Todas upei, kas vij\u0101s starp Heivitr\u012B aizas sarkanaj\u0101m klin\u0161u sien\u0101m. Neviena m\u0101ko\u0146a!"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Siltas zieme\u013Cu v\u0113smas p\u0101r D\u0101rvinas ostu! \u0160aj\u0101 siltaj\u0101 Austr\u0101lijas zieme\u013Cu nakt\u012B ostas kru\u012Bza ku\u0123i \u0161\u016Bpoj\u0101s l\u012Bdz\u0101s Stokes Hill Wharf piest\u0101tnes mirdzo\u0161aj\u0101m nojum\u0113m."
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat malam no gar\u0161vielu salas Ambonas! Spilgti sarkanie Merah Putih tilta tor\u0146i viz\u0113ja p\u0101ri Ambonas l\u012Bcim, kur\u0101 l\u012Bgani \u0161\u016Bpoj\u0101s s\u0101nu balstu tur\u0113t\u0101s koka kanoe laivas."
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mensore no Nahas Okinav\u0101! Augstu uz izliektajiem akmens m\u016Briem sarkanais \u0160uri pils tornis lepni sl\u0113j\u0101s p\u0101ri tropiskaj\u0101m palm\u0101m un dzidrajiem salas \u016Bde\u0146iem. Te gan ir daudz silt\u0101ks nek\u0101 Zieme\u013Cpol\u0101!"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik dz\u012Bv\u012Bga nakts Fukuok\u0101! Spilgt\u0101s neona gaismas izgaismoja Nakasu panor\u0101mu, bet gar Nakas upi rindoj\u0101s mirdzo\u0161i ielu \u0113diena nami\u0146i, kuros gatavoja n\u016Bdeles. No \u0161ejienes var\u0113ja sajust k\u0101rdino\u0161u smar\u017Eu!"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A\u0146johasenjo no Pusanas! Iespaid\u012Bgais divu l\u012Bme\u0146u Gvangana tilts mums izgaismoja visu l\u012Bci\xA0\u2014 no Gvangalli pludmales l\u012Bdz pat Marine City tor\u0146iem."
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik mierpilns skats sniegotaj\u0101 Kioto! Silto laternu gaisma un svaiga sniega k\u0101rti\u0146a rot\u0101ja klusos koka jumtus un mirdzo\u0161os d\u0101rza d\u012B\u0137us lej\u0101. Gandr\u012Bz sagrib\u0113j\u0101s piest\u0101t un iedzert kr\u016Bz\u012Bti karstas t\u0113jas!"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik elpu aizraujo\u0161a ziemas nakts virs Fudzi kalna! R\u0101majos Kavagu\u010Di ezera \u016Bde\u0146os t\u0101 sniegot\u0101 virsotne skaidri atspogu\u013Cojas k\u0101 apgrieztais Sakasa-Fudzi kalns, un blakus ir daudz omul\u012Bgu krasta krodzi\u0146u."
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Lidojot p\u0101r Minato Mirai piekrasti Jokoham\u0101! Milz\u012Bgais panor\u0101mas rats, sarkan\u0101 \u0137ie\u0123e\u013Ca noliktava un buras formas viesn\u012Bca izgaismoja aizsalu\u0161o l\u012Bci."
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa no Tokijas! Augstais oran\u017Esarkanais tornis izgaismoja visu panor\u0101mu k\u0101 milz\u012Bga sv\u0113tku svece tie\u0161i virs parka kokiem. Te ir miljoniem jumtu \u2014 labi, ka zieme\u013Cbrie\u017Ei ir tik \u0101tri!"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Dzirksto\u0161a nakts virs Sendai \u2014 Koku pils\u0113tas! Simtiem izgaismotu celkvu gar sniegoto D\u017Eodzend\u017Ei-dori av\u0113niju izgaismoja visu ziemas debess jumu tepat zem m\u016Bsu kaman\u0101m!"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pagaidiet, l\u012Bdz ieraudz\u012Bsiet Hakodati no \u0161ejienes! Tie\u0161i zem m\u016Bsu kaman\u0101m sniegotais Gorjokaku cietoksnis mirdz k\u0101 milz\u012Bga zelta zvaigzne, bet aiz t\u0101 slejas Hakodates kalns. Visviegl\u0101k\u0101 pietura man\u0101 kart\u0113!"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "A\u0146johasenjo no sniegot\u0101s Seulas! M\u0113s palidoj\u0101m gar\u0101m mirdzo\u0161ajam skatu tornim kalna gal\u0101 un sekoj\u0101m senajam akmens cietoksnim, kas vij\u0101s gar pried\u0113m kl\u0101to Namsana kalnu virs pils\u0113tas."
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Skaidra, salta nakts, lidojot p\u0101r Phenjanu! M\u0113s trauc\u0101mies gar ledaino Tedonganas upi, ko iesk\u0101va v\u0113sturisko Tedongas v\u0101rtu izliektie jumti, un Okrju tilta lampas klusi mirdz\u0113ja ziemas snieg\u0101."
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Brr\xA0\u2014 pat zieme\u013Cbrie\u017Ei sajuta m\u012Bnus \u010Detrdesmit gr\u0101du Sib\u012Brijas salu Jakutsk\u0101! Apsarmoju\u0161i koki, koka vecpils\u0113tas tornis un spo\u017Ei izgaismotais telev\u012Bzijas tornis mirdz\u0113ja p\u0101ri piesnigu\u0161ajiem pils\u0113tas kvart\u0101liem."
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik m\u0101j\u012Bgs ziemas vakars Irkutsk\u0101! 130.\xA0kvart\u0101la v\u0113sturisko gu\u013Cb\u016Bvju me\u017E\u0123\u012B\u0146oti baltie koka sl\u0113\u0123i silti mirdz\u0113ja gar sniegoto, laternu izgaismoto ieli\u0146u."
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\u0113ss zieme\u013Cu v\u0113j\u0161 Huhhot\u0101! M\u0113s lidoj\u0101m gar\u0101m apa\u013C\u0101m, balt\u0101m jurt\u0101m un sp\u0101rna formas Mongolijas iek\u0161zemes muzejam, kas atrad\u0101s zem sniegot\u0101m virsotn\u0113m, un v\u0113l\u0113j\u0101mies, kaut mums b\u016Btu laiks siltas piena t\u0113jas un viet\u0113jo pelme\u0146u baud\u012B\u0161anai."
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ni hao no Pekinas! M\u0113s aplidoj\u0101m apk\u0101rt Debesu temp\u013Ca apa\u013Cajam zilajam jumtam, kas pac\u0113l\u0101s virs sniegotaj\u0101m balt\u0101 marmora teras\u0113m. Cik iespaid\u012Bgs skats \u0161aj\u0101 ziemas nakt\u012B!"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sarkanas pap\u012Bra laternas it visur senaj\u0101 Sja\u0146\u0101! M\u0113s lidoj\u0101m gar milz\u012Bgo akmens pils\u0113tas m\u016Bri l\u012Bdz pat Zvanu tornim. No gaisa to nevar nepaman\u012Bt!"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik \u017Eilbino\u0161a kalnu pils\u0113ta \u010Cuncjin\u0101! Lidojot gar\u0101m, redz\u0113j\u0101m, k\u0101 blakus sarkanajam \u010Cjansime\u0146as tiltam mirdz\u0113ja Hongjas alas daudzst\u0101vu koka p\u0101\u013Cu m\u0101jas, kas uzb\u016Bv\u0113tas tie\u0161i st\u0101vaj\u0101 klint\u012B gar Dzjalinas upi."
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Lidojot augstu virs Huanpu upes \u0160anhaj\u0101! Upes \u016Bden\u012B atsp\u012Bd\u0113ja v\u0113sturisk\u0101s Bundas akmens fas\u0101des un fut\u016Bristiskie Pudunas tor\u0146i."
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Lidojot virs \u010Cang\u0161as Sjanas upes dzestraj\u0101 ziemas nakt\u012B! Zem mums zelta gaism\u0101 mirdzo\u0161ais Du\xA0Fu paviljons un Oran\u017E\u0101s salas Vandzjanas paviljons net\u0101lu no Juelas kalna laist\u012Bj\u0101s sv\u0113tku ugu\u0146o\u0161anas gaism\u0101s."
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sin d\u0101n fai luk no Koulunas! K\u0101da tradicion\u0101la \u0137\u012Bnie\u0161u laiva ar sarkan\u0101m bur\u0101m sl\u012Bd\u0113ja p\u0101ri Viktorijas ostai tie\u0161i gar\u0101m v\u0113sturiskajam \u0137ie\u0123e\u013Cu pulkste\u0146a tornim krastmal\u0101."
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Silti sveicieni no Taipejas! Pace\u013Coties p\u0101ri kuplaj\u0101m koku papard\u0113m Zilo\u0146u kaln\u0101, m\u0113s apbr\u012Bnoj\u0101m mirdzo\u0161os posmotos st\u0101vus, kas veidoja Taipei\xA0101 torni, kur\u0161 pac\u0113l\u0101s virs pils\u0113tas."
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pat\u012Bkami v\u0113ss kalnu gaiss Bagio! Priedes ap B\u0113rnemas parka lag\u016Bnu ir iet\u012Btas sv\u0113tku gaismi\u0146\u0101s, un zieme\u013Cbrie\u017Ei skat\u012Bj\u0101s uz mazaj\u0101m gulbju laivi\u0146\u0101m!"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maligaijan Pasko no Manilas! Lielie zvaig\u017E\u0146veida tradicion\u0101lie gaismek\u013Ci izgaismoja m\u016Bsu ce\u013Cu virs Intramuros, kam\u0113r pa bru\u0123i lej\u0101 ripoja d\u017Eipnijs\xA0\u2014 kr\u0101\u0161\u0146i rot\u0101ts sabiedrisk\u0101 transporta mikroautobuss."
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Priec\u012Bgus Ziemassv\u0113tkus no Sebu! M\u0113s paman\u012Bj\u0101m zvaigznes formas tradicion\u0101los gaismek\u013Cus, kas kar\u0101j\u0101s milz\u012Bgajos ak\u0101ciju kokos Neatkar\u012Bbas laukum\u0101 tie\u0161i pie vec\u0101 Sanpedro forta."
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Net\u0101lu no Muaras Brunej\u0101 \u0161ovakar ir tik jauks un silts vakars! M\u0113s trauc\u0101mies tie\u0161i gar milz\u012Bgo sult\u0101na Had\u017Ei Omara Ali Saifudina tiltu p\u0101ri Brunejas l\u012Bcim. Zieme\u013Cbrie\u017Eiem \u013Coti patika lidot gar vis\u0101m t\u0101m tilta gaismi\u0146\u0101m!"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat hari Natal no Bali! Akmens laternas ar siltu gaismu apsp\u012Bd\u0113ja rakstainos akmens Candi Bentar v\u0101rtus, kas zem zvaig\u017E\u0146otaj\u0101m salas debes\u012Bm r\u0101d\u012Bja ce\u013Cu uz mier\u012Bgo Agunga kalna virsotni."
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik ma\u0123isks skats uz Robaka l\u012Bci Br\u016Bm\u0101! K\u0101pnes uz M\u0113nesi mirdz\u0113ja k\u0101 zelta trepes p\u0101ri \u016Bdenim blakus sarkanaj\u0101m klint\u012Bm un p\u0113r\u013Cu zvejas ku\u0123iem."
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Skaists vasaras vakars P\u0113rt\u0101! M\u0113s lidoj\u0101m gar\u0101m Elizabetes piest\u0101tnes tilta baltaj\u0101m ark\u0101m, kas izc\u0113l\u0101s uz spo\u017E\u0101s pils\u0113tas centra panor\u0101mas fona."
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un kur nu bez Ziemsv\u0113tku salas apmekl\u0113juma! Spilgti sarkani krabji r\u0101poja pa laternu izgaismoto taku virs Flaiingfi\u0161kova."
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ros\u012Bgs vakars D\u017Eakart\u0101! Virs Merdekas laukuma mirdzo\u0161aj\u0101m str\u016Bklak\u0101m visa pils\u0113tas panor\u0101ma laist\u012Bj\u0101s siltaj\u0101 tropu nakts gais\u0101. Labi gan, ka zieme\u013Cbrie\u017Eiem pat\u012Bk v\u0113j\u0161!"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Silti sveicieni no Palembangas pie plat\u0101s Musi upes! Mirdzo\u0161as laternas izgaismoja tradicion\u0101l\u0101s upes koka laivas un vec\u0101 balt\u0101 forta m\u016Brus krastmal\u0101. Zieme\u013Cbrie\u017Ei visu laiku l\u016Bkoj\u0101s uz \u016Bdens viln\u012B\u0161iem!"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kas par siltu tropisku pieturu Singap\u016Br\u0101! Zieme\u013Cbrie\u017Ei nesp\u0113ja atraut acis no milz\u012Bgajiem tor\u0146iem ar ku\u0123i virsotn\u0113 un mirdzo\u0161ajiem koka formas tor\u0146iem l\u012B\u010Da krast\u0101. Gandr\u012Bz aizmirsu, ka m\u0101j\u0101s ir ziema!"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Kualalumpuras! Kas par panor\u0101mu \u2014 ikoniskie dv\u012B\u0146u tor\u0146i, skatu tornis pakaln\u0101 un slaid\u0101 milzu debesskr\u0101pja smaile sl\u0113j\u0101s virs za\u013Cajiem pils\u0113tas parkiem."
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Savasd\u012B no Bangkokas! M\u0113s zemu p\u0101rlidoj\u0101m p\u0101ri mirdzo\u0161ajai \u010Caoprajas upei, palidojot gar\u0101m senajam baltajam Phra Sumen cietoksnim, kam\u0113r lej\u0101 pa upi l\u0113ni sl\u012Bd\u0113ja ros\u012Bgas, laternu izgaismotas laivas!"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Silta tropu nakts S\u012Bemr\u012Beb\u0101! M\u0113s lidoj\u0101m tie\u0161i p\u0101ri pieciem Angkorvata akmens tor\u0146iem un paman\u012Bj\u0101m, ka tie spogu\u013Cojas mier\u012Bgaj\u0101 up\u012Bt\u0113. Kas par skatu!"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Laternas it visur Hanojas sird\u012B! M\u0113s palidoj\u0101m p\u0101ri sarkanajam koka Hukas tiltam Hoankiemas ezer\u0101, p\u0113c tam turpin\u0101j\u0101m ce\u013Cu p\u0101ri vecpils\u0113tas dzeltenaj\u0101m tirgot\u0101ju m\u0101j\u0101m un daksti\u0146u jumtiem."
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sveicieni no Ku\u0146minas\xA0\u2014 m\u016B\u017E\u012Bg\u0101 pavasara pils\u0113tas! Pat decembr\u012B \u0161eit ir maigs klimats, ko var\u0113j\u0101m izbaud\u012Bt, kad lidoj\u0101m p\u0101ri akmen\u012B kaltaj\u0101m Zelta zirga un Nefr\u012Bta gai\u013Ca ark\u0101m."
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Augstu zvaig\u017E\u0146otajos Himalajos virs Lhasas! Potalas pils sl\u012Bp\u0101s balti sarkan\u0101s sienas pac\u0113l\u0101s virs sniegot\u0101 Potalas laukuma, izce\u013Coties uz t\u0101l\u012Bno kalnu virsot\u0146u fona."
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Dzestra ziemas nakts Urum\u010Di! No Sarkan\u0101 kalna sniegot\u0101s nog\u0101zes sen\u0101 \u0137ie\u0123e\u013Cu pagoda silti mirdz\u0113ja p\u0101ri dzirksto\u0161aj\u0101m pils\u0113tas gaism\u0101m, bet aiz mums slej\u0101s balt\u0101s Tia\u0146\u0161a\u0146a kalnu virsotnes!"
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salem no Astanas! Zelta lode virs balt\u0101 Baitereka tor\u0146a un pla\u0161\u0101 Hana \u0160atira telts \u0161ovakar met mirdzo\u0161u atsp\u012Bdumu p\u0101ri aizsalu\u0161ajai I\u0161imas upei!"
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom no Samarkandas! Regist\u0101na laukuma tirk\u012Bzzilie moza\u012Bkas kupoli un augst\u0101s, fl\u012Bz\u0113m rot\u0101t\u0101s arkas mirdz\u0113ja k\u0101 d\u0101rgakme\u0146i gar seno Z\u012Bda ce\u013Cu. Pat zieme\u013Cbrie\u017Ei uz br\u012Bdi apst\u0101j\u0101s, lai to apbr\u012Bnotu!"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom no Du\u0161anbes! M\u0113s lidoj\u0101m gar\u0101m Navruzas pils varenajai rotondai un platajam, rievotajam tirk\u012Bza kupolam, kas mirdz\u0113ja l\u012Bdz\u0101s lapen\u0113m ezera krast\u0101 un sniegotajiem Hisaras kalniem."
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaste no pa\u0161a pasaules jumta! Pat Pransers nebija gaid\u012Bjis, ka b\u016Bs j\u0101lec tik augstu, lai p\u0101rl\u0113ktu p\u0101ri sniegotajam Everestam, kas slejas p\u0101r mazaj\u0101m dzeltenaj\u0101m eksped\u012Bcijas telt\u012Bm b\u0101zes nometn\u0113."
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoskar no Kalk\u0101tas! Kad \u0161\u0137\u0113rsoj\u0101m H\u016Bgli upi, lidojot gar\u0101m Prinsepa piest\u0101tnei un koka upes laiv\u0101m, zem mums iemirdz\u0113j\u0101s milz\u012Bgais t\u0113rauda Hovras tilts."
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar un salam no Dakas! M\u0113s pam\u0101j\u0101m izgaismotajam tvaikonim ar l\u0101psti\u0146riteni Burigangas up\u0113, tie\u0161i iepret\u012B Ahsan Manzil pilij ar t\u0101s roz\u0101 kupoliem."
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Savasd\u012B no \u010Ch\u012Banmai! Pap\u012Bra laternas lidoja aug\u0161up uz zieme\u013Cu kalniem, un mazas lotosa svec\u012Btes peld\u0113ja gar\u0101m Tha Phae sarkano \u0137ie\u0123e\u013Cu v\u0101rtiem."
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mingalaba no Jangonas! Es paman\u012Bju Karaweik Hall zelta karalisko liellaivu Kandavd\u017Ei ezer\u0101, kam\u0113r lej\u0101 gar koka promen\u0101di rindoj\u0101s silti mirdzo\u0161i laternu lukturi."
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Siltas j\u016Bras v\u0113smas Mald\u012Bv\u0101s! M\u0113s l\u0113ni p\u0101rlidoj\u0101m p\u0101ri \u016Bdens m\u0101ji\u0146\u0101m ar salmu jumtiem, kas rindoj\u0101s gar koka laipu, kam\u0113r lej\u0101 mier\u012Bgi sl\u012Bd\u0113ja dhoni laiva. Gandr\u012Bz aizmirsu, ka ir decembris!"
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ajubovana no Galles! Baltais b\u0101ka, kas slejas virs senajiem Galles forta m\u016Briem, r\u0101d\u012Bja ce\u013Cu m\u016Bsu kaman\u0101m gar piekrastes siltajos terakotas to\u0146os mirdzo\u0161ajiem jumtiem."
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namast\u0113 no silt\u0101s Mumbajas! M\u0113s ziben\u012Bgi palidoj\u0101m gar\u0101m varenajai Indijas v\u0101rtu akmens arkai, kam\u0113r koka laivas l\u0113ni sl\u012Bd\u0113ja p\u0101ri l\u012B\u010Da \u016Bde\u0146iem. Gandr\u012Bz jau samain\u012Bju savu biezo sarkano ka\u017Eoku pret vasar\u012Bgu kreklu!"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kas par elpu aizraujo\u0161u skatu \u0100gr\u0101! Tad\u017Emah\u0101la zilo\u0146kaula balt\u0101 marmora kupoli maigi mirdz zem zvaigzn\u0113m un atspogu\u013Cojas klusaj\u0101 basein\u0101, ko ieskauj cipreses."
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vakara sveicieni no \u0145\u016Bdeli! M\u0113s lidoj\u0101m gar koku ieskauto Kartavjas ce\u013Cu no Indijas v\u0101rtu akmens arkas l\u012Bdz lielajam Ra\u0161trapati Bhavanas pils kupolam."
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Aug\u0161\u0101 v\u0113sajos Mus\u016Br\u012B kalnos! M\u0101j\u012Bgas kalna nog\u0101zes koted\u017Eas un tro\u0161u vagoni\u0146\u0161 atrad\u0101s turpat zem sniegotaj\u0101m Garhv\u0101las Himalaju virsotn\u0113m. Atg\u0101dina m\u016Bsu ciematu zieme\u013Cos!"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adab no Kar\u0101\u010Di! Laternu silt\u0101s gaismas apsp\u012Bd\u0113ja Mohatta pils d\u0101rza roz\u0101 un dzeltenos akmens kupolus starp palmu ieskautaj\u0101m tak\u0101m un klusajiem z\u0101lieniem Klifton\u0101."
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adab no Isl\u0101m\u0101b\u0101das! Zem za\u013Cajiem Margallas kalniem Pakist\u0101nas pieminek\u013Ca gran\u012Bta ziedlapi\u0146as noraug\u0101s uz r\u0101mo R\u0101valas ezeru."
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gar\u0101m seniem dinozauru p\u0113du nospiedumiem un le\u0123end\u0101raj\u0101m zirgu zem\u0113m\xA0\u2014 uz A\u0161gabatu! M\u0113s p\u0101rlidoj\u0101m p\u0101ri balta marmora bulv\u0101riem, zelt\u0101 mirdzo\u0161\u0101m str\u016Bklak\u0101m un zvaig\u017E\u0146u mot\u012Bviem rot\u0101tam panor\u0101mas ratam, kura fon\u0101 slej\u0101s Kopetdaga kalni."
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gamarjoba no Tbilisi! Klint\u012Bs iecirstie koka balkoni, siltie s\u0113ra pirts \u0137ie\u0123e\u013Cu kupoli un mirdzo\u0161ais Miera tilts p\u0101r K\u016Bras upi izskat\u0101s ma\u0123iski!"
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\u0113jaina nakts pie Kaspijas j\u016Bras Baku! M\u0113s sl\u012Bd\u0113j\u0101m gar laternu izgaismoto Baku bulv\u0101ri gar\u0101m senajam Jaunavas akmens tornim un ugun\u012Bgi mirdzo\u0161ajiem Liesmu tor\u0146iem virs l\u012B\u010Da. Pieturi cepuri!"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Barev no Erev\u0101nas! Silt\u0101s sv\u0113tku gaismi\u0146as mirdz\u0113ja p\u0101ri pils\u0113tas slavenaj\u0101m roz\u0101 akmens teras\u0113m un ark\u0101m, bet sniegotais Ararata kalns v\u0113roja m\u016Bs dzidraj\u0101s nakts debes\u012Bs!"
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salam no Teher\u0101nas! Zem sniegotajiem Elbursa kalniem ziemas panor\u0101mu izgaismoja Azadi tor\u0146a pla\u0161\u0101 balt\u0101 arka, augstais Milada tornis un Tabiat parka tilts kalna gal\u0101."
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba no Kuveitas! M\u0113s palidoj\u0101m gar\u0101m Kuveitas tor\u0146u mirdzo\u0161aj\u0101m zilaj\u0101m fl\u012B\u017Eu lod\u0113m un pam\u0101j\u0101m tradicion\u0101lai koka dau laivai, kas sl\u012Bd\u0113ja gar palm\u0101m ieskauto krastmalu!"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "V\u0113jaina nakts virs Dohas! Tradicion\u0101l\u0101s koka dau laivas sl\u012Bd\u0113ja gar\u0101m krastmalas muzeja pak\u0101pjveida ka\u013C\u0137akmens sien\u0101m, kam\u0113r mirdzo\u0161ie Vestbeja tor\u0146i izgaismoja l\u012Bci. Ne sniegp\u0101rsli\u0146as tuvum\u0101!"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Komen\u012Bl no Senden\u012B! Indijas oke\u0101na piekraste\xA0\u2014 kreolu verandas paste\u013Cto\u0146os gar palmu ieskauto Bara\u0161u\u0101 krastmalu silti sp\u012Bd\u0113ja zem Lamonta\u0146as st\u0101vaj\u0101m vulk\u0101niskaj\u0101m klint\u012Bm!"
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sveiciens no subantarktiskaj\u0101m Prin\u010Da Edvarda sal\u0101m! Zem sniegot\u0101s Maskar\u0113na smailes silti un omul\u012Bgi st\u0101v\u0113ja spilgti oran\u017Eas p\u0113tnieku stacijas b\u016Bdi\u0146as, ko savieno koka laipas."
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salama no Taolagnaro! V\u0113dek\u013Cveida ravenalas un balta b\u0101ka zemesraga gal\u0101 ieskauj koka pirogas, bet fon\u0101 pace\u013Cas za\u013Cais Senlu\u012B kalns."
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Manahoana no Antananarivu! Augstu kalna kor\u0113 atrodas pils Rova ar \u010Detriem tor\u0146iem, no kuras paveras skats uz teras\u0113s izvietotaj\u0101m \u0137ie\u0123e\u013Cu m\u0101j\u0101m kalna nog\u0101z\u0113 un mimozlapu d\u017Eakarand\u0101m pie Anusi ezera."
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "D\u017Eambo no Zanzib\u0101ras! M\u0113s zemu p\u0101rlidoj\u0101m p\u0101ri koka buru laiv\u0101m, palidojot gar\u0101m Br\u012Bnumu nama pla\u0161aj\u0101m verand\u0101m un Stountaunas vecajam cietoksnim, kas celts no kora\u013C\u013Cu akmens."
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "D\u017Eambo no Nairobi! Nairobi Nacion\u0101l\u0101 parka savannas z\u0101l\u0113 divas \u017Eirafes r\u0101mi gan\u012Bj\u0101s zem ak\u0101cij\u0101m, un tie\u0161i aiz t\u0101m bija redzams terakotas kr\u0101sas KICC tornis un pils\u0113tas panor\u0101ma."
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Skaidras tuksne\u0161a debesis virs Bagd\u0101des! M\u0113s lidoj\u0101m p\u0101ri izgaismotiem Alki\u0161las cietok\u0161\u0146a \u0137ie\u0123e\u013Cu ark\u0101m un augstajam pulkste\u0146tornim, gar palmu d\u0101rziem un spo\u017Ei mirdzo\u0161u tiltu p\u0101r Tigras upi."
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sniegota nakts p\u0101r Donas upi Rostov\u0101 pie Donas! Zieme\u013Cbrie\u017Ei p\u0101rsteigum\u0101 v\u0113lreiz atskat\u012Bj\u0101s uz balto, ku\u0123im l\u012Bdz\u012Bgo upes piest\u0101tni, kas atrad\u0101s turpat blakus augstajam Voro\u0161ilovska tiltam!"
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet no sniegot\u0101s Maskavas! Zelta sv\u0113tku gaismas arkas iesk\u0101va Liel\u0101 te\u0101tra mirdzo\u0161\u0101s kolonnas\xA0\u2014 m\u0113s gandr\u012Bz var\u0113j\u0101m dzird\u0113t, k\u0101 baleta \u201CRiekstkodis\u201D ska\u0146as aizpl\u016Bst ziemas nakt\u012B."
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet no sniegot\u0101s Sanktp\u0113terburgas! P\u0101ri aizsalu\u0161ajam Gribojedova kan\u0101lam \u010Detri Bankas tilta zelta sp\u0101rnu grifi st\u0101v\u0113ja sardz\u0113 pie dzelten\u0101s Asign\u0101ciju bankas\xA0\u2014 pat zieme\u013Cbrie\u017Ei apbr\u012Bnoja vi\u0146u sp\u0101rnus!"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u0101jas, m\u012B\u013C\u0101s m\u0101jas pie pol\u0101r\u0101 loka! Za\u013C\u0101 zieme\u013Cbl\u0101zma mirdz\u0113ja virs sniegot\u0101 Lapzemes me\u017Ea, kam\u0113r Da\u0161ers m\u016Bs veda gar\u0101m st\u0101vajiem konusveida koka jumtiem, siltaj\u0101m gu\u013Cb\u016Bves m\u0101ji\u0146\u0101m un laternu stabiem Rovaniemi ciemata laukum\u0101."
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Helsinku Dienvidu osta mirdz sv\u0113tku noska\u0146\u0101s! Tirgus laukuma mirdzo\u0161ie stendi un sv\u0113tku egle laist\u012Bj\u0101s l\u012Bdz\u0101s izgaismotajam panor\u0101mas ratam un dzeltenajam somu ledlauzim, kas bija pietauvots ledainaj\u0101 l\u012Bc\u012B."
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik m\u0101j\u012Bgs ziemas vakars Tartu sniegotaj\u0101 R\u0101tslaukum\u0101! La\u0161kr\u0101sas r\u0101tsnams un t\u0101 pulkste\u0146a tornis silti viz\u0113ja virs vecpils\u0113tas sv\u0113tku tirdzi\u0146a b\u016Bdi\u0146\u0101m un izgaismot\u0101s sv\u0113tku egles."
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ziemassv\u0113tku sveicieni no R\u012Bgas! R\u0101tslaukums izskat\u012Bj\u0101s k\u0101 no Ziemassv\u0113tku pasaku gr\u0101matas\xA0\u2014 Melngalvju nama pak\u0101pienveida terakotas frontoni bija spo\u017Ei izgaismoti, lejup laid\u0101s lielas sniega p\u0101rslas un nolaid\u0101s uz kr\u0101\u0161\u0146\u0101s sv\u0113tku egles."
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Lietuvas ziemas nakt\u012B Nemunas un Neres upju satek\u0101 k\u0101 siltas ogles mirdz\u0113ja Kau\u0146as pils apa\u013Cais sarkano \u0137ie\u0123e\u013Cu tornis un sniegotie vecpils\u0113tas jumti!"
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Augstu virs aizsalu\u0161\u0101s So\u017Eas upes, virs sniegotaj\u0101m parka teras\u0113m un upes arkveida tilta Gome\u013C\u0101 spo\u017Ei mirdz\u0113ja zelta neoklasicisma stila Rumjancevu-Paskevi\u010Du pils un t\u0101s pulkste\u0146a tornis!"
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ziem\u012Bgi sveicieni no Odesas! M\u0113s klusi sl\u012Bd\u0113j\u0101m p\u0101ri Te\u0101tra laukumam\xA0\u2014 Operas nama izliekt\u0101s arkas un za\u013Co vara kupolu kl\u0101ja gurksto\u0161s sniegs."
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salut no sniegot\u0101s Klu\u017Eas-Napokas! Es cie\u0161\u0101k savilku ap kaklu \u0161alli, kam\u0113r lidoj\u0101m p\u0101ri \u010Cetecujas kalnam. Lej\u0101, Unirii laukum\u0101, Sv.\xA0Mi\u0137e\u013Ca bazn\u012Bcas augst\u0101 smaile r\u0101d\u012Bja tie\u0161i uz m\u016Bsu kaman\u0101m!"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Lieliska ziemas nakts Bukarest\u0113! M\u0113s aplidoj\u0101m apk\u0101rt Rum\u0101nijas izgl\u012Bt\u012Bbas centra kupolam un augstaj\u0101m kolonn\u0101m, kas sl\u0113j\u0101s sniegot\u0101 d\u0101rz\u0101, un tad ziben\u012Bgi trauc\u0101mies lejup pa Calea Victoriei ielu."
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sniegoti sveicieni no Sofijas! Ar vareno Vito\u0161as kalnu fon\u0101 m\u0113s palidoj\u0101m gar\u0101m Ivana Vazova Nacion\u0101lajam te\u0101trim un Pils\u0113tas d\u0101rza str\u016Bklakai."
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kalispera no Salonikiem! M\u0113s laid\u0101mies gar piej\u016Bras promen\u0101di, palidoj\u0101m gar\u0101m senajam akmens Baltajam tornim un paman\u012Bj\u0101m l\u012Bc\u012B koka laivu, kas bija izrot\u0101ta sv\u0113tku gaismi\u0146\u0101m. Man tik \u013Coti pat\u012Bk \u0161\u012B grie\u0137u trad\u012Bcija!"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Merhaba no Stambulas, kur satiekas divi kontinenti! M\u0113s lidoj\u0101m p\u0101ri Bosforam gar\u0101m Galatas tor\u0146a koniskajai akmens virsotnei, uz salas eso\u0161ajam Jaunavas tornim, k\u0101dam klasiskam za\u013Ci baltam pr\u0101mim un izgaismotajam tiltam."
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u012Apa\u0161i sirsn\u012Bga pietura man\u0101 ce\u013Cojum\u0101\xA0\u2014 Demr\u0113, senaj\u0101 M\u012Br\u0101! Tie\u0161i \u0161eit Sv\u0113tais Nikolajs aizs\u0101ka le\u0123endu par slepenu d\u0101vanu pasnieg\u0161anu. Es sveicin\u0101ju seno akmens te\u0101tri un klint\u012Bs izcirst\u0101s kapenes, paceldams cepuri!"
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ziemas burv\u012Bba pie Beir\u016Btas! \u0160\u0137\u0113rsojot Lib\u0101nas sniegot\u0101s virsotnes, m\u0113s lidoj\u0101m p\u0101ri Baalbekai, kur se\u0161as augstas romie\u0161u kolonnas un Bakhusa templis pac\u0113l\u0101s augstu virs bl\u012Bvajiem, sniegotajiem jumtiem."
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba no Damaskas! No tradicion\u0101l\u0101 sv\u012Btrain\u0101 akmens pagalma un t\u0101 asto\u0146st\u016Brain\u0101s str\u016Bklakas pl\u016Bda apels\u012Bnu smar\u017Ea, un aiz t\u0101 t\u016Bksto\u0161iem omul\u012Bgu m\u0101ju gaismu rot\u0101ja Kasj\u016Bna kalnu."
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Raugoties p\u0101ri ielejai no balt\u0101 akmens Montefiores v\u0113jdzirnav\u0101m un Mi\u0161kenot \u0160aananimas sarkanajiem jumtiem, var\u0113ja man\u012Bt, k\u0101 nakt\u012B mirdz\u0113ja senie zeltain\u0101 ka\u013C\u0137akmens va\u013C\u0146i un Citadeles kvadr\u0101tveida tor\u0146i."
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "K\u0101ds skats Aleksandrijas Austrumu ost\u0101! Kaitbejas citadeles zeltainie akmens m\u016Bri mirdz\u0113ja zemesrag\u0101 aiz \u0161\u016Bpojo\u0161aj\u0101m koka zvejas laiv\u0101m."
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pat augstu debes\u012Bs m\u0113s dzird\u0113j\u0101m Viktorijas \u016Bdenskrituma d\u0101rdo\u0146u! Mosi-oa-Tunya \u016Bdenskrituma migl\u0101 iemirdz\u0113j\u0101s m\u0113ness varav\u012Bksne, kas stiep\u0101s p\u0101ri debes\u012Bm l\u012Bdz\u0101s izgaismotajam Viktorijas \u016Bdenskrituma tiltam."
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Savubona no Johannesburgas! Za\u013Cie vasaras koki rindoj\u0101s gar pils\u0113tas centra iel\u0101m, kam\u0113r m\u016Bsu kamanas sl\u012Bd\u0113ja p\u0101ri Nelsona Mandelas tilta diviem van\u0161u piloniem un spo\u017Eajai pils\u0113tas panor\u0101mai."
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hovzit no Keiptaunas! Plakanais Teibla kalns majest\u0101tiski sl\u0113j\u0101s pret\u012B vasaras zvaig\u017E\u0146otaj\u0101m debes\u012Bm. T\u0101 pak\u0101j\u0113 mirdz\u0113ja sarkanais Viktorijas laika pulkste\u0146a tornis, izgaismots panor\u0101mas rats un laivas ros\u012Bgaj\u0101 ostmal\u0101."
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Silts piekrastes gaiss Luand\u0101! No aug\u0161as, virs Sanmi\u0161elas cietok\u0161\u0146a baltajiem m\u016Briem, m\u0113s v\u0113roj\u0101m, k\u0101 palm\u0101m ieskaut\u0101 Avenida Marginal iela vij\u0101s gar visu Luandas l\u012Bci."
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sveicieni no Lagosas! Sv\u0113tku noska\u0146a piepild\u012Bja gaisu, kad m\u016Bsu kamanas sl\u012Bd\u0113ja p\u0101ri Lekki-Ikoyi tilta zeltainaj\u0101m tros\u0113m, kas savieno Ikoyi un Lekki ar Viktorijas salas \u017Eilbino\u0161o panor\u0101mu."
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Aso klints mas\u012Bvais gran\u012Bta jumols sl\u0113j\u0101s zem zvaigzn\u0113m, kad m\u0113s lidoj\u0101m p\u0101ri elegantajiem baltajiem H\xA0formas Abud\u017Eas pils\u0113tas v\u0101rtiem un T\u016Bksto\u0161gades parka mirdzo\u0161ajai str\u016Bklakai."
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Asslema no Tunisas! Augstu Sidi Bu Sa\u012Bd\u0101 ko\u0161i balt\u0101s m\u0101jas ar spilgti ziliem balkoniem raudz\u012Bj\u0101s p\u0101ri Tunisas l\u012Bcim. Man tik \u013Coti pat\u012Bk \u0161\u012Bs zil\u0101s durvis!"
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Merhba no Gozo! M\u0113s p\u0101rlidoj\u0101m p\u0101ri kalna gal\u0101 eso\u0161\u0101s \u010Citadellas mirdzo\u0161ajiem zeltainajiem m\u016Briem un v\u0113roj\u0101m, k\u0101 terasveida lauki pak\u0101peniski nosl\u012Bd lejup Vidusj\u016Bras virzien\u0101."
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ciao no Palermo! M\u0113s apmet\u0101m loku ap augstaj\u0101m Monte Pellegrino klint\u012Bm un pam\u0101j\u0101m zvejnieku laivi\u0146\u0101m palmu ieskautaj\u0101 ost\u0101\u2014zieme\u013Cbrie\u017Eiem \u013Coti patika silt\u0101 Sic\u012Blijas j\u016Bras br\u012Bze!"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "No Sorrento st\u0101vaj\u0101m piekrastes klint\u012Bm l\u012Bdz mums pac\u0113l\u0101s svaigu citronu reibino\u0161ais arom\u0101ts! Mazaj\u0101 Marina Grande l\u012Bc\u012Bt\u012B m\u016Bs sagaid\u012Bja paste\u013Cto\u0146os kr\u0101sotas m\u0101ji\u0146as un zvejas laivas."
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Buon Natale no Romas! M\u0113s sl\u012Bd\u0113j\u0101m tie\u0161i p\u0101ri mirdzo\u0161\u0101m zvaig\u017E\u0146u virten\u0113m un m\u0101j\u012Bg\u0101m bru\u0123\u0113t\u0101m ieli\u0146\u0101m, un no apak\u0161as pl\u016Bsto\u0161\u0101s tratoriju smar\u017Eas gandr\u012Bz nov\u0113rsa visas kamanas!"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gar Splitas palmu ieskauto Rivas promen\u0101di r\u0101maj\u0101 Adrijas j\u016Br\u0101 k\u0101 zelts atsp\u012Bd Diokleti\u0101na pils sen\u0101s balt\u0101 ka\u013C\u0137akmens arkas un ost\u0101 pietauvot\u0101s koka laivas."
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gezuar Kri\u0161tlindjet no Tir\u0101nas! Sv\u0113tku gaismas rot\u0101ja Tir\u0101nas piram\u012Bdas posmot\u0101s k\u0101pnes, kam l\u012Bdz\u0101s vij\u0101s laternu apgaismoti bulv\u0101ri un t\u0101l\u0101k\xA0\u2014 sniegotais Dajti kalns."
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Apsnigu\u0161i sveicieni no Belgradas! M\u0113s lidoj\u0101m gar\u0101m izgaismotajam baroka pulkste\u0146a tornim un Kalemegdana cietok\u0161\u0146a akmens va\u013C\u0146iem, no kuriem paveras skats uz Savas upi un Adas tilta mirdzo\u0161o smaili."
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vesele praznike no \u013Bub\u013Canas! Sniegs apsnidza slavenos za\u013Cos p\u016B\u0137us uz P\u016B\u0137u tilta, tie\u0161i blakus silti mirdzo\u0161aj\u0101m latern\u0101m un dzirksto\u0161ajai vecpils\u0113tas Ziemassv\u0113tku eglei."
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Zieme\u013Cbrie\u017Eiem \u013Coti patika lidot p\u0101ri Bori pilij S\u0113ke\u0161feh\u0113rv\u0101r\u0101! T\u0101s romantisk\u0101s akmens arkas un terakotas jumta tor\u0146i mirdz\u0113ja starp sniegotajiem m\u016B\u017Eza\u013Cajiem kokiem \u0161aj\u0101 saltaj\u0101 Ung\u0101rijas nakt\u012B."
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kr\u0101\u0161\u0146s lidojums p\u0101ri Donavai Bratislav\u0101! \u010Cetri balt\u0101s Bratislavas pils tor\u0146i sp\u012Bd\u0113ja sniegotaj\u0101 kaln\u0101 tie\u0161i blakus fut\u016Bristiskajam lidojo\u0161\u0101 \u0161\u0137\u012Bv\u012B\u0161a pilonam uz NLO\xA0tilta."
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Pr\u0101gas simts tor\u0146u \u0161arms bija rot\u0101ts piln\u0101 sv\u0113tku spo\u017Eum\u0101! Senlaic\u012Bgi zeltain\u0101s laternas izgaismo K\u0101r\u013Ca tilta smil\u0161akmens arkas un gotisko Vecpils\u0113tas tilta torni p\u0101ri ledainajai Vltavai."
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Skat\xA0\u2014 v\u0113l viens lidojo\u0161ais \u0161\u0137\u012Bv\u012Btis nakts debes\u012Bs! Katovices ikonisk\u0101, sl\u012Bp\u0101 Spodek ar\u0113na mirdz\u0113ja ko\u0161\u0101 zelta, zilganza\u013C\u0101 un violet\u0101 kr\u0101s\u0101 l\u012Bdz\u0101s Kult\u016Bras rajona sniegotajiem laukumiem."
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Klusa nakts, sniegota nakts Zalcburg\u0101! Augstu virs paste\u013Cto\u0146os kr\u0101sotaj\u0101m fas\u0101d\u0113m Zalcahas upes krast\u0101 uz Alpu virsot\u0146u fona mirdz\u0113ja Hoenzalcburgas cietok\u0161\u0146a balt\u0101s sienas."
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Malks svaiga \u0160veices gaisa Lucern\u0101! Aiz mums slejoties sniegotajam Pil\u0101ta kalnam, m\u0113s p\u0101rlidoj\u0101m p\u0101ri izgaismotajam koka Kapelas tiltam un asto\u0146st\u016Bru \u016Bdenstornim pie Reisas upes."
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mmm, sniegotaj\u0101 Nirnbergas gais\u0101 virmoja pipark\u016Bku smar\u017Ea! M\u0113s ziben\u012Bgi palidoj\u0101m gar\u0101m Imperatora pilij un trauc\u0101mies taisni uz Kristus b\u0113rni\u0146a Ziemassv\u0113tku tirdzi\u0146a sarkanbaltsarkanajiem nami\u0146iem. Gandr\u012Bz apst\u0101jos, lai uzkostu!"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Froe vainahten no Berl\u012Bnes! Sniegotaj\u0101 Par\u012Bzes laukum\u0101 silti pro\u017Eektori izgaismo se\u0161as smil\u0161akmens kolonnas un za\u013Co \u010Detru bronzas zirgu vilkto karieti pie Brandenburgas v\u0101rtiem net\u0101lu no sv\u0113tku gaism\u0101s izgaismot\u0101m liep\u0101m."
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Moin no Hamburgas pie Elbas! Elbas filharmonijas vi\u013C\u0146veid\u012Bgais stikla jumts un \u0160peiher\u0161tates sarkano \u0137ie\u0123e\u013Cu noliktavu kan\u0101li izgaismoja dzestro ziemas nakti."
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gleideli Jul un patiesa ziemas omul\u012Bbas saj\u016Bta Kopenh\u0101gen\u0101! Kr\u0101sainas 17.\xA0gadsimta rindu m\u0101jas ar divsl\u012Bpju jumtiem un klasiski koka ku\u0123i rindojas gar N\u012Bhavnas kan\u0101lu, ko rot\u0101 siltas sv\u0113tku gaismi\u0146as."
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sl\u012Bdot p\u0101ri Stokholmas ledainajiem \u016Bde\u0146iem! Zelt\u012Btie tr\u012Bs kro\u0146i Stokholmas r\u0101tsnama sarkan\u0101 \u0137ie\u0123e\u013Cu tor\u0146a gal\u0101 sp\u012Bd\u0113ja p\u0101ri akmens tiltam, un t\u0101l\u0101k bija redzami Gamla Stan siltos to\u0146os kr\u0101sotie frontoni."
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sniegota nakts Tronheim\u0101! M\u0113s laid\u0101mies p\u0101ri vecpils\u0113tas tilta sarkanajam koka v\u0101rtu lokam un apbr\u012Bnoj\u0101m Nidelvas upes krastos rindoto, kr\u0101saino Bryggene koka piest\u0101t\u0146u ainavu."
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frolik kerstfeist no Amsterdamas! Velosip\u0113di rindoj\u0101s pie \u0137ie\u0123e\u013Cu tilta p\u0101r kan\u0101lu, ko rot\u0101ja gaismi\u0146u virtenes. Zem m\u016Bsu kaman\u0101m mirdz\u0113ja \u0161aur\u0101s m\u0101jas ar pak\u0101pienveida zelmi\u0146iem un sv\u0113tku gaism\u0101s izgaismota laiva kan\u0101l\u0101."
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik omul\u012Bgs tirdzi\u0146\u0161 Antverpen\u0113! Lej\u0101, Grote Markt laukum\u0101, koka tirdzniec\u012Bbas nami\u0146i un milz\u012Bga, spo\u017Ei izgaismota Ziemassv\u0113tku egle pie\u0161\u0137\u012Bra sv\u0113tku noska\u0146u laukumam, virs kura slej\u0101s grezn\u0101s \u0123il\u017Eu \u0113kas un katedr\u0101les smaile. Gandr\u012Bz apst\u0101jos, lai nobaud\u012Btu vafeles!"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir no Par\u012Bzes! M\u0113s zemu p\u0101rlidoj\u0101m p\u0101ri S\u0113nas akmens tiltiem, pal\u0113c\u0101mies gar\u0101m augstajam, tum\u0161ajam Eife\u013Ca tornim un sajut\u0101m, k\u0101 no Par\u012Bzes namu jumtiem vilina tikko ceptu smalkmaiz\u012B\u0161u smar\u017Ea. Nesaki r\u016B\u0137iem, ka es pal\u016Br\u0113ju!"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cik pasakaina ieleja Luksemburgas pils\u0113t\u0101! Bokas kazem\u0101tu akmens arkas mirdz\u0113ja augstu uz sniegot\u0101s klints, kas pac\u0113l\u0101s p\u0101r Grundas m\u0101ju \u0161\u012Bfera jumtiem gar Alzetes upi."
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir no Montekarlo! M\u0113s laideni p\u0101rlidoj\u0101m p\u0101ri senajai pilij, kas slejas augstu uz klin\u0161ain\u0101s kraujas, un saskait\u012Bj\u0101m desmitiem baltu laivu, kas \u0161\u016Bpoj\u0101s lej\u0101, Erkila ost\u0101. Ne l\u0101stekas, ne sniegp\u0101rsli\u0146as\xA0\u2014 nek\u0101 no ziemas!"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Augstu sniegotajos Pirenejos Enkamp\u0101! Zieme\u013Cbrie\u017Eiem \u013Coti patika \u0161is spirgtais kalnu gaiss, kam\u0113r m\u0113s lidoj\u0101m gar\u0101m akmens un \u0161\u012Bfera kalnu nami\u0146iem un senam arkveida tiltam p\u0101r upi."
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bones Festes no Barselonas! No kr\u0101sain\u0101s fl\u012B\u017Eu moza\u012Bku terases Guela park\u0101 paman\u012Bj\u0101m augstos zeltainos Sagrada Fam\xEDlia tor\u0146us, kas mirdz\u0113ja pret\u012B j\u016Brai. Kas par skatu!"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nakts br\u012Bnumi Madrides Retiro park\u0101! Lielais stikla Krist\u0101la pils paviljons mirdz\u0113ja k\u0101 milz\u012Bga zelta laterna, atspogu\u013Cojoties d\u012B\u0137a \u016Bde\u0146os tie\u0161i zem m\u016Bsu kaman\u0101m."
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas no\u010Des no silt\u0101s Seviljas! M\u0113s aplidoj\u0101m apk\u0101rt Sp\u0101nijas laukuma pla\u0161aj\u0101m \u0137ie\u0123e\u013Cu ark\u0101d\u0113m un kr\u0101\u0161\u0146ajiem keramikas tilti\u0146iem. \u0160eit nav ne sniegp\u0101rsli\u0146as!"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sav\u012Bra \u0161ovakar patie\u0161\u0101m attaisnoja savu V\u0113jain\u0101s pils\u0113tas iesauku\xA0\u2014 Atlantijas oke\u0101na br\u0101zmas padar\u012Bja nolai\u0161anos par \u012Bstu piedz\u012Bvojumu! Zem m\u016Bsu kaman\u0101m l\u012Bdz\u0101s spilgti zilu koka zvejas laivu rind\u0101m mirdz\u0113ja zelta kr\u0101sas nocietin\u0101jums Sqala du Port."
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Zem Sah\u0101ras zvaig\u017E\u0146u segas Kif\u0101! M\u0113s p\u0101rlidoj\u0101m p\u0101ri kr\u0101sainiem smil\u0161akmens pagalmiem un date\u013Cpalm\u0101m, kas kuploja ap klusu o\u0101zes d\u012B\u0137\u012Bti l\u012Bdz\u0101s smil\u0161u k\u0101p\u0101m."
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Silta S\u0101helas nakts Kudugu! M\u0101la m\u0101jas ap iek\u0161pagalmiem, kas rot\u0101tas ar \u0123eometriskiem Burkinafaso rakstiem, un senie baobaba koki ar platajiem stumbriem viz\u0113ja gar laternu apgaismotaj\u0101m sarkan\u0101 m\u0101la alej\u0101m."
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Afehja Pa no Akras! Meln\u0101s zvaigznes laukum\u0101 Neatkar\u012Bbas arkas pla\u0161ais baltais loks spilgti izc\u0113l\u0101s zeltaino pro\u017Eektoru gaism\u0101 blakus palmu ieskaut\u0101m alej\u0101m un kr\u0101sot\u0101m zvejas kanoe laiv\u0101m."
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Salds kakao siltaj\u0101 v\u0113j\u0101 virs Divo! M\u0113s palidoj\u0101m gar\u0101m ar sv\u0113tku gaismi\u0146u virten\u0113m izrot\u0101t\u0101m terakotas kr\u0101sas verand\u0101m, kakao koku birz\u012Bm un augst\u0101m palm\u0101m za\u013Co pakalnu pak\u0101j\u0113."
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "P\u0101ri za\u013Cajai Bongas kalnu gr\u0113dai uz Gbarngu! M\u0113s paman\u012Bj\u0101m apa\u013Cu, ar salmu jumtu kl\u0101tu palavas paviljonu, siltos \u0137ie\u0123e\u013Cu to\u0146os ietur\u0113tas verandas un arkveida tiltu p\u0101r D\u017Eoras upi."
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Silts tropu vakars Bo pils\u0113t\u0101 Sjerraleon\u0113! Paste\u013Cto\u0146os kr\u0101sotais pils\u0113tas pulkste\u0146a tornis un izgaismot\u0101s veikalu verandas gar palmu ieskauto bulv\u0101ri m\u016Bs sagaid\u012Bja ar priec\u012Bgu sveicienu."
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Augstu Gvinejas Futas D\u017Ealonas kalnien\u0113, Lab\u0113 pils\u0113t\u0101! M\u0113s palidoj\u0101m gar\u0101m apa\u013C\u0101m, ar salmu jumtiem kl\u0101t\u0101m m\u0101j\u0101m, ko izgaismoja laternas, turpat pie smil\u0161akmens klint\u012Bm un kr\u0101\u010Daina \u016Bdenskrituma."
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cik silta Atlantijas oke\u0101na nakts Dakar\u0101! Paste\u013Cto\u0146u okeru un terakotas m\u0101jas gar Gore salas izliekto ostu mirdz\u0113ja l\u012Bdz\u0101s kr\u0101sainaj\u0101m Seneg\u0101las koka pirog\u0101m mier\u012Bgaj\u0101 j\u016Br\u0101."
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches no Santakrusas de Tenerifes! M\u0113s palidoj\u0101m gar\u0101m baltajai vi\u013C\u0146a formas koncertz\u0101lei un vecajam vulk\u0101nisk\u0101 akmens fortam, un aiz palm\u0101m sl\u0113j\u0101s augsti kalni!"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boa noite no Lisabonas! Belenas tor\u0146a grebtie ka\u013C\u0137akmens balkoni un sargtor\u0146i mirdz\u0113ja silt\u0101 zelta gaism\u0101 Te\u017Eu upes krast\u0101, un aiz t\u0101 viz\u0113ja izgaismotais tilts 25\xA0de Abril Bridge."
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Bilbao! Gar Nervjonas upi m\u0113s sl\u012Bd\u0113j\u0101m gar\u0101m izgaismotaj\u0101m Teatro Arriaga di\u017Eenaj\u0101m ark\u0101m un vecpils\u0113tas mirgojo\u0161aj\u0101m Ziemassv\u0113tku gaismi\u0146\u0101m."
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bonsoir no Tul\u016Bzas, Roz\u0101 pils\u0113tas! Siltos roz\u0101 \u0137ie\u0123e\u013Cu to\u0146os mirdzo\u0161\u0101s \u0113kas un sen\u0101s Pont Neuf akmens arkas izgaismoja mums Garonnas upes krastus."
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "K\u0101 pils, kas pace\u013Cas no zvaigzn\u0113m! Monsenmi\u0161elas viduslaiku akmens va\u013C\u0146i un sl\u0101nek\u013Ca jumtu puduri atspogu\u013Cojas sudrabr\u0101maj\u0101 Normandijas l\u012Bc\u012B zem m\u016Bsu kaman\u0101m."
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Londonas! Pat Da\u0161ers piebremz\u0113ja skr\u0113jienu, lai apbr\u012Bnotu zili un zeltaini izgaismoto Tauera tiltu, kas stiepjas p\u0101ri Temzai tie\u0161i blakus Londonas Tauera senajiem akmens m\u016Briem."
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nadolig Llauen no Velsas! Svonzi l\u012B\u010Da gal\u0101 baltais asto\u0146st\u016Brainais Mamblsas b\u0101kas tornis un Viktorijas laikmeta mols r\u0101d\u012Bja ce\u013Cu m\u016Bsu kaman\u0101m p\u0101r l\u012Bkumoto promen\u0101di."
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak, k\u0101 mirdz\u0113ja Liverp\u016Bles piekraste pie M\u0113rsijas upes! Royal Albert Dock doku sarkano \u0137ie\u0123e\u013Cu kolon\u0101des un P\u012Brhedu piest\u0101tnes varen\u0101s akmens fas\u0101des silti atspogu\u013Coj\u0101s \u016Bden\u012B."
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sarmota Skotijas nakts Edinburg\u0101! Augstu virs vulk\u0101nisk\u0101s pils klints Edinburgas pils izgaismotie akmens va\u013C\u0146i sarg\u0101ja parka Princes Street Gardens s\u012Bk\u0101m gaismi\u0146\u0101m rot\u0101tos kokus."
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "S\u0101\u013Cas j\u016Bras \u0161\u013Cakatas virs Duglasas l\u012B\u010Da Menas sal\u0101! M\u0113s ziben\u012Bgi palidoj\u0101m gar\u0101m senajam akmens Patv\u0113ruma tornim uz Konisteras klints, dodoties kr\u0101sain\u0101s gaism\u0101s mirdzo\u0161\u0101s piej\u016Bras promen\u0101des virzien\u0101."
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Dublinas! Tr\u012Bs senlaic\u012Bgas laternas rot\u0101ja g\u0101j\u0113ju tilta Ha'penny balto \u010Duguna arku, savienojot v\u0113sturisk\u0101s Temple Bar ielas tie\u0161i p\u0101ri Lifijas upei."
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Belf\u0101stas! V\u0113sturiskajos ku\u0123u b\u016Bves st\u0101pe\u013Cos pie Belf\u0101stas l\u012B\u010Da st\u016Brainie sudraba ku\u0123u priek\u0161gali krastmal\u0101 mirdz\u0113ja silt\u0101 zelta un ziemas zil\u0101 gaism\u0101."
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Net\u0101lu no \u0160enonas estu\u0101ra \u012Arij\u0101! M\u0113s aplidoj\u0101m Bunratijas pils \u010Detrus akmens tor\u0146us un balt\u0101s, ar salmu jumtiem kl\u0101t\u0101s m\u0101ji\u0146as pie upes arkveida tilta."
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ileg j\xF3l no sniegot\u0101s Akureiri! Za\u013C\u0101 zieme\u013Cbl\u0101zma dejoja p\u0101r fjordu, kam\u0113r pils\u0113tas slavenie sarkanie sirds formas luksofori mudin\u0101ja m\u016Bs piebremz\u0113t un apbr\u012Bnot skatu!"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Virs Sanfilipes Fogu sal\u0101! M\u016Bs sagaid\u012Bja silti izgaismotas paste\u013Cto\u0146u m\u0101jas oke\u0101na vi\u013C\u0146u apskaloto klin\u0161u mal\u0101, bet aiz pils\u0113ti\u0146as majest\u0101tiski sl\u0113j\u0101s varenais vulk\u0101ns Pico do Fogo."
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Subantarktiskaj\u0101 Dienvidd\u017Eord\u017Eij\u0101 pol\u0101rstacija ar sarkano jumtu Gr\u012Btviken\u0101 un p\u0113tniec\u012Bbas ku\u0123is King Edward Cove l\u012Bc\u012B mirdz\u0113ja zem robain\u0101m, led\u0101ju kl\u0101taj\u0101m kalnu virsotn\u0113m."
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Patagonijas mal\u0101 Puntaarenas\u0101! Kr\u0101sain\u0101s m\u0101jas ar sk\u0101rda jumtiem kalna nog\u0101z\u0113 un vec\u0101 Loreto mola koka p\u0101\u013Ci, ko sk\u0101ris laika zobs, viz\u0113ja gar zvaig\u017E\u0146oto Magel\u0101na \u0161aurumu."
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad no Buenosairesas! M\u0113s p\u0101rlidoj\u0101m p\u0101ri Nacion\u0101l\u0101 kongresa mirdzo\u0161ajam tirk\u012Bza kupolam, kam\u0113r vasaras ugu\u0146o\u0161ana un violet\u0101s \u017Eakarandas izgaismoja Plaza del Congreso!"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Silta vasaras v\u0113sma no Laplatas upes Montevideo! M\u0113s sekoj\u0101m Rambla za\u013Cajiem z\u0101lieniem l\u012Bdz pat Punta Bravas b\u0101kai, kas slejas klin\u0161ain\u0101 zemesrag\u0101."
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u0160aj\u0101 vakar\u0101 Kordovas parks Parque Sarmiento mirdz\u0113ja spo\u017Ei! B\u0101ka Faro del Bicentenario k\u0101 milz\u012Bga, mirdzo\u0161a sv\u0113tku egle sl\u0113j\u0101s blakus mimozlapu d\u017Eakarand\u0101m, baltajam arkveida tiltam un r\u0101majai lag\u016Bnai."
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sanpaulu prot izgaismot vasaras nakti! Estaiadas tilta ikoniskais X\xA0formas balsts un \u0161\u0137\u0113rs\u0101m izvietot\u0101s platformas sv\u0113tku kr\u0101s\u0101s mirdz\u0113ja virs Pinjeirusas upes."
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Lidojums virs br\u012Bni\u0161\u0137\u012Bg\u0101s Riode\u017Eaneiro pils\u0113tas! Mirdzo\u0161i funikulieri sl\u012Bd\u0113ja aug\u0161up Cukurgalvas kaln\u0101, savuk\u0101rt baltas buru laivas un palm\u0101m ieskautais Botafogo l\u012Bcis mirdz\u0113ja zem zvaigzn\u0113m."
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoi gar piekrasti D\u017Eord\u017Etaun\u0101! Sarkanbalti sv\u012Btrain\u0101 b\u0101ka un balt\u0101s verandas ar sl\u0113\u0123iem gar Atlantijas oke\u0101na piekrastes aizsargm\u016Bri pal\u012Bdz\u0113ja mums viegli atrast ce\u013Cu."
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ziben\u012Bgi palidoj\u0101m gar\u0101m Kingstaunas akmens ark\u0101m! M\u0113s pam\u0101j\u0101m senajam \u0160arlotes cietoksnim, kam\u0113r lej\u0101 mier\u012Bgaj\u0101 Sentvinsentas l\u012Bc\u012B klusi \u0161\u016Bpoj\u0101s buru laivas."
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sv\u0113tku sveicieni no Sentl\u016Bsijas! M\u0113s palidoj\u0101m gar\u0101m kr\u0101sain\u0101m m\u0101ji\u0146\u0101m ar verand\u0101m palmu ieskaut\u0101 l\u012B\u010Da krast\u0101, kam\u0113r tepat j\u016Br\u0101 majest\u0101tiski sl\u0113j\u0101s Pitonu kalnu dv\u012B\u0146u virsotnes."
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Felices Fiestas no Sanhuanas vecpils\u0113tas! Man pat\u012Bk \u0161\u012Bs silt\u0101s v\u0113smas M\u0113s trauc\u0101mies lejup pa Fortalezas ielu, gar\u0101m ko\u0161ajiem balkoniem un milz\u012Bgai sv\u0113tku eglei."
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Atpaka\u013C \u012Bst\u0101 Arktikas snieg\u0101 virs N\u016Bkas! Virs m\u016Bsu galv\u0101m dejoja za\u013C\u0101 zieme\u013Cbl\u0101zma, kam\u0113r m\u0113s lidoj\u0101m p\u0101ri Koloni\u0101l\u0101s ostas kr\u0101sainaj\u0101m m\u0101j\u0101m, peldo\u0161ajiem aisbergiem un sniegotajam Sermitsijakas kalnam."
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Salti un sniegoti sveicieni no Grandfolsas-Vindzoras \u0145\u016Bfaundlend\u0101! M\u0113s ziben\u012Bgi trauc\u0101mies p\u0101ri sniegotiem eg\u013Cu me\u017Eiem un izgaismotajam tiltam virs Eksploitsas upes kr\u0101\u010Dainajiem, ledainajiem \u016Bdenskritumiem."
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Labradorasitij\u0101 gan j\u0101sa\u0123\u0113rbjas silti! M\u0113s sekoj\u0101m laternu izgaismot\u0101m sl\u0113po\u0161anas tak\u0101m gar aizsalu\u0161o Litlvabu\u0161a ezeru, kam\u0113r virs sniega smagaj\u0101m egl\u0113m zaigoja za\u013C\u0101 zieme\u013Cbl\u0101zma."
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tikko trauc\u0101mies lejup pa sniegoto Viktorijas ielu \u0160arlottaun\u0101! \u0136ie\u0123e\u013Cu \u0113ku fas\u0101des, spo\u017Ei izgaismota arka un mirdzo\u0161a sv\u0113tku egle pie\u0161\u0137\u012Bra \u0161ai nelielajai salas ieli\u0146ai \u012Bpa\u0161i omul\u012Bgu un viesm\u012Bl\u012Bgu noska\u0146u."
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoi un priec\u012Bgus Ziemassv\u0113tkus no D\u0101rtmutas! Ko\u0161i kr\u0101sot\u0101s zvejnieku b\u016Bdi\u0146as Fisherman's Cove l\u012Bc\u012B mirdz\u0113ja p\u0101ri ledainajai ostai, kam\u0113r pie piest\u0101tnes \u0161\u016Bpoj\u0101s maza izgaismota zvejas laiva!"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "P\u0101r sniegoto Sentd\u017Eonsas Kara\u013Ca laukumu pl\u016Bda m\u016Bzikas ska\u0146as! M\u0113s aplidoj\u0101m divl\u012Bme\u0146u estr\u0101di, kuras jumtu rot\u0101ja neliels misi\u0146a kornets, un to iesk\u0101va ziemas koki, za\u013Ci parka soli\u0146i un silti mirdzo\u0161as laternas."
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad no Karakasas! Zem Cerro El \xC1vila lampi\u0146\u0101m izrot\u0101t\u0101 Plaza Altamira promen\u0101de jau ir gatava Ziemassv\u0113tku skritu\u013Co\u0161anai\u2014brie\u017Ei gandr\u012Bz uzm\u0113r\u012Bja skritu\u013Cslidas pie soli\u0146iem!"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tie\u0161i Amazones sird\u012B\xA0\u2014 Manaus\u0101! Kora\u013C\u013Cu kr\u0101sas Amazones te\u0101tris un t\u0101 za\u013Co un zelta fl\u012B\u017Eu kupols mirdz\u0113ja virs vi\u013C\u0146u moza\u012Bkas laukuma akme\u0146iem un milz\u012Bgaj\u0101m Viktorijas \u016Bdensroz\u0113m."
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boas Festas no Matugrosu \u0161tata net\u0101lu no Kujabas! Sarkan\u0101s smil\u0161akmens klintis iesk\u0101va augsto, baltaj\u0101 putu pl\u012Bvur\u0101 kr\u012Bto\u0161o V\xE9u de Noiva \u016Bdenskritumu, un pat zieme\u013Cbrie\u017Ei zi\u0146k\u0101r\u012Bgi atskat\u012Bj\u0101s, lai to apl\u016Bkotu!"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Augstu Peru Andos virs Ma\u010Du Pik\u010Du! Sen\u0101s inku akmens terases un st\u0101v\u0101, za\u013C\u0101 Huainapi\u010Du virsotne izskat\u012Bj\u0101s patiesi ma\u0123iski zem zvaig\u017E\u0146otaj\u0101m debes\u012Bm augstu kalnos."
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oke\u0101na v\u0113sma m\u016Bs pavad\u012Bja gar Mirafloresas augstaj\u0101m, za\u013Cojo\u0161aj\u0101m klint\u012Bm Lim\u0101! M\u0113s palidoj\u0101m gar\u0101m ko\u0161aj\u0101m moza\u012Bk\u0101m rot\u0101taj\u0101m M\u012Blest\u012Bbas parka sien\u0101m un sv\u012Btrainajai b\u0101kai, kas slej\u0101s augstu virs oke\u0101na vi\u013C\u0146iem."
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Silts sv\u0113tku prieks Gvajakil\u0101! Ros\u012Bgaj\u0101 upes krastmal\u0101 Malekon\u0101 milz\u012Bgais izgaismotais panor\u0101mas rats mirdz\u0113ja tie\u0161i blakus kr\u0101sainajiem nami\u0146iem, kas k\u0101pa aug\u0161up Santaanas pakaln\u0101!"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Augstu Andu kalnos virs Bogotas! M\u0113s sl\u012Bd\u0113j\u0101m p\u0101ri La Candelaria kr\u0101sainajiem balkoniem un mirdzo\u0161aj\u0101m sv\u0113tku gaismi\u0146\u0101m, kam\u0113r Monserates tro\u0161u vagoni\u0146\u0161 k\u0101pa aug\u0161up uz izgaismoto kalna virsotni."
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\u0113rojot ku\u0123i, kas \u0161\u0137\u0113rso Panamas kan\u0101lu pie Kokosolo! Spilgti zeltainas gaismas stari izgaismoja mas\u012Bv\u0101s \u016Bdens sl\u016B\u017Eu kameras, un t\u0101l\u0101k aiz kan\u0101la pac\u0113l\u0101s elegantais Atlantijas tilts."
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kr\u0101\u0161\u0146a tropu pietura net\u0101lu no Montegobejas! M\u0113s laid\u0101mies p\u0101ri Dunn\u2019s River \u016Bdenskrituma ka\u013C\u0137akmens teras\u0113m, pa kur\u0101m \u016Bdens kask\u0101d\u0113m g\u0101z\u0101s lejup, ietekot r\u0101maj\u0101, m\u0113nessgaismas sudrab\u0101 mirdzo\u0161aj\u0101 l\u012Bc\u012B."
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Lidojam p\u0101ri Santodomingo koloni\u0101lajam kvart\u0101lam! M\u0113s palidoj\u0101m gar\u0101m senaj\u0101m ka\u013C\u0137akmens ark\u0101m Kolumba pil\u012B, kas slej\u0101s virs palmu ieskaut\u0101 laukuma un izgaismot\u0101 tilta p\u0101r Osamas upi."
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Prieka pilni smaidi virs Eolas ezera Orlando! M\u0113s palidoj\u0101m gar\u0101m kr\u0101sainajai str\u016Bklakai un milz\u012Bgajai sv\u0113tku eglei ezera krast\u0101, k\u0101 ar\u012B baltaj\u0101m gulbju laivi\u0146\u0101m, kuru rot\u0101t\u0101s galvi\u0146as greznoja t\u0101das pa\u0161as mazas sarkanas cepur\u012Btes k\u0101 man\u0113j\u0101!"
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tagad saprotu, k\u0101p\u0113c Atlantu sauc par pils\u0113tu me\u017E\u0101! Labi, ka mani zieme\u013Cbrie\u017Ei lieliski prot apiet koku galotnes \u2014 trauc\u0101mies p\u0101ri P\u012Bdmontas parkam un gandr\u012Bz piest\u0101j\u0101m pie jauk\u0101s lapenes uz tilta uz kakao pauzi!"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Maigs piej\u016Bras kantr\u012B vakars \u010C\u0101rlston\u0101! Paste\u013Cto\u0146u kara\u013Ca D\u017Eord\u017Ea laikmeta rindu m\u0101jas Rainbow Row mirdz\u0113ja aiz pundurpalm\u0101m un senlaic\u012Bg\u0101m latern\u0101m, kas izvietotas gar v\u0113sturisko bru\u0123\u0113to ielu."
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ak, cik \u013Coti zieme\u013Cbrie\u017Eiem patika Pulena parks Roli pils\u0113t\u0101! Tur lej\u0101 kurs\u0113 mazs sv\u0113tku vilcieni\u0146\u0161, un zieme\u013Cbrie\u017Ei \u013Coti v\u0113l\u0113j\u0101s piest\u0101t, lai izbrauktu ar\u012B karusel\u012B! Varb\u016Bt n\u0101kamgad, draugi!"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "P\u0101ri kalniem un uz \u010C\u0101rlstonu Rietumvird\u017E\u012Bnij\u0101! \u0160tata Kapitolija zelt\u012Btais kupols mirdz\u0113ja tik spo\u017Ei, ka to var\u0113ju saskat\u012Bt jau no daudzu kilometru att\u0101luma. Visas ze\u0137es ir piepild\u012Btas!"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveicieni no \u0145\u016Bport\u0146\u016Bsas! K\u0101ds bija izrot\u0101jis akmens lauvas pie Lauvu tilta ar lieliem sv\u0113tku vainagiem un ko\u0161\u0101m sarkan\u0101m lent\u0113m. Tas mani krietni uzjautrin\u0101ja. Kaut j\u016Bs var\u0113tu tos redz\u0113t!"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ku\u015B, cik kluss \u0161onakt virs Taidalbeisinas Va\u0161ington\u0101! Pie D\u017Eefersona memori\u0101la piebremz\u0113ju kamanas, lai zieme\u013Cbrie\u017Ei var\u0113tu pal\u016Bkoties uz savu atspulgu blakus mirdzo\u0161ajiem \u0137ir\u0161u kokiem."
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoj no Baltimoras Iek\u0161\u0113j\u0101s ostas! M\u0113s palidoj\u0101m gar\u0101m augstam, senam buruku\u0123im sv\u0113tku gaismi\u0146\u0101s un mirdzo\u0161ajam stikla piram\u012Bdas formas akv\u0101rijam pie \u016Bdens. Pieklusin\u0101ju zvani\u0146us, lai zilie krabji var\u0113tu gul\u0113t!"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cik iespaid\u012Bgs skats Vilmington\u0101! Se\u0161as lielas, mirdzo\u0161as sv\u0113tku egles rindoj\u0101s starp v\u0113sturisk\u0101s d\u0101rza kolon\u0101des marmora kolonn\u0101m. Es dom\u0101ju, ka elfiem patiktu \u0161\u0101di izrot\u0101t m\u016Bsu lieveni!"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u0160eit, Her\u0161ij\u0101, gais\u0101 patie\u0161\u0101m var sajust \u0161okol\u0101des smar\u017Eu! M\u0113s palidoj\u0101m gar\u0101m mazam sv\u0113tku vilcieni\u0146am, kas vij\u0101s cauri me\u017Eam, un nu es noteikti esmu peln\u012Bjis gl\u0101zi piena un da\u017Eus cepumus!"
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sniegot\u0101 D\u017E\u0113rsijas krasta v\u0113sma Asburijas park\u0101! Retro stila apa\u013Cas lampas izgaismo koka taci\u0146as, kas ved uz vara jumta Convention Hall pas\u0101\u017Eu p\u0101r Atlantijas oke\u0101na vi\u013C\u0146iem."
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveiciens no \u0145ujorkas! Es pac\u0113lu cepuri, sveicinot Br\u012Bv\u012Bbas statujas mirdzo\u0161o l\u0101pu ost\u0101, kam\u0113r mums priek\u0161\u0101 sarkanza\u013C\u0101s gaism\u0101s iemirdz\u0113j\u0101s visa Manhetenas panor\u0101ma! \u0145ujork\u0101 \u0161ovakar gan \u012Bsta ros\u012Bba!"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Svaigs sniegs kl\u0101j H\u0101rtfordu! Lidojot gar\u0101m Marka Tvena biju\u0161ajai m\u0101jai, es tai priec\u012Bgi pam\u0101ju! Vai zin\u0101ji, ka vi\u0146\u0161 pats reiz uzrakst\u012Bja sv\u0113tku v\u0113stuli, izlikdamies par mani? Vi\u0146am tas izdev\u0101s t\u012Bri labi!"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi\u013C\u0146i triec\u0101s pret \u0145\u016Bportas sniegoto Cliff Walk taku Rodailend\u0101! Augstu oke\u0101na krasta klint\u012B silti zeltain\u0101 gaism\u0101 mirdz\u0113ja Breikersas savrupm\u0101jas varen\u0101s ka\u013C\u0137akmens arkas."
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cik m\u0101j\u012Bga, sniegota nakts Boston\u0101! \u0160tata nama spo\u017Eo zelta kupolu paman\u012Bju jau pa gabalu, un liel\u0101 Ziemassv\u0113tku egle t\u0101 priek\u0161\u0101 B\u012Bkonhil\u0101 sagaid\u012Bja kamanas ar vissilt\u0101ko sveicienu."
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sniegaini sveicieni no Man\u010Destras \u0145\u016Bhemp\u0161\u012Br\u0101! M\u016Bsu kamanas sl\u012Bd\u0113ja gar aizsalu\u0161o Merimakas upi, palidojot gar\u0101m mirdzo\u0161aj\u0101m sarkano \u0137ie\u0123e\u013Cu Amoskeagas r\u016Bpn\u012Bcas \u0113k\u0101m, ziemas kokiem, ko rot\u0101ja gaismi\u0146as, un centra tor\u0146iem ar za\u013Cajiem kupoliem."
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u012Asta Vermontas ziemas burv\u012Bba B\u0113rlingtonas tuvum\u0101! Klasisks, tum\u0161sarkans koka tilts ar jumtu, kas mirdz silt\u0101 laternu gaism\u0101, p\u0101ri aizsalu\u0161am strautam zem sniegotajiem Za\u013Cajiem kalniem."
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoi no sniegot\u0101 Old Port rajona Portlend\u0101, Menas \u0161tat\u0101! Lej\u0101 uz bru\u0123\u0113t\u0101s piest\u0101tnes \u012Bsti om\u0101ru murdi ar kr\u0101sain\u0101m boj\u0101m un mirgojo\u0161\u0101m lampi\u0146\u0101m tika sakrauti milz\u012Bg\u0101 sv\u0113tku egl\u0113 \u2014 un pa\u0161\u0101 galotn\u0113 mirdz izgaismots sarkans om\u0101rs!"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no sniegot\u0101s Kvebekas pils\u0113tas! Virs Vec\u0101s Kvebekas slej\u0101s grezni za\u013Ci vara tor\u0146i, bet Dufferina teras\u0113 mirdz\u0113ja izgaismota koka kamani\u0146u trase. Augstu virs aizsalu\u0161\u0101s Sentlorensas upes viss atmirdz\u0113ja sv\u0113tku gaism\u0101s."
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u017Doiju nuel no Monre\u0101las! \u017Dana Drapo park\u0101 milz\u012Bg\u0101 Biosf\u0113ras t\u0113rauda re\u017E\u0123a lode mirdz\u0113ja smaragda un zelta kr\u0101s\u0101, tai blakus bija slidotava un \u017Daka Kartj\u0113 tilts."
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Kan\u0101das galvaspils\u0113tas! Miera tornis un Parlamenta kalna za\u013Cie vara jumti viz\u0113ja augstu p\u0101r aizsalu\u0161o Otavas upi. Laiks nobaud\u012Bt k\u0101du siltu ziemas gardumu, pirms dodamies t\u0101l\u0101k!"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Atpaka\u013C Arktikas augstien\u0113 virs Ik\u0101luitas! Akmens inuk\u0161uks st\u0101v uz sniegotas kores zem za\u013C\u0101m zieme\u013Cbl\u0101zmas m\u0113l\u0113m, kas viz p\u0101r kr\u0101sain\u0101m m\u0101j\u0101m un Frobi\u0161era l\u012B\u010Da j\u016Bras ledu."
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sarmota nakts, kur\u0101 Ont\u0101rio ezers satiekas ar Sentlorensas upi Kingston\u0101\u2026 V\u0113sturisk\u0101 M\u0113rnija tor\u0146a apa\u013C\u0101s ka\u013C\u0137akmens sienas viz\u0113ja uz sniegot\u0101 pakalna blakus ledainajam ezera krastam."
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dzestra nakts virs Toronto! Lidojot p\u0101ri Ont\u0101rio ezeram, m\u0113s vad\u012Bj\u0101mies p\u0113c liel\u0101 adatas formas tor\u0146a un mirdzo\u0161\u0101 zil\u0101 stadiona kupola. Sniegs kl\u0101j krastu un ledaino l\u012Bci \u2014 tie\u0161i man\u0101 gaum\u0113!"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kur Aug\u0161ezers satiekas ar H\u016Brona ezeru pie S\u016Bseintmar\u012B! V\u0113sturisk\u0101 sarkan\u0101 smil\u0161akmens kan\u0101la \u0113ka un Starptautisk\u0101 tilta izgaismot\u0101s t\u0113rauda arkas mirdz\u0113ja virs ledain\u0101s upes."
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveiciens no Detroitas! Sv\u0113tku egle Kampusa Martiusa park\u0101 ir milz\u012Bga, un slidotava izskat\u012Bj\u0101s tik vilino\u0161a, ka es gandr\u012Bz samain\u012Bju savus z\u0101bakus pret slid\u0101m! Atpaka\u013C pie d\u0101vanu pieg\u0101d\u0113m!"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "K\u0101da svin\u012Bga ziemas sagaid\u012B\u0161ana Sandaski, Ohaio \u0161tat\u0101! Milz\u012Bga, mirdzo\u0161a sv\u0113tku egle un omul\u012Bgas tirdzi\u0146a b\u016Bdi\u0146as ar sarkaniem jumtiem izgaismoja sniegoto pils\u0113tas centra laukumu tie\u0161i pie \u0112ri ezera piest\u0101tnes!"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cik spo\u017Ea sv\u0113tku sagaid\u012B\u0161ana Kolumbus\u0101! Art deco stila LeVeque tornis un Broad Street tilta arkas sarkan\u0101 un za\u013C\u0101 gaism\u0101 mirdz\u0113ja p\u0101r Scioto upi, kam\u0113r izgaismoti koki viz\u0113ja sniegotaj\u0101 Scioto Mile!"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho-ho-ho no sniegot\u0101s Indianapolisas! Visu pils\u0113tas centra pieminekli iet\u0113rpa milz\u012Bg\u0101s gaismas virten\u0113s, p\u0101rv\u0113r\u0161ot to par gigantisku Ziemassv\u0113tku egl\u012Bti\u2014Monument Circle paman\u012Bj\u0101m jau no t\u0101lienes!"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho, ho, ho no manas pils\u0113ti\u0146as \u2014 Santa Claus Indi\u0101n\u0101! Zieme\u013Cbrie\u017Ei vienm\u0113r uzst\u0101j, ka j\u0101izmet v\u0113l viens loks virs pasakain\u0101s sv\u0113tku pils. Nevaru vi\u0146iem to p\u0101rmest!"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\u016Bt-t\u016Bt no Luisvilas! Sirsn\u012Bgi pam\u0101ju zem mums sl\u012Bdo\u0161ajam tvaikonim \u201EBelle of Louisville\u201C, un zieme\u013Cbrie\u017Ei teju met\u0101s dej\u0101, kad \u201EBig Four\u201C tilts iemirdz\u0113j\u0101s sarkan\u0101 un za\u013C\u0101 kr\u0101s\u0101!"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Harmoniska nakts virs Simtgades parka Na\u0161vil\u0101! Partenona zelt\u012Bti apgaismot\u0101s klasisk\u0101s kolonnas spogu\u013Coj\u0101s r\u0101maj\u0101 Vataugas ezer\u0101 l\u012Bdz\u0101s parka kokiem, ko rot\u0101 spo\u017Eu gaismi\u0146u virtenes."
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Esmu Sentluis\u0101! Zieme\u013Cbrie\u017Ei l\u016Bdz\u0101s, lai m\u0113s izlidotu tie\u0161i cauri V\u0101rtu arkai, t\u0101p\u0113c t\u0101s apk\u0101rtn\u0113 v\u0113l \u0101tri apmet\u0101m vienu goda loku! Neuztraucies, cepuri tur\u0113ju cie\u0161i, lai v\u0113j\u0161 to neaizp\u016B\u0161!"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Labvakar no Montgomerijas! M\u0113s lidoj\u0101m gar Alabamas upi, gar\u0101m spo\u017Ei izgaismotajam upes ku\u0123im ar l\u0101psti\u0146u ratu, baltajam amfite\u0101trim un v\u0113sturiskajai Union Station dzelzce\u013Ca stacijai. Ir pat\u012Bkami nedaudz atkaus\u0113t b\u0101rdu!"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pura vida no Sanhos\u0113, Kostarik\u0101! Siltas gaismi\u0146as izgaismoja r\u016Btaino bru\u0123i un akmens str\u016Bklaku Kult\u016Bras laukum\u0101, iepret\u012B mirdzo\u0161ajam Nacion\u0101lajam te\u0101trim."
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mierpilna pietura Fernandinas sal\u0101 Galapagu sal\u0101s! Milzu bru\u0146urupu\u010Di un j\u016Bras igu\u0101nas atp\u016Bt\u0101s uz lavas akme\u0146iem La Kumbres vulk\u0101na pak\u0101j\u0113. Es liku kaman\u0101m sl\u012Bd\u0113t pavisam klusi!"
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "No \u0145\u016Borle\u0101nas Fran\u010Du kvart\u0101la skan\u0113ja d\u017Eeza m\u016Bzika un sv\u0113tku prieks! Smalki kaltie dzelzs balkoni, pie kuriem v\u0113j\u0101 \u0161\u016Bpoj\u0101s papardes un g\u0101zes laternas, iemirdz\u0113j\u0101s, kad gar\u0101m sl\u012Bd\u0113ja retro tramvajs."
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Silta decembra nakts D\u017Eekson\u0101, Misisipi! Za\u013Ci zelt\u012Bto Kapitolija kupolu rot\u0101jo\u0161ais zelta \u0113rglis mirdz\u0113ja spo\u017E\u0101 gaism\u0101 l\u012Bdz\u0101s pils\u0113tas centra izgaismotajam sarkanajam sv\u0113tku pulkste\u0146tornim. Visas ze\u0137es ir piepild\u012Btas!"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "M\u0113s paman\u012Bj\u0101m Fejetvilu jau no liela att\u0101luma! \u201CLights of the Ozarks\u201D sv\u0113tku gaisma izgaismo visu pils\u0113tas laukumu. Tur lej\u0101 ir tik gai\u0161s, ka man gandr\u012Bz nemaz nevajadz\u0113ja ieskat\u012Bties kart\u0113!"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sala pa\u0161\u0101 S\u012Bdarrepidsas pils\u0113tas vid\u016B! M\u0113s \u0161\u0137\u0113rsoj\u0101m abus tiltus p\u0101r aizsalu\u0161o upi, lai nok\u013C\u016Btu Meisas sal\u0101. Kamanu zvani\u0146i tik skaisti \u0161\u0137ind\u0113ja dzestraj\u0101 gais\u0101!"
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, par V\u0113ju pils\u0113tu vi\u0146i tie\u0161\u0101m nejoko! M\u0113s zemu lidoj\u0101m p\u0101ri ledain\u0101s \u010Cik\u0101gas upes tiltiem, kam\u0113r es ar ab\u0101m rok\u0101m tur\u0113ju cepuri. Labi, ka zieme\u013Cbrie\u017Eiem v\u0113j\u0161 netrauc\u0113!"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho, ho, ho no sniegot\u0101s Milvoki! V\u0113sturisk\u0101 r\u0101tsnama augstais zvanu tornis noskan\u0113ja tie\u0161i br\u012Bd\u012B, kad trauc\u0101mies p\u0101ri sniegotajiem centra jumtiem\u2014labi, ka \u0161onakt esmu prec\u012Bzi laik\u0101!"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Silti sa\u0123\u0113rbieties\xA0\u2014 te, Mineapolis\u0101, ir stindzino\u0161i auksti! M\u0113s p\u0101rlidoj\u0101m p\u0101ri ledainajai Misisipi upei tie\u0161i virs Akmens arku tilta. \u0160ovakar mans deguns ir gandr\u012Bz tikpat sarkans k\u0101 mans m\u0113telis!"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, Vinipeg\u0101 \u0161ovakar pamat\u012Bgi ko\u017E sals! Silti mirdzo\u0161as laternas izgaismoja aizsalu\u0161o upes slidotavu viet\u0101, kur satiekas upes, tie\u0161i zem Esplanade Riel tilta augst\u0101s, balt\u0101s smailes. Labi, ka pa\u0146\u0113mu l\u012Bdzi savus vissilt\u0101kos d\u016Brai\u0146us!"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, \u0161ovakar F\u0101rgo valda pamat\u012Bgs sals! M\u0113s sl\u012Bd\u0113j\u0101m tie\u0161i p\u0101ri Old Main \u0113kas sarkanajam torn\u012Btim un lej\u0101 redzamaj\u0101m sniegotaj\u0101m egl\u0113m. Labi gan, ka zieme\u013Cbrie\u017Eiem pat\u012Bk sals!"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, migla S\u016Bfolsas Folsa park\u0101 gandr\u012Bz sasald\u0113ja manas \u016Bsas! Pie vecaj\u0101m akmens dzirnav\u0101m ledainie \u016Bdenskritumi mirdz za\u013C\u0101 un zeltain\u0101 gaism\u0101. Cik labi, ka m\u0113s lidojam!"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Visas pieturas Linkoln\u0101, Nebrask\u0101, esam veiksm\u012Bgi pabeigu\u0161i! M\u0113s pam\u0101j\u0101m zelt\u012Btajam Kapitolija kupolam un iel\u016Bkoj\u0101mies vecaj\u0101 tvaika lokomot\u012Bv\u0113 un sarkanaj\u0101 kravas vagon\u0101, kas st\u0101v\u0113ja Heim\u0101rketas rajon\u0101, spo\u017Ei izrot\u0101ti ar sv\u0113tku gaismi\u0146\u0101m."
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho-ho-ho no sniegot\u0101s Lorensas! Pils\u0113tas centra pulkste\u0146tornis mirdz\u0113ja k\u0101 ziemas pils tie\u0161i pretim South Park mirdzo\u0161ajam zelta gaismas tunelim un kr\u0101sainajiem sv\u0113tku kokiem!"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveicieni no Talsas centra! \u0160ovakar augstie Art Deco stila tor\u0146i mirdz za\u013C\u0101 un zelta gaism\u0101, bet turpat lej\u0101, laukum\u0101, slejas liela sv\u0113tku egle."
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveicieni no Dalasas! Teksas\u0101 patie\u0161\u0101m viss ir liels\u2014Reunion Tower mirdzo\u0161\u0101 lode un neon\u0101 izgaismot\u0101 pils\u0113tas panor\u0101ma sp\u012Bd\u0113ja tie\u0161i virs zeltaini izrot\u0101taj\u0101m koku galotn\u0113m, kad trauc\u0101mies p\u0101ri pils\u0113tai!"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad no Monterrejas! Siltas promen\u0101des laternas sekoja l\u012Bkumotajam Paseo Santa Lucia kan\u0101lam gar\u0101m v\u0113sturiskajai \u0137ie\u0123e\u013Cu domnas kr\u0101snij park\u0101 Parque Fundidora kalna Cerro de la Silla pak\u0101j\u0113."
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "No Gvadalaharas atskan\u0113ja pat\u012Bkamas maria\u010Di muzikantu melodijas! Hospicio Cabanas okera kr\u0101sas arkas un grezna kalt\u0101 dzelzs lapene laukum\u0101 mirdz\u0113ja l\u012Bdz\u0101s zilganaj\u0101m agav\u0113m."
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad no Mehiko! Balt\u0101 marmora T\u0113lot\u0101jm\u0101kslas pils un t\u0101s samte\u0146u un smaragda kr\u0101sas fl\u012Bz\u0113m kl\u0101tais kupols mirdz\u0113ja l\u012Bdz\u0101s puansetij\u0101m un laternu izgaismotajam Alamedas centr\u0101lparkam."
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pa\u0161\u0101 Klus\u0101 oke\u0101na dienvidu da\u013C\u0101, t\u0101laj\u0101 Rapanui sal\u0101! Es no\u0146\u0113mu cepuri piecu seno, akmen\u012B kalto moaju priek\u0161\u0101, kas klusi un majest\u0101tiski st\u0101v\u0113ja sav\u0101 piekrastes sv\u0113tviet\u0101 zem zvaig\u017E\u0146otaj\u0101m debes\u012Bm."
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas no\u010Des, kur Klusais oke\u0101ns satiekas ar Kalifornijas l\u012Bci! Kabosanlukas\u0101 M\u012Bl\u0113t\u0101ju pludmales zelta smil\u0161u ieloks veda uz El\xA0Arco un kaktusiem apaugu\u0161\u0101m klint\u012Bm."
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Paskatieties uz kalna zvaigzni, kas mirdz p\u0101r Elpaso! Pap\u012Bra laternu silt\u0101 gaisma virmoja gar tuksne\u0161a m\u0101la namu sien\u0101m, un fon\u0101 majest\u0101tiski sl\u0113j\u0101s klin\u0161ain\u0101s Franklina kalnu gr\u0113das."
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vai \u0161onakt virs Rozvelas lidojam tikai m\u0113s? M\u0113s pac\u0113l\u0101m cepures za\u013Ci sp\u012Bdo\u0161ajiem citplan\u0113tie\u0161u ielu lukturiem un neona plan\u0113tas skatlogam uz Main Street\u2014pat zieme\u013Cbrie\u017Ei tiem jautri piemiedza ar aci!"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Skaidra Klin\u0161u kalnu nakts p\u0101r Kolor\u0101dospringsas! Dievu d\u0101rza sarkan\u0101 smil\u0161akmens klin\u0161u tor\u0146i, viegli apsnigu\u0161i, silti vizu\u013Coja uz majest\u0101tisk\u0101s Paiksa smailes fona."
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no sniegot\u0101s Boulderas! No Chautauqua parka ieraudz\u012Bj\u0101m milz\u012Bgo mirdzo\u0161o zvaigzni Flagstaff kaln\u0101 tie\u0161i blakus Flatirons\u2014k\u0101da lieliska b\u0101ka kaman\u0101m!"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Augstu virs Larami dzestraj\u0101 Vaiomingas nakt\u012B! Sv\u0113tku gaismi\u0146as mirgoja gar v\u0113sturisko \u0137ie\u0123e\u013Cu dzelzce\u013Ca staciju un senlaic\u012Bgo sniega vilcienu, bet l\u012Bdzenumos t\u0101lum\u0101 slej\u0101s sniegoti Vedav\u016B gran\u012Bta blu\u0137i."
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dzestr\u0101 ziemas nakt\u012B virs Kalgari! M\u0113s lidoj\u0101m gar Bovas upi, palidojot gar\u0101m izliektajam sarkanajam Miera tiltam, kam\u0113r spo\u017Ei izgaismot\u0101 pils\u0113tas centra panor\u0101ma atmirdz\u0113ja sniegotajos upes krastos."
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u0160ovakar Edmontonas upes ieleju kl\u0101j sniegs! M\u0113s laid\u0101mies gar\u0101m \u010Detr\u0101m Muttart ziemas d\u0101rza stikla piram\u012Bd\u0101m, kas mirdz\u0113ja zelta, za\u013C\u0101 un sarkan\u0101 gaism\u0101 uz pils\u0113tas centra augstcelt\u0146u fona."
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Salti ziem\u012Bgi sveicieni no Saskat\u016Bnas\xA0\u2014 tiltu pils\u0113tas! M\u0113s aplidoj\u0101m pilij l\u012Bdz\u012Bgo viesn\u012Bcu upes krast\u0101 ar za\u013Co vara smaili un p\u0101rlidoj\u0101m p\u0101ri ledainajai upei pa izliekto Brodvejas tiltu."
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\u0101lu zieme\u013Cos, Liel\u0101 L\u0101\u010Du ezera Atbalss l\u012Bc\u012B! Zem mums stiep\u0101s klin\u0161aini, sniegoti krasti, eg\u013Cu kl\u0101tas salas un pla\u0161s, zilgans ezera ledus kl\u0101js, bet virs galvas dejoja zieme\u013Cbl\u0101zma."
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Mier\u012Bga nakts Jukon\u0101 virs v\u0113sturisk\u0101s Fortimailas! M\u0113s l\u0113ni palidoj\u0101m gar\u0101m sniegotaj\u0101m Klondaikas gu\u013Cba\u013C\u0137u \u0113k\u0101m viet\u0101, kur zem zvaig\u017E\u0146otaj\u0101m debes\u012Bm satiekas aizsalu\u0161\u0101s Fortimailas un Jukonas upes."
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pagaidi, zieme\u013Cbrie\u017Ei gandr\u012Bz lika man apst\u0101din\u0101t kamanas Misul\u0101! Vi\u0146i paman\u012Bja pie Klarkforkas upes mirdzo\u0161o karuseli un t\u016Bl\u012Bt sagrib\u0113ja ar\u012B pa\u0161i izvizin\u0101ties! Es apsol\u012Bju, ka t\u0101 viet\u0101 vi\u0146i sa\u0146ems papildu burk\u0101nus!"
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u0160ovakar piest\u0101j\u0101m Boisitij\u0101! Vec\u0101, 1925.\xA0gad\u0101 celt\u0101 dzelzce\u013Ca stacija lieliski izskat\u0101s virs aizsalu\u0161\u0101 d\u012B\u0137a Platas d\u0101rzos, bet aiz t\u0101s slejas sniegoti pakalni. Par katru skursteni \u0161eit esam par\u016Bp\u0113ju\u0161ies!"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveiciens no Elko Nevad\u0101! \u0160eit, zem sniegotajiem Rub\u012B kalniem, debesis ir pilnas ar zvaigzn\u0113m. Varen\u0101 akmens tiesas \u0113ka un izgaismot\u0101 m\u016B\u017Eza\u013C\u0101 egle spo\u017Ei mirdz\u0113ja ziemas nakt\u012B!"
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Soltleiksitijas kalnus kl\u0101j tikko uzsnidzis sniegs! M\u0113s p\u0101rlidoj\u0101m p\u0101ri sl\u0113po\u0161anas tras\u0113m un klus\u0113jo\u0161am pac\u0113l\u0101jam, un zieme\u013Cbrie\u017Ei gandr\u012Bz vai pras\u012Bj\u0101s, lai nagus nomaina pret sl\u0113p\u0113m!"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Silti tuksne\u0161a sveicieni no F\u012Bniksas! Tikai Arizon\u0101 zem palm\u0101m no t\u016Bksto\u0161 mirdzo\u0161iem baltiem v\u0113jrull\u012B\u0161iem saliek milzu sv\u0113tku egli\u2014pat zieme\u013Cbrie\u017Ei nesp\u0113ja beigt \u0137i\u0137in\u0101t!"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\u0113rojot zvaigznes virs Sonoras tuksne\u0161a T\u016Bson\u0101! Klin\u0161ainaj\u0101s nog\u0101z\u0113s majest\u0101tiski sl\u0113j\u0101s milzu sagv\u0101ro kaktusi, bet kalna kor\u0113 spo\u017Ei mirdz\u0113ja baltie teleskopu kupoli."
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Viesojoties Sandjego, sniega z\u0101baki nav vajadz\u012Bgi! Lidojot p\u0101ri Balboa parkam, es atrais\u012Bju \u0161alli, lai atv\u0113sin\u0101tos. Visas Bot\u0101nisk\u0101s \u0113kas sarkan\u0101s, za\u013C\u0101s un zeltain\u0101s gaismi\u0146as skaisti atsp\u012Bd\u0113ja Liliju d\u012B\u0137a \u016Bden\u012B."
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveiciens no Losand\u017Eelosas! Es pam\u0101ju lielajai observatorijai ar za\u013Co kupolu, kas slejas palm\u0101m kl\u0101tajos pakalnos. Ceru, ka neviens ar teleskopu nepaman\u012Bja m\u016Bsu kamanas! Pils\u0113tas gaismas tur lej\u0101 sp\u012Bd\u0113s m\u016B\u017E\u012Bgi."
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cik \u017Eilbino\u0161a sagaid\u012B\u0161ana Lasvegas\u0101! Mirdzo\u0161\u0101 vintage neona izk\u0101rtne viz\u0113ja zem tuksne\u0161a zvaigzn\u0113m un lampi\u0146\u0101m rot\u0101t\u0101m palm\u0101m \u2013 pat zieme\u013Cbrie\u017Ei grib\u0113ja \u0101tru fotogr\u0101fiju!"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Cik elpu aizraujo\u0161s skats uz Josemitu ieleju! M\u0113ness sudrabotaj\u0101 gaism\u0101 atmirdz\u0113ja Elkapitana klints, sniegot\u0101 Half Dome virsotne un Bridalveil \u016Bdenskritums, bet lej\u0101 silt\u0101 gaism\u0101 vizu\u013Coja kalnu viesn\u012Bca un Mersedas upe."
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\u0160onakt Sanfrancisko nemaz nav miglas \u2014 k\u0101 mums paveic\u0101s! Zieme\u013Cbrie\u017Ei ar prieku pik\u0113ja tie\u0161i p\u0101ri Zelta v\u0101rtu tiltam, un spo\u017E\u0101 Alkatrasas b\u0101ka bija lieliska ce\u013Caz\u012Bme uz Koita torni!"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sv\u0113tku sveicieni no Redingas! Zieme\u013Cbrie\u017Ei gandr\u012Bz apst\u0101j\u0101s gais\u0101, lai v\u0113rotu, k\u0101 mazs sv\u0113tku vilcieni\u0146\u0161 vijas cauri mirdzo\u0161aj\u0101m upmalas gaism\u0101m zem sniegot\u0101 \u0160astas kalna!"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tie\u0161i p\u0113c grafika virs J\u016Bd\u017E\u012Bnas pils\u0113tas Oregon\u0101! Sen\u0101 sarkano \u0137ie\u0123e\u013Cu dzelzce\u013Ca stacija mirdz\u0113ja pie lietus pieliju\u0161aj\u0101m slied\u0113m. Pie durv\u012Bm rot\u0101j\u0101s sv\u0113tku vainagi, bet laukum\u0101 zaigoja izrot\u0101ta sudrabegle."
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Portlendas Oregon\u0101! Katra pasakain\u0101 Tj\u016Bdoru stila m\u0101ji\u0146a Peacock Lane iel\u0101 mirdz\u0113ja lietus samitrin\u0101taj\u0101 iel\u0101 zem augstaj\u0101m egl\u0113m\u2014\u0161\u0137ita, ka lidojam pa konfek\u0161u spie\u0137\u012B\u0161u skrejce\u013Cu!"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Lidojot p\u0101ri Takomai, n\u0101c\u0101s mazliet piebremz\u0113t kamanas! No aug\u0161as, virs Foss Waterway, Mareja Morgana tilts skaisti ier\u0101m\u0113 t\u0101lum\u0101 redzamo Rainiera kalnu. Kas par skatu!"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bez miega un dzirksto\u0161\u0101 noska\u0146ojum\u0101 Sietl\u0101! Izgaismotais tornis ar \u0161\u0137\u012Bvi galotn\u0113, gracioz\u0101s balt\u0101s arkas un za\u013Ci baltais pr\u0101mis spo\u017Ei mirdz\u0113ja p\u0101r Eliota l\u012Bci."
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Priec\u012Bgus sv\u0113tkus no Vank\u016Bveras krastmalas! P\u0101ri B\u0113rarda l\u012Bcim m\u0113s priec\u012Bgi sveicin\u0101j\u0101m piecas mirdzo\u0161\u0101s piekrastes buras, kas sv\u0113tku sarkanza\u013Caj\u0101s gaism\u0101s laist\u012Bj\u0101s zem sniegotaj\u0101m kalnu virsotn\u0113m!"
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tur, kur Ne\u010Dako satiekas ar Freizera upi Prinsd\u017Eord\u017E\u0101! M\u0113s p\u0101rlidoj\u0101m p\u0101ri izgaismotajam Fortd\u017Eord\u017Ea dzelzce\u013Ca tiltam, zem kura slejas sniegotas egles, bet virs galvas zaigo za\u013C\u0101 zieme\u013Cbl\u0101zma."
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\u0101l\u0101k gar piekrasti uz Sitku A\u013Cask\u0101! Es pam\u0101ju izgaismotaj\u0101m zvejas laiv\u0101m, kas cie\u0161i cita pie citas bija sast\u0101ju\u0161\u0101s ost\u0101, kam\u0113r aiz garaj\u0101m Sitkas egl\u0113m slej\u0101s sniegot\u0101s Tr\u012Bs m\u0101su virsotnes."
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ugu\u0146o\u0161ana virs ledain\u0101 Kuka l\u012B\u010Da Ankorid\u017E\u0101! M\u0113s tur\u0113j\u0101mies pa gabalu no spo\u017Eajiem sal\u016Bta uzliesmojumiem virs pils\u0113tas centra un pam\u0101j\u0101m lielajai zvaigznei, kas mirdz\u0113ja virs sniegotajiem \u010Cuga\u010Du kalniem!"
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Magret\u0101, A\u013Cask\u0101, es ieguvu jaunu draugu! Uz aizsalu\u0161\u0101s Kuskovimas upes, tepat pie gu\u013Cba\u013C\u0137u nami\u0146a, st\u0101v\u0113ja maza sarkana lidma\u0161\u012Bna ar sl\u0113p\u0113m \u0161asijas viet\u0101. Prieks satikt v\u0113l k\u0101du ziemas lidot\u0101ju!"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aiziet, komanda, aiziet! M\u0113s tikko p\u0101rlidoj\u0101m p\u0101ri slavenajai eg\u013Cu fini\u0161a arkai Nomm\u0101, A\u013Cask\u0101. Virs t\u0101s dej\u0101 virpu\u013Coja za\u013C\u0101 zieme\u013Cbl\u0101zma, bet j\u016Br\u0101 l\u0113ni dreif\u0113ja ledus gabali."
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha no Lihues Kauai sal\u0101! Zieme\u013Cbrie\u017Ei piebremz\u0113ja, lai pav\u0113rotu Vailuas dubulto \u016Bdenskritumu, kas \u0161\u013Cakst\u012Bj\u0101s d\u017Eung\u013Cu ezeri\u0146\u0101 starp palm\u0101m. P\u0113c \u0161\u012B mar\u0161ruta man pras\u012Bsies \u012Bsa diendusa pludmal\u0113!"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha no Vaipahu! Silt\u0101s Oahu v\u0113smas p\u0113c A\u013Caskas sala ir tik pat\u012Bkamas. Havaju Plant\u0101ciju ciemat\u0101 sv\u0113tku gaismi\u0146as rot\u0101 sarkano halli, vec\u0101s koted\u017Eas un palmas."
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha no Molokai! M\u0113s pam\u0101j\u0101m pret\u012B augstajai baltajai b\u0101kai Kalaupapas pussal\u0101, kam\u0113r plan\u0113j\u0101m gar\u0101m za\u013Caj\u0101m piekrastes klint\u012Bm."
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oho, kas par \u0161\u013Cakat\u0101m Maui! Kuprva\u013Ci tepat zem m\u016Bsu kaman\u0101m l\u0113ca \u0101r\u0101 no l\u012B\u010Da \u016Bde\u0146iem! Krast\u0101 izgaismotas palmas un sv\u0113tku egl\u012Bte greznoj\u0101s majest\u0101tisko Rietummaui kalnu pak\u0101j\u0113. Gandr\u012Bz gatavs!"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sveiciens no Hilo\xA0\u2014 m\u016Bsu p\u0113d\u0113j\u0101s pieturas! \u0160onakt pat Maunakea virsotni kl\u0101j sniegs\xA0\u2014 aiz sarkan\u0101 tilta un palm\u0101m t\u0101 slejas debes\u012Bs. Uzliec t\u0113jkannu, m\u012B\u013C\u0101, es jau dodos m\u0101j\u0101s!"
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
    <h1>${"Ziemassv\u0113tku vec\u012B\u0161a ce\u013Cojums"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"Izp\u0113t\u012Bt"}</modvil-arrow>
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
      aria-label=${"Pilnekr\u0101na re\u017E\u012Bms"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"Pilnekr\u0101na re\u017E\u012Bms"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"Sekojiet Ziemassv\u0113tku vec\u012Btim"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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
