// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_is.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_is.js";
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
  <button>${"J\xF3lasveinninn"}</button>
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
    <h1>${"Straumur \xED beinni"}</h1>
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
    return "Sveinki kemur br\xE1tt";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    return `Sveinki mun koma eftir um ${floor} og hálfa klukkustund`;
  }
  const raw = "Sveinki mun koma eftir um {{hours}} klukkustundir";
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
    <h1>${showArrivalHours ? "Koma" : "Farin vegalengd"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"Afhentar gjafir"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "N\xFAverandi stopp" : "N\xE6sta st\xF6\xF0"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "Fer eftir" : "Kemur eftir"}</h1>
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
  mailboxLabel: () => "P\xF3stkort j\xF3lasveinsins",
  flip: () => "Sn\xFAa",
  flipToBack: () => "Sn\xFAa vi\xF0 og lesa kve\xF0ju",
  flipToFront: () => "Sn\xFAa \xE1 framhli\xF0",
  download: () => "S\xE6kja p\xF3stkort",
  share: () => "Deila p\xF3stkorti",
  journalTitle: () => "Fer\xF0adagb\xF3k j\xF3lasveinsins",
  recipientName: () => "Fr\xFA Claus",
  recipientStreet: () => "\xC1lfavegur 123",
  recipientCity: () => "888 Nor\xF0urp\xF3llinn",
  madeWithGemini: () => "Gert me\xF0 Gemini",
  nextStop: city => "N\xE6sti \xE1fangasta\xF0ur er {city}!".replace('{city}', city),
  santaSignature: () => "J\xF3lasveinninn",
  emptyMailbox: () => "Engin p\xF3stkort enn\xFE\xE1! K\xEDktu aftur \xFEegar j\xF3lasveinninn heims\xE6kir sta\xF0i um allan heim.",
  previous: () => "Fyrra p\xF3stkort",
  next: () => "N\xE6sta p\xF3stkort",
  viewAll: () => "Sj\xE1 \xF6ll p\xF3stkort",
  back: () => "Til baka \xED p\xF3stkorti\xF0",
  close: () => "Loka p\xF3stkassa"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city} var svo lj\xFAfur vi\xF0komusta\xF0ur! \xC9g kom \xF6llum gj\xF6funum til skila en l\xE9t lj\xFAffenga g\xF3\xF0g\xE6ti\xF0 glepja mig svo a\xF0 \xE9g gleymdi a\xF0 taka p\xF3stkortamynd. \xC1 n\xE6sta \xE1ri tek \xE9g myndina \xE1\xF0ur en \xE9g f\xE6 m\xE9r sm\xE1k\xF6ku!"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "{city} var svo fri\xF0s\xE6ll sta\xF0ur \xED kv\xF6ld! \xC9g l\xE6ddist \xE1 t\xE1num me\xF0 hverja gj\xF6f og haf\xF0i svo hlj\xF3tt a\xF0 \xE9g \xFEor\xF0i ekki a\xF0 smella af myndav\xE9linni. Engar \xE1hyggjur \u2013 sta\xF0urinn er efstur \xE1 p\xF3stkortalistanum \xE1 n\xE6sta \xE1ri!"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "{city} var algj\xF6r snilld! Vi\xF0 elsku\xF0um a\xF0 sv\xEDfa yfir h\xFAs\xFE\xF6kin me\xF0 gjafirnar, en eitt hreind\xFDranna var\xF0 svo spennt a\xF0 \xFEa\xF0 st\xF6kk inn \xE1 p\xF3stkortamyndina! Vonandi gengur myndatakan betur \xE1 n\xE6sta \xE1ri!"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "{city} \xFEaut hj\xE1 \xE1 augabrag\xF0i \xED allri gle\xF0inni! Hreind\xFDrin flugu \xE1 fullri fer\xF0 til a\xF0 skila \xF6llum gj\xF6funum \xED t\xE6ka t\xED\xF0, svo \xE9g haf\xF0i ekki sek\xFAndu til a\xF0 senda p\xF3stkort. \xC9g geymi s\xE9rstakt fr\xEDmerki fyrir n\xE6sta \xE1r!"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "{city} \xE1tti svo margar gjafir \xE1 listanum m\xEDnum a\xF0 myndav\xE9lin gr\xF3fst lengst ni\xF0ri \xED sle\xF0anum! Allar gjafirnar komust heilu og h\xF6ldnu til skila og \xE1 n\xE6sta \xE1ri geymi \xE9g myndav\xE9lina \xED frakkavasanum!"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Fyrsta stopp kv\xF6ldsins \xED sn\xE6vi \xFEakinni Provideniya! Hreind\xFDrin \xFEutu yfir Emma Bay \xE1 me\xF0an hafnarlj\xF3sin glitru\xF0u \xE1 \xEDsnum."
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jafnvel \xED frostkaldri vetrarn\xF3ttinni gl\xF3a litr\xEDku h\xFAsin \xED Anadyr af h\xE1t\xED\xF0argle\xF0i! Dasher og Dancer eru \xFEegar komnir \xE1 fulla fer\xF0."
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDkt tignarlegt \xFAts\xFDni yfir Avacha-fl\xF3a! Vi\xF0 svifum fram hj\xE1 sn\xE6vi \xFE\xF6ktum eldfj\xF6llum Kamtsjatka undir glitrandi stj\xF6rnuhimni."
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Yokwe fr\xE1 Majuro! Vi\xF0 fylgjum lj\xF3sabor\xF0anum me\xF0fram mj\xF3u k\xF3ralhringrifinu \xE1 milli kyrrl\xE1ta l\xF3nsins og Kyrrahafsins v\xED\xF0fe\xF0ma."
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mauri fr\xE1 Tarawa! P\xE1lmabl\xF6\xF0in b\xE6rast \xED hl\xFDrri mi\xF0baugsgolunni \xE1 me\xF0an hreind\xFDrin lei\xF0a sle\xF0ann yfir litskr\xFA\xF0ug k\xF3ralrifin."
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa fr\xE1 litlu Funafuti! L\xF3ni\xF0 er svo kyrrt \xED kv\xF6ld a\xF0 stj\xF6rnurnar \xE1 himninum vir\xF0ast flj\xF3ta \xE1 vatninu."
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u0101l\u014D ni fr\xE1 litlu Atafu! \xDEetta k\xF3ralhringrif, vaxi\xF0 k\xF3kosp\xE1lmum, umlykur kyrrl\xE1tasta l\xF3ni\xF0 \xED T\xF3kel\xE1 \u2014 hreind\xFDrin f\xF3ru einn l\xE9ttf\xE6ttan hring um allt \xFEorpi\xF0."
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa fr\xE1 Apia! Heitt hitabeltisloft og h\xE1t\xED\xF0legir eyjas\xF6ngvar t\xF3ku \xE1 m\xF3ti okkur \xFEegar vi\xF0 flugum yfir Vaea-fjall og h\xF6fnina."
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bula fr\xE1 Suva! Gr\xF3skumiklar, gr\xE6nar h\xE6\xF0ir og hafnarlj\xF3s F\xEDdj\xEDeyja voru t\xF6frandi \xE1 a\xF0 l\xEDta \xFEegar vi\xF0 dreif\xF0um gj\xF6fum um eyjuna."
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kia ora fr\xE1 T\u0101maki Makaurau! Vi\xF0 st\xFDr\xF0um sle\xF0anum fram hj\xE1 h\xE1a rau\xF0- og gr\xE6nl\xFDsta borgarturninum, glitrandi h\xE1h\xFDsunum og i\xF0andi Waitemat\u0101-h\xF6fninni, \xFEar sem snekkjur l\xE1gu vi\xF0 akkeri um allan fl\xF3ann."
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEa\xF0 er ekki einu sinni vindur \xED kv\xF6ld \xED Wellington! Hreind\xFDrin kepptu vi\xF0 litla, rau\xF0a kl\xE1finn upp gr\xE6nu h\xE6\xF0irnar fyrir ofan h\xF6fnina. Vi\xF0 unnum me\xF0 naumindum!"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sumari\xF0 er komi\xF0 \xED Christchurch! Fyrir ne\xF0an sle\xF0ann \xF3k gamall sporvagn yfir br\xFAna \xE1 Avon-\xE1nni \xE1 me\xF0an v\xED\xF0itr\xE9 sveiflu\xF0ust \xE1 b\xF6kkunum."
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "N\xFA l\xED\xF0ur m\xE9r eins og heima \xE1 Su\xF0urskautslandinu! Vi\xF0 skildum eftir heitt h\xE1t\xED\xF0arnammi \xE1 McMurdo-st\xF6\xF0inni \xE1 me\xF0an hreind\xFDrin st\xF6r\xF0u \xE1 risast\xF3ra borgar\xEDsjaka."
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk sj\xF3n \xED Queenstown! Hvassir tindar The Remarkables endurspeglu\xF0ust \xED Wakatipu-vatni, alla lei\xF0 a\xF0 hinum bakkanum. \xC9g stoppa\xF0i n\xE6stum \xFEv\xED sle\xF0ann bara til a\xF0 vir\xF0a \xFAts\xFDni\xF0 fyrir m\xE9r."
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir fr\xE1 Noum\xE9a! Place des Cocotiers glitra\xF0i undir k\xF3kosp\xE1lmunum, me\xF0 lj\xF3saser\xEDum \xED kringum gamla t\xF3nlistarsk\xE1lann og risast\xF3ru j\xF3latr\xE9 \xE1 torginu!"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "R\xF3leg vi\xF0koma \xED Gizo \xED hitabeltinu! Vi\xF0 flugum yfir l\xEDtil h\xFAs \xE1 staurum \xED l\xF3ninu og \xE1 bak vi\xF0 \xFEau reis st\xF3ra eldfjallakeilan \xE1 Kolombangara."
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Yfir sn\xE6vi \xFEakinni Sakhalin-eyju n\xFAna! Vi\xF0 ja\xF0ar Yuzhno-Sakhalinsk klifu sk\xED\xF0akl\xE1far upp fjalli\xF0 fyrir ofan borgina. \xDEetta l\xEDtur \xFAt fyrir a\xF0 vera fr\xE1b\xE6rt sle\xF0af\xE6ri!"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ferskt sj\xE1varloft \xED Vladivostok! Litli hv\xEDti Tokarevsky-vitinn skein \xE1 enda sn\xE6vi \xFEakins tangans \xE1 me\xF0an fjarl\xE6gir turnar Russky-br\xFAarinnar tindru\xF0u langt handan sundsins."
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa fr\xE1 Chichi-jima \xE1 heittempra\xF0a beltinu! Comet s\xE1 tvo hn\xFAfubaka st\xF6kkva upp \xFAr sj\xF3num \xED Futami-fl\xF3a fyrir ne\xF0an \xFAts\xFDnispallinn \xFAr tr\xE9 efst \xE1 h\xE6\xF0inni."
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE5fa Adai fr\xE1 Hag\xE5t\xF1a! \xDEa\xF0 er svo hl\xFDtt h\xE9rna \xE1 Gvam a\xF0 \xE9g t\xF3k n\xE6stum af m\xE9r vettlingana. Ni\xF0ri vi\xF0 p\xE1lmatr\xE9n s\xE1um vi\xF0 fornu latte-steina Chamorro-f\xF3lksins l\xFDsta upp fyrir n\xF3ttina."
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Heilsa\xF0u Port Moresby! \xDEaki\xF0 \xE1 Parliament Haus, sem er umkringt h\xE1um p\xE1lmatrj\xE1m \xED Waigani, var tignarlegt \xE1 a\xF0 l\xEDta \xE1 n\xE6turhimninum."
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G\xF3\xF0an dag fr\xE1 hitabeltisborginni Cairns! Jafnvel \xE1 mi\xF0n\xE6tti barst hl\xFDi sj\xE1varbl\xE6rinn \xED gegnum k\xF3kosp\xE1lmana me\xF0fram g\xF6ngust\xEDgnum vi\xF0 sj\xF3inn \xE1 me\xF0an stj\xF6rnurnar glitru\xF0u yfir kyrrl\xE1tum fl\xF3anum. Engin \xFE\xF6rf \xE1 vettlingum h\xE9r!"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mildar sumargolur \xED Townsville! Vi\xF0 flugum r\xE9tt fram hj\xE1 st\xF3ru bleiku hl\xED\xF0unum \xE1 Castle Hill fyrir ofan The Strand og glitrandi sm\xE1b\xE1tah\xF6fnina fyrir ne\xF0an."
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kve\xF0ja fr\xE1 stj\xF6rnubjartri str\xF6nd Mackay! Ni\xF0ri \xE1 kyrrl\xE1tu sandstr\xF6ndinni vi\xF0 klettah\xF6f\xF0ann hoppa\xF0i l\xEDtill h\xF3pur keng\xFAra fram til a\xF0 fylgjast me\xF0 okkur flj\xFAga hj\xE1!"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G\xF3\xF0an dag fr\xE1 stj\xF6rnubjartri Brisbane! St\xE1lgrind Story-br\xFAarinnar lj\xF3ma\xF0i \xED rau\xF0um og gr\xE6num j\xF3lalitum yfir \xE1nni \xFEegar vi\xF0 flugum fram hj\xE1 Kangaroo Point."
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day fr\xE1 s\xF3lr\xEDkri \u2013 e\xF0a \xF6llu heldur stj\xF6rnubjartri \u2013 Sydney! Hreind\xFDrin reyndu a\xF0 keppa vi\xF0 ferju r\xE9tt undir st\xF3ru Harbour-br\xFAnni \xE1 me\xF0an fr\xE6gu hv\xEDtu \xFEakseglin l\xFDstu upp fl\xF3ann. \xDEetta sl\xE6r snj\xF3sk\xF6flunum sko vi\xF0!"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sigling me\xF0fram Illawarra-str\xF6ndinni til Wollongong! \xDEa\xF0 jafnast ekkert \xE1 vi\xF0 sveigjuna \xE1 Sea Cliff Bridge sem liggur me\xF0fram br\xF6ttum klettunum r\xE9tt fyrir ofan brimr\xF3ti\xF0."
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Canberra sk\xEDn sk\xE6rt \xED kv\xF6ld! Vi\xF0 flugum l\xE1gt yfir Lake Burley Griffin \xE1 me\xF0an hl\xFD lj\xF3s vi\xF0 vatnsbakkann og uppl\xFDsti gosbrunnurinn glitru\xF0u \xE1 kyrru vatninu \xFEetta sumarkv\xF6ld!"
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC1 fleygifer\xF0 me\xF0fram Yarra-flj\xF3ti \xED Melbourne! Gr\xE6nn s\xF6gulegur sporvagn skr\xF6lti yfir Princes Bridge fr\xE1 Flinders Street Station \xED \xE1tt a\xF0 gl\xF3andi turnsp\xEDru Arts Centre."
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ni\xF0ur til notalegu Hobart \xED Tasman\xEDu! Sandsteinsv\xF6ruh\xFAsin vi\xF0 Salamanca Place og seglsk\xFAturnar \xED h\xF6fninni lj\xF3mu\xF0u hl\xFDlega undir h\xF6mrum Mount Wellington."
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk h\xE1t\xED\xF0leg sj\xF3n \xED Adelaide! Ni\xF0ri \xE1 Victoria Square glitra\xF0i risast\xF3ra skreytta tr\xE9\xF0 r\xE9tt vi\xF0 hli\xF0ina \xE1 s\xF6gulega klukkuturninum \xE1 p\xF3sth\xFAsinu."
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDAti undir st\xF3ru stj\xF6rnunum \xED Alice Springs \xED \xF3bygg\xF0um \xC1stral\xEDu! Vi\xF0 fylgdum \xFEurrum og sandorpnum farvegi Todd-\xE1rinnar beint \xE1 milli rau\xF0ra klettaveggja Heavitree Gap. Ekki sk\xFD \xE1 himni!"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hl\xFDir vindar bl\xE1sa yfir Darwin Harbour! Skemmtifer\xF0ab\xE1tar flutu vi\xF0 hli\xF0ina \xE1 gl\xF3andi sk\xFArnum \xE1 Stokes Hill Wharf \xE1 \xFEessu hl\xFDja kv\xF6ldi \xE1 Nor\xF0ursv\xE6\xF0inu."
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat malam fr\xE1 kryddeyjunni Ambon! Sk\xE6rrau\xF0ir turnar Merah Putih-br\xFAarinnar skinu yfir Ambon-fl\xF3a, r\xE9tt fyrir ofan tr\xE9kan\xF3ana me\xF0 hli\xF0arflotum."
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3081\u3093\u305D\u30FC\u308C fr\xE1 Naha \xED Okinawa! H\xE1tt uppi \xE1 bogadregnum steinveggjum s\xEDnum gn\xE6f\xF0i rau\xF0i Shuri-kastalinn yfir hitabeltisp\xE1lma og t\xE6ran sj\xF3inn vi\xF0 eyjuna. H\xE9r er n\xFA mildara en \xE1 Nor\xF0urp\xF3lnum!"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk l\xEDfleg n\xF3tt \xED Fukuoka! Sk\xE6r neonlj\xF3s l\xFDstu upp \xFAtl\xEDnur bygginganna \xED Nakasu r\xE9tt fyrir aftan ra\xF0ir af uppl\xFDstum yatai-n\xFA\xF0lub\xE1sum me\xF0fram Naka-\xE1nni. D\xE1samleg lykt h\xE9rna uppi!"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo fr\xE1 Busan! Hin risast\xF3ra, tv\xF6falda Gwangan-br\xFA l\xFDsti upp allan fl\xF3ann fyrir okkur, alla lei\xF0 fr\xE1 Gwangalli-str\xF6ndinni a\xF0 turnum Marine City."
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk fri\xF0s\xE6l sj\xF3n \xED sn\xE6vi \xFEakinni K\xFD\xF3t\xF3! Hl\xFD birta fr\xE1 lj\xF3skerunum og \xFEunnt lag af n\xFDf\xF6llnum snj\xF3 l\xE1gu yfir kyrrl\xE1tu vi\xF0ar\xFE\xF6kunum og uppl\xFDstu g\xF6r\xF0unum vi\xF0 tjarnirnar fyrir ne\xF0an \u2013 mig langa\xF0i n\xE6stum a\xF0 staldra vi\xF0 og f\xE1 m\xE9r heitt te!"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk st\xF3rfengleg vetrarn\xF3tt yfir Fuji-fjalli! Sn\xE6vi \xFEakinn tindurinn spegla\xF0ist sk\xFDrt \xE1 hvolfi \xED kyrru Kawaguchiko-vatni vi\xF0 hl\xFDleg gistih\xFAs \xE1 bakkanum \u2013 Sakasa-Fuji."
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC1 svifi yfir Minato Mirai-str\xF6ndinni \xED Yokohama! Risast\xF3ra par\xEDsarhj\xF3li\xF0, Red Brick Warehouse og segllaga h\xF3teli\xF0 l\xFDstu upp fl\xF3ann a\xF0 vetri til."
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa fr\xE1 T\xF3k\xFD\xF3! H\xE1i rau\xF0appels\xEDnuguli turninn l\xFDsti upp alla borgarmyndina eins og risast\xF3rt h\xE1t\xED\xF0arkerti r\xE9tt yfir trj\xE1num \xED gar\xF0inum. H\xE9r eru millj\xF3nir \xFEaka \u2013 gott a\xF0 hreind\xFDrin eru flj\xF3t!"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glitrandi n\xF3tt yfir Sendai, borg trj\xE1nna! Hundru\xF0 uppl\xFDstra zelkovatrj\xE1a me\xF0fram sn\xE6vi \xFEakinni Jozenji-dori-brei\xF0g\xF6tunni l\xFDstu upp allan vetrarhimininn r\xE9tt undir sle\xF0anum okkar!"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "B\xEDddu \xFEar til \xFE\xFA s\xE9r\xF0 Hakodate h\xE9\xF0an uppi! Fyrir ne\xF0an sle\xF0ann okkar gl\xF3ir sn\xE6vi \xFEakta Goryokaku-virki\xF0 eins og risast\xF3r, gyllt stjarna r\xE9tt fyrir ne\xF0an Hakodate-fjall. Au\xF0veldasti vi\xF0komusta\xF0urinn \xE1 kortinu m\xEDnu!"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo fr\xE1 sn\xE6vi \xFEakinni Se\xFAl! Vi\xF0 flugum fram hj\xE1 uppl\xFDsta \xFAts\xFDnisturninum efst \xE1 h\xE6\xF0inni og fylgdum gamla steinvirkinu sem hlykkjast um furu\xFEaki\xF0 Namsan-fjall fyrir ofan borgina."
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "K\xF6ld frostn\xF3tt \xFEegar vi\xF0 svifum yfir Pjongjang! Me\xF0fram \xEDskaldri Taedong-\xE1nni st\xF3\xF0u bogadregin \xFE\xF6k s\xF6gufr\xE6ga Taedong-hli\xF0sins og lj\xF3sker Okryu-br\xFAarinnar hlj\xF3\xF0l\xE1t \xED vetrarsnj\xF3num."
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Brrr \u2013 jafnvel hreind\xFDrin fundu fyrir 40 stiga frostinu \xED Jak\xFAtsk \xED S\xEDber\xEDu! Hr\xEDmgu\xF0 tr\xE9, vi\xF0arturninn \xED gamla b\xE6num og sk\xE6rt uppl\xFDstur sj\xF3nvarpsturninn glitru\xF0u v\xED\xF0a \xED sn\xE6vi \xFE\xF6ktum hverfum borgarinnar."
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk notaleg vetrarn\xF3tt \xED Irk\xFAtsk! Hv\xEDtu, f\xEDnlega \xFAtskornu vi\xF0arhlerarnir \xE1 s\xF6gulegu bj\xE1lkah\xFAsunum \xED 130. hverfi gl\xF3\xF0u \xED hl\xFDjum bjarma me\xF0fram sn\xE6vi \xFEakinni g\xF6tunni sem var l\xFDst upp me\xF0 lj\xF3skerum."
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Svalur nor\xF0anvindur \xED Hohhot! Vi\xF0 flugum fram hj\xE1 kringl\xF3ttum, hv\xEDtum jurtum og v\xE6ngjalaga safni Innri-Mong\xF3l\xEDu undir sn\xE6vi \xFE\xF6ktum tindum og \xF3sku\xF0um \xFEess a\xF0 vi\xF0 hef\xF0um t\xEDma til a\xF0 f\xE1 okkur heitt mj\xF3lkurte og shaomai."
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ni hao fr\xE1 Beijing! Vi\xF0 flugum \xED kringum hringlaga bl\xE1a \xFEaki\xF0 \xE1 Himnamusterinu, sem stendur h\xE1tt uppi \xE1 sn\xE6vi \xFE\xF6ktum hv\xEDtum marmarast\xF6llum s\xEDnum. \xDEv\xEDl\xEDk sj\xF3n \xE1 vetrarn\xF3ttu!"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Rau\xF0ar papp\xEDrsluktir \xFAt um allt \xED Xi'an til forna! Vi\xF0 flugum me\xF0fram risast\xF3rum borgarveggnum \xFAr steini og yfir a\xF0 klukkuturninum. Erfitt a\xF0 missa af \xFEessu \xFAr lofti!"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hv\xEDl\xEDk gl\xE6sileg fjallaborg \xED Chongqing! Timburh\xFAsin \xE1 staurum \xED Hongya Cave, sem eru bygg\xF0 \xED st\xF6llum beint inn \xED bratta klettavegginn me\xF0fram Jialing-\xE1nni, lj\xF3mu\xF0u vi\xF0 hli\xF0ina \xE1 rau\xF0u Qiansimen-br\xFAnni \xFEegar vi\xF0 flugum fram hj\xE1."
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sv\xEDfandi h\xE1tt yfir Huangpu-\xE1nni \xED Sjangha\xED! S\xF6gulegar framhli\xF0ar \xFAr steini vi\xF0 The Bund og fram\xFArstefnulegir turnar \xED Pudong glitru\xF0u sitt hvorum megin vi\xF0 \xE1na."
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Flogi\xF0 yfir Xiang-flj\xF3t \xED Changsha \xE1 kaldri vetrarn\xF3tt! Fyrir ne\xF0an gl\xF3a Du Fu-sk\xE1linn og Wangjiang-sk\xE1linn \xE1 Orange Isle \xED gylltri birtu undir Yuelu-fjalli og h\xE1t\xED\xF0arflugeldar l\xFDsa upp himininn yfir \xFEeim."
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sing Daan Faai Lok fr\xE1 Kowloon! Hef\xF0bundinn k\xEDnverskur seglb\xE1tur me\xF0 rau\xF0um seglum lei\xF0 yfir Victoria Harbour r\xE9tt fram hj\xE1 s\xF6gulega klukkuturninum \xFAr m\xFArsteinum \xE1 hafnarbakkanum."
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hl\xFDjar kve\xF0jur fr\xE1 Ta\xEDpei! Vi\xF0 klifru\xF0um upp fyrir gr\xF3skumikla trj\xE1burknana \xE1 Elephant Mountain og d\xE1\xF0umst a\xF0 uppl\xFDstu \xFErepum Taipei 101, sem minna \xE1 bambus og gn\xE6fa yfir borginni."
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gott og svalt fjallaloft \xED Baguio! Furutr\xE9n \xED kringum Burnham Park Lagoon eru \xF6ll vafin j\xF3lalj\xF3sum og hreind\xFDrin st\xF6r\xF0u \xE1 litlu svanab\xE1tana!"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maligayang Pasko fr\xE1 Manila! St\xF3rar, stj\xF6rnulaga parol-luktir l\xFDstu okkur lei\xF0ina yfir Intramuros \xE1 me\xF0an skrautlegur jeepney-b\xEDll \xF3k eftir hellul\xF6g\xF0um veginum fyrir ne\xF0an."
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maayong Pasko fr\xE1 Cebu! Vi\xF0 s\xE1um stj\xF6rnulaga parol-luktir hanga \xED risast\xF3rum akas\xEDutrj\xE1m \xE1 Plaza Independencia, r\xE9tt fyrir utan gamla Fort San Pedro."
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gott og hl\xFDtt \xED kv\xF6ld n\xE1l\xE6gt Muara, Br\xFAnei! Vi\xF0 \xFEutum eftir hinni risast\xF3ru Sultan Haji Omar 'Ali Saifuddien-br\xFA yfir Brunei-fl\xF3a. Hreind\xFDrinu fannst \xE6\xF0islegt a\xF0 flj\xFAga me\xF0fram \xF6llum br\xFAarlj\xF3sunum!"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat Hari Natal fr\xE1 Bal\xED! Hl\xFDr bjarmi fr\xE1 steinluktum l\xFDsti upp \xFAtskorna, tv\xEDskipta Candi Bentar-hli\xF0i\xF0 sem ramma\xF0i inn fri\xF0s\xE6lan tind Agung-fjalls undir stj\xF6rnubj\xF6rtum himni eyjarinnar."
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk t\xF6fras\xFDn yfir Roebuck Bay \xED Broome! Stiginn til tunglsins glitra\xF0i eins og gylltur stigi \xE1 vatnsfletinum vi\xF0 rau\xF0u klettana og perluvei\xF0isk\xFAturnar."
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Yndislegt sumarkv\xF6ld \xED Perth! Vi\xF0 flugum fram hj\xE1 hv\xEDtum bogum Elizabeth Quay-br\xFAarinnar, r\xE9tt fyrir framan bjartan sj\xF3ndeildarhring mi\xF0b\xE6jarins."
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vi\xF0 ur\xF0um au\xF0vita\xF0 a\xF0 heims\xE6kja J\xF3laey! Sk\xE6rrau\xF0ir krabbar skri\xF0u hratt eftir st\xEDgnum sem var l\xFDstur upp me\xF0 lj\xF3skerum fyrir ofan Flying Fish Cove."
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annr\xEDkt kv\xF6ld \xED Jakarta! Fyrir ofan gl\xF3andi gosbrunna Merdeka-torgsins glitra\xF0i borgin \xF6ll \xED n\xE6turlofti hitabeltisins, sveipu\xF0 hl\xFDjum bjarma. \xDEa\xF0 er gott a\xF0 hreind\xFDrin elska golu!"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hl\xFDjar kve\xF0jur vi\xF0 brei\xF0u Musi-\xE1na \xED Palembang! Lj\xF3sker l\xFDstu upp hef\xF0bundna tr\xE9b\xE1ta og g\xF6mlu hv\xEDtu virkisveggina vi\xF0 \xE1rbakkann. Hreind\xFDrin h\xE6ttu ekki a\xF0 k\xEDkja ni\xF0ur \xE1 g\xE1rurnar!"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Miki\xF0 var \xFEetta hl\xFDtt hitabeltisstopp \xED Singap\xFAr! Hreind\xFDrin g\xE1tu ekki h\xE6tt a\xF0 stara \xE1 risast\xF3ru turnana me\xF0 skipinu \xE1 toppnum og uppl\xFDstu trj\xE1laga turnana vi\xF0 fl\xF3ann. \xC9g gleymdi n\xE6stum a\xF0 \xFEa\xF0 v\xE6ri vetur heima!"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 Kuala Lumpur! \xDEv\xEDl\xEDk borgarmynd \u2013 hinir fr\xE6gu tv\xEDburaturnar, \xFAts\xFDnisturninn \xE1 h\xE6\xF0inni og gl\xE6silegi risaturninn gn\xE6f\xF0u allir yfir gr\xE6nu borgarg\xF6r\xF0unum."
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee fr\xE1 Bangkok! Vi\xF0 svifum yfir glitrandi Chao Phraya-\xE1nni, beint fram hj\xE1 hinu gamla og hv\xEDta Phra Sumen-virki \xE1 me\xF0an flj\xF3tab\xE1tar flutu fyrir ne\xF0an, l\xFDstir upp me\xF0 lj\xF3skerum og i\xF0andi af l\xEDfi!"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hl\xFD hitabeltisn\xF3tt \xED Siem Reap! Vi\xF0 flugum beint yfir steinturnana fimm \xED Angkor Wat og s\xE1um \xFE\xE1 speglast \xED kyrrl\xE1tum virkisgr\xF6funum fyrir ne\xF0an. \xDEv\xEDl\xEDk sj\xF3n!"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Luktir \xFAt um allt \xED hjarta Hanoi! Vi\xF0 sveig\xF0um yfir rau\xF0u tr\xE9br\xFAna The Huc \xE1 Hoan Kiem-vatni \xE1\xF0ur en vi\xF0 hoppu\xF0um yfir gulu verslunarh\xFAsin og \xFEaksteinskl\xE6ddu \xFE\xF6kin \xED gamla hverfinu."
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kve\xF0ja fr\xE1 Kunming, borg eil\xEDfs vors! Jafnvel \xED desember er lofti\xF0 milt h\xE9rna ni\xF0ri \xFEegar vi\xF0 flj\xFAgum yfir \xFAtskornu bogag\xF6ngin Golden Horse og Jade Rooster."
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE1tt uppi \xED Himalajafj\xF6llunum yfir Lhasa, undir stj\xF6rnubj\xF6rtum himni! Hallandi hv\xEDtir og rau\xF0ir veggir Potala-hallarinnar risu yfir sn\xE6vi str\xE1\xF0u Potala-torginu og fjallstindum \xED fjarska."
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "K\xF6ld vetrarn\xF3tt \xED Urumqi! \xC1 sn\xE6vi \xFEakinni klettabr\xFAn Rau\xF0ah\xF3ls gl\xF3\xF0i gamla pag\xF3\xF0an \xFAr m\xFArsteini \xED hl\xFDjum bjarma fyrir ofan glitrandi borgarlj\xF3sin og hv\xEDtu Tianshan-fj\xF6llin risu a\xF0 baki okkur!"
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salem fr\xE1 Astana! Gullna k\xFAlan \xE1 hv\xEDtum Baiterek-turninum og tjaldi\xF0 \xE1 Khan Shatyr glitra yfir frosinni Ishim-\xE1nni \xED kv\xF6ld!"
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom fr\xE1 Samarkand! T\xFArk\xEDsbl\xE1u m\xF3sa\xEDkk\xFAplarnir og h\xE1reistu, fl\xEDsal\xF6g\xF0u bogarnir \xE1 Registan-torgi glitru\xF0u eins og gimsteinar me\xF0fram gamla Silkiveginum. Jafnvel hreind\xFDrin st\xF6nsu\xF0u til a\xF0 vir\xF0a \xFEetta fyrir s\xE9r!"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom fr\xE1 D\xFAsjanbe! Vi\xF0 flugum fram hj\xE1 gl\xE6silegum, s\xFAlnapr\xFDddum hringsal Navruz-hallarinnar og brei\xF0ri, rifja\xF0ri og gr\xE6nbl\xE1rri hvelfingu hennar, sem lj\xF3ma\xF0i vi\xF0 hli\xF0ina \xE1 sk\xE1lum hallarinnar vi\xF0 vatni\xF0 og sn\xE6vi str\xE1\xF0um Hissar-h\xE6\xF0unum!"
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaste fr\xE1 \xFEaki heimsins! Jafnvel Prancer \xFEurfti a\xF0 flj\xFAga s\xE9rstaklega h\xE1tt til a\xF0 komast yfir sn\xE6vi \xFEaki\xF0 Everest-fjall fyrir ofan litlu gulu lei\xF0angurstj\xF6ldin \xED grunnb\xFA\xF0unum."
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar fr\xE1 Kolkata! Hin risast\xF3ra Howrah-st\xE1lbr\xFA l\xFDstist upp fyrir ne\xF0an okkur \xFEegar vi\xF0 f\xF3rum yfir Hooghly-\xE1na, framhj\xE1 Prinsep Ghat og tr\xE9b\xE1tum \xE1 \xE1nni."
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar og salam fr\xE1 Dhaka! Vi\xF0 veifu\xF0um ni\xF0ur til uppl\xFDsts hj\xF3lgufuskips \xE1 Buriganga-\xE1nni, beint fyrir framan Ahsan Manzil me\xF0 bleiku hvelfingunni."
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee fr\xE1 Chiang Mai! Papp\xEDrsluktir svifu upp \xED h\xE6\xF0irnar \xED nor\xF0ri \xE1 me\xF0an l\xEDtil l\xF3tuskerti flutu fram hj\xE1 rau\xF0a m\xFArsteinshli\xF0inu Tha Phae Gate."
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mingalaba fr\xE1 Yangon! \xC9g s\xE1 gylltan konungsb\xE1t Karaweik Hall \xFAti \xE1 Kandawgyi-vatni \xE1 me\xF0an hl\xFD lj\xF3sker l\xFDstu upp vi\xF0arg\xF6ngust\xEDginn fyrir ne\xF0an."
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hl\xFDir sj\xE1varvindar bl\xE1sa yfir Mald\xEDveyjar! Vi\xF0 flugum r\xF3lega yfir str\xE1\xFEakin orlofsh\xFAs sem st\xF3\xF0u \xED sj\xF3num me\xF0fram vi\xF0arbryggju \xE1 me\xF0an dhoni-b\xE1t rak fyrir ne\xF0an. \xC9g gleymdi n\xE6stum a\xF0 \xFEa\xF0 er desember!"
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ayubowan fr\xE1 Galle! Hv\xEDti vitinn efst \xE1 g\xF6mlum steinveggjum Galle Fort v\xEDsa\xF0i sle\xF0anum okkar veginn me\xF0fram hl\xFDlegum, leirrau\xF0um \xFE\xF6kum vi\xF0 str\xF6ndina."
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaskar fr\xE1 hl\xFDju Mumbai! Vi\xF0 \xFEutum fram hj\xE1 st\xF3ra steinboganum \xE1 Gateway of India \xE1 me\xF0an tr\xE9b\xE1tar \xED h\xF6fninni flutu yfir fl\xF3ann. Skipti n\xE6stum \xFEv\xED \xFAt \xFEykku rau\xF0u k\xE1punni minni fyrir sumarskyrtu!"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk sj\xF3n \xED Agra! F\xEDlabeinshv\xEDtar marmarahvelfingar Taj Mahal gl\xF3a mj\xFAklega undir stj\xF6rnunum og speglast \xED kyrrl\xE1tri tj\xF6rninni fyrir ne\xF0an sem er umkringd s\xFDprusvi\xF0um!"
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gla\xF0legar kv\xF6ldkve\xF0jur fr\xE1 N\xFDju-Del\xED! Vi\xF0 fylgdum trj\xE1pr\xFDddu g\xF6tunni Kartavya Path beint fr\xE1 steinboga India Gate a\xF0 st\xF3ru hvelfingunni \xE1 Rashtrapati Bhavan."
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Upp \xED k\xF6ldum h\xE6\xF0um Mussoorie! Notalegir b\xFAsta\xF0ir \xED hl\xED\xF0inni og kl\xE1fur voru r\xE9tt fyrir ne\xF0an sn\xE6vi \xFEakin Garhwal-fj\xF6llin \xED Himalajafjallgar\xF0inum. \xDEetta minnir mig \xE1 \xFEorpi\xF0 okkar fyrir nor\xF0an!"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab fr\xE1 Karachi! Hl\xFDr bjarmi fr\xE1 gar\xF0luktum l\xFDsti upp r\xF3sableika og gula steink\xFApla Mohatta-hallarinnar innan um st\xEDga milli p\xE1lmara\xF0a og kyrrl\xE1tra grasflata \xED Clifton."
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab fr\xE1 Islamabad! Vi\xF0 r\xE6tur gr\xE6nna Margalla-h\xE6\xF0anna gn\xE6f\xF0u \xFAtsprungin gran\xEDtkr\xF3nubl\xF6\xF0 minnisvar\xF0ans um Pakistan yfir kyrrl\xE1tt Rawal-vatni\xF0."
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Framhj\xE1 fornum risae\xF0lusl\xF3\xF0um og go\xF0sagnakenndu hestalandi til Ashgabat! Vi\xF0 flugum yfir brei\xF0g\xF6tur \xFAr hv\xEDtum marmara, gyllta gosbrunna og stj\xF6rnulaga par\xEDsarhj\xF3l vi\xF0 Kopet Dag-fj\xF6llin."
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gamarjoba fr\xE1 Tbilisi! \xDAtskornu vi\xF0arsvalirnar \xE1 klettunum, hl\xFDlegar brennisteinsba\xF0shvelfingarnar \xFAr m\xFArsteini og gl\xF3andi Fri\xF0arbr\xFAin l\xEDta \xFAt fyrir a\xF0 vera t\xF6frum g\xE6ddar me\xF0fram Mtkvari-\xE1nni!"
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vindas\xF6m n\xF3tt vi\xF0 Kasp\xEDahaf \xED Bak\xFA! Vi\xF0 svifum me\xF0fram lj\xF3skeral\xFDstri Bak\xFA-brei\xF0g\xF6tunni fram hj\xE1 gamla steinbygg\xF0a Meyjarturninum og gl\xF3andi Logaturnunum yfir fl\xF3anum. Haltu vel \xED h\xFAfuna!"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Barev fr\xE1 Yerevan! Hl\xFDleg h\xE1t\xED\xF0arlj\xF3s l\xFDstu upp fr\xE6ga stalla og boga \xFAr bleikum steini \xED borginni og sn\xE6vi \xFEaki\xF0 Araratfjall vakti yfir okkur undir k\xF6ldum, hei\xF0sk\xEDrum n\xE6turhimni!"
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salam fr\xE1 Teheran! Fyrir ne\xF0an sn\xE6vi \xFEakin Alborz-fj\xF6llin l\xFDsa hv\xEDtur bogi Azadi-turnsins, h\xE1r Milad-turninn og Tabiat-br\xFAin upp vetrarhimininn."
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba fr\xE1 K\xFAveitborg! Vi\xF0 svifum fram hj\xE1 glitrandi bl\xE1fl\xEDsal\xF6g\xF0u k\xFAlum K\xFAveit-turnanna og veifu\xF0um til hef\xF0bundins dhow-tr\xE9b\xE1ts sem lei\xF0 me\xF0fram p\xE1lmapr\xFDddu str\xF6ndinni!"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gola \xED lofti yfir Doha \xED kv\xF6ld! Hef\xF0bundnir dhow-tr\xE9b\xE1tar li\xF0u fram hj\xE1 \xFErepaskiptum kalksteinsveggjum safnsins vi\xF0 sj\xF3inn \xE1 me\xF0an uppl\xFDstu West Bay-turnarnir l\xFDstu upp fl\xF3ann. Ekki snj\xF3korn \xED sj\xF3nm\xE1li!"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Commen i le fr\xE1 Saint-Denis! Pastellita\xF0ar kre\xF3laverandir me\xF0fram p\xE1lmapr\xFDddri str\xF6nd Barachois gl\xF3\xF0u \xED hl\xFDjum bjarma undir br\xF6ttum eldfjallaklettum La Montagne vi\xF0 Indlandshaf!"
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hall\xF3 fr\xE1 Prince Edward-eyjum \xE1 ja\xF0ri Su\xF0urskautssv\xE6\xF0isins! Sk\xE6rappels\xEDnugulir ranns\xF3knarkofar, tengdir saman me\xF0 g\xF6ngubr\xFAm \xFAr timbri, st\xF3\xF0u hl\xFDlegir og notalegir fyrir ne\xF0an sn\xE6vi \xFEakinn Mascarin Peak."
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salama fr\xE1 Taolagnaro! Viftulaga fer\xF0alangap\xE1lmar og hv\xEDtur viti \xE1 h\xF6f\xF0a r\xF6mmu\xF0u inn kan\xF3a \xFAr \xFAtholu\xF0um trj\xE1bolum fyrir ne\xF0an gr\xE6na fjalli\xF0 Pic Saint Louis."
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Manahoana fr\xE1 Antananarivo! H\xE1tt uppi \xE1 hryggnum gn\xE6f\xF0i fj\xF6gurra turna Rova-h\xF6llin \xFAr steini yfir m\xFArsteinsh\xFAsunum sem r\xF6\xF0u\xF0ust ni\xF0ur hl\xED\xF0ina og jacaranda-trj\xE1num vi\xF0 Anosy-vatn."
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo fr\xE1 Zanzibar! Vi\xF0 svifum yfir segl dhow-b\xE1ta \xFAr vi\xF0i r\xE9tt fram hj\xE1 brei\xF0um sv\xF6lum Undrah\xFAssins og gamla virkinu \xED Stone Town, sem er byggt \xFAr k\xF3ralsteini."
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo fr\xE1 Na\xEDr\xF3b\xED! \xDAti \xE1 gresjunni \xED Nairobi-\xFEj\xF3\xF0gar\xF0inum st\xF6ldru\xF0u tveir g\xEDraffar vi\xF0 undir akas\xEDutrj\xE1m og r\xE9tt a\xF0 baki \xFEeim m\xE1tti sj\xE1 rau\xF0br\xFAna KICC-turninn og \xFAtl\xEDnur borgarinnar."
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hei\xF0sk\xEDr ey\xF0imerkurhiminn yfir Bagdad! Vi\xF0 flugum yfir uppl\xFDsta m\xFArsteinsboga og h\xE1an klukkuturn Al-Qishla, me\xF0 p\xE1lmag\xF6r\xF0um og bjartri br\xFA sem liggur yfir T\xEDgrisflj\xF3t."
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Snj\xF3\xFEung n\xF3tt vi\xF0 Don \xED Rostov-on-Don! Hreind\xFDrin r\xE1ku upp st\xF3r augu \xFEegar \xFEau s\xE1u hina hv\xEDtu skipslaga River Station vi\xF0 hli\xF0ina \xE1 hinni h\xE1u Voroshilovsky-br\xFA!"
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet fr\xE1 sn\xE6vi \xFEakinni Moskvu! Gylltir lj\xF3sbogar ramma inn gl\xF3andi s\xFAlur Bolshoi-leikh\xFAssins \u2014 vi\xF0 g\xE1tum n\xE6stum heyrt t\xF3nlistina \xFAr Hnotubrj\xF3tnum berast \xFAt \xED vetrarn\xF3ttina."
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet fr\xE1 sn\xE6vi \xFEakinni Sankti P\xE9tursborg! Yfir frosnu Gr\xEDbojedov-s\xEDkinu st\xF3\xF0u fj\xF3rir gullv\xE6ngja\xF0ir griff\xEDnar Bankabr\xFAarinnar v\xF6r\xF0 vi\xF0 gula Assignats\xEDubankann \u2013 meira a\xF0 segja hreind\xFDrin d\xE1\xF0ust a\xF0 v\xE6ngjum \xFEeirra!"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Heima er best \xE1 heimskautsbaugnum! Gr\xE6n nor\xF0urlj\xF3s l\xFDstu upp himininn yfir sn\xE6vi \xFE\xF6ktum sk\xF3gi Lapplands \xFEegar Dasher leiddi okkur fram hj\xE1 br\xF6ttum, keilulaga timbur\xFE\xF6kum, hl\xFDlegum bj\xE1lkakofum og staurum me\xF0 lj\xF3skerum \xE1 \xFEorpstorginu \xED Rovaniemi."
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Su\xF0urh\xF6fnin \xED Helsinki glitra\xF0i af h\xE1t\xED\xF0argle\xF0i! Uppl\xFDstu b\xE1sarnir \xE1 Market Square og skreytta grenitr\xE9\xF0 skinu vi\xF0 hli\xF0ina \xE1 uppl\xFDstu par\xEDsarhj\xF3li og gulum finnskum \xEDsbrj\xF3ti sem l\xE1 vi\xF0 festar \xED \xEDsil\xF6g\xF0um fl\xF3anum."
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDkt notalegt vetrarkv\xF6ld \xE1 sn\xE6vi \xFE\xF6ktu Raekoja plats \xED Tartu! Laxableika r\xE1\xF0h\xFAsi\xF0 og klukkuturn \xFEess v\xF6rpu\xF0u hl\xFDjum bjarma yfir h\xE1t\xED\xF0legu marka\xF0ssk\xE1lana \xFAr vi\xF0i og uppl\xFDsta j\xF3lagrenitr\xE9\xF0 \xED gamla b\xE6num."
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ziemassv\u0113tku-kve\xF0jur fr\xE1 R\xEDga! R\xE1\xF0h\xFAstorgi\xF0 var eins og mynd \xFAr j\xF3la\xE6vint\xFDrab\xF3k: \xDErepaskiptir, leirrau\xF0ir gaflar Svarth\xF6f\xF0ah\xFAssins voru uppl\xFDstir vi\xF0 hli\xF0 skreytts grenitr\xE9s \xED snj\xF3num."
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEar sem \xE1rnar Nemunas og Neris m\xE6tast gl\xF3\xF0u hringlaga a\xF0alturn Kaunas-kastala, hla\xF0inn \xFAr rau\xF0um m\xFArsteinum, og sn\xE6vi str\xE1\xF0ir h\xFAsgaflar gamla b\xE6jarins eins og heit gl\xF3\xF0 \xED lith\xE1\xEDsku vetrarn\xF3ttinni!"
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE1tt yfir frosinni Sozh-\xE1nni skinu hin gullna n\xFDklass\xEDska Rumyantsev-Paskevich-h\xF6ll og klukkuturn hennar sk\xE6rt yfir sn\xE6vi \xFE\xF6ktum gar\xF0st\xF6llunum og bogabr\xFAnni yfir \xE1na \xED Gomel!"
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vetrarkve\xF0jur fr\xE1 Odesa! Vi\xF0 svifum hlj\xF3\xF0lega yfir Teatralna-torgi\xF0 \xE1 me\xF0an n\xFDfallinn snj\xF3rinn lag\xF0i \xFEunna slikju yfir sveig\xF0u bogana og gr\xE6na koparhvelfingu \xF3peruh\xFAssins."
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salut fr\xE1 sn\xE6vi \xFEakinni Cluj-Napoca! \xC9g vaf\xF0i treflinum \xFE\xE9ttar um mig \xFEegar vi\xF0 flugum yfir Cet\u0103\u021Buia-h\xE6\xF0. Ni\xF0ri \xE1 Unirii-torgi benti h\xE1r turnsp\xEDra St. Michael's-kirkjunnar beint upp \xE1 sle\xF0ann okkar!"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Magna\xF0 vetrarkv\xF6ld \xED B\xFAkarest! Vi\xF0 flugum \xED kringum hvelfinguna og h\xE1u s\xFAlurnar \xE1 r\xFAmenska t\xF3nleikah\xFAsinu \xED sn\xE6vi \xFE\xF6ktum gar\xF0inum \xE1\xF0ur en vi\xF0 \xFEutum ni\xF0ur Calea Victoriei."
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Snj\xF3kve\xF0jur fr\xE1 Sof\xEDu! Vitosha-fjall gn\xE6f\xF0i a\xF0 baki borginni \xFEegar vi\xF0 flugum r\xE9tt fram hj\xE1 Ivan Vazov-\xFEj\xF3\xF0leikh\xFAsinu og gosbrunninum \xED City Garden."
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kalispera fr\xE1 \xDEessal\xF3n\xEDku! Vi\xF0 flugum eftir g\xF6ngust\xEDgnum vi\xF0 sj\xF3inn fram hj\xE1 gamla steinturninum, Hv\xEDta turninum, og s\xE1um tr\xE9b\xE1t skreyttan j\xF3lalj\xF3sum \xFAti \xE1 fl\xF3anum. D\xE1samleg gr\xEDsk hef\xF0!"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Merhaba fr\xE1 Istanb\xFAl, \xFEar sem tv\xE6r heims\xE1lfur m\xE6tast! Vi\xF0 svifum yfir Bosporussund framhj\xE1 keilulaga steinturni Galata-turnsins, Meyjarturninum \xE1 eyjunni, klass\xEDskri gr\xE6nni og hv\xEDtri ferju og uppl\xFDstu br\xFAnni."
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mj\xF6g s\xE9rstakur vi\xF0komusta\xF0ur fyrir mig \xED Demre, hinni fornu M\xFDru! H\xE9r var\xF0 til sagan um heilagan Nikul\xE1s sem gaf gjafir \xED laumi. \xC9g t\xF3k ofan fyrir gamla leikh\xFAsinu \xFAr steini og klettagr\xF6funum!"
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vetrart\xF6frar r\xE9tt utan vi\xF0 Beir\xFAt! Vi\xF0 flugum yfir sn\xE6vi \xFEakta fjallstinda L\xEDbanons og yfir Baalbek, \xFEar sem sex h\xE1ar r\xF3mverskar s\xFAlur og musteri Bakkusar gn\xE6f\xF0u yfir sn\xE6vi \xFE\xF6ktum h\xFAs\xFE\xF6kum \xED \xFE\xE9ttri bygg\xF0inni fyrir ne\xF0an."
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba fr\xE1 Damaskus! Appels\xEDnulykt barst upp fr\xE1 hef\xF0bundnum h\xFAsagar\xF0i me\xF0 r\xF6nd\xF3ttu ablaq-steinverki og \xE1ttstrendum gosbrunni. \xCD baks\xFDn glitru\xF0u \xFE\xFAsundir hl\xFDlegra lj\xF3sa fr\xE1 h\xFAsum \xED hl\xED\xF0um Qasioun-fjalls."
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEegar horft var yfir dalinn fr\xE1 Montefiore-vindmyllunni \xFAr hv\xEDtum steini og b\xFAst\xF6\xF0unum me\xF0 rau\xF0u \xFE\xF6kunum \xED Mishkenot Sha'ananim skinu fornu, gylltu kalksteinsm\xFArar virkisins og ferk\xF6ntu\xF0u turnar \xFEess \xED n\xE6turmyrkrinu!"
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDk sj\xF3n vi\xF0 Austurh\xF6fn Alexandr\xEDu! Gullnu steinveggir Qaitbay-virkisins lj\xF3mu\xF0u \xFAt \xE1 nesinu handan ruggandi tr\xE9fiskib\xE1ta."
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vi\xF0 heyr\xF0um drunurnar \xED Viktor\xEDufossum h\xE1tt uppi \xED loftinu! Gl\xF3andi tunglbogi sveig\xF0i sig gegnum mistri\xF0 fr\xE1 Mosi-oa-Tunya r\xE9tt vi\xF0 hli\xF0ina \xE1 uppl\xFDstri Viktor\xEDufossabr\xFAnni."
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawubona fr\xE1 J\xF3hannesarborg! Laufgu\xF0, gr\xE6n sumartr\xE9 l\xE1gu me\xF0fram g\xF6tunum \xED mi\xF0b\xE6num \xFEegar sle\xF0inn okkar sveif yfir tv\xF6f\xF6ldum sk\xE1stagsturnum Nelson Mandela-br\xFAarinnar og bjartri borgars\xFDninni."
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE6 fr\xE1 H\xF6f\xF0aborg! Flatkoll\xF3tta fjalli\xF0 reis tignarlega undir sumarstj\xF6rnunum a\xF0 baki rau\xF0a klukkuturninum \xED Viktor\xEDust\xEDl, uppl\xFDstu par\xEDsarhj\xF3linu og b\xE1tunum me\xF0fram i\xF0andi hafnarbakkanum."
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hl\xFDtt sj\xE1varloft \xED L\xFAanda! Fyrir ofan hv\xEDta m\xFAra Fortaleza de S\xE3o Miguel horf\xF0um vi\xF0 \xE1 p\xE1lmapr\xFDdda Avenida Marginal hlykkjast allt umhverfis L\xFAandafl\xF3a."
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u1EB8 k\xFA \u1ECDd\xFAn fr\xE1 Lagos! H\xE1t\xED\xF0arstemningin var allsr\xE1\xF0andi \xFEegar sle\xF0inn okkar sveif yfir gyllta strengi Lekki-Ikoyi Link-br\xFAarinnar, sem tengir Ikoyi og Lekki, \xED \xE1tt a\xF0 uppl\xFDstum byggingum Viktor\xEDueyjar sem b\xE1ru vi\xF0 himin."
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Risast\xF3r gran\xEDthvelfing Aso Rock gn\xE6f\xF0i undir stj\xF6rnunum \xFEegar vi\xF0 svifum yfir st\xEDlhreina, hv\xEDta og H-laga hli\xF0 Abuja-borgar og uppl\xFDsta gosbrunninn \xED Millennium Park!"
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Asslema fr\xE1 T\xFAnis! H\xE1tt uppi \xED Sidi Bou Said st\xF3\xF0u skjannahv\xEDt h\xFAs me\xF0 sk\xE6rbl\xE1um sv\xF6lum og \xFAts\xFDni yfir T\xFAnisfl\xF3a. \xC9g elska \xFEessar bl\xE1u hur\xF0ir!"
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mer\u0127ba fr\xE1 Gozo! Vi\xF0 flugum yfir gl\xF3andi, hunangsgullna m\xFAra Cittadella efst \xE1 h\xE6\xF0inni og s\xE1um akra liggja \xED st\xF6llum ni\xF0ur a\xF0 Mi\xF0jar\xF0arhafinu."
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ciao fr\xE1 Palerm\xF3! Vi\xF0 sveig\xF0um fram hj\xE1 h\xE1u klettunum vi\xF0 Monte Pellegrino og veifu\xF0um til fiskib\xE1tanna sem v\xF6ggu\xF0u vi\xF0 p\xE1lmah\xF6fnina\u2014hreind\xFDrin elsku\xF0u hl\xFDja sikileyska hafgoluna!"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC9g fann lyktina af ferskum s\xEDtr\xF3num berast upp fr\xE1 klettum Sorrento! Ni\xF0ri \xED litlu v\xEDkinni Marina Grande t\xF3ku pastellitu\xF0 h\xFAs og fiskib\xE1tar \xE1 m\xF3ti okkur."
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Buon Natale fr\xE1 R\xF3m! Vi\xF0 svifum r\xE9tt yfir gl\xF3andi stj\xF6rnuser\xEDum og hl\xFDlegum hellul\xF6g\xF0um g\xF6tum, og d\xE1samlegur ilmurinn fr\xE1 trattor\xEDunum fyrir ne\xF0an trufla\xF0i n\xE6stum allan sle\xF0ann!"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Me\xF0fram p\xE1lmakl\xE6ddri Riva-g\xF6ngug\xF6tunni \xED Split endurspeglast fornar, hv\xEDtar kalksteinsbogag\xF6ng Diocletian-hallarinnar og vi\xF0arb\xE1tar \xED h\xF6fninni eins og gull \xED kyrrum Adr\xEDahafssj\xF3num!"
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gezuar Krishtlindjet fr\xE1 T\xEDr\xF6nu! H\xE1t\xED\xF0arlj\xF3s teyg\xF0u sig upp eftir tr\xF6ppum p\xFDram\xEDdans \xED T\xEDr\xF6nu vi\xF0 hli\xF0ina \xE1 brei\xF0g\xF6tum sem lj\xF3sker l\xFDstu upp og sn\xE6vi str\xE1\xF0u Dajti-fjalli."
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Snj\xF3kve\xF0jur fr\xE1 Belgrad! Vi\xF0 flugum fram hj\xE1 uppl\xFDsta klukkuturninum \xED barokkst\xEDl og steinveggjum Kalemegdan-virkisins, sem gn\xE6fir yfir Sava-\xE1nni, og fram hj\xE1 gl\xF3andi turnsp\xEDru Ada-br\xFAarinnar."
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vesele praznike fr\xE1 Ljubljana! Snj\xF3r \xFEakti fr\xE6gu gr\xE6nu drekana \xE1 Drekabr\xFAnni, r\xE9tt hj\xE1 hl\xFDjum gl\xF3andi lj\xF3sastaurum og glitrandi j\xF3latr\xE9 \xED gamla b\xE6num."
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Hreind\xFDrinu fannst \xE6\xF0islegt a\xF0 flj\xFAga yfir Bory-kastala \xED Szekesfehervar! R\xF3mant\xEDskir steinbogarnir og turnarnir me\xF0 terracotta-\xFE\xF6kunum glitru\xF0u \xE1 milli sn\xE6vi \xFEakinna s\xEDgr\xE6nna trj\xE1nna \xFEessa k\xF6ldu n\xF3tt \xED Ungverjalandi."
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Svifi\xF0 yfir D\xF3n\xE1 \xED Bratislava! Fj\xF3rir hornturnar hins hv\xEDta Bratislava-kastala sk\xEDna \xE1 sn\xE6vi \xFEakinni h\xE6\xF0inni vi\xF0 hli\xF0ina \xE1 fram\xFArstefnulegum turni UFO-br\xFAarinnar sem minnir \xE1 flj\xFAgandi disk."
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Heillandi hundra\xF0 turnar Prag lj\xF3mu\xF0u \xED h\xE1t\xED\xF0arlj\xF3sum! Gamaldags gyllt g\xF6tulj\xF3s l\xFDsa upp sandsteinsboga Karlsbr\xFAarinnar og gotneskan br\xFAarturninn \xED gamla b\xE6num yfir \xEDsilag\xF0ri Mold\xE1."
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sj\xE1\xF0u \u2014 annar flj\xFAgandi diskur \xE1 n\xE6turhimninum! Hin fr\xE6ga, hallandi Spodek-h\xF6ll \xED Katowice lj\xF3ma\xF0i \xED sk\xE6rum gylltum, gr\xE6nbl\xE1um og fj\xF3lubl\xE1um litum vi\xF0 hli\xF0ina \xE1 sn\xE6vi \xFE\xF6ktum torgum menningarsv\xE6\xF0isins."
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Heims um b\xF3l, snj\xF3ug n\xF3tt \xED Salzburg! H\xE1tt fyrir ofan pastellita\xF0ar framhli\xF0ar bygginga vi\xF0 Salzach-\xE1na glitru\xF0u hv\xEDtkalka\xF0ir veggir Hohensalzburg-virkisins me\xF0 tinda Alpanna \xED baks\xFDn."
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ferskt svissneskt loft \xED Lucerne! Me\xF0 sn\xE6vi \xFEaki\xF0 Pilatus-fjall a\xF0 baki flugum vi\xF0 beint yfir uppl\xFDsta Chapel-vi\xF0arbr\xFAna og \xE1tthyrnda vatnsturninn vi\xF0 Reuss-\xE1na."
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mmm, krydda\xF0 pipark\xF6kubrag\xF0 fyllti snj\xF3lofti\xF0 \xED N\xFCrnberg! Vi\xF0 \xFEutum fram hj\xE1 keisarakastalanum og beint a\xF0 rau\xF0u og hv\xEDtu s\xF6lub\xE1sunum \xE1 Christkindlesmarkt. Stoppa\xF0i n\xE6stum til a\xF0 f\xE1 m\xE9r snarl!"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frohe Weihnachten fr\xE1 Berl\xEDn! \xC1 sn\xE6vi \xFE\xF6ktu Pariser Platz l\xFDsa hl\xFDir fl\xF3\xF0lj\xF3skastarar upp sex sandsteinsst\xF3lpa og gr\xE6na fj\xF6gurra hesta Quadriga-styttu Brandenborgarhli\xF0sins vi\xF0 hli\xF0ina \xE1 linditrj\xE1m sem skreytt eru me\xF0 j\xF3lalj\xF3sum."
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Moin fr\xE1 Hamborg vi\xF0 Elbe! Bylgjulaga glerkr\xF3na Elbphilharmonie og s\xEDkin milli rau\xF0u m\xFArsteinsv\xF6ruh\xFAsanna \xED Speicherstadt l\xFDstu upp stillta vetrarn\xF3ttina."
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gl\xE6delig jul og vetrarhygge \xED Kaupmannah\xF6fn! Litr\xEDk ra\xF0h\xFAs me\xF0 g\xF6flum fr\xE1 17. \xF6ld og klass\xEDsk tr\xE9skip pr\xFDddu s\xEDki\xF0 \xED N\xFDh\xF6fn me\xF0 hl\xFDjum j\xF3lalj\xF3sum."
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xC1 svifi yfir \xEDsk\xF6ldu vatninu \xED Stokkh\xF3lmi! Gylltu k\xF3r\xF3nurnar \xFErj\xE1r efst \xE1 rau\xF0um m\xFArsteinaturni r\xE1\xF0h\xFAssins \xED Stokkh\xF3lmi skinu yfir steinbr\xFAna \xED \xE1tt a\xF0 hl\xFDlegum burstum \xED Gamla Stan."
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Snj\xF3ug n\xF3tt \xED \xDEr\xE1ndheimi! Vi\xF0 flugum yfir rau\xF0an vi\xF0arboga Gamlebru og d\xE1\xF0umst a\xF0 litr\xEDkum bryggjunum \xE1 staurum \xED Bryggene me\xF0fram Nidelva-\xE1nni."
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vrolijk Kerstfeest fr\xE1 Amsterdam! Rei\xF0hj\xF3l st\xF3\xF0u \xED r\xF6\xF0um me\xF0fram lj\xF3sum pr\xFDddri m\xFArsteinsbr\xFAnni yfir s\xEDki\xF0, og fyrir ne\xF0an sle\xF0ann okkar glitru\xF0u mj\xF3 h\xFAs me\xF0 tr\xF6ppug\xF6flum og uppl\xFDstur s\xEDkisb\xE1tur."
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDkur notalegur marka\xF0ur \xED Antwerpen! Ni\xF0ri \xE1 Grote Markt l\xFDstu vi\xF0arb\xE1sar og risast\xF3rt tr\xE9 upp torgi\xF0 undir gildi h\xFAsanna og turnsp\xEDru d\xF3mkirkjunnar. Stoppa\xF0i n\xE6stum til a\xF0 f\xE1 m\xE9r v\xF6fflur!"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir fr\xE1 Par\xEDs! Vi\xF0 svifum yfir steinbr\xFDrnar \xE1 Signu, smeyg\xF0um okkur fram hj\xE1 hinum h\xE1a og d\xF6kka Eiffelturni og fundum ilminn af volgu bakkelsi berast upp fr\xE1 h\xFAs\xFE\xF6kunum. Ekki segja \xE1lfunum a\xF0 \xE9g hafi g\xE6gst!"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\xDEv\xEDl\xEDkur \xE6vint\xFDradalur \xED borginni L\xFAxemborg! Steinbogar Casemates du Bock gl\xF3\xF0u h\xE1tt uppi \xE1 sn\xE6vi \xFE\xF6ktum klettinum fyrir ofan h\xFAsin me\xF0 steinsk\xEDfu\xFE\xF6kunum \xED Grund me\xF0fram Alzette-\xE1nni."
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir fr\xE1 Monte Carlo! Vi\xF0 svifum beint yfir g\xF6mlu h\xF6llina sem tr\xF3nir uppi \xE1 st\xF3rum kletti og t\xF6ldum tugi hv\xEDtra b\xE1ta sem v\xF6ggu\xF0u ni\xF0ri \xED Port Hercule. Ekki eitt einasta gr\xFDlukerti \xED sj\xF3nm\xE1li!"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE1tt uppi \xED sn\xE6vi \xFE\xF6ktu P\xFDreneafj\xF6llunum \xED Encamp! Hreind\xFDrunum fannst svalt fjallalofti\xF0 \xE6\xF0islegt \xFEegar vi\xF0 flugum fram hj\xE1 fjallakofum \xFAr steini og fl\xF6gusteini og gamalli bogabr\xFA yfir \xE1na."
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bones Festes fr\xE1 Barcelona! Af litr\xEDkri m\xF3sa\xEDkver\xF6nd Park G\xFCell s\xE1um vi\xF0 h\xE1u gullnu turnsp\xEDrur Sagrada Fam\xEDlia lj\xF3ma ni\xF0ur a\xF0 sj\xF3num. \xDEv\xEDl\xEDkt \xFAts\xFDni!"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "N\xE6turundrin \xED Retiro-gar\xF0inum \xED Madrid! St\xF3ra glerh\xF6llin Palacio de Cristal leit \xFAt eins og risast\xF3r gyllt lukt sem endurspegla\xF0ist \xED tj\xF6rninni fyrir ne\xF0an sle\xF0ann okkar."
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches fr\xE1 hl\xFDrri Sevilla! Vi\xF0 flugum \xED hring yfir brei\xF0u bogag\xF6ngin \xFAr m\xFArsteini og keramikg\xF6ngubr\xFDrnar \xE1 Plaza de Espa\xF1a. Ekki eitt snj\xF3korn h\xE9rna ni\xF0ri!"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Essaouira st\xF3\xF0 svo sannarlega undir vi\xF0urnefninu \u201Evindasama borgin\u201C \xED kv\xF6ld \u2014 \xFEessar hvi\xF0ur af Atlantshafinu s\xE1u til \xFEess a\xF0 \xFEa\xF0 var\xF0 fj\xF6r \xED lendingunni! Fyrir ne\xF0an sle\xF0ann okkar skein Sqala du Port \xED gullnum lj\xF3ma vi\xF0 hli\xF0ina \xE1 r\xF6\xF0um af sk\xE6rbl\xE1um fiskib\xE1tum \xFAr vi\xF0i."
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Undir stj\xF6rnuhimni Sahara \xED Kiffa! Vi\xF0 flugum yfir m\xE1la\xF0a h\xFAsagar\xF0a \xFAr sandsteini og d\xF6\xF0lup\xE1lma sem st\xF3\xF0u \xFE\xE9tt umhverfis kyrrl\xE1ta tj\xF6rn \xED vin vi\xF0 sand\xF6ldurnar."
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hl\xFD n\xF3tt \xED Koudougou \xE1 Sahelbeltinu! Leirh\xFAs me\xF0 innig\xF6r\xF0um, skreytt me\xF0 r\xFAmfr\xE6\xF0ilegum mynstrum fr\xE1 B\xFArk\xEDna Fas\xF3, og \xE6vag\xF6mul baobabtr\xE9 me\xF0 brei\xF0um stofnum gl\xF3\xF0u me\xF0fram rau\xF0leirsg\xF6tum sem l\xFDstar voru upp me\xF0 lj\xF3skerum."
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Afehyia Pa fr\xE1 Accra! \xC1 Black Star Square skein v\xED\xF0ur, hv\xEDtur bogi Independence Arch \xED gylltri birtu fl\xF3\xF0lj\xF3sanna vi\xF0 hli\xF0 p\xE1lmapr\xFDddra brei\xF0gatna og m\xE1la\xF0ra vei\xF0ikan\xF3a."
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "S\xE6tt kak\xF3 \xED hl\xFDju golunni yfir Divo! Vi\xF0 flugum fram hj\xE1 h\xE1t\xED\xF0arl\xFDstum ver\xF6ndum \xFAr brenndum leir, kak\xF3trj\xE1lundum og h\xE1um p\xE1lmatrj\xE1m ne\xF0an vi\xF0 gr\xE6nu h\xE6\xF0irnar."
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Yfir gr\xE6na Bong-fjallgar\xF0inn og inn \xED Gbarnga! Vi\xF0 s\xE1um hringlaga palava-sk\xE1la me\xF0 str\xE1\xFEaki, hl\xFDlegar verandir \xFAr m\xFArsteini og bogabr\xFA yfir Jor-\xE1na."
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hl\xFDtt hitabeltiskv\xF6ld \xED Bo, Sierra Leone! Pastellita\xF0ur klukkuturn b\xE6jarins og uppl\xFDstar verandir verslana me\xF0fram p\xE1lmum pr\xFDddu brei\xF0g\xF6tunni t\xF3ku gla\xF0lega \xE1 m\xF3ti okkur."
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Uppi \xE1 Fouta Djallon-h\xE1lendinu \xED G\xEDneu vi\xF0 Lab\xE9! Vi\xF0 l\xE6kku\xF0um flugi\xF0 og f\xF3rum fram hj\xE1 hringlaga, str\xE1\xFE\xF6ktum h\xFAsum sem voru uppl\xFDst me\xF0 lj\xF3skerum, r\xE9tt vi\xF0 hli\xF0ina \xE1 sandsteinsklettum og fossi sem belja\xF0i ni\xF0ur."
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hv\xEDl\xEDk hl\xFD n\xF3tt vi\xF0 Atlantshafi\xF0 \xED Dakar! Lj\xF3sokurgul og leirrau\xF0 h\xFAs me\xF0fram bogadreginni h\xF6fninni \xE1 Goree-eyju gl\xF3\xF0u vi\xF0 hli\xF0ina \xE1 litr\xEDkum seneg\xF6lskum tr\xE9kan\xF3um \xE1 kyrrum sj\xF3num."
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches fr\xE1 Santa Cruz de Tenerife! Vi\xF0 svifum fram hj\xE1 st\xF3ru hv\xEDtu \xF6ldulaga t\xF3nlistarh\xF6llinni og gamla hraunsteinsvirkinu og tignarleg fj\xF6ll gn\xE6f\xF0u bak vi\xF0 p\xE1lmatr\xE9n!"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boa noite fr\xE1 Lissabon! \xDAtskornar kalksteinssvalir og var\xF0turnar Belem-turnsins gl\xF3\xF0u \xED hl\xFDju, gylltu lj\xF3si \xE1 bakka Tagus-\xE1rinnar og 25 de Abril-br\xFAin skein \xED bakgrunni."
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 Bilbao! Me\xF0fram Nervi\xF3n-\xE1nni svifum vi\xF0 fram hj\xE1 uppl\xFDstum st\xF3rbogum Teatro Arriaga og glitrandi j\xF3lalj\xF3sum gamla b\xE6jarins."
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bonsoir fr\xE1 Toulouse, bleiku borginni! Hl\xFDlegar byggingar \xFAr r\xF3srau\xF0um m\xFArsteinum og gamlir steinbogar Pont Neuf l\xFDstu upp bakka Garonne-\xE1rinnar fyrir okkur."
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Eins og kastali sem r\xEDs upp \xFAr stj\xF6rnunum! Mi\xF0aldavarnargar\xF0ar og \xFEyrpingar af fl\xEDsal\xF6g\xF0um \xFE\xF6kum Mont Saint-Michel endurkastast \xED spegilsl\xE9ttum fir\xF0i Normand\xED fyrir ne\xF0an sle\xF0ann okkar."
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 Lund\xFAnum! Jafnvel Dasher h\xE6g\xF0i \xE1 s\xE9r til a\xF0 d\xE1st a\xF0 Tower Bridge, uppl\xFDstri \xED bl\xE1um og gylltum litum yfir Thames-\xE1nni, r\xE9tt vi\xF0 hli\xF0ina \xE1 fornum steinveggjum Tower of London."
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nadolig Llawen fr\xE1 Wales! Yst vi\xF0 Swansea-fl\xF3a v\xEDsu\xF0u hv\xEDtkalka\xF0i \xE1tthyrndi Mumbles-vitinn og viktor\xEDanska bryggjan sle\xF0anum okkar veginn eftir sveig\xF0u g\xF6ngug\xF6tunni."
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hafnarsv\xE6\xF0i\xF0 \xED Liverpool gl\xF3\xF0i vi\xF0 Mersey-\xE1na! S\xFAlnag\xF6ngin \xFAr rau\xF0um m\xFArsteini vi\xF0 Royal Albert Dock og gl\xE6silegu steinframhli\xF0arnar vi\xF0 Pier Head speglu\xF0ust \xED hl\xFDjum lj\xF3ma \xED hafnarsk\xE1linni."
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Frostk\xF6ld skosk n\xF3tt \xED Edinborg! H\xE1tt uppi \xE1 eldfjallaklettinum Castle Rock v\xF6ktu uppl\xFDstir steinm\xFArar Edinborgarkastala yfir trj\xE1num \xED Princes Street Gardens sem voru skreytt lj\xF3saser\xEDum."
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Saltur sj\xE1var\xFA\xF0i yfir Douglas Bay \xE1 M\xF6n! Vi\xF0 \xFEutum fram hj\xE1 gamla steinturninum Tower of Refuge \xE1 Conister Rock \xED \xE1tt a\xF0 litr\xEDku og uppl\xFDstu g\xF6ngug\xF6tunni vi\xF0 sj\xF3inn."
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 Dyflinni! \xDErj\xE1r gamaldags luktir pr\xFDddu hv\xEDta steypuj\xE1rnsbogann \xE1 Ha'penny-br\xFAnni, sem tengir s\xF6gulegar g\xF6tur Temple Bar beint vi\xF0 hinn bakka Liffey-\xE1rinnar."
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 Belfast! Ni\xF0ri \xE1 s\xF6gufr\xE6gu skipabrautunum vi\xF0 Belfast-fj\xF6r\xF0 glitru\xF0u hyrndu silfurstefnin vi\xF0 sj\xE1vars\xED\xF0una \xED hl\xFDju gulli og vetrarbl\xE1ma."
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xE1l\xE6gt Shannon-\xE1r\xF3snum \xE1 \xCDrlandi! Vi\xF0 flugum hring \xED kringum fj\xF3ra steinturna Bunratty-kastala og hv\xEDtu str\xE1\xFE\xF6ktu kofana vi\xF0 bogabr\xFAna yfir \xE1na."
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ileg j\xF3l fr\xE1 sn\xE6vi \xFEaktri Akureyri! Gr\xE6n nor\xF0urlj\xF3s d\xF6nsu\xF0u yfir fir\xF0inum \xE1 me\xF0an fr\xE6gu rau\xF0u hjartalaga umfer\xF0arlj\xF3sin \xED b\xE6num minntu okkur \xE1 a\xF0 h\xE6gja \xE1 og nj\xF3ta \xFAts\xFDnisins!"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Yfir S\xE3o Filipe \xE1 Fogo-eyju! Hl\xFD lj\xF3s t\xF3ku \xE1 m\xF3ti okkur \xED pastellitu\xF0um h\xFAsum \xE1 klettunum fyrir ofan \xF6ldur hafsins og hi\xF0 risavaxna eldfjall Pico do Fogo gn\xE6f\xF0i yfir b\xE6num."
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC1 Su\xF0ur-Georg\xEDu, \xE1 nor\xF0urja\xF0ri Su\xF0urskautssv\xE6\xF0isins, gl\xF3\xF0u ranns\xF3knarst\xF6\xF0in me\xF0 rau\xF0a \xFEakinu \xED Grytviken og ranns\xF3knarskip \xED King Edward Cove undir hv\xF6ssum, j\xF6kul\xFE\xF6ktum fjallstindum!"
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC1 ja\xF0ri Patag\xF3n\xEDu \xED Punta Arenas! Litr\xEDk h\xFAs me\xF0 blikk\xFE\xF6kum \xED hl\xED\xF0inni og ve\xF0ra\xF0ir vi\xF0arst\xF3lpar g\xF6mlu Loreto-bryggjunnar gl\xF3\xF0u me\xF0fram stj\xF6rnubj\xF6rtu Magellansundi."
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad fr\xE1 Buenos Aires! Vi\xF0 svifum yfir lj\xF3mandi t\xFArk\xEDsbl\xE1a hvelfingu \xFEingh\xFAssins \xFEegar sumarflugeldar og fj\xF3lubl\xE1 jakarandatr\xE9 l\xFDstu upp Plaza del Congreso!"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hl\xFDr sumargola fr\xE1 R\xEDo de la Plata \xED Montevideo! Vi\xF0 fylgdum gr\xE6num grasfl\xF6tum Rambla alla lei\xF0 a\xF0 Punta Brava-vitanum \xE1 klett\xF3ttum oddanum."
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Parque Sarmiento \xED Cordoba skein sk\xE6rt \xED kv\xF6ld! Faro del Bicentenario gn\xE6f\xF0i eins og risast\xF3rt, glitrandi h\xE1t\xED\xF0artr\xE9 vi\xF0 hli\xF0ina \xE1 jacaranda-trj\xE1m, hv\xEDtu bogabr\xFAnni og kyrrl\xE1ta l\xF3ninu."
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sao Paulo kann a\xF0 l\xFDsa upp sumarn\xF3ttina! Hinn \xFEekkti X-laga st\xF6pull og br\xFAar\xFEilfar Estaiada-br\xFAarinnar glitru\xF0u \xED h\xE1t\xED\xF0arlitunum yfir Pinheiros-\xE1nni."
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Flogi\xF0 yfir d\xE1samlegu borgina Rio de Janeiro! Uppl\xFDstir kl\xE1far li\xF0u upp \xE1 Sykurtoppinn \xE1 me\xF0an hv\xEDtar seglsk\xFAtur og p\xE1lmum pr\xFDddur Botafogo-fl\xF3inn glitru\xF0u undir stj\xF6rnunum."
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE6 h\xF3 me\xF0fram str\xF6ndinni \xED Georgetown! Rau\xF0- og hv\xEDtr\xF6nd\xF3tti vitinn og hv\xEDtu verandirnar me\xF0 hlerum me\xF0fram sj\xF3varnargar\xF0inum vi\xF0 Atlantshafi\xF0 au\xF0veldu\xF0u okkur a\xF0 rata."
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi\xF0 sv\xEDfum fram hj\xE1 steinbogunum \xED Kingstown! Vi\xF0 veifu\xF0um upp til gamla Fort Charlotte \xE1 me\xF0an seglsk\xFAtur l\xE1gu kyrrar \xED r\xF3legum fl\xF3a Sankti Vinsents fyrir ne\xF0an."
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE1t\xED\xF0arkve\xF0jur fr\xE1 Sankti L\xFAs\xEDu! Vi\xF0 flugum fram hj\xE1 litr\xEDkum ver\xF6ndum b\xFAsta\xF0a me\xF0fram p\xE1lmavaxinni v\xEDkinni, \xFEar sem risast\xF3rir tv\xEDburatindar Pitons-fjalla r\xEDsa upp \xFAr sj\xF3num."
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Felices Fiestas fr\xE1 Old San Juan! \xC9g elska \xFEennan hl\xFDja andvara. Vi\xF0 flugum beint ni\xF0ur Calle de la Fortaleza fram hj\xE1 \xF6llum litr\xEDku sv\xF6lunum og risast\xF3ru h\xE1t\xED\xF0artr\xE9."
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Komin aftur \xED alv\xF6ru nor\xF0ursl\xF3\xF0asnj\xF3 yfir Nuuk! Gr\xE6n nor\xF0urlj\xF3s d\xF6nsu\xF0u \xE1 himninum \xFEegar vi\xF0 flugum yfir litr\xEDk h\xFAs vi\xF0 Colonial Harbour, flj\xF3tandi \xEDsjaka og sn\xE6vi \xFEaki\xF0 Sermitsiaq."
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Frostkaldar m\xF3tt\xF6kur \xED Grand Falls-Windsor \xE1 N\xFDfundnalandi! Vi\xF0 \xFEutum yfir sn\xE6vi \xFEakta grenisk\xF3ga og uppl\xFDstu br\xFAna yfir \xEDsk\xF6ldum, beljandi fossum Exploits-\xE1rinnar."
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kl\xE6ddu \xFEig hl\xFDlega fyrir flugi\xF0 yfir Labrador City! Vi\xF0 fylgdum sk\xED\xF0asl\xF3\xF0um sem lj\xF3sker l\xFDstu upp me\xF0fram frosnu Little Wabush vatninu undir gr\xE6num nor\xF0urlj\xF3sum og sn\xE6vi \xFE\xF6ktum grenitrj\xE1m."
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC1 fleygifer\xF0 ni\xF0ur sn\xE6vi \xFEakta Victoria Row \xED Charlottetown r\xE9tt \xED \xFEessu! M\xFArsteinshla\xF0nar framhli\xF0ar verslananna, uppl\xFDsti bogagangurinn og lj\xF3sum pr\xFDdda h\xE1t\xED\xF0artr\xE9\xF0 ger\xF0u \xFEessa litlu g\xF6tu \xE1 eyjunni svo notalega."
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoy og gle\xF0ileg j\xF3l fr\xE1 Dartmouth! Litr\xEDku fiskikofarnir vi\xF0 Fisherman's Cove lj\xF3mu\xF0u yfir \xEDskaldri h\xF6fninni \xE1 me\xF0an l\xEDtill lj\xF3saskreyttur fiskib\xE1tur vagga\xF0i vi\xF0 bryggjuna!"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\xF3nlist \xED snj\xF3komunni yfir King's Square \xED Saint John! Vi\xF0 gengum \xED hringi \xED kringum tveggja h\xE6\xF0a hlj\xF3msveitarpallinn me\xF0 litla koparkornettinu \xE1 toppnum, sem er sta\xF0settur \xE1 milli vetrartrj\xE1a, gr\xE6nna gar\xF0bekkja og hl\xFDlegra lj\xF3sastaura."
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad fr\xE1 Caracas! Undir Cerro El \xC1vila er lj\xF3saskreytt torg Plaza Altamira tilb\xFAi\xF0 fyrir j\xF3lahj\xF3laskautana\u2014hreind\xFDrin m\xE1ttu n\xE6stum skautana sem bi\xF0u vi\xF0 bekkina!"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xCD hjarta Amazon \xED Manaus! K\xF3ralbleikt Teatro Amazonas og gr\xE6n og gyllt hvelfing \xFEess sk\xEDna fyrir ofan torgsteina me\xF0 bylgjum\xF3sa\xEDk og risast\xF3rar Victoria-vatnaliljur."
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 Mato Grosso n\xE1l\xE6gt Cuiab\xE1! Rau\xF0ir sandsteinsklettar ramma inn h\xE1an, hv\xEDtan streng V\xE9u de Noiva-fossins og jafnvel hreind\xFDrin teyg\xF0u sig fram til a\xF0 sj\xE1!"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE1tt uppi \xED Andesfj\xF6llum Per\xFA, yfir Machu Picchu! Fornir stallar Inkanna \xFAr hl\xF6\xF0num steini og brattur, gr\xE6nn tindur Huayna Picchu virtust t\xF6frum l\xEDkastir undir stj\xF6rnubj\xF6rtum fjallahimninum."
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Svalur hafgolubl\xE6r me\xF0fram gr\xE6num klettum Miraflores \xED Lima! Vi\xF0 flugum fram hj\xE1 bj\xF6rtum m\xF3sa\xEDkveggjum Parque del Amor og r\xF6nd\xF3tta vitanum fyrir ofan \xF6ldurnar."
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hl\xFD h\xE1t\xED\xF0argle\xF0i \xED Guayaquil! Me\xF0fram l\xEDflegu g\xF6ngug\xF6tunni Malec\xF3n vi\xF0 \xE1rbakkann glitra\xF0i risast\xF3ra uppl\xFDsta par\xEDsarhj\xF3li\xF0 r\xE9tt vi\xF0 litr\xEDku h\xFAsin sem klifra upp hl\xED\xF0ar Cerro Santa Ana!"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE1tt uppi \xED Andesfj\xF6llum fyrir ofan Bogot\xE1! Vi\xF0 svifum yfir litr\xEDkar svalir og glitrandi alumbrados \xED La Candelaria \xE1 me\xF0an kl\xE1furinn bar okkur upp a\xF0 uppl\xFDstum tindinum \xE1 Monserrate."
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi\xF0 Coco Solo a\xF0 horfa \xE1 skip sigla \xED gegnum Panamaskur\xF0inn! Bj\xF6rt gyllt lj\xF3s skinu me\xF0fram risast\xF3ru sl\xFAsuh\xF3lfunum og hin gl\xE6silega Atlantshafsbr\xFA l\xE1 yfir skur\xF0inn \xED bakgrunni."
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sprellfj\xF6rugur hitabeltis\xE1fangasta\xF0ur n\xE1l\xE6gt Montego Bay! Vi\xF0 flugum yfir kalksteins\xFErep Dunn's River-fossanna sem falla beint ni\xF0ur \xED kyrran fl\xF3a \xED tunglskininu."
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Flogi\xF0 yfir Zona Colonial \xED Santo Domingo! Vi\xF0 f\xF3rum fram hj\xE1 g\xF6mlu kalksteinsbogunum \xE1 Alc\xE1zar de Col\xF3n fyrir ofan torgi\xF0 me\xF0 p\xE1lmatrj\xE1num og uppl\xFDstu br\xFAnni yfir Ozama-\xE1na."
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brei\xF0 bros yfir Eola-vatni \xED Orlando! Vi\xF0 flugum fram hj\xE1 litr\xEDka gosbrunninum, risast\xF3ru h\xE1t\xED\xF0artr\xE9 vi\xF0 vatni\xF0 og hv\xEDtum svanab\xE1tum me\xF0 litla, rau\xF0a hatta, alveg eins og minn!"
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xFA skil \xE9g hvers vegna f\xF3lk kallar Atlanta borgina \xED sk\xF3ginum! Gott a\xF0 hreind\xFDrin m\xEDn eru snillingar \xED a\xF0 sveigja fram hj\xE1 trj\xE1toppum \u2013 vi\xF0 \xFEutum yfir Piedmont Park og stoppu\xF0um n\xE6stum vi\xF0 notalega sk\xE1lann \xE1 br\xFAnni \xED kak\xF3p\xE1su!"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Milt Lowcountry-kv\xF6ld \xED Charleston! Pastellitu\xF0u georg\xEDsku ra\xF0h\xFAsin \xED Rainbow Row gl\xF3\xF0u \xE1 bak vi\xF0 sabalp\xE1lma og gamaldags g\xF6tulj\xF3sker me\xF0fram s\xF6gulegu steinl\xF6g\xF0u g\xF6tunni."
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD3, hreind\xFDrunum fannst Pullen Park \xED Raleigh \xE6\xF0islegur! \xDEa\xF0 er l\xEDtil h\xE1t\xED\xF0arlest \xFEarna ni\xF0ri og \xFEau vildu stoppa til a\xF0 fara \xED hringekjuna. Kannski \xE1 n\xE6sta \xE1ri, str\xE1kar!"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Yfir h\xE6\xF0irnar og inn \xED Charleston \xED Vestur-Virgin\xEDu! Gullna hvolf\xFEaki\xF0 \xE1 State Capitol er svo bjart a\xF0 \xE9g s\xE1 \xFEa\xF0 \xFAr margra k\xEDl\xF3metra fjarl\xE6g\xF0. Allir sokkarnir h\xE9r eru fullir!"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kve\xF0ja fr\xE1 Newport News! Einhver setti st\xF3ra j\xF3lakransa me\xF0 rau\xF0um slaufum \xE1 steinlj\xF3nin vi\xF0 Lions Bridge. \xC9g f\xE9kk gott hl\xE1turskast. \xC9g vildi a\xF0 \xFE\xFA g\xE6tir s\xE9\xF0 \xFEau!"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Uss, hva\xF0 \xFEa\xF0 er hlj\xF3tt yfir Tidal Basin \xED Washington, D.C. \xED n\xF3tt! \xC9g h\xE6g\xF0i \xE1 sle\xF0anum fram hj\xE1 Jefferson-minnisvar\xF0anum svo hreind\xFDrin g\xE6tu k\xEDkt \xE1 spegilmyndir s\xEDnar hj\xE1 tindrandi kirsuberjatrj\xE1num."
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ah\xF3j fr\xE1 Inner Harbor \xED Baltimore! Vi\xF0 flugum fram hj\xE1 h\xE1u g\xF6mlu seglskipi skreyttu h\xE1t\xED\xF0arlj\xF3sum og lj\xF3mandi glerp\xFDram\xEDda s\xE6d\xFDrasafnsins vi\xF0 h\xF6fnina. \xC9g haf\xF0i bj\xF6llurnar hlj\xF3\xF0ar svo bl\xE1krabbarnir g\xE6tu sofi\xF0!"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDEv\xEDl\xEDk sj\xF3n \xED Wilmington! Sex st\xF3r og gl\xF3andi h\xE1t\xED\xF0artr\xE9 st\xF3\xF0u \xED r\xF6\xF0 beint \xE1 milli marmaras\xFAlna \xED s\xF6gulegu s\xFAlnag\xF6ngunum \xED gar\xF0inum. \xC9g held a\xF0 \xE1lfarnir myndu elska a\xF0 skreyta ver\xF6ndina okkar svona!"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDE\xFA finnur \xED raun s\xFAkkula\xF0ilykt \xED loftinu h\xE9r \xED Hershey! Vi\xF0 f\xF3rum fram \xFAr l\xEDtilli h\xE1t\xED\xF0arlest sem hlykkja\xF0ist \xED gegnum sk\xF3ginn og n\xFA er \xE9g svo sannarlega til \xED mj\xF3lk og sm\xE1k\xF6kur."
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Svalt loft \xE1 sn\xE6vi \xFEakinni Jersey Shore \xED Asbury Park! Gamaldags hnattlaga lampar l\xFDsa upp vi\xF0arg\xF6ngust\xEDginn sem liggur a\xF0 spilasalnum \xED Convention Hall me\xF0 kopar\xFEakinu, fyrir ofan \xF6ldur Atlantshafsins."
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE6 fr\xE1 New York! \xC9g lyfti hattinum til hei\xF0urs sk\xEDnandi kyndli Frelsisstyttunnar \xED h\xF6fninni \xFEegar h\xE1h\xFDsin \xE1 Manhattan l\xFDstust upp \xED rau\xF0um og gr\xE6num litum fram undan okkur. Annr\xEDkt kv\xF6ld \xED New York!"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xFDfallinn snj\xF3r \xFEekur Hartford! \xC9g veifa\xF0i til gamla h\xFAssins hans Marks Twains \xFEegar vi\xF0 flugum fram hj\xE1. Vissir\xF0u a\xF0 hann skrifa\xF0i einu sinni h\xE1t\xED\xF0arbr\xE9f og \xFE\xF3ttist vera \xE9g? Hann st\xF3\xF0 sig nokku\xF0 vel!"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD6ldur skella \xE1 sn\xE6vi \xFE\xF6ktum Cliff Walk \xED Newport \xE1 Rhode Island! H\xE1tt uppi \xE1 klettunum vi\xF0 sj\xF3inn sk\xEDna st\xF3ru kalksteinsbogarnir \xE1 h\xF6llinni The Breakers \xED hl\xFDju, gylltu lj\xF3si."
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDEv\xEDl\xEDkt notalegt snj\xF3kv\xF6ld \xED Boston! \xC9g s\xE1 glj\xE1andi gullhvelfingu State House \xFAr mikilli fjarl\xE6g\xF0 og st\xF3ra j\xF3latr\xE9\xF0 fyrir framan t\xF3k \xE1 m\xF3ti sle\xF0anum me\xF0 hl\xFDjustu kve\xF0jum \xE1 Beacon Hill."
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Snj\xF3kve\xF0jur fr\xE1 Manchester \xED New Hampshire! Sle\xF0inn okkar sveif me\xF0fram \xEDsilag\xF0ri Merrimack-\xE1nni fram hj\xE1 uppl\xFDstum rau\xF0m\xFArsteinsh\xFAsum \xED Amoskeag Millyard, vetrartrj\xE1m skreyttum lj\xF3saser\xEDum og turnum mi\xF0b\xE6jarins sem sk\xF6rtu\xF0u gr\xE6num toppum."
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hreinir vetrart\xF6frar \xED Vermont n\xE1l\xE6gt Burlington! Klass\xEDsk, rau\xF0 vi\xF0arbr\xFA me\xF0 \xFEaki l\xFDst upp me\xF0 hl\xFDrri lj\xF3skerabirtu yfir frosnum l\xE6k undir sn\xE6vi \xFE\xF6ktum Gr\xE6nfj\xF6llum."
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ah\xF3j fr\xE1 sn\xE6vi \xFE\xF6ktu Old Port \xED Portland \xED Maine! Ni\xF0ri \xE1 hellul\xF6g\xF0u bryggjunni hl\xF3\xF0u \xFEau upp alv\xF6ru humargildrum me\xF0 litr\xEDkum baujum og tindrandi lj\xF3sum \xED risast\xF3rt h\xE1t\xED\xF0artr\xE9 \u2013 me\xF0 gl\xF3andi rau\xF0um humri \xE1 toppnum!"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 sn\xE6vi \xFEakinni Quebec-borg! St\xF3rir, gr\xE6nir koparturnar yfir gamla b\xE6num \xED Quebec og uppl\xFDsta sle\xF0abrautin \xFAr tr\xE9 \xE1 Dufferin Terrace skinu h\xE1tt yfir \xEDsil\xF6g\xF0u St. Lawrence-flj\xF3tinu."
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Joyeux Noel fr\xE1 Montreal! \xDAti \xE1 Parc Jean-Drapeau gl\xF3\xF0i risast\xF3r st\xE1lk\xFAla Biosphere \xED smarag\xF0sgr\xE6num og gylltum litum vi\xF0 hli\xF0ina \xE1 frosinni skautasvelli og Jacques Cartier-br\xFAnni."
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 h\xF6fu\xF0borg Kanada! Fri\xF0arturninn og gr\xE6n kopar\xFE\xF6k \xFEingbygginganna \xE1 Parliament Hill lj\xF3mu\xF0u h\xE1tt yfir frosinni Ottawa-\xE1nni. T\xEDmi fyrir volgt bakkelsi \xE1\xF0ur en vi\xF0 flj\xFAgum \xE1fram!"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Komin aftur \xE1 nor\xF0ursl\xF3\xF0ir yfir Iqaluit! Inukshuk-steinvar\xF0a stendur vaktina \xE1 sn\xE6vi \xFE\xF6ktum hrygg undir gr\xE6num nor\xF0urlj\xF3sabor\xF0um fyrir ofan litr\xEDk h\xFAs og \xEDsilag\xF0an Frobisher-fl\xF3a."
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Frostn\xF3tt \xFEar sem Ontario-vatn m\xE6tir St. Lawrence \xED Kingston! Hringlaga kalksteinsveggir hins s\xF6gulega Murney Tower sk\xEDna \xE1 sn\xE6vi \xFEakinni h\xE6\xF0inni vi\xF0 hli\xF0ina \xE1 \xEDsilag\xF0ri vatnsstr\xF6ndinni."
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sv\xF6l n\xF3tt yfir Toronto! Vi\xF0 fylgdum h\xE1a n\xE1larlaga turninum og bl\xE1l\xFDstu leikvangshvelfingunni r\xE9tt vi\xF0 Ontario-vatn. Snj\xF3r \xFEekur str\xF6ndina og \xEDskalda fl\xF3ann \u2013 einmitt mitt ve\xF0ur!"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDEar sem Efravatn m\xE6tir Huronvatni vi\xF0 Sault Ste. Marie! S\xF6gulega byggingin \xFAr rau\xF0um sandsteini vi\xF0 s\xEDki\xF0 og uppl\xFDstir st\xE1lbogar Al\xFEj\xF3\xF0legu br\xFAarinnar gl\xF3\xF0u yfir \xEDsilag\xF0ri \xE1nni."
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hall\xF3 fr\xE1 Detroit! H\xE1t\xED\xF0artr\xE9\xF0 \xED Campus Martius Park er risast\xF3rt og skautasvelli\xF0 leit svo skemmtilega \xFAt a\xF0 \xE9g skipti n\xE6stum \xFEv\xED \xFAr st\xEDgv\xE9lunum m\xEDnum yfir \xED skauta. Aftur \xED sendingarnar!"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDEv\xEDl\xEDkar h\xE1t\xED\xF0legar vetrarm\xF3tt\xF6kur \xED Sandusky \xED Ohio! Risast\xF3rt glitrandi h\xE1t\xED\xF0artr\xE9 og notalegir marka\xF0sb\xE1sar me\xF0 rau\xF0um \xFE\xF6kum l\xFDstu upp sn\xE6vi \xFEakta mi\xF0b\xE6jartorgi\xF0 r\xE9tt vi\xF0 bryggjuna vi\xF0 Erie-vatn!"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDEv\xEDl\xEDkar bjartar h\xE1t\xED\xF0arm\xF3tt\xF6kur \xED Columbus! Art Deco-turninn LeVeque og bogar Broad Street-br\xFAarinnar lj\xF3mu\xF0u rau\xF0ir og gr\xE6nir yfir Scioto-\xE1nni \xE1 me\xF0an lj\xF3saskreytt tr\xE9 glitru\xF0u vi\xF0 sn\xE6vi \xFEakta Scioto Mile!"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho fr\xE1 sn\xE6vi \xFEaktri Indianapolis! \xDEeir kl\xE6ddu allt minnismerki\xF0 \xED mi\xF0b\xE6num \xED risavaxnar lj\xF3saser\xEDur og breyttu \xFEv\xED \xED risaj\xF3latr\xE9\u2014vi\xF0 s\xE1um Monument Circle langar lei\xF0ir!"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xF3 h\xF3 h\xF3 fr\xE1 m\xEDnum eigin b\xE6, Santa Claus \xED Indiana! Hreind\xFDrin heimta alltaf einn aukahring yfir \xE6vint\xFDralegu h\xE1t\xED\xF0arh\xF6llinni \xED b\xE6num. \xC9g get ekki l\xE1\xF0 \xFEeim \xFEa\xF0!"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "T\xFAtt-t\xFAtt fr\xE1 Louisville! \xC9g veifa\xF0i duglega til hj\xF3lagufuskipsins Belle of Louisville sem sigldi fyrir ne\xF0an okkur og hreind\xFDrin d\xF6nsu\xF0u n\xE6stum \xFEv\xED \xFEegar Big Four-br\xFAin l\xFDstist upp \xED rau\xF0u og gr\xE6nu!"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Fri\xF0s\xE6l n\xF3tt yfir Centennial Park \xED Nashville! Klass\xEDskar s\xFAlur Parthenon, ba\xF0a\xF0ar gullnu lj\xF3si, endurspeglu\xF0ust \xED kyrru Watauga-vatni vi\xF0 hli\xF0ina \xE1 trj\xE1m \xED gar\xF0inum sem voru skreytt lj\xF3saser\xEDum."
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Komst til St. Louis! Hreind\xFDrin gr\xE1tb\xE1\xF0u um a\xF0 f\xE1 a\xF0 flj\xFAga \xED gegnum Gateway Arch, svo vi\xF0 flugum einn hring \xED kringum hann. Engar \xE1hyggjur, elskan, \xE9g h\xE9lt \xED hattinn minn!"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gott kv\xF6ld fr\xE1 Montgomery! Vi\xF0 fylgdum Alabama-\xE1nni framhj\xE1 gl\xF3andi hj\xF3laskipinu, hv\xEDta hringleikah\xFAsinu og Union Station. Gott a\xF0 \xFE\xED\xF0a skeggi\xF0 a\xF0eins!"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pura vida fr\xE1 San Jos\xE9 \xED Kosta R\xEDka! Hl\xFDleg lj\xF3s skinu \xE1 k\xF6fl\xF3ttu fl\xEDsarnar og steinbrunninn \xE1 Plaza de la Cultura fyrir framan uppl\xFDsta \xDEj\xF3\xF0leikh\xFAsi\xF0."
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "R\xF3leg vi\xF0koma \xE1 eyjunni Fernandina \xE1 Gal\xE1pagoseyjum! Risaskjaldb\xF6kur og s\xE6kembur hv\xEDldust \xE1 hraunsteinunum fyrir ne\xF0an eldfjalli\xF0 La Cumbre. \xC9g passa\xF0i a\xF0 \xFEa\xF0 klingdi s\xE9rstaklega l\xE1gt \xED bj\xF6llunum \xE1 sle\xF0anum!"
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Djass og h\xE1t\xED\xF0argle\xF0i b\xE1rust upp fr\xE1 franska hverfinu \xED New Orleans! Svalir \xFAr sm\xED\xF0aj\xE1rni me\xF0 bl\xFAndumynstri, pr\xFDddar hangandi burknum og gasl\xF6mpum, skinu \xFEegar gamaldags sporvagn rann fram hj\xE1."
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hl\xFD desembern\xF3tt \xED Jackson, Mississippi! Gyllti \xF6rninn \xE1 gr\xE6nni og gylltri hvelfingu \xFEingh\xFAssins skein sk\xE6rt alveg vi\xF0 hli\xF0ina \xE1 klukkuturni mi\xF0b\xE6jarins, sem lj\xF3ma\xF0i \xED rau\xF0um h\xE1t\xED\xF0arlj\xF3sum. Allir j\xF3lasokkarnir eru fullir!"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi\xF0 s\xE1um Fayetteville \xFAr fjarska! Lights of the Ozarks-lj\xF3sin \xFEekja allt torgi\xF0. \xDEa\xF0 er svo bjart \xFEarna ni\xF0ri a\xF0 \xE9g \xFEurfti varla a\xF0 k\xEDkja \xE1 korti\xF0!"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Eyja \xED mi\xF0ri Cedar Rapids! Vi\xF0 f\xF3rum yfir br\xFDrnar tv\xE6r sem liggja yfir \xEDsk\xF6ldu \xE1na til a\xF0 komast til Mays Island. Sle\xF0abj\xF6llurnar hlj\xF3mu\xF0u d\xE1samlega \xED kuldanum."
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, \xFEa\xF0 er sko ekkert gr\xEDn a\xF0 kalla hana Vindaborgina! Vi\xF0 flugum l\xE1gt yfir br\xFDrnar \xE1 \xEDsilag\xF0ri Chicago-\xE1nni \xE1 me\xF0an \xE9g h\xE9lt \xED h\xFAfuna me\xF0 b\xE1\xF0um h\xF6ndum. Gott a\xF0 hreind\xFDrin kippa s\xE9r ekki upp vi\xF0 sm\xE1 golu!"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xF3 h\xF3 h\xF3 fr\xE1 sn\xE6vi\xFE\xF6ktu Milwaukee! H\xE1i klukkuturninn \xE1 gamla r\xE1\xF0h\xFAsinu sl\xF3 einmitt \xFEegar vi\xF0 \xFEutum yfir sn\xE6vi\xFEakin \xFE\xF6kin \xED mi\xF0b\xE6num\u2014gott a\xF0 \xE9g er n\xE1kv\xE6mlega \xE1 \xE1\xE6tlun \xED n\xF3tt!"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kl\xE6ddu \xFEig vel, \xFEa\xF0 er fimbulkuldi h\xE9r \xED Minneapolis! Vi\xF0 f\xF3rum yfir \xEDskalt Mississippi-flj\xF3ti\xF0, beint yfir Stone Arch-br\xFAna. Nefi\xF0 \xE1 m\xE9r er n\xE6stum jafn rautt og k\xE1punni minni \xED kv\xF6ld!"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, \xFEa\xF0 er hressandi \xED Winnipeg! Hl\xFDleg lj\xF3sker st\xF3\xF0u \xED r\xF6\xF0 me\xF0fram frosinni \xE1nni og skautabrautinni vi\xF0 The Forks, r\xE9tt undir h\xE1um, hv\xEDtum turni Esplanade Riel. \xC9g er feginn a\xF0 hafa pakka\xF0 hl\xFDjustu vettlingunum m\xEDnum!"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, \xFEa\xF0 er frost \xED Fargo \xED kv\xF6ld! Vi\xF0 svifum beint yfir rau\xF0a turninn \xE1 Old Main og \xF6ll sn\xE6vi \xFE\xF6ktu s\xEDgr\xE6nu tr\xE9n fyrir ne\xF0an. \xDEa\xF0 er gott a\xF0 hreind\xFDrin elska kuldann!"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, \xFA\xF0inn \xED Falls Park \xED Sioux Falls frysti n\xE6stum skeggi\xF0 \xE1 m\xE9r! \xCDsil\xF6g\xF0u fossarnir eru uppl\xFDstir \xED gr\xE6num og gylltum litum vi\xF0 g\xF6mlu steinmylluna. \xC9g er sko feginn a\xF0 vi\xF0 erum a\xF0 flj\xFAga!"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vi\xF0 h\xF6fum loki\xF0 vi\xF0 stopp okkar \xED Lincoln, Nebraska! Vi\xF0 veifu\xF0um til gylltrar hvelfingar Capitol og g\xE6g\xF0umst \xE1 g\xF6mlu gufulestina og rau\xF0a v\xF6ruvagninn sem lagt var \xE1 Haymarket, allt \xFEaki\xF0 lj\xF3sum."
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho fr\xE1 sn\xE6vi \xFEaktri Lawrence! Klukkuturninn \xED mi\xF0b\xE6num lj\xF3ma\xF0i eins og vetrarkastali beint \xE1 m\xF3ti glitrandi gullnu lj\xF3sag\xF6ngunum og litr\xEDku h\xE1t\xED\xF0artrj\xE1num \xED South Park!"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kve\xF0ja fr\xE1 mi\xF0b\xE6 Tulsa! H\xE1u Art Deco-turnarnir eru uppl\xFDstir \xED gr\xE6num og gylltum litum \xED kv\xF6ld og st\xF3rt h\xE1t\xED\xF0artr\xE9 stendur \xE1 sj\xE1lfu torginu fyrir ne\xF0an."
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kve\xF0jur fr\xE1 Dallas! Allt er svo sannarlega st\xF3rt \xED Texas\u2014gl\xF3andi k\xFAlan \xE1 Reunion Tower og neonl\xFDstur sj\xF3ndeildarhringurinn skein r\xE9tt yfir gullnum j\xF3lalj\xF3sum \xED trj\xE1kr\xF3nunum \xFEegar vi\xF0 \xFEutum yfir borgina!"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad fr\xE1 Monterrey! Hl\xFDleg lj\xF3sker vi\xF0 g\xF6ngust\xEDginn fylgdu hlykkj\xF3ttu Paseo Santa Lucia-s\xEDkinu fram hj\xE1 s\xF6gulegum m\xFArsteinsh\xE1ofni \xED Parque Fundidora undir Cerro de la Silla."
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hl\xFDjar mariachi-lagl\xEDnur b\xE1rust fr\xE1 Guadalajara! Gulbr\xFAnir bogar Hospicio Cabanas og skrautlegur torgsk\xE1li \xFAr sm\xED\xF0aj\xE1rni gl\xF3\xF0u vi\xF0 hli\xF0ina \xE1 r\xF6\xF0um af bl\xE1um agavepl\xF6ntum."
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad fr\xE1 Mex\xEDk\xF3borg! Palacio de Bellas Artes, sem er \xFAr hv\xEDtum marmara, og hvelfing \xFEess, \xFEakin gullgulum og smarag\xF0sgr\xE6num fl\xEDsum, skinu vi\xF0 hli\xF0 j\xF3lastjarna og Alameda Central, sem var l\xFDst upp me\xF0 lj\xF3skerum."
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Langt \xFAti \xE1 Su\xF0ur-Kyrrahafi, \xE1 Rapa Nui! \xC9g lyfti hattinum til fimm fornra, \xFAtskorinna moai-steina sem st\xF3\xF0u hlj\xF3\xF0ir \xE1 strandpalli s\xEDnum undir stj\xF6rnunum."
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches \xFEar sem Kyrrahafi\xF0 m\xE6tir Kaliforn\xEDufl\xF3a! \xCD Cabo San Lucas l\xE1 gullinn sandur Lover's Beach \xED boga \xFAt a\xF0 El Arco og kard\xF3nkaktusum \xE1 klettunum."
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sj\xE1\xF0u Star on the Mountain sk\xEDna yfir El Paso! Papp\xEDrspokaluktir me\xF0 hl\xFDjum bjarma st\xF3\xF0u \xED r\xF6\xF0 me\xF0fram leirveggjunum \xED ey\xF0im\xF6rkinni undir hrikalegum hrygg Franklin-fjallanna."
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Erum vi\xF0 \xFEau einu \xE1 flugi yfir Roswell \xED n\xF3tt? Vi\xF0 t\xF3kum ofan fyrir gr\xE6ngl\xF3andi geimverug\xF6tulj\xF3sunum og glugga me\xF0 neonpl\xE1netu vi\xF0 Main Street\u2014jafnvel hreind\xFDrin blikku\xF0u \xFEeim k\xE1tlega!"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sv\xF6l Klettafjallan\xF3tt yfir Colorado Springs! Rau\xF0u sandsteinsdrangarnir \xED Garden of the Gods, \xFEaktir \xFEunnu snj\xF3lagi, gl\xF3\xF0u \xED hl\xFDjum bjarma me\xF0 tignarlega fjalli\xF0 Pikes Peak \xED baks\xFDn."
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 sn\xE6vi \xFEaktri Boulder! Fr\xE1 Chautauqua-gar\xF0i s\xE1um vi\xF0 risast\xF3ru lj\xF3mandi stj\xF6rnuna sk\xEDna \xED Flagstaff-fjalli r\xE9tt vi\xF0 hli\xF0 Flatirons\u2014\xFEv\xEDl\xEDkur viti fyrir sle\xF0ann!"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE1tt uppi \xED sv\xF6lu og t\xE6ru n\xE6turloftinu yfir Laramie \xED Wyoming! H\xE1t\xED\xF0arlj\xF3s tindru\xF0u me\xF0fram s\xF6gulegri lestarst\xF6\xF0 \xFAr m\xFArsteini og gamaldags snj\xF3lest og gran\xEDtbj\xF6rg Vedauwoo, \xFEakin \xFEunnu snj\xF3lagi, risu upp af sl\xE9ttunni."
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "K\xF6ld vetrarn\xF3tt yfir Calgary! Vi\xF0 fylgdum Bow-\xE1nni fram hj\xE1 bogadreginni, rau\xF0ri Fri\xF0arbr\xFAnni, \xFEar sem bjartur sj\xF3ndeildarhringur mi\xF0b\xE6jarins l\xFDsti upp sn\xE6vi \xFEaktar bakkana."
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sn\xE6vi \xFEakinn \xE1rdalur \xED Edmonton \xED kv\xF6ld! Vi\xF0 flugum fram hj\xE1 glerp\xFDram\xEDdunum fj\xF3rum \xED Muttart Conservatory, sem voru uppl\xFDstir \xED gylltum, gr\xE6num og rau\xF0um litum, me\xF0 turna mi\xF0borgarinnar \xED baks\xFDn."
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Frostk\xF6ld kve\xF0ja fr\xE1 Saskatoon, borg br\xFAanna! Vi\xF0 flugum \xED kringum h\xF3teli\xF0 \xE1 \xE1rbakkanum, sem l\xEDkist kastala og er me\xF0 gr\xE6na koparsp\xEDru, og f\xF3rum yfir bogadregna Broadway-br\xFAna sem spannar \xEDsilag\xF0a \xE1na."
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Langt \xED nor\xF0ri \xED Echo Bay vi\xF0 St\xF3ra-Bjarnarvatn! Hrj\xFAfir, sn\xE6vi \xFEaktir klettar, eyjar \xFEaktar grenitrj\xE1m og v\xED\xF0\xE1ttumikil, bl\xE1 \xEDsbrei\xF0a \xE1 vatninu breiddu \xFAr s\xE9r fyrir ne\xF0an \xE1 me\xF0an nor\xF0urlj\xF3sin d\xF6nsu\xF0u \xE1 himninum."
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "R\xF3leg n\xF3tt yfir s\xF6gufr\xE6ga b\xE6num Forty Mile \xED J\xFAkon! Vi\xF0 flugum r\xF3lega fram hj\xE1 sn\xE6vi \xFE\xF6ktum bj\xE1lkah\xFAsum \xED Klondike \xFEar sem frosnu \xE1rnar Fortymile og J\xFAkon m\xE6tast undir stj\xF6rnubj\xF6rtum himni."
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "B\xEDddu, hreind\xFDrin stoppu\xF0u n\xE6stum \xFEv\xED sle\xF0ann \xED Missoula! \xDEau s\xE1u uppl\xFDstu hringekjuna ni\xF0ri vi\xF0 Clark Fork-\xE1na og vildu fara \xED hana. \xC9g lofa\xF0i \xFEeim aukaskammti af gulr\xF3tum \xED sta\xF0inn."
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kom vi\xF0 \xED Boise \xED kv\xF6ld! Gamla lestarst\xF6\xF0in fr\xE1 1925 l\xEDtur d\xE1samlega \xFAt fyrir ofan frosna tj\xF6rnina \xED Platt Gardens, me\xF0 sn\xE6vi \xFEaktar h\xE6\xF0ir \xED bakgrunni. H\xE9r er s\xE9\xF0 um hvern einasta stromp!"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "H\xE6 fr\xE1 Elko, Nevada! H\xE9rna undir sn\xE6vi \xFE\xF6ktum fjallgar\xF0inum Ruby Mountains er himinninn fullur af stj\xF6rnum. Gl\xE6silega d\xF3msh\xFAsi\xF0 \xFAr steini og uppl\xFDsta s\xEDgr\xE6na tr\xE9\xF0 gl\xF3\xF0u \xED vetrarn\xF3ttinni!"
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "N\xFDfallinn snj\xF3r yfir \xF6llum fj\xF6llunum \xED Salt Lake City! Vi\xF0 flugum yfir sk\xED\xF0abrekkurnar og kyrrl\xE1tan st\xF3lalyftuna og hreind\xFDrin voru n\xE6stum b\xFAin a\xF0 bi\xF0ja um a\xF0 f\xE1 sk\xED\xF0i \xED sta\xF0 klaufanna!"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Hl\xFDjar ey\xF0imerkurkve\xF0jur fr\xE1 Phoenix! \xDEa\xF0 er sko l\xEDkt Arizona a\xF0 stafla \xFE\xFAsund glitrandi hv\xEDtum \xFEyrnirunnum \xED risaj\xF3latr\xE9 undir p\xE1lmatrj\xE1num\u2014jafnvel hreind\xFDrin g\xE1tu ekki h\xE6tt a\xF0 flissa!"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Stj\xF6rnusko\xF0un \xED Sonora-ey\xF0im\xF6rkinni \xED Tucson! Risast\xF3rir saguaro-kaktusar me\xF0 marga arma gn\xE6f\xF0u \xED klett\xF3ttum hl\xED\xF0unum fyrir ne\xF0an gl\xF3andi hv\xEDtar hvelfingar stj\xF6rnuk\xEDkjanna \xE1 hryggnum."
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Engin \xFE\xF6rf \xE1 snj\xF3st\xEDgv\xE9lum \xED San Diego! \xC9g losa\xF0i um trefilinn \xFEegar vi\xF0 flugum yfir Balboa Park. \xD6ll rau\xF0u, gr\xE6nu og gylltu lj\xF3sin \xE1 Botanical Building speglu\xF0ust \xED Lily Pond."
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Kve\xF0jur fr\xE1 Los Angeles! \xC9g veifa\xF0i til st\xF3ru stj\xF6rnuathugunarst\xF6\xF0varinnar me\xF0 gr\xE6na hvolf\xFEakinu uppi \xED p\xE1lmakl\xE6ddu h\xE6\xF0unum \u2013 vonandi s\xE1 enginn sle\xF0ann okkar \xED gegnum sj\xF3nauka! Borgarlj\xF3sin vir\xF0ast endalaus \xFEarna ni\xF0ri."
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDEv\xEDl\xEDkar gl\xE6silegar m\xF3tt\xF6kur \xED Las Vegas! Gl\xF3andi gamaldags neonskilti\xF0 glitra\xF0i undir ey\xF0imerkurstj\xF6rnunum og uppl\xFDstum p\xE1lmatrj\xE1m \u2013 jafnvel hreind\xFDrin vildu eina sn\xF6gga mynd!"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xDEv\xEDl\xEDkt \xFAts\xFDni yfir Yosemite-dalinn! El Capitan \xED tunglslj\xF3si, sn\xE6vi \xFEakinn Half Dome og silfurlita\xF0ur Bridalveil Fall gn\xE6f\xF0u yfir bjart uppl\xFDsta sk\xE1lanum og Merced-\xE1nni."
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Engin \xFEoka \xED San Francisco \xED n\xF3tt \u2013 \xFEv\xEDl\xEDk heppni! Hreind\xFDrin elsku\xF0u a\xF0 sv\xEDfa beint yfir Golden Gate-br\xFAna og bjarti vitinn \xE1 Alcatraz var fr\xE1b\xE6rt lei\xF0arlj\xF3s \xED \xE1tt a\xF0 Coit-turninum!"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "J\xF3lakve\xF0jur fr\xE1 Redding! Hreind\xFDrin st\xF6\xF0vu\xF0ust n\xE6stum \xED mi\xF0ju lofti til a\xF0 horfa \xE1 litla j\xF3lalest sniglast um glitrandi lj\xF3sin vi\xF0 \xE1rbakkann undir sn\xE6vi\xFE\xF6ktu Shasta-fjalli!"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Alveg \xE1 \xE1\xE6tlun yfir Eugene \xED Oregon! Gamla lestarst\xF6\xF0in \xFAr rau\xF0um m\xFArsteinum gl\xF3\xF0i vi\xF0 regnvota teinana, me\xF0 kransa vi\xF0 dyrnar og tindrandi grenitr\xE9 \xE1 torginu."
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 Portland \xED Oregon! Hvert einasta \xE6vint\xFDralega Tudor-h\xFAs vi\xF0 Peacock Lane lj\xF3ma\xF0i \xE1 regnblautri g\xF6tunni undir h\xE1u \xFEinunum\u2014eins og a\xF0 flj\xFAga ni\xF0ur brj\xF3stsykursflugbraut!"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC9g \xFEurfti a\xF0 h\xE6gja \xE1 sle\xF0anum yfir Tacoma! S\xE9\xF0 ofan fr\xE1 Foss Waterway ramma Murray Morgan-br\xFAin og Mount Rainier inn fjarl\xE6g\xF0ina. \xDEv\xEDl\xEDkt \xFAts\xFDni!"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "V\xF6kul og glitrandi n\xF3tt \xED Seattle! Uppl\xFDsti turninn me\xF0 diskinum \xE1 toppnum, tignarlegu hv\xEDtu bogarnir og gr\xE6nhv\xEDt ferja lj\xF3mu\xF0u yfir Elliott-fl\xF3a."
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ilega h\xE1t\xED\xF0 fr\xE1 hafnarsv\xE6\xF0inu \xED Vancouver! Hinum megin vi\xF0 Burrard Inlet r\xE1kum vi\xF0 upp fagna\xF0ar\xF3p \xFEegar vi\xF0 s\xE1um seglin fimm vi\xF0 str\xF6ndina lj\xF3ma \xED rau\xF0um og gr\xE6num h\xE1t\xED\xF0arlj\xF3sum undir sn\xE6vi \xFE\xF6ktum fjallstindum."
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nor\xF0ur \xED Prince George, \xFEar sem Nechako m\xE6tir Fraser-\xE1nni! Vi\xF0 f\xF3rum yfir uppl\xFDstu Fort George-j\xE1rnbrautarbr\xFAna fyrir ofan sn\xE6vi \xFEakin grenitr\xE9 og undir gr\xE6num nor\xF0urlj\xF3sum."
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nor\xF0ur me\xF0fram str\xF6ndinni til Sitka \xED Alaska! \xC9g veifa\xF0i til uppl\xFDstra fiskib\xE1tanna sem l\xE1gu \xFE\xE9tt \xED h\xF6fninni \xE1 me\xF0an sn\xE6vi \xFEaktir tindar Systranna \xFEriggja fylgdust me\xF0 \xE1 bak vi\xF0 h\xE1vaxin sitkagrenitr\xE9."
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Flugeldar yfir \xEDsk\xF6ldum Cook Inlet \xED Anchorage! Vi\xF0 for\xF0u\xF0umst bj\xF6rtu lj\xF3sin fyrir ofan mi\xF0b\xE6inn og veifu\xF0um til st\xF3ru stj\xF6rnunnar sem sk\xEDn \xE1 sn\xE6vi \xFE\xF6ktum Chugach-fj\xF6llunum!"
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Eigna\xF0ist vin \xED McGrath \xED Alaska! L\xEDtil rau\xF0 \xF3bygg\xF0aflugv\xE9l \xE1 sk\xED\xF0um st\xF3\xF0 r\xE9tt vi\xF0 bj\xE1lkask\xE1la \xE1 frosinni Kuskokwim-\xE1nni. Gaman a\xF0 sj\xE1 a\xF0ra flugv\xE9l sem fl\xFDgur \xE1 veturna!"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xC1fram, str\xE1kar, \xE1fram! Vi\xF0 flugum r\xE9tt \xED \xFEessu yfir hinn fr\xE6ga markboga \xFAr grenivi\xF0i \xED Nome \xED Alaska, \xFEar sem gr\xE6n nor\xF0urlj\xF3s d\xF6nsu\xF0u yfir okkur og haf\xEDs var \xE1 reki \xFAti \xE1 sj\xF3."
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE1 Lihue \xE1 Kauai! Hreind\xFDrin h\xE6g\xF0u verulega \xE1 s\xE9r til a\xF0 horfa \xE1 tv\xEDburafossana \xED Wailua Falls steypast ofan \xED frumsk\xF3garl\xF3n umkringt p\xE1lmatrj\xE1m. \xC9g g\xE6ti \xFEurft stuttan strandblund eftir \xFEessa fer\xF0!"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE1 Waipahu! Hl\xFDr Oahu-bl\xE6rinn er svo notalegur eftir Alaska. Ni\xF0ri \xED Hawaii's Plantation Village skreyta h\xE1t\xED\xF0arlj\xF3s rau\xF0a salinn, g\xF6mlu b\xFAsta\xF0ina og p\xE1lmatr\xE9n."
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE1 Moloka\u02BBi! Vi\xF0 veifu\xF0um til baka til h\xE1a hv\xEDta vitans \xE1 Kalaupapa-skaga \xFEegar vi\xF0 svifum fram hj\xE1 gr\xE6nu sj\xE1varklettunum."
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xD3, \xFEv\xEDl\xEDkur gusugangur \xE1 Maui! Hn\xFAfubakar stukku upp \xFAr fl\xF3anum fyrir ne\xF0an sle\xF0ann okkar! \xC1 str\xF6ndinni st\xF3\xF0u uppl\xFDstir p\xE1lmar og h\xE1t\xED\xF0artr\xE9 undir West Maui-fj\xF6llunum. N\xE6stum b\xFAi\xF0!"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha fr\xE1 Hilo, allra s\xED\xF0asta vi\xF0komusta\xF0num okkar! Jafnvel Mauna Kea er me\xF0 snj\xF3 \xE1 toppnum \xED kv\xF6ld, r\xE9tt fyrir aftan rau\xF0u br\xFAna og p\xE1lmatr\xE9n. Settu ketilinn yfir, elskan, \xE9g er \xE1 lei\xF0inni heim!"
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
    <h1>${"Hvar er j\xF3lasveinninn"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"Kanna"}</modvil-arrow>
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
      aria-label=${"Allur skj\xE1rinn"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"Allur skj\xE1rinn"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"Fylgjast me\xF0 j\xF3lasveininum"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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