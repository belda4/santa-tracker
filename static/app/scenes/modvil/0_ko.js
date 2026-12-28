// Modified by belda4, 2026, from google/santa-tracker-web.
import { TRACKER_FLIGHT_DURATION, trackerElapsed, trackerTakeoff, trackerWaitUntilTakeoff } from '../../tracker-clock.js';
import { s as sceneApi } from '../../_476cd1e2.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_ko.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_11187776.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_ko.js";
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
  <button>${"\uC0B0\uD0C0\uD074\uB85C\uC2A4"}</button>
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
    <h1>${"\uC2E4\uC2DC\uAC04 \uD53C\uB4DC"}</h1>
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
    return "\uC0B0\uD0C0\uAC00 \uACE7 \uB3C4\uCC29\uD569\uB2C8\uB2E4.";
  }
  const floor = Math.floor(hours);
  const frac = hours % 1;
  if (frac > 0.25 && frac <= 0.75) {
    return `산타가 약 ${floor}시간 반 후에 도착합니다.`;
  }
  const raw = "\uC0B0\uD0C0\uAC00 \uC57D {{hours}}\uC2DC\uAC04 \uD6C4\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4.";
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
    <h1>${showArrivalHours ? "\uB3C4\uCC29" : "\uC774\uB3D9\uD55C \uAC70\uB9AC"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"\uBC30\uB2EC\uB41C \uC120\uBB3C"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "\uD604\uC7AC \uBC29\uBB38\uC9C0" : "\uB2E4\uC74C \uBC29\uBB38\uC9C0"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "\uCD9C\uBC1C \uC2DC\uAC04" : "\uB3C4\uCC29 \uC2DC\uAC04"}</h1>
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
  mailboxLabel: () => "\uC0B0\uD0C0\uC758 \uC5FD\uC11C",
  flip: () => "\uB4A4\uC9D1\uAE30",
  flipToBack: () => "\uB4A4\uC9D1\uC5B4\uC11C \uD3B8\uC9C0 \uC77D\uAE30",
  flipToFront: () => "\uC55E\uBA74\uC73C\uB85C \uB4A4\uC9D1\uAE30",
  download: () => "\uC5FD\uC11C \uB2E4\uC6B4\uB85C\uB4DC",
  share: () => "\uC5FD\uC11C \uACF5\uC720",
  journalTitle: () => "\uC0B0\uD0C0\uC758 \uC5EC\uD589 \uC77C\uC9C0",
  recipientName: () => "\uD074\uB85C\uC2A4 \uBD80\uC778",
  recipientStreet: () => "\uC694\uC815\uAE38 123",
  recipientCity: () => "\uBD81\uADF9 88888",
  madeWithGemini: () => "Gemini\uB85C \uC81C\uC791",
  nextStop: city => "\uB2E4\uC74C\uC740 {city}! \uBC14\uB85C \uCD9C\uBC1C\uD574\uC694!".replace('{city}', city),
  santaSignature: () => "\uC0B0\uD0C0",
  emptyMailbox: () => "\uC544\uC9C1 \uB3C4\uCC29\uD55C \uC5FD\uC11C\uAC00 \uC5C6\uC5B4\uC694! \uC0B0\uD0C0\uAC00 \uC138\uACC4 \uACF3\uACF3\uC744 \uBC29\uBB38\uD558\uBA74 \uB2E4\uC2DC \uD655\uC778\uD574 \uBCF4\uC138\uC694.",
  previous: () => "\uC774\uC804 \uC5FD\uC11C",
  next: () => "\uB2E4\uC74C \uC5FD\uC11C",
  viewAll: () => "\uBAA8\uB4E0 \uC5FD\uC11C \uBCF4\uAE30",
  back: () => "\uC5FD\uC11C\uB85C \uB3CC\uC544\uAC00\uAE30",
  close: () => "\uC6B0\uCCB4\uD1B5 \uB2EB\uAE30"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city}\uC5D0\uC11C\uC758 \uC2DC\uAC04\uC740 \uC815\uB9D0 \uB2EC\uCF64\uD588\uC5B4\uC694! \uC120\uBB3C\uC744 \uBAA8\uB450 \uBC30\uB2EC\uD558\uACE0 \uB098\uC11C \uB9DB\uC788\uB294 \uAC04\uC2DD\uC5D0 \uD479 \uBE60\uC9C0\uB294 \uBC14\uB78C\uC5D0 \uC5FD\uC11C \uC0AC\uC9C4 \uCC0D\uB294 \uAC78 \uAE5C\uBE61\uD588\uC9C0 \uBB50\uC608\uC694. \uB0B4\uB144\uC5D0\uB294 \uCFE0\uD0A4\uB97C \uC9D1\uAE30 \uC804\uC5D0 \uAF2D \uC0AC\uC9C4\uBD80\uD130 \uCC0D\uC744\uAC8C\uC694!"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_santa.svg",
  getMessage: () => "{city}\uC758 \uC624\uB298 \uBC24\uC740 \uC815\uB9D0 \uD3C9\uD654\uB85C\uC6E0\uC5B4\uC694! \uC120\uBB3C\uC744 \uB4E4\uACE0 \uC0B4\uAE08\uC0B4\uAE08 \uB2E4\uB2C8\uBA70 \uC544\uC8FC \uC870\uC6A9\uD788 \uC788\uC5B4\uC57C \uD574\uC11C \uCC28\uB9C8 \uCE74\uBA54\uB77C \uC154\uD130\uB97C \uB204\uB97C \uC218\uAC00 \uC5C6\uC5C8\uB2F5\uB2C8\uB2E4. \uAC71\uC815 \uB9C8\uC138\uC694, \uB0B4\uB144 \uC5FD\uC11C \uBAA9\uB85D \uB9E8 \uC704\uC5D0 \uC801\uC5B4 \uB450\uC5C8\uC5B4\uC694!"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_reindeer.svg",
  getMessage: () => "{city}\uC5D0\uC11C \uC815\uB9D0 \uC2E0\uB098\uB294 \uC2DC\uAC04\uC744 \uBCF4\uB0C8\uC5B4\uC694! \uC9C0\uBD95 \uC704\uB97C \uB0A0\uBA70 \uC120\uBB3C\uC744 \uBC30\uB2EC\uD558\uB294 \uAC8C \uB108\uBB34 \uC990\uAC70\uC6E0\uB294\uB370, \uC2E0\uC774 \uB09C \uC21C\uB85D \uD55C \uB9C8\uB9AC\uAC00 \uC5FD\uC11C \uC0AC\uC9C4\uC5D0 \uBD88\uC465 \uB07C\uC5B4\uB4E4\uACE0 \uB9D0\uC558\uB2F5\uB2C8\uB2E4! \uB0B4\uB144\uC5D0\uB294 \uAF2D \uBA4B\uC9C4 \uC0AC\uC9C4\uC744 \uCC0D\uC5B4 \uBCFC\uAC8C\uC694!"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_sleigh.svg",
  getMessage: () => "{city}\uC758 \uBC24\uC740 \uB208 \uAE5C\uC9DD\uD560 \uC0C8\uC5D0 \uC990\uAC81\uAC8C \uC9C0\uB098\uAC14\uC5B4\uC694! \uC21C\uB85D\uB4E4\uC774 \uC81C\uC2DC\uAC04\uC5D0 \uC120\uBB3C\uC744 \uBAA8\uB450 \uBC30\uB2EC\uD558\uB824\uACE0 \uC804\uC18D\uB825\uC73C\uB85C \uB0A0\uC544\uC11C \uC5FD\uC11C\uB97C \uBD80\uCE60 \uD2C8\uC774 \uC5C6\uC5C8\uB2F5\uB2C8\uB2E4. \uB0B4\uB144\uC744 \uC704\uD574 \uD2B9\uBCC4\uD55C \uC6B0\uD45C\uB97C \uC544\uAEF4 \uB450\uACE0 \uC788\uC5B4\uC694!"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/app/img/postcards/sticker_presents.svg",
  getMessage: () => "{city}\uC5D0 \uBC30\uB2EC\uD560 \uC120\uBB3C\uC774 \uB108\uBB34 \uB9CE\uC544\uC11C \uCE74\uBA54\uB77C\uAC00 \uC370\uB9E4 \uB9E8\uBC14\uB2E5\uC5D0 \uD30C\uBB3B\uD600 \uBC84\uB838\uC9C0 \uBB50\uC608\uC694! \uC120\uBB3C\uC740 \uBAA8\uB450 \uBB34\uC0AC\uD788 \uC804\uD588\uACE0, \uB0B4\uB144\uC5D0\uB294 \uCE74\uBA54\uB77C\uB97C \uAF2D \uC678\uD22C \uC8FC\uBA38\uB2C8\uC5D0 \uCC59\uACA8 \uB458\uAC8C\uC694!"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/app/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uD504\uB85C\uBE44\uB370\uB2C8\uC57C\uC5D0\uC11C \uC624\uB298 \uBC24 \uCCAB \uC5EC\uC815\uC744 \uC2DC\uC791\uD588\uC5B4\uC694! \uC21C\uB85D\uB4E4\uC774 \uC5E0\uB9C8\uB9CC \uC704\uB97C \uC53D\uC53D \uAC00\uB85C\uC9C0\uB974\uB294 \uB3D9\uC548, \uD56D\uAD6C\uC758 \uBD88\uBE5B\uC740 \uC5BC\uC74C \uC704\uC5D0\uC11C \uBC18\uC9DD\uBC18\uC9DD \uBE5B\uB0AC\uC5B4\uC694."
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/app/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uAF41\uAF41 \uC5BC\uC5B4\uBD99\uC740 \uCD94\uC6B4 \uACA8\uC6B8\uBC24\uC5D0\uB3C4 \uC544\uB098\uB514\uB974\uC758 \uC54C\uB85D\uB2EC\uB85D\uD55C \uC9D1\uB4E4\uC740 \uCD95\uC81C\uC758 \uC990\uAC70\uC6C0\uC73C\uB85C \uD658\uD558\uAC8C \uBE5B\uB098\uC694! \uB300\uC154\uC640 \uB304\uC11C\uB3C4 \uBC8C\uC368 \uD798\uCC28\uAC8C \uB2EC\uB9AC\uACE0 \uC788\uB2F5\uB2C8\uB2E4."
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uBC14\uCC28\uB9CC\uC758 \uACBD\uCE58\uAC00 \uC7A5\uAD00\uC774\uC5D0\uC694! \uBC18\uC9DD\uC774\uB294 \uBCC4\uB4E4\uB85C \uAC00\uB4DD\uD55C \uBC24\uD558\uB298 \uC544\uB798, \uB208 \uB36E\uC778 \uCE84\uCC28\uCE74 \uD654\uC0B0\uC744 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uC9C0\uB098\uAC14\uB2F5\uB2C8\uB2E4."
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/app/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC57C\uD018! \uC5EC\uAE30\uB294 \uB9C8\uC8FC\uB85C\uC608\uC694. \uC794\uC794\uD55C \uC11D\uD638\uC640 \uB113\uC740 \uD0DC\uD3C9\uC591 \uC0AC\uC774\uC758 \uC881\uC740 \uC0B0\uD638 \uD658\uCD08\uB97C \uB530\uB77C \uBE5B\uC758 \uB760\uAC00 \uAE38\uAC8C \uC774\uC5B4\uC9C0\uB294 \uACF3\uC774\uC8E0."
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD0C0\uB77C\uC640\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uB530\uB73B\uD55C \uC801\uB3C4 \uBC14\uB78C\uC5D0 \uC57C\uC790\uC218\uC78E\uC774 \uC0B4\uB791\uC774\uACE0, \uC21C\uB85D\uB4E4\uC774 \uC370\uB9E4\uB97C \uC774\uB04C\uBA70 \uBC1D\uAC8C \uBE5B\uB098\uB294 \uC0B0\uD638\uCD08 \uC704\uB97C \uC9C0\uB098\uAC00\uACE0 \uC788\uC5B4\uC694."
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/app/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC791\uC740 \uC12C \uD478\uB098\uD478\uD2F0\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uC624\uB298 \uBC24 \uC11D\uD638\uB294 \uB108\uBB34\uB098 \uACE0\uC694\uD574\uC11C \uD558\uB298\uC758 \uBCC4\uB4E4\uC774 \uB9C8\uCE58 \uBB3C \uC704\uC5D0 \uB5A0 \uC788\uB294 \uAC83\uCC98\uB7FC \uBCF4\uC5EC\uC694."
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/app/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB9D0\uB85C \uB2C8! \uC5EC\uAE30\uB294 \uC791\uC740 \uC544\uD0C0\uD478\uC608\uC694. \uCF54\uCF54\uB11B \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uC774 \uC0B0\uD638\uCD08 \uACE0\uB9AC\uB294 \uD1A0\uCF08\uB77C\uC6B0\uC5D0\uC11C \uAC00\uC7A5 \uD3C9\uC628\uD55C \uC11D\uD638\uB97C \uD488\uACE0 \uC788\uC5B4\uC694. \uC21C\uB85D\uB4E4\uC774 \uAE30\uBD84 \uC88B\uC740 \uBC14\uB78C\uC744 \uAC00\uB974\uBA70 \uB9C8\uC744 \uC804\uCCB4\uB97C \uD55C \uBC14\uD034 \uD06C\uAC8C \uB3CC\uACE4 \uD558\uC8E0."
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/app/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uD53C\uC544\uC5D0\uC11C \uBC18\uAC00\uC6B4 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uBC14\uC5D0\uC544\uC0B0\uACFC \uD56D\uAD6C \uC704\uB97C \uBE59\uAE00\uBE59\uAE00 \uB3CC\uBA70 \uB0A0\uC544\uAC00\uB294 \uC6B0\uB9AC\uB97C, \uB530\uB73B\uD55C \uC5F4\uB300 \uACF5\uAE30\uC640 \uD765\uACA8\uC6B4 \uC12C\uC758 \uB178\uB798\uAC00 \uBC18\uACA8\uC8FC\uC5C8\uC5B4\uC694."
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/app/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBD88\uB77C! \uC5EC\uAE30\uB294 \uC218\uBC14\uC608\uC694. \uC12C \uACF3\uACF3\uC5D0 \uC120\uBB3C\uC744 \uBC30\uB2EC\uD558\uBA70 \uBC14\uB77C\uBCF8 \uD53C\uC9C0\uC758 \uD478\uB978 \uC5B8\uB355\uACFC \uD56D\uAD6C\uC758 \uBD88\uBE5B\uC740 \uB9C8\uBC95\uCC98\uB7FC \uD658\uC0C1\uC801\uC774\uC5C8\uC5B4\uC694."
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/app/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD0A4\uC544 \uC624\uB77C! \uD0C0\uB9C8\uD0A4 \uB9C8\uCE74\uC6B0\uB77C\uC6B0\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694. \uBE68\uAC04\uC0C9\uACFC \uCD08\uB85D\uC0C9 \uBD88\uBE5B\uC73C\uB85C \uBB3C\uB4E0 \uB192\uC740 \uB3C4\uC2EC \uCCA8\uD0D1\uACFC \uBC18\uC9DD\uC774\uB294 \uC2A4\uCE74\uC774\uB77C\uC778, \uADF8\uB9AC\uACE0 \uB9CC \uACF3\uACF3\uC5D0 \uC694\uD2B8\uAC00 \uC815\uBC15\uD55C \uD65C\uAE30\uCC2C \uC640\uC774\uD14C\uB9C8\uD0C0 \uD56D\uAD6C\uB97C \uC9C0\uB098 \uC370\uB9E4\uB97C \uBAB0\uC558\uB2F5\uB2C8\uB2E4."
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC624\uB298 \uBC24 \uC6F0\uB9C1\uD134\uC5D0\uB294 \uBC14\uB78C\uB3C4 \uBD88\uC9C0 \uC54A\uB124\uC694! \uC21C\uB85D\uB4E4\uC740 \uD56D\uAD6C \uC704\uB85C \uD3BC\uCCD0\uC9C4 \uD478\uB978 \uC5B8\uB355\uC744 \uB530\uB77C \uC791\uC740 \uBE68\uAC04\uC0C9 \uCF00\uC774\uBE14\uCE74\uC640 \uACBD\uC8FC\uB97C \uBC8C\uC600\uC5B4\uC694. \uC6B0\uB9AC\uAC00 \uCF54\uB05D \uCC28\uC774\uB85C \uC774\uACBC\uB2F5\uB2C8\uB2E4!"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/app/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD06C\uB77C\uC774\uC2A4\uD2B8\uCC98\uCE58\uC5D0 \uC5EC\uB984\uC774 \uCC3E\uC544\uC654\uC5B4\uC694! \uC370\uB9E4 \uC544\uB798\uB85C\uB294 \uC624\uB798\uB41C \uD2B8\uB7A8\uC774 \uC5D0\uC774\uBC88\uAC15\uC758 \uB2E4\uB9AC\uB97C \uAC00\uB85C\uC9C8\uB7EC \uB2EC\uB9AC\uACE0, \uAC15\uB451\uC744 \uB530\uB77C \uB298\uC5B4\uC120 \uBC84\uB4DC\uB098\uBB34\uB4E4\uC740 \uBC14\uB78C\uC5D0 \uC0B4\uB791\uC774\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB0A8\uADF9\uC5D0 \uC624\uB2C8 \uAF2D \uACE0\uD5A5\uC5D0 \uC628 \uAC83 \uAC19\uB124\uC694! \uB9E5\uBA38\uB3C4 \uAE30\uC9C0\uC5D0 \uB530\uB73B\uD55C \uC5F0\uB9D0 \uC120\uBB3C\uC744 \uC804\uD574\uC8FC\uB294 \uB3D9\uC548 \uC21C\uB85D\uB4E4\uC740 \uAC70\uB300\uD55C \uBE59\uC0B0\uC744 \uBC14\uB77C\uBCF4\uBA70 \uAC10\uD0C4\uD588\uB2F5\uB2C8\uB2E4."
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD038\uC2A4\uD0C0\uC6B4\uC758 \uD48D\uACBD\uC740 \uC815\uB9D0 \uC7A5\uAD00\uC774\uB124\uC694! \uC640\uCE74\uD2F0\uD478 \uD638\uC218 \uC704\uB85C \uB9AC\uB9C8\uCEE4\uBE14\uC2A4 \uC0B0\uB9E5\uC758 \uC090\uC8FD\uC090\uC8FD\uD55C \uBD09\uC6B0\uB9AC\uB4E4\uC774 \uADF8\uB300\uB85C \uBE44\uCE58\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC370\uB9E4\uB97C \uBA48\uCD94\uACE0 \uD55C\uCC38\uC744 \uB10B \uB193\uACE0 \uBC14\uB77C\uBCFC \uBED4\uD588\uB2F5\uB2C8\uB2E4."
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/app/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB204\uBA54\uC544\uC5D0\uC11C \uBD09\uC218\uC544! \uCF54\uCF54\uB11B \uC57C\uC790\uC218 \uC544\uB798 \uCF54\uCF54\uD2F0\uC5D0 \uAD11\uC7A5\uC774 \uBC18\uC9DD\uC774\uACE0, \uC624\uB798\uB41C \uC74C\uC545 \uC815\uC790 \uC8FC\uBCC0\uC758 \uC870\uBA85\uACFC \uAD11\uC7A5\uC758 \uAC70\uB300\uD55C \uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uD2B8\uB9AC\uAC00 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694!"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uAE30\uC870\uC758 \uC5F4\uB300 \uD48D\uACBD\uC740 \uC815\uB9D0 \uD55C\uC801\uD574\uC694! \uC11D\uD638 \uC704\uC5D0 \uC639\uAE30\uC885\uAE30 \uBAA8\uC5EC \uC788\uB294 \uC791\uC740 \uC218\uC0C1 \uAC00\uC625 \uC704\uB97C \uB0A0\uC544\uAC14\uC5B4\uC694. \uADF8 \uB4A4\uB85C\uB294 \uCF5C\uB86C\uBC29\uAC00\uB77C\uC758 \uAC70\uB300\uD55C \uC6D0\uBFD4 \uBAA8\uC591\uC758 \uD654\uC0B0\uC774 \uC6C5\uC7A5\uD558\uAC8C \uC19F\uC544 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB36E\uC778 \uC0AC\uD560\uB9B0\uC12C \uC0C1\uACF5\uC744 \uC9C0\uB098\uACE0 \uC788\uC5B4\uC694! \uC720\uC988\uB178\uC0AC\uD560\uB9B0\uC2A4\uD06C\uC758 \uC678\uACFD\uC5D0\uC11C\uB294 \uC2A4\uD0A4 \uACE4\uB3CC\uB77C\uAC00 \uB3C4\uC2DC \uC704\uCABD \uC0B0\uC744 \uD5A5\uD574 \uC62C\uB77C\uAC00\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uC5EC\uAE30\uC11C \uC370\uB9E4\uB97C \uD0C0\uBA74 \uC815\uB9D0 \uC7AC\uBC0C\uACA0\uC5B4\uC694!"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/app/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBE14\uB77C\uB514\uBCF4\uC2A4\uD1A0\uD06C\uC758 \uC0C1\uCF8C\uD55C \uBC14\uB2E4 \uACF5\uAE30\uB97C \uB9E1\uACE0 \uC788\uC5B4\uC694! \uB208 \uB36E\uC778 \uBAA8\uB798\uD1B1 \uB05D\uC790\uB77D\uC5D0\uC120 \uC791\uACE0 \uD558\uC580 \uD1A0\uCE74\uB808\uD504\uC2A4\uD0A4 \uB4F1\uB300\uAC00 \uBE5B\uB098\uACE0, \uD574\uD611 \uB108\uBA38 \uBA40\uB9AC\uC11C\uB294 \uB8E8\uC2A4\uD0A4 \uB300\uAD50\uC758 \uC8FC\uD0D1\uB4E4\uC774 \uBC18\uC9DD\uC5EC\uC694."
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uACE4\uBC29\uC640! \uC544\uC5F4\uB300 \uAE30\uD6C4\uAC00 \uB9E4\uB825\uC801\uC778 \uCE58\uCE58\uC9C0\uB9C8\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694. \uC21C\uB85D\uB4E4\uC774 \uB098\uBB34\uB85C \uB41C \uC5B8\uB355 \uC804\uB9DD\uB300 \uC544\uB798 \uD6C4\uD0C0\uBBF8\uB9CC\uC5D0\uC11C \uD639\uB4F1\uACE0\uB798 \uD55C \uC30D\uC774 \uBB3C \uC704\uB85C \uB6F0\uC5B4\uC624\uB974\uB294 \uBAA8\uC2B5\uC744 \uBD24\uB2E4\uACE0 \uD558\uB124\uC694."
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/app/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD558\uD30C\uB370\uC774! \uD558\uAC00\uD2B8\uB0D0\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uAD0C\uC740 \uB0A0\uC528\uAC00 \uB108\uBB34 \uB530\uB73B\uD574\uC11C \uC7A5\uAC11\uC744 \uBC97\uC744 \uBED4\uD588\uC5B4\uC694. \uC57C\uC790\uC218 \uC544\uB798\uC5D0\uB294 \uACE0\uB300 \uCC28\uBAA8\uB85C \uB77C\uD14C \uC2A4\uD1A4\uC774 \uC870\uBA85\uC744 \uBC1B\uC544 \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/app/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD3EC\uD2B8\uBAA8\uB974\uC988\uBE44\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC640\uC774\uAC00\uB2C8\uC5D0\uC11C\uB294 \uD0A4 \uD070 \uC57C\uC790\uC218\uB4E4 \uC0AC\uC774\uB85C \uB110\uCC0D\uD558\uAC8C \uD3BC\uCCD0\uC9C4 \uAD6D\uD68C\uC758\uC0AC\uB2F9\uC758 \uC9C0\uBD95\uC774 \uBC24\uD558\uB298\uC744 \uBC30\uACBD\uC73C\uB85C \uC6C5\uC7A5\uD55C \uC790\uD0DC\uB97C \uB4DC\uB7EC\uB0B4\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/app/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC5F4\uB300 \uAE30\uD6C4\uC758 \uCF00\uC5B8\uC2A4\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD55C\uBC24\uC911\uC5D0\uB3C4 \uB530\uC2A4\uD55C \uBC14\uB2F7\uBC14\uB78C\uC774 \uD574\uC548 \uC0B0\uCC45\uB85C\uB97C \uB530\uB77C \uCF54\uCF54\uB11B \uC57C\uC790\uC218 \uC0AC\uC774\uB85C \uC0B4\uB791\uC0B4\uB791 \uBD88\uC5B4\uC624\uACE0, \uACE0\uC694\uD55C \uB9CC \uC704\uB85C\uB294 \uBCC4\uB4E4\uC774 \uBCF4\uC11D\uCC98\uB7FC \uBC18\uC9DD\uC600\uC5B4\uC694. \uC7A5\uAC11\uC774 \uD544\uC694 \uC5C6\uC744 \uC815\uB3C4\uB85C \uB530\uB73B\uD588\uB2F5\uB2C8\uB2E4!"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/app/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD0C0\uC6B4\uC988\uBE4C\uC5D0 \uC2F1\uADF8\uB7EC\uC6B4 \uC5EC\uB984 \uBC14\uB78C\uC774 \uBD88\uC5B4\uC624\uB124\uC694! \uB354 \uC2A4\uD2B8\uB79C\uB4DC\uC640 \uADF8 \uC544\uB798 \uBC18\uC9DD\uC774\uB294 \uB9C8\uB9AC\uB098 \uC704\uB85C \uC19F\uC740 \uCE90\uC2AC \uD790\uC758 \uAC70\uB300\uD55C \uBD84\uD64D\uBE5B \uACBD\uC0AC\uBA74\uC744 \uC9C0\uB098 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/app/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBCC4\uBE5B \uAC00\uB4DD\uD55C \uB9E4\uCE74\uC774 \uD574\uC548\uC5D0\uC11C \uC778\uC0AC\uD574\uC694! \uBC14\uC704 \uACF6 \uC606 \uC870\uC6A9\uD55C \uBAA8\uB798\uC0AC\uC7A5\uC5D0 \uCEA5\uAC70\uB8E8 \uC791\uC740 \uBB34\uB9AC\uAC00 \uAE61\uCDA9\uAE61\uCDA9 \uB098\uC640\uC11C \uC6B0\uB9AC\uAC00 \uB0A0\uC544\uAC00\uB294 \uBAA8\uC2B5\uC744 \uAD6C\uACBD\uD588\uB2F5\uB2C8\uB2E4!"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/app/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBCC4\uBE5B \uAC00\uB4DD\uD55C \uBE0C\uB9AC\uC988\uBC88\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uCEA5\uAC70\uB8E8 \uD3EC\uC778\uD2B8 \uC606\uC744 \uB0A0\uC544\uAC00\uB294\uB370, \uC2A4\uD1A0\uB9AC \uBE0C\uB9AC\uC9C0\uC758 \uCCA0\uACE8 \uAD6C\uC870\uBB3C\uC774 \uAC15 \uC704\uC5D0\uC11C \uC5F0\uB9D0 \uBD84\uC704\uAE30\uB97C \uD48D\uAE30\uB294 \uBE68\uAC04\uC0C9\uACFC \uCD08\uB85D\uC0C9\uC73C\uB85C \uBE5B\uB0AC\uB2F5\uB2C8\uB2E4."
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/app/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uADF8\uB370\uC774! \uD654\uCC3D\uD55C\u2026 \uC544\uB2C8, \uBCC4\uBE5B \uAC00\uB4DD\uD55C \uC2DC\uB4DC\uB2C8\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uC720\uBA85\uD55C \uD558\uC580 \uB3DB \uBAA8\uC591 \uC9C0\uBD95\uC774 \uB9CC\uC744 \uBC1D\uD788\uB294 \uC0AC\uC774, \uC21C\uB85D\uB4E4\uC774 \uCEE4\uB2E4\uB780 \uD558\uBC84 \uBE0C\uB9AC\uC9C0 \uC544\uB798\uC11C \uD398\uB9AC\uC640 \uACBD\uC8FC\uB97C \uBC8C\uC774\uB824 \uD588\uB2F5\uB2C8\uB2E4. \uB208\uB354\uBBF8\uBCF4\uB2E4 \uD6E8\uC52C \uC88B\uB124\uC694!"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/app/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC77C\uB77C\uC640\uB77C \uD574\uC548\uC120\uC744 \uB530\uB77C \uC6B8\uB7F0\uACF5\uC73C\uB85C \uB0A0\uC544\uAC00\uB294 \uC911! \uAC70\uCE5C \uD30C\uB3C4\uAC00 \uCE58\uB294 \uBC14\uB2E4 \uBC14\uB85C \uC704, \uAC00\uD30C\uB978 \uC808\uBCBD\uC744 \uAC10\uC2F8\uB4EF \uAE38\uAC8C \uC774\uC5B4\uC9C0\uB294 \uC2DC \uD074\uB9AC\uD504 \uBE0C\uB9AC\uC9C0\uC758 \uACE1\uC120\uC740 \uADF8\uC57C\uB9D0\uB85C \uC7A5\uAD00\uC774\uC5D0\uC694."
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/app/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uCE94\uBC84\uB77C\uC758 \uBC24\uC774 \uB208\uBD80\uC2DC\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694! \uB530\uC2A4\uD55C \uC218\uBCC0 \uC870\uBA85\uACFC \uBC18\uC9DD\uC774\uB294 \uBD84\uC218\uAC00 \uC794\uC794\uD55C \uC5EC\uB984 \uD638\uC218\uB97C \uC218\uB193\uB294 \uAC00\uC6B4\uB370, \uBC8C\uB9AC \uADF8\uB9AC\uD540 \uD638\uC218 \uC704\uB97C \uB0AE\uAC8C \uAC00\uB85C\uC9C8\uB7EC \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4!"
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/app/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBA5C\uBC84\uB978\uC758 \uC57C\uB77C\uAC15\uC744 \uB530\uB77C \uC774\uB3D9\uD558\uACE0 \uC788\uC5B4\uC694! \uCD08\uB85D\uC0C9 \uBE48\uD2F0\uC9C0 \uD2B8\uB7A8\uC774 \uD50C\uB9B0\uB354\uC2A4 \uC2A4\uD2B8\uB9AC\uD2B8\uC5ED\uC5D0\uC11C \uD504\uB9B0\uC2A4 \uBE0C\uB9AC\uC9C0\uB97C \uAC74\uB108 \uC544\uD2B8 \uC13C\uD130\uC758 \uBE5B\uB098\uB294 \uCCA8\uD0D1\uC744 \uD5A5\uD574 \uB35C\uCEF9\uAC70\uB9AC\uBA70 \uC9C0\uB098\uAC00\uB124\uC694."
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/app/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD0DC\uC988\uBA54\uC774\uB2C8\uC544\uC758 \uC544\uB291\uD55C \uB3C4\uC2DC \uD638\uBC14\uD2B8\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uC6F0\uB9C1\uD134\uC0B0 \uC808\uBCBD \uC544\uB798\uB85C \uC0B4\uB77C\uB9DD\uCE74 \uD50C\uB808\uC774\uC2A4\uC758 \uC0AC\uC554 \uCC3D\uACE0\uC640 \uD56D\uAD6C\uC758 \uC694\uD2B8\uAC00 \uB530\uC2A4\uD55C \uBE5B\uC744 \uBFDC\uC5B4\uB0B4\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/app/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC560\uB4E4\uB808\uC774\uB4DC\uB294 \uD55C\uCC3D \uC5F0\uB9D0 \uBD84\uC704\uAE30\uC608\uC694! \uC800 \uC544\uB798 \uBE45\uD1A0\uB9AC\uC544 \uAD11\uC7A5\uC5D0\uC11C\uB294 \uC720\uC11C \uAE4A\uC740 \uC6B0\uCCB4\uAD6D \uC2DC\uACC4\uD0D1 \uBC14\uB85C \uC606\uC5D0\uC11C \uAC70\uB300\uD55C \uC5F0\uB9D0 \uD2B8\uB9AC\uAC00 \uBC18\uC9DD\uC774\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC568\uB9AC\uC2A4 \uC2A4\uD504\uB9C1\uC2A4\uC758 \uC544\uC6C3\uBC31\uC5D0\uC11C \uBCC4\uB4E4\uC744 \uBC14\uB77C\uBCF4\uACE0 \uC788\uC5B4\uC694! \uD5E4\uBE44\uD2B8\uB9AC \uAC2D\uC758 \uBD89\uC740 \uBC14\uC704\uBCBD \uC0AC\uC774\uB97C \uAC00\uB85C\uC9C8\uB7EC, \uBAA8\uB798\uAC00 \uAE54\uB9B0 \uBA54\uB9C8\uB978 \uD1A0\uB4DC\uAC15\uC758 \uAC15\uBC14\uB2E5\uC744 \uB530\uB77C \uB0A0\uC544\uAC14\uC5B4\uC694. \uD558\uB298\uC740 \uAD6C\uB984 \uD55C \uC810 \uC5C6\uC774 \uB9D1\uB2F5\uB2C8\uB2E4!"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/app/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB2E4\uC708 \uD56D\uAD6C \uC704\uB85C \uB530\uB73B\uD55C \uD1B1 \uC5D4\uB4DC \uBC14\uB78C\uC774 \uBD88\uC5B4\uC640\uC694! \uD6C4\uB365\uC9C0\uADFC\uD55C \uB178\uB358 \uD14C\uB9AC\uD1A0\uB9AC\uC758 \uBC24, \uC2A4\uD1A1\uC2A4 \uD790 \uC6CC\uD504\uC758 \uBD88 \uBC1D\uD78C \uCC3D\uACE0\uB4E4 \uACC1\uC5D0\uC11C \uD56D\uAD6C \uC720\uB78C\uC120\uB4E4\uC774 \uC794\uC794\uD558\uAC8C \uD754\uB4E4\uB9AC\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/app/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC2AC\uB77C\uB9DB \uB9D0\uB78C! \uD5A5\uC2E0\uB8CC\uC758 \uC12C \uC554\uBCF8\uC5D0 \uC654\uC5B4\uC694. \uBA54\uB77C \uD478\uD2F0 \uB2E4\uB9AC\uC758 \uC120\uBA85\uD55C \uBE68\uAC04\uC0C9 \uD0D1\uC774 \uB098\uBB34\uB85C \uB41C \uC544\uC6C3\uB9AC\uAC70 \uCE74\uB204\uAC00 \uB5A0 \uC788\uB294 \uC554\uBCF8\uB9CC \uC704\uB85C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/app/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBA58\uC18C\uB808! \uC624\uD0A4\uB098\uC640 \uB098\uD558\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uAD7D\uC774\uC9C4 \uC11D\uC870 \uC131\uBCBD \uC704\uB85C \uC6B0\uB69D \uC19F\uC740 \uBD89\uC740 \uC288\uB9AC\uC131\uC774 \uC5F4\uB300 \uC57C\uC790\uC218\uC640 \uC12C\uC758 \uB9D1\uC740 \uBC14\uB2E4\uB97C \uB0B4\uB824\uB2E4\uBCF4\uACE0 \uC788\uC5C8\uC5B4\uC694. \uBD81\uADF9\uBCF4\uB2E4 \uD6E8\uC52C \uB530\uB73B\uD558\uB2F5\uB2C8\uB2E4!"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/app/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD6C4\uCFE0\uC624\uCE74\uC758 \uBC24\uC740 \uC815\uB9D0 \uC0DD\uAE30 \uB118\uCE58\uB124\uC694! \uB098\uCE74\uAC15\uC744 \uB530\uB77C \uB298\uC5B4\uC120 \uC57C\uD0C0\uC774 \uAD6D\uC218 \uD3EC\uC7A5\uB9C8\uCC28 \uB4A4\uB85C \uB098\uCE74\uC2A4\uC758 \uC2A4\uCE74\uC774\uB77C\uC778\uC774 \uD654\uB824\uD55C \uB124\uC628\uC0AC\uC778\uC73C\uB85C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC774 \uC704\uAE4C\uC9C0 \uB9DB\uC788\uB294 \uB0C4\uC0C8\uAC00 \uC62C\uB77C\uC624\uB354\uB77C\uACE0\uC694!"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/app/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC548\uB155\uD558\uC138\uC694! \uC5EC\uAE30\uB294 \uBD80\uC0B0\uC774\uC5D0\uC694. \uAC70\uB300\uD55C 2\uCE35 \uAD6C\uC870\uC758 \uAD11\uC548\uB300\uAD50\uAC00 \uBC14\uB2E4\uB97C \uD658\uD558\uAC8C \uBC1D\uD600 \uC8FC\uC5C8\uC5B4\uC694! \uAD11\uC548\uB9AC \uD574\uC218\uC695\uC7A5\uBD80\uD130 \uB9C8\uB9B0\uC2DC\uD2F0\uC758 \uACE0\uCE35 \uBE4C\uB529\uAE4C\uC9C0 \uBC18\uC9DD\uC774\uB294 \uBD88\uBE5B\uC774 \uCB49 \uC774\uC5B4\uC84C\uB2F5\uB2C8\uB2E4."
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/app/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB36E\uC778 \uAD50\uD1A0\uC758 \uD48D\uACBD\uC740 \uCC38\uC73C\uB85C \uD3C9\uC628\uD558\uB124\uC694! \uB530\uC2A4\uD55C \uB4F1\uBD88\uACFC \uAC13 \uB0B4\uB9B0 \uB208\uC774 \uACE0\uC694\uD55C \uBAA9\uC870 \uC9C0\uBD95\uACFC \uBC18\uC9DD\uC774\uB294 \uC5F0\uBABB \uC815\uC6D0\uC744 \uC0B4\uD3EC\uC2DC \uB36E\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC7A0\uC2DC \uBA48\uCDB0 \uC11C\uC11C \uB530\uB73B\uD55C \uCC28 \uD55C \uC794\uC744 \uB9C8\uC2DC\uACE0 \uC2F6\uC744 \uB9CC\uD07C \uC544\uB984\uB2E4\uC6B4 \uD48D\uACBD\uC774\uC5C8\uB2F5\uB2C8\uB2E4!"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/app/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD6C4\uC9C0\uC0B0 \uC704\uB85C \uC228 \uB9C9\uD788\uAC8C \uC544\uB984\uB2E4\uC6B4 \uACA8\uC6B8\uBC24\uC774 \uD3BC\uCCD0\uC9C0\uACE0 \uC788\uC5B4\uC694! \uB208 \uB36E\uC778 \uBD09\uC6B0\uB9AC\uAC00 \uAC00\uC640\uAD6C\uCE58\uCF54 \uD638\uC218\uC758 \uC794\uC794\uD55C \uBB3C\uACB0\uC5D0 \uAC70\uAFB8\uB85C \uBE44\uCE5C \uBAA8\uC2B5\uC744 \uC0AC\uCE74\uC0AC\uD6C4\uC9C0\uB77C\uACE0 \uD55C\uB300\uC694. \uD638\uC22B\uAC00\uC758 \uB530\uB73B\uD55C \uC5EC\uAD00 \uC606\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5C8\uC5B4\uC694."
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/app/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC694\uCF54\uD558\uB9C8\uC758 \uBBF8\uB098\uD1A0 \uBBF8\uB77C\uC774 \uD574\uC548\uAC00 \uC704\uB97C \uC9C0\uB098\uAC00\uB294 \uC911\uC774\uC5D0\uC694! \uAC70\uB300\uD55C \uB300\uAD00\uB78C\uCC28\uC640 \uC544\uCE74\uB80C\uAC00 \uCC3D\uACE0, \uB3DB \uBAA8\uC591\uC758 \uD638\uD154\uC774 \uACA8\uC6B8 \uD56D\uAD6C\uC758 \uBC24\uC744 \uD658\uD558\uAC8C \uBC1D\uD788\uACE0 \uC788\uC5B4\uC694."
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/app/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uACE4\uBC29\uC640! \uC5EC\uAE30\uB294 \uB3C4\uCFC4\uC608\uC694. \uACF5\uC6D0 \uB098\uBB34\uB4E4 \uC704\uB85C \uB192\uC774 \uC19F\uC740 \uC8FC\uD669\uBE5B \uBE68\uAC04 \uD0C0\uC6CC\uAC00 \uAC70\uB300\uD55C \uC5F0\uB9D0 \uCD1B\uBD88\uCC98\uB7FC \uB3C4\uC2DC\uC758 \uC2A4\uCE74\uC774\uB77C\uC778\uC744 \uD658\uD558\uAC8C \uBC1D\uD614\uC5B4\uC694. \uC9C0\uBD95\uC774 \uC218\uBC31\uB9CC \uAC1C\uB098 \uB418\uB294\uB370 \uC21C\uB85D\uB4E4\uC774 \uBE68\uB77C\uC11C \uC815\uB9D0 \uB2E4\uD589\uC774\uC5D0\uC694!"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/app/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "'\uC232\uC758 \uB3C4\uC2DC' \uC13C\uB2E4\uC774\uC758 \uBC18\uC9DD\uC774\uB294 \uBC24\uC774\uC5D0\uC694! \uB208 \uB36E\uC778 \uC870\uC820\uC9C0\uB3C4\uB9AC \uAC70\uB9AC\uB97C \uB530\uB77C \uB298\uC5B4\uC120 \uC218\uBC31 \uADF8\uB8E8\uC758 \uBE5B\uB098\uB294 \uB290\uD2F0\uB098\uBB34\uB4E4\uC774 \uC370\uB9E4 \uBC14\uB85C \uC544\uB798\uC5D0\uC11C \uACA8\uC6B8 \uBC24\uD558\uB298 \uC804\uCCB4\uB97C \uD658\uD558\uAC8C \uBC1D\uD614\uC5B4\uC694!"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/app/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD558\uCF54\uB2E4\uD14C\uB97C \uB0B4\uB824\uB2E4\uBCF4\uB294 \uD48D\uACBD\uC744 \uAC19\uC774 \uBCFC \uC218 \uC788\uB2E4\uBA74 \uC5BC\uB9C8\uB098 \uC88B\uC744\uAE4C\uC694! \uC370\uB9E4 \uC544\uB798\uB85C \uD558\uCF54\uB2E4\uD14C\uC0B0 \uBC14\uB85C \uBC11\uC5D0 \uC790\uB9AC \uC7A1\uC740 \uB208 \uB36E\uC778 \uACE0\uB8CC\uCE74\uCFE0 \uC694\uC0C8\uAC00 \uAC70\uB300\uD55C \uD669\uAE08\uBE5B \uBCC4\uCC98\uB7FC \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uC9C0\uB3C4\uC5D0\uC11C \uAC00\uC7A5 \uCC3E\uAE30 \uC26C\uC6B4 \uACF3\uC774\uC5C8\uC5B4\uC694!"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/app/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC548\uB155\uD558\uC138\uC694! \uB208 \uB0B4\uB9AC\uB294 \uC11C\uC6B8\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uC5B8\uB355 \uC704\uC5D0\uC11C \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uC804\uB9DD\uB300\uB97C \uC9C0\uB098, \uC18C\uB098\uBB34\uAC00 \uC6B8\uCC3D\uD55C \uB0A8\uC0B0 \uC790\uB77D\uC5D0 \uAD6C\uBD88\uAD6C\uBD88 \uC774\uC5B4\uC9C4 \uC624\uB798\uB41C \uC131\uACFD\uC744 \uB530\uB77C \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD3C9\uC591 \uC0C1\uACF5\uC744 \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uC0C1\uCF8C\uD558\uBA74\uC11C\uB3C4 \uC300\uC300\uD558\uB124\uC694. \uC5BC\uC74C \uB080 \uB300\uB3D9\uAC15\uC744 \uB530\uB77C \uC720\uC11C \uAE4A\uC740 \uB300\uB3D9\uBB38\uC758 \uACE1\uC120 \uC9C0\uBD95\uACFC \uC625\uB958\uAD50\uC758 \uB4F1\uBD88\uC774 \uACA8\uC6B8 \uB208 \uC18D\uC5D0\uC11C \uACE0\uC694\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC601\uD558 40\uB3C4\uC5D0 \uB2EC\uD558\uB294 \uC57C\uCFE0\uCE20\uD06C\uC758 \uC2DC\uBCA0\uB9AC\uC544 \uCD94\uC704\uB294 \uC21C\uB85D\uB4E4\uB3C4 \uB35C\uB35C \uB5A8\uAC8C \uB9CC\uB4DC\uB124\uC694. \uC11C\uB9AC \uB36E\uC778 \uB098\uBB34\uB4E4\uACFC \uAD6C\uC2DC\uAC00\uC9C0\uC758 \uBAA9\uC870 \uD0D1, \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C TV \uD0C0\uC6CC\uAC00 \uB208 \uB36E\uC778 \uC2DC\uAC00\uC9C0 \uB108\uBA38\uB85C \uBC18\uC9DD\uC774\uACE0 \uC788\uC5B4\uC694."
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/app/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC774\uB974\uCFE0\uCE20\uD06C\uC758 \uACA8\uC6B8\uBC24\uC740 \uC815\uB9D0 \uD3EC\uADFC\uD558\uB124\uC694! 130\uBC88 \uAD6C\uC5ED\uC758 \uC720\uC11C \uAE4A\uC740 \uD1B5\uB098\uBB34\uC9D1\uB9C8\uB2E4 \uB2EC\uB9B0 \uD558\uC580 \uACA9\uC790\uBB34\uB2AC \uB098\uBB34 \uC154\uD130\uAC00 \uB4F1\uBD88\uC774 \uCF1C\uC9C4 \uB208 \uB36E\uC778 \uAE38\uC744 \uB530\uB77C \uB530\uC2A4\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/app/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD6C4\uD5C8\uD558\uC624\uD130\uC5D0\uB294 \uCC28\uAC00\uC6B4 \uBD81\uD48D\uC774 \uBD88\uACE0 \uC788\uC5C8\uC5B4\uC694! \uB208 \uB36E\uC778 \uBD09\uC6B0\uB9AC \uC544\uB798\uB85C \uB465\uAE00\uB465\uAE00\uD55C \uD770\uC0C9 \uC720\uB974\uD2B8\uC640 \uB0A0\uAC1C\uCC98\uB7FC \uC0DD\uAE34 \uB0B4\uBABD\uACE8 \uBC15\uBB3C\uAD00\uB3C4 \uBCF4\uC600\uB2F5\uB2C8\uB2E4. \uB530\uB73B\uD55C \uBC00\uD06C\uD2F0\uC640 \uC0AC\uC624\uB9C8\uC774\uB97C \uBA39\uACE0 \uC2F6\uC5C8\uC9C0\uB9CC \uC2DC\uAC04\uC774 \uC5C6\uC5B4\uC11C \uC544\uC26C\uC6E0\uC5B4\uC694."
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/app/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB2C8\uD558\uC624! \uC5EC\uAE30\uB294 \uBCA0\uC774\uC9D5\uC774\uC5D0\uC694. \uB208 \uB36E\uC778 \uD558\uC580 \uB300\uB9AC\uC11D \uD14C\uB77C\uC2A4 \uC704\uB85C \uB192\uC774 \uC19F\uC740 \uCC9C\uB2E8\uC758 \uD30C\uB780\uC0C9 \uC6D0\uD615 \uC9C0\uBD95\uC744 \uBE59 \uB458\uB7EC \uB0A0\uC544\uAC14\uC5B4\uC694. \uACA8\uC6B8\uBC24\uC758 \uD48D\uACBD\uC774 \uC815\uB9D0 \uC7A5\uAD00\uC774\uC5C8\uB2F5\uB2C8\uB2E4!"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/app/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uACE0\uB300 \uB3C4\uC2DC \uC2DC\uC548\uC758 \uACF3\uACF3\uC5D0 \uBD89\uC740 \uC885\uC774 \uB4F1\uBD88\uC774 \uAC00\uB4DD\uD588\uC5B4\uC694! \uAC70\uB300\uD55C \uB3CC \uC131\uBCBD\uC744 \uB530\uB77C \uC885\uB8E8\uAE4C\uC9C0 \uCB49 \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4. \uD558\uB298\uC5D0\uC11C \uBD10\uB3C4 \uB193\uCE60 \uC218 \uC5C6\uC744 \uB9CC\uD07C \uB208\uC5D0 \uD655 \uB744\uC5C8\uC5B4\uC694!"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/app/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uCDA9\uCE6D\uC740 \uC815\uB9D0 \uB208\uBD80\uC2E0 \uC0B0\uC545 \uB3C4\uC2DC\uB124\uC694! \uC790\uB9C1\uAC15\uC744 \uB530\uB77C \uAC00\uD30C\uB978 \uC808\uBCBD\uC5D0 \uC9C0\uC5B4\uC9C4 \uD64D\uC57C \uB3D9\uAD74\uC758 \uACC4\uB2E8\uC2DD \uBAA9\uC870 \uAC00\uC625\uB4E4\uC774 \uC370\uB9E4\uAC00 \uACC1\uC744 \uB0A0\uC544\uAC08 \uB54C \uBD89\uC740\uC0C9 \uCCB8\uC2DC\uBA3C \uB300\uAD50 \uC606\uC5D0\uC11C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/app/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0C1\uD558\uC774 \uD669\uD478\uAC15 \uC704\uB97C \uB192\uC774 \uB0A0\uC544\uAC00\uB294 \uC911\uC774\uC5D0\uC694! \uC640\uC774\uD0C4\uC758 \uACE0\uD48D\uC2A4\uB7EC\uC6B4 \uC11D\uC870 \uAC74\uBB3C\uB4E4\uACFC \uD478\uB3D9\uC758 \uC138\uB828\uB41C \uBE4C\uB529\uB4E4\uC774 \uAC15\uBB3C \uB108\uBA38\uB85C \uB208\uBD80\uC2DC\uAC8C \uBC18\uC9DD\uC774\uACE0 \uC788\uC5B4\uC694."
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/app/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0C1\uCF8C\uD55C \uACA8\uC6B8\uBC24, \uCC3D\uC0AC \uC0F9\uAC15 \uC704\uB97C \uB0A0\uACE0 \uC788\uC5B4\uC694! \uC544\uB798\uB85C \uD669\uAE08\uBE5B \uC870\uBA85\uC744 \uBC1D\uD78C \uB450\uBCF4\uAC15\uAC01\uACFC \uADE4\uC790\uC8FC\uC758 \uB9DD\uAC15\uB8E8\uAC00 \uBCF4\uC774\uACE0, \uADF8 \uB4A4\uB85C\uB294 \uCD95\uC81C \uBD88\uAF43\uB180\uC774\uC640 \uC545\uB85D\uC0B0\uC774 \uC5B4\uC6B0\uB7EC\uC838 \uC544\uB984\uB2F5\uAC8C \uBE5B\uB098\uACE0 \uC788\uB2F5\uB2C8\uB2E4."
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/app/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC2F1 \uB534 \uD30C\uC774 \uB85D! \uAD6C\uB8E1\uC5D0\uC11C \uC18C\uC2DD\uC744 \uC804\uD574\uC694. \uBD89\uC740 \uB3DB\uC744 \uB2E8 \uC804\uD1B5 \uC815\uD06C\uC120\uC774 \uBE45\uD1A0\uB9AC\uC544 \uD56D\uAD6C\uB97C \uAC00\uB85C\uC9C8\uB7EC \uD574\uC548\uAC00\uC5D0 \uC788\uB294 \uC720\uC11C \uAE4A\uC740 \uBCBD\uB3CC \uC2DC\uACC4\uD0D1 \uBC14\uB85C \uC606\uC744 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uC9C0\uB098\uAC00\uB124\uC694."
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/app/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD0C0\uC774\uBCA0\uC774\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694! \uC0F9\uC0B0\uC758 \uC6B8\uCC3D\uD55C \uB098\uBB34\uACE0\uC0AC\uB9AC \uC232 \uC704\uB97C \uB0A0\uC544\uC624\uB974\uBA70, \uB3C4\uC2DC \uC704\uB85C \uC6B0\uB69D \uC19F\uC544 \uD669\uAE08\uBE5B\uC73C\uB85C \uBE5B\uB098\uB294 \uD0C0\uC774\uBCA0\uC774 101\uC758 \uB300\uB098\uBB34 \uB9C8\uB514 \uCE35\uC744 \uAC10\uC0C1\uD588\uC5B4\uC694."
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/app/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBC14\uAE30\uC624\uC758 \uC2DC\uC6D0\uD55C \uC0B0 \uACF5\uAE30\uAC00 \uC815\uB9D0 \uC0C1\uCF8C\uD574\uC694! \uBC88\uD584 \uACF5\uC6D0 \uB77C\uAD70\uC758 \uC18C\uB098\uBB34\uB9C8\uB2E4 \uC5F0\uB9D0\uC744 \uAE30\uB150\uD558\uB294 \uC870\uBA85\uC774 \uBC18\uC9DD\uC774\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC21C\uB85D\uB4E4\uC740 \uC791\uC740 \uBC31\uC870 \uBCF4\uD2B8\uC5D0\uC11C \uB208\uC744 \uB5BC\uC9C0 \uBABB\uD588\uB2F5\uB2C8\uB2E4!"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/app/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB9C8\uB2D0\uB77C\uC5D0\uC11C \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uCEE4\uB2E4\uB780 \uBCC4 \uBAA8\uC591\uC758 \uD30C\uB864 \uB4F1\uBD88\uC774 \uC778\uD2B8\uB77C\uBB34\uB85C\uC2A4\uB97C \uC9C0\uB098\uB294 \uAE38\uC744 \uBC1D\uD600 \uC8FC\uC5C8\uC5B4\uC694. \uC544\uB798\uC5D0\uC11C\uB294 \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uC9C0\uD504\uB2C8\uAC00 \uC790\uAC08\uAE38\uC744 \uB530\uB77C \uB2EC\uB9AC\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/app/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC138\uBD80\uC5D0\uC11C \uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4! \uC624\uB798\uB41C \uC0B0 \uD398\uB4DC\uB85C \uC694\uC0C8 \uBC14\uB85C \uBC14\uAE65\uC5D0 \uC788\uB294 \uC778\uB514\uD39C\uB374\uC2DC\uC544 \uAD11\uC7A5\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694. \uAC70\uB300\uD55C \uC544\uCE74\uC2DC\uC544\uB9C8\uB2E4 \uBCC4 \uBAA8\uC591\uC758 \uD30C\uB864 \uB4F1\uBD88\uC774 \uC8FC\uB801\uC8FC\uB801 \uAC78\uB824 \uC788\uC5C8\uC5B4\uC694."
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/app/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC624\uB298 \uBC24 \uBE0C\uB8E8\uB098\uC774 \uBB34\uC544\uB77C \uADFC\uCC98\uB294 \uB530\uB73B\uD558\uACE0 \uAE30\uBD84 \uC88B\uB124\uC694! \uBE0C\uB8E8\uB098\uC774\uB9CC\uC744 \uAC00\uB85C\uC9C0\uB974\uB294 \uAC70\uB300\uD55C \uC220\uD0C4 \uD558\uC9C0 \uC624\uB9C8\uB974 \uC54C\uB9AC \uC0AC\uC774\uD478\uB518 \uB300\uAD50\uB97C \uB530\uB77C \uB2EC\uB838\uC5B4\uC694. \uB2E4\uB9AC \uC870\uBA85 \uC606\uC744 \uB098\uB780\uD788 \uB0A0\uC790 \uC21C\uB85D\uB4E4\uB3C4 \uBB34\uCC99 \uC2E0\uC774 \uB0AC\uB2F5\uB2C8\uB2E4!"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/app/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC2AC\uB77C\uB9DB \uD558\uB9AC \uB098\uB538! \uC800\uB294 \uBC1C\uB9AC\uB97C \uC9C0\uB098\uAC00\uACE0 \uC788\uC5B4\uC694. \uBCC4\uC774 \uBE5B\uB098\uB294 \uC12C\uC758 \uBC24\uD558\uB298 \uC544\uB798, \uB530\uC2A4\uD55C \uC11D\uB4F1\uC774 \uC870\uAC01\uB41C \uCC2C\uB514 \uBCA4\uD0C0\uB974 \uAD00\uBB38\uC744 \uBE44\uCD94\uACE0 \uADF8 \uC0AC\uC774\uB85C \uC544\uAD81\uC0B0\uC758 \uD3C9\uD654\uB85C\uC6B4 \uBD09\uC6B0\uB9AC\uAC00 \uD55C \uD3ED\uC758 \uADF8\uB9BC\uCC98\uB7FC \uB2F4\uACA8 \uC788\uC5B4\uC694."
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/app/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBE0C\uB8F8\uC758 \uB85C\uBC85\uB9CC \uC704\uB85C \uB9C8\uBC95 \uAC19\uC740 \uD48D\uACBD\uC774 \uD3BC\uCCD0\uC9C0\uACE0 \uC788\uC5B4\uC694! \uBD89\uC740 \uC808\uBCBD\uACFC \uC9C4\uC8FC\uC7A1\uC774 \uBC30\uB4E4\uC774 \uB5A0 \uC788\uB294 \uBC14\uB2E4 \uC704\uB85C, \uB2EC\uB85C \uAC00\uB294 \uACC4\uB2E8\uC774 \uB9C8\uCE58 \uD669\uAE08 \uC0AC\uB2E4\uB9AC\uCC98\uB7FC \uBC18\uC9DD\uC5EC\uC694."
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/app/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD37C\uC2A4\uC758 \uC5EC\uB984 \uC800\uB141\uC740 \uC815\uB9D0 \uC544\uB984\uB2F5\uB124\uC694! \uD658\uD55C \uB3C4\uC2EC\uC758 \uC2A4\uCE74\uC774\uB77C\uC778 \uBC14\uB85C \uC55E\uC5D0 \uC788\uB294 \uC5D8\uB9AC\uC790\uBCA0\uC2A4 \uD0A4 \uBE0C\uB9AC\uC9C0\uC758 \uC0C8\uD558\uC580 \uACE1\uC120 \uC544\uCE58\uB97C \uB530\uB77C \uD55C \uBC14\uD034 \uB3CC\uC544\uBCF4\uC558\uC5B4\uC694."
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/app/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uC12C\uB3C4 \uB2F9\uC5F0\uD788 \uB4E4\uB7EC\uC57C\uC8E0! \uC120\uBA85\uD55C \uBE68\uAC04\uC0C9 \uAC8C\uB4E4\uC774 \uD50C\uB77C\uC789 \uD53C\uC2DC \uCF54\uBE0C \uC704\uB85C \uB4F1\uBD88\uC774 \uCF1C\uC9C4 \uAE38\uC744 \uB530\uB77C \uBC14\uC090 \uAE30\uC5B4\uAC00\uB124\uC694."
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/app/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC790\uCE74\uB974\uD0C0\uC758 \uC800\uB141\uC740 \uC815\uB9D0 \uD65C\uAE30\uCC28\uB124\uC694! \uBA54\uB974\uB370\uCE74 \uAD11\uC7A5\uC758 \uB208\uBD80\uC2E0 \uBD84\uC218 \uC704\uB85C, \uC5F4\uB300\uC758 \uBC24\uACF5\uAE30\uB97C \uBA38\uAE08\uC740 \uB3C4\uC2DC\uC758 \uC2A4\uCE74\uC774\uB77C\uC778\uC774 \uB530\uC2A4\uD558\uAC8C \uBC18\uC9DD\uC774\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uC21C\uB85D\uB4E4\uC774 \uC0B0\uB4E4\uBC14\uB78C\uC744 \uC88B\uC544\uD574\uC11C \uB2E4\uD589\uC774\uC5D0\uC694!"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/app/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD314\uB818\uBC29\uC758 \uB4DC\uB113\uC740 \uBB34\uC2DC\uAC15\uC744 \uB530\uB77C \uB530\uB73B\uD55C \uC548\uBD80\uB97C \uC804\uD574\uC694! \uBE5B\uB098\uB294 \uB4F1\uBD88\uC774 \uC804\uD1B5 \uB098\uBB34\uBC30\uC640 \uAC15\uAC00\uC758 \uC624\uB798\uB41C \uD558\uC580 \uC694\uC0C8 \uC131\uBCBD\uC744 \uD658\uD558\uAC8C \uBE44\uCD94\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC21C\uB85D\uB4E4\uC774 \uBB3C\uACB0\uC744 \uC790\uAFB8 \uB0B4\uB824\uB2E4\uBCF4\uC558\uB2F5\uB2C8\uB2E4!"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/app/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB530\uB73B\uD55C \uC5F4\uB300 \uB3C4\uC2DC \uC2F1\uAC00\uD3EC\uB974\uC5D0 \uB4E4\uB800\uC5B4\uC694! \uC21C\uB85D\uB4E4\uC774 \uC800 \uC544\uB798 \uB9CC \uC8FC\uBCC0\uC5D0 \uC790\uB9AC\uD55C, \uAF2D\uB300\uAE30\uC5D0 \uBC30\uAC00 \uC5B9\uD78C \uAC70\uB300\uD55C \uD0C0\uC6CC\uC640 \uBC18\uC9DD\uC774\uB294 \uB098\uBB34 \uBAA8\uC591 \uD0C0\uC6CC\uC5D0\uC11C \uB208\uC744 \uB5BC\uC9C0 \uBABB\uD588\uB2F5\uB2C8\uB2E4. \uACE0\uD5A5\uC774 \uACA8\uC6B8\uC774\uB77C\uB294 \uAC78 \uAE5C\uBE61\uD560 \uBED4\uD588\uC5B4\uC694!"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uCFE0\uC54C\uB77C\uB8F8\uD478\uB974\uC5D0\uC11C \uD589\uBCF5\uD55C \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC815\uB9D0 \uBA4B\uC9C4 \uC2A4\uCE74\uC774\uB77C\uC778\uC774\uB124\uC694. \uC0C1\uC9D5\uC801\uC778 \uC30D\uB465\uC774 \uBE4C\uB529\uACFC \uC5B8\uB355 \uC704 \uC804\uB9DD \uD0C0\uC6CC, \uB9E4\uB048\uD55C \uCD08\uACE0\uCE35 \uCCA8\uD0D1\uC774 \uD478\uB978 \uB3C4\uC2EC \uACF5\uC6D0 \uC704\uB85C \uC6B0\uB69D \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694."
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/app/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0AC\uC640\uB514! \uC5EC\uAE30\uB294 \uBC29\uCF55\uC774\uC5D0\uC694. \uBC18\uC9DD\uC774\uB294 \uC9DC\uC624\uD504\uB77C\uC57C\uAC15 \uC704\uB97C \uAC00\uB85C\uC9C8\uB7EC \uC720\uC11C \uAE4A\uC740 \uD770\uC0C9 \uD504\uB77C \uC218\uBA58 \uC694\uC0C8\uB97C \uC9C0\uB098\uAC14\uC5B4\uC694. \uC544\uB798\uC5D0\uB294 \uB4F1\uBD88\uC744 \uBC1D\uD78C \uBC30\uB4E4\uC774 \uBC14\uC058\uAC8C \uC624\uAC00\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4!"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/app/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC2DC\uC5E0\uB9BD\uC758 \uBC24\uC740 \uC5F4\uB300 \uC9C0\uBC29\uB2F5\uAC8C \uB530\uB73B\uD558\uB124\uC694! \uC559\uCF54\uB974\uC640\uD2B8\uC758 \uB2E4\uC12F \uAC1C \uC11D\uD0D1 \uC704\uB97C \uC9C0\uB098\uAC00\uB2E4\uAC00, \uACE0\uC694\uD55C \uD574\uC790\uC5D0 \uD0D1\uB4E4\uC774 \uAC70\uC6B8\uCC98\uB7FC \uBE44\uCE5C \uBAA8\uC2B5\uB3C4 \uBCF4\uC558\uC5B4\uC694. \uC815\uB9D0 \uBA4B\uC9C4 \uAD11\uACBD\uC774\uC5C8\uC5B4\uC694!"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/app/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD558\uB178\uC774 \uC911\uC2EC\uAC00 \uACF3\uACF3\uC5D0 \uB4F1\uBD88\uC774 \uAC00\uB4DD\uD574\uC694! \uD638\uC548\uB07C\uC5E0 \uD638\uC218\uC758 \uBD89\uC740 \uBAA9\uC870 \uB2E4\uB9AC\uC778 \uD14C\uD6C5\uAD50 \uC704\uB97C \uB3CC\uC544 \uB098\uAC04 \uB4A4, \uAD6C\uC2DC\uAC00\uC9C0\uC758 \uB178\uB780 \uC0C1\uC810\uB4E4\uACFC \uAE30\uC640\uC9C0\uBD95 \uC704\uB97C \uAED1\uCDA9\uAED1\uCDA9 \uB6F0\uC5B4\uB118\uC5B4 \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4."
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/app/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0AC\uACC4\uC808 \uB0B4\uB0B4 \uBD04 \uAC19\uC740 \uB3C4\uC2DC, \uCFE4\uBC0D\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! 12\uC6D4\uC778\uB370\uB3C4 \uC774\uACF3\uC740 \uB0A0\uC528\uAC00 \uC628\uD654\uD55C \uD3B8\uC774\uC5D0\uC694. \uAE08\uB9C8\uBCBD\uACC4\uBC29\uC5D0 \uC0C8\uACA8\uC9C4 \uC544\uB984\uB2E4\uC6B4 \uC870\uAC01\uB4E4\uC744 \uB0B4\uB824\uB2E4\uBCF4\uBA70 \uB0A0\uC544\uAC14\uC5B4\uC694!"
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/app/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBCC4\uC774 \uBE5B\uB098\uB294 \uBC24, \uB77C\uC2F8 \uC0C1\uACF5\uC758 \uD788\uB9D0\uB77C\uC57C\uC0B0\uB9E5 \uC704\uB97C \uC9C0\uB098\uAC00\uACE0 \uC788\uC5B4\uC694! \uB208 \uB36E\uC778 \uD3EC\uD0C8\uB77C \uAD11\uC7A5\uACFC \uBA40\uB9AC \uBCF4\uC774\uB294 \uC0B0\uBD09\uC6B0\uB9AC \uC704\uB85C \uD3EC\uD0C8\uB77C\uAD81\uC758 \uACBD\uC0AC\uC9C4 \uBC31\uC0C9\uACFC \uBD89\uC740\uC0C9 \uBCBD\uC774 \uC6C5\uC7A5\uD558\uAC8C \uC19F\uC544 \uC788\uC5B4\uC694."
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/app/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC6B0\uB8E8\uBB34\uCE58\uC758 \uACA8\uC6B8\uBC24\uC740 \uC0C1\uCF8C\uD558\uB124\uC694! \uB208 \uB36E\uC778 \uD64D\uC0B0 \uC808\uBCBD\uC5D0\uC11C \uBC14\uB77C\uBCF8 \uC624\uB798\uB41C \uBCBD\uB3CC \uD0D1\uC774 \uBC18\uC9DD\uC774\uB294 \uB3C4\uC2DC \uBD88\uBE5B \uC0AC\uC774\uC5D0\uC11C \uB530\uC2A4\uD558\uAC8C \uBE5B\uB098\uACE0, \uB4A4\uB85C\uB294 \uD558\uC580 \uD188\uC0B0\uC0B0\uB9E5\uC774 \uC6C5\uC7A5\uD558\uAC8C \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694!"
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/app/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uC2A4\uD0C0\uB098\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uD558\uC580 \uBC14\uC774\uD14C\uB809 \uD0C0\uC6CC \uAF2D\uB300\uAE30\uC758 \uD669\uAE08\uBE5B \uAD6C\uC640 \uB113\uAC8C \uD3BC\uCCD0\uC9C4 \uCE78 \uC0E4\uD2F0\uB974\uC758 \uCC9C\uB9C9 \uC9C0\uBD95\uC774 \uC624\uB298 \uBC24 \uC5BC\uC5B4\uBD99\uC740 \uC774\uC2EC\uAC15 \uB108\uBA38\uB85C \uBC18\uC9DD\uC774\uACE0 \uC788\uC5B4\uC694!"
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/app/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0AC\uB9C8\uB974\uCE78\uD2B8\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uB808\uAE30\uC2A4\uD0C4 \uAD11\uC7A5\uC758 \uCCAD\uB85D\uBE5B \uBAA8\uC790\uC774\uD06C \uB3D4\uACFC \uB192\uC774 \uC19F\uC740 \uD0C0\uC77C \uC544\uCE58\uAC00 \uC61B \uC2E4\uD06C\uB85C\uB4DC\uB97C \uB530\uB77C \uBCF4\uC11D\uCC98\uB7FC \uBC18\uC9DD\uC600\uC5B4\uC694. \uC21C\uB85D\uB4E4\uB9C8\uC800 \uC7A0\uC2DC \uBA48\uCDB0 \uC11C\uC11C \uADF8 \uD48D\uACBD\uC744 \uB208\uC5D0 \uB2F4\uC558\uC5B4\uC694!"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/app/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0B4\uB86C! \uC5EC\uAE30\uB294 \uB450\uC0E8\uBCA0\uC608\uC694. \uB098\uBE0C\uB8E8\uC988 \uAD81\uC804\uC758 \uC6C5\uC7A5\uD55C \uAE30\uB465\uC774 \uB298\uC5B4\uC120 \uC6D0\uD615 \uD640\uACFC \uB113\uC740 \uCCAD\uB85D\uC0C9 \uB3D4\uC774 \uD638\uC22B\uAC00 \uC815\uC790, \uB208 \uB36E\uC778 \uD788\uC0AC\uB974 \uC5B8\uB355 \uACC1\uC5D0\uC11C \uB208\uBD80\uC2DC\uAC8C \uBE5B\uB098\uB294 \uBAA8\uC2B5\uC744 \uC9C0\uB098 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/app/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB098\uB9C8\uC2A4\uB5BC! \uC138\uACC4\uC758 \uC9C0\uBD95\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uBCA0\uC774\uC2A4\uCEA0\uD504\uC758 \uC791\uC740 \uB178\uB780\uC0C9 \uD0D0\uC0AC \uD150\uD2B8 \uC704\uB85C \uB208 \uB36E\uC778 \uC5D0\uBCA0\uB808\uC2A4\uD2B8\uC0B0\uC744 \uB118\uAE30 \uC704\uD574\uC11C \uC21C\uB85D\uB4E4\uC774 \uD3C9\uC18C\uBCF4\uB2E4 \uD6E8\uC52C \uB192\uC774 \uB0A0\uC544\uC62C\uB77C\uC57C \uD588\uC5B4\uC694."
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/app/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB178\uBAA8\uC288\uCE74\uB974! \uCF5C\uCE74\uD0C0\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uD6C4\uAE00\uB9AC\uAC15\uC744 \uAC00\uB85C\uC9C8\uB7EC \uB0A0\uC544\uAC00\uBA70 \uD504\uB9B0\uC149 \uAC00\uD2B8\uC640 \uAC15 \uC704\uB97C \uB5A0\uB2E4\uB2C8\uB294 \uB098\uBB34\uBC30\uB4E4\uC744 \uAD6C\uACBD\uD588\uC5B4\uC694. \uAC70\uB300\uD55C \uCCA0\uC81C \uD558\uC6B0\uB77C \uB2E4\uB9AC\uB3C4 \uC544\uB798\uC5D0\uC11C \uBC18\uC9DD\uBC18\uC9DD \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/app/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB178\uBAA8\uC288\uCE74\uB974, \uADF8\uB9AC\uACE0 \uC0B4\uB78C! \uB2E4\uCE74\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uBD84\uD64D\uC0C9 \uB3D4\uC774 \uC544\uB984\uB2E4\uC6B4 \uC544\uC0B0 \uB9CC\uC9C8 \uBC14\uB85C \uC55E, \uBD80\uB9AC\uAC15\uAC00\uAC15\uC5D0 \uBD88\uC744 \uBC1D\uD788\uACE0 \uB5A0 \uC788\uB294 \uC678\uB95C\uC120\uC744 \uD5A5\uD574 \uC190\uC744 \uD754\uB4E4\uC5B4 \uC778\uC0AC\uD588\uB2F5\uB2C8\uB2E4."
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/app/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0AC\uC640\uB514! \uC5EC\uAE30\uB294 \uCE58\uC559\uB9C8\uC774\uC608\uC694. \uC885\uC774 \uD48D\uB4F1\uC774 \uBD81\uCABD \uC5B8\uB355\uC744 \uD5A5\uD574 \uB5A0\uC624\uB974\uACE0, \uC791\uC740 \uC5F0\uAF43 \uBAA8\uC591\uC758 \uCD08\uAC00 \uBD89\uC740 \uBCBD\uB3CC\uB85C \uC9C0\uC5B4\uC9C4 \uD0C0\uD328 \uBB38\uC744 \uC9C0\uB098 \uB5A0\uB0B4\uB824\uAC00\uC694."
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/app/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBC0D\uAC08\uB77C\uBC14! \uC591\uACE4\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uCE78\uB3C4\uC9C0 \uD638\uC218 \uC704\uB97C \uB0A0\uB2E4\uAC00 \uCE74\uB77C\uC6E8\uC775 \uD640\uC758 \uD669\uAE08\uBE5B \uC655\uC2E4 \uBC30\uB97C \uBC1C\uACAC\uD588\uC5B4\uC694. \uC544\uB798\uCABD \uB098\uBB34 \uC0B0\uCC45\uB85C\uC5D0\uB294 \uB530\uC2A4\uD55C \uBD88\uBE5B\uC758 \uB4F1\uBD88\uC774 \uAE38\uAC8C \uB298\uC5B4\uC11C \uC788\uC5C8\uB2F5\uB2C8\uB2E4!"
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/app/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBAB0\uB514\uBE0C\uC5D0 \uB530\uB73B\uD55C \uBC14\uB2F7\uBC14\uB78C\uC774 \uBD88\uC5B4\uC624\uB124\uC694! \uB098\uBB34\uB85C \uB41C \uBD80\uB450\uB97C \uB530\uB77C \uB298\uC5B4\uC120 \uCD08\uAC00\uC9C0\uBD95\uC758 \uC218\uC0C1 \uBE4C\uB77C \uC704\uB97C \uCC9C\uCC9C\uD788 \uB0A0\uC544\uAC14\uC5B4\uC694. \uADF8 \uC544\uB798\uB85C\uB294 \uB3C4\uB2C8 \uBCF4\uD2B8 \uD55C \uCC99\uC774 \uD55C\uAC00\uB85C\uC774 \uB5A0\uB2E4\uB2C8\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. 12\uC6D4\uC774\uB77C\uB294 \uC0AC\uC2E4\uC744 \uAE5C\uBE61\uD560 \uBED4\uD588\uC5B4\uC694!"
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/app/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uC720\uBCF4\uC644! \uAC08\uB808\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uAC08\uB808 \uC694\uC0C8\uC758 \uC624\uB798\uB41C \uC11D\uBCBD \uC704\uC5D0 \uC790\uB9AC\uD55C \uD558\uC580 \uB4F1\uB300\uC758 \uC548\uB0B4\uB97C \uBC1B\uC73C\uBA70, \uD574\uC548\uAC00\uB97C \uB530\uB77C \uB298\uC5B4\uC120 \uB530\uB73B\uD55C \uD14C\uB77C\uCF54\uD0C0\uC0C9 \uC9C0\uBD95 \uACC1\uC744 \uC370\uB9E4\uB97C \uD0C0\uACE0 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/app/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB098\uB9C8\uC2A4\uAE4C\uB974! \uB530\uB73B\uD55C \uBB44\uBC14\uC774\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uAC70\uB300\uD55C \uC11D\uC870 \uC544\uCE58\uC778 \uAC8C\uC774\uD2B8\uC6E8\uC774 \uC624\uBE0C \uC778\uB514\uC544\uB97C \uBE60\uB974\uAC8C \uC9C0\uB098\uAC00\uB294 \uB3D9\uC548, \uB9CC \uC704\uB85C\uB294 \uB098\uBB34\uB85C \uB41C \uD56D\uAD6C \uBCF4\uD2B8\uB4E4\uC774 \uD55C\uAC00\uB85C\uC774 \uB5A0\uB2E4\uB2C8\uACE0 \uC788\uC5C8\uC5B4\uC694. \uB450\uAEBC\uC6B4 \uBE68\uAC04 \uCF54\uD2B8\uB97C \uC5EC\uB984 \uC154\uCE20\uB85C \uAC08\uC544\uC785\uACE0 \uC2F6\uC744 \uC815\uB3C4\uC600\uC5B4\uC694!"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/app/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uADF8\uB77C\uC758 \uD48D\uACBD\uC774 \uC815\uB9D0 \uC7A5\uAD00\uC774\uC5D0\uC694! \uBCC4\uBE5B \uC544\uB798 \uD0C0\uC9C0\uB9C8\uD560\uC758 \uC0C8\uD558\uC580 \uB300\uB9AC\uC11D \uB3D4\uB4E4\uC774 \uBD80\uB4DC\uB7FD\uAC8C \uBE5B\uB098\uACE0, \uC0AC\uC774\uD504\uB7EC\uC2A4 \uB098\uBB34\uAC00 \uB298\uC5B4\uC120 \uC544\uB798\uCABD\uC758 \uC794\uC794\uD55C \uC5F0\uBABB\uC5D0\uB3C4 \uC544\uB984\uB2F5\uAC8C \uBE44\uCE58\uACE0 \uC788\uC5B4\uC694."
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB274\uB378\uB9AC\uC5D0\uC11C \uC800\uB141 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uB098\uBB34\uAC00 \uB298\uC5B4\uC120 \uCE74\uB974\uD0C0\uBE44\uC57C \uAE38\uC744 \uB530\uB77C \uC778\uB514\uC544 \uAC8C\uC774\uD2B8\uC758 \uC11D\uC870 \uC544\uCE58\uC5D0\uC11C \uB77C\uC288\uD2B8\uB77C\uD30C\uD2F0 \uBC14\uBC18\uC758 \uAC70\uB300\uD55C \uB3D4\uAE4C\uC9C0 \uACE7\uC7A5 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/app/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC300\uC300\uD55C \uBB34\uC218\uB9AC \uC0B0\uC790\uB77D \uC704\uB97C \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uB208 \uB36E\uC778 \uAC00\uB974\uC648 \uD788\uB9D0\uB77C\uC57C\uC0B0\uB9E5 \uBC14\uB85C \uC544\uB798\uB85C \uC544\uB291\uD55C \uC0B0\uBE44\uD0C8 \uC624\uB450\uB9C9\uACFC \uCF00\uC774\uBE14\uCE74\uAC00 \uBCF4\uC600\uB2F5\uB2C8\uB2E4. \uC800 \uBA40\uB9AC \uBD81\uCABD\uC5D0 \uC788\uB294 \uC6B0\uB9AC \uB9C8\uC744\uC774 \uC0DD\uAC01\uB098\uB124\uC694!"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/app/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uB2E4\uBE0C! \uCE74\uB77C\uCE58\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uD074\uB9AC\uD504\uD134\uC758 \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uC0B0\uCC45\uB85C\uC640 \uACE0\uC694\uD55C \uC794\uB514\uBC2D \uC0AC\uC774\uB85C \uB530\uB73B\uD55C \uC815\uC6D0 \uB4F1\uBD88\uC774 \uBAA8\uD558\uD0C0 \uAD81\uC804\uC758 \uC7A5\uBC0B\uBE5B \uBD84\uD64D\uC0C9\uACFC \uB178\uB780\uC0C9 \uC11D\uC870 \uB3D4\uC744 \uC740\uC740\uD558\uAC8C \uBE44\uCD94\uACE0 \uC788\uC5B4\uC694."
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/app/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uB2E4\uBE0C! \uC5EC\uAE30\uB294 \uC774\uC2AC\uB77C\uB9C8\uBC14\uB4DC\uC608\uC694. \uD478\uB978 \uB9C8\uB974\uAC08\uB77C \uC5B8\uB355 \uC544\uB798 \uC790\uB9AC \uC7A1\uC740 \uD30C\uD0A4\uC2A4\uD0C4 \uAE30\uB150\uBE44\uC758 \uD654\uAC15\uC554 \uAF43\uC78E\uC774 \uD65C\uC9DD \uD53C\uC5B4 \uACE0\uC694\uD55C \uB77C\uC648 \uD638\uC218\uB97C \uB0B4\uB824\uB2E4\uBCF4\uACE0 \uC788\uC5B4\uC694."
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/app/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uACE0\uB300 \uACF5\uB8E1\uC774 \uB0A8\uAE34 \uBC1C\uC790\uAD6D\uACFC \uC804\uC124\uC801\uC778 \uBA85\uB9C8\uC758 \uACE0\uC7A5\uC744 \uC9C0\uB098 \uC544\uC2DC\uAC00\uBC14\uD2B8\uB85C \uD5A5\uD588\uC5B4\uC694! \uCF54\uD398\uD2B8\uB2E4\uADF8\uC0B0\uB9E5 \uC606\uC73C\uB85C \uC0C8\uD558\uC580 \uB300\uB9AC\uC11D \uB300\uB85C\uAC00 \uCB49 \uBED7\uC5B4 \uC788\uACE0, \uD669\uAE08\uBE5B \uBD84\uC218\uC640 \uBCC4 \uC7A5\uC2DD\uC73C\uB85C \uB458\uB7EC\uC2F8\uC778 \uB300\uAD00\uB78C\uCC28\uAC00 \uBCF4\uC600\uB2F5\uB2C8\uB2E4."
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/app/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD2B8\uBE4C\uB9AC\uC2DC\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC808\uBCBD \uC704\uB85C \uBED7\uC5B4 \uB098\uC628 \uC815\uAD50\uD55C \uBAA9\uC870 \uBC1C\uCF54\uB2C8\uC640 \uB530\uB73B\uD55C \uBCBD\uB3CC\uBE5B\uC744 \uB764 \uC720\uD669 \uC628\uCC9C \uB3D4, \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uD3C9\uD654\uC758 \uB2E4\uB9AC\uAC00 \uBBC0\uD2B8\uD06C\uBC14\uB9AC\uAC15\uC744 \uB530\uB77C \uB9C8\uBC95 \uAC19\uC740 \uD48D\uACBD\uC744 \uB9CC\uB4E4\uC5B4 \uB0B4\uACE0 \uC788\uC5B4\uC694!"
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/app/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uCE74\uC2A4\uD53C\uD574 \uBCC0 \uBC14\uCFE0\uB294 \uBC14\uB78C\uC774 \uAC70\uC13C \uBC24\uC774\uC5D0\uC694! \uB4F1\uBD88\uC774 \uCF1C\uC9C4 \uBC14\uCFE0 \uBD88\uBC14\uB4DC\uB97C \uB530\uB77C \uC624\uB798\uB41C \uB3CC\uD0D1 \uBA54\uC774\uB4E0 \uD0C0\uC6CC\uC640 \uB9CC \uC704\uC5D0\uC11C \uBD88\uAF43\uCC98\uB7FC \uBE5B\uB098\uB294 \uD50C\uB808\uC784 \uD0C0\uC6CC\uB97C \uC2A4\uCCD0 \uB0A0\uC558\uC5B4\uC694. \uBAA8\uC790 \uAF2D \uBD99\uC7A1\uC73C\uC138\uC694!"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/app/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBC14\uB808\uBE0C! \uC5EC\uAE30\uB294 \uC608\uB808\uBC18\uC774\uC5D0\uC694. \uB3C4\uC2DC\uC758 \uBA85\uBB3C\uC778 \uBD84\uD64D\uBE5B \uC11D\uC870 \uD14C\uB77C\uC2A4\uC640 \uC544\uCE58\uB9C8\uB2E4 \uB530\uC2A4\uD55C \uC5F0\uB9D0 \uC870\uBA85\uC774 \uBE5B\uB098\uACE0, \uC0C1\uCF8C\uD55C \uBC24\uD558\uB298 \uC544\uB798 \uB208 \uB36E\uC778 \uC544\uB77C\uB77C\uD2B8\uC0B0\uC774 \uC6B0\uB9AC\uB97C \uC9C0\uCF1C\uBD10 \uC8FC\uACE0 \uC788\uC5C8\uC5B4\uC694!"
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/app/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD14C\uD5E4\uB780\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uB208 \uB36E\uC778 \uC54C\uBCF4\uB974\uC988\uC0B0\uB9E5 \uC544\uB798\uB85C \uC544\uC790\uB514 \uD0C0\uC6CC\uC758 \uB113\uAC8C \uD3BC\uCCD0\uC9C4 \uD558\uC580 \uC544\uCE58\uC640 \uC6B0\uB69D \uC19F\uC740 \uBC00\uB77C\uB4DC \uD0C0\uC6CC, \uC5B8\uB355 \uC704\uC758 \uD0C0\uBE44\uC544\uD2B8 \uACF5\uC6D0 \uB2E4\uB9AC\uAC00 \uACA8\uC6B8\uBC24\uC758 \uC2A4\uCE74\uC774\uB77C\uC778\uC744 \uD658\uD558\uAC8C \uBC1D\uD788\uACE0 \uC788\uC5B4\uC694!"
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB9C8\uB974\uD558\uBC14! \uCFE0\uC6E8\uC774\uD2B8\uC2DC\uD2F0\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694. \uD478\uB978 \uD0C0\uC77C\uB85C \uBC18\uC9DD\uC774\uB294 \uCFE0\uC6E8\uC774\uD2B8 \uD0C0\uC6CC\uC758 \uAD6C\uCCB4\uB4E4 \uC606\uC744 \uB0A0\uC544 \uC9C0\uB098\uBA70, \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uD574\uC548\uC744 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uB098\uC544\uAC00\uB294 \uC804\uD1B5 \uBAA9\uC870 \uB2E4\uC6B0\uC120\uC5D0 \uC190\uC744 \uD754\uB4E4\uC5C8\uC5B4\uC694!"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/app/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBC14\uB78C\uC774 \uAE30\uBD84 \uC88B\uAC8C \uBD80\uB294 \uB3C4\uD558\uC758 \uBC24\uC774\uC5D0\uC694! \uBE5B\uB098\uB294 \uC6E8\uC2A4\uD2B8\uBCA0\uC774 \uD0C0\uC6CC\uB4E4\uC774 \uB9CC\uC744 \uBC1D\uD788\uB294 \uB3D9\uC548, \uC804\uD1B5 \uBAA9\uC870 \uB2E4\uC6B0\uC120\uB4E4\uC774 \uD574\uC548 \uBC15\uBB3C\uAD00\uC758 \uACC4\uB2E8\uC2DD \uC11D\uD68C\uC554 \uBCBD \uC55E\uC744 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uC9C0\uB0AC\uC5B4\uC694. \uB208\uC1A1\uC774\uB294 \uD558\uB098\uB3C4 \uC5C6\uB124\uC694!"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/app/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0DD\uB4DC\uB2C8\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uC778\uB3C4\uC591\uACFC \uB9DE\uB2FF\uC740 \uB77C \uBABD\uD0C0\uB274\uC758 \uAC00\uD30C\uB978 \uD654\uC0B0 \uC808\uBCBD \uC544\uB798, \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uBC14\uB77C\uC288\uC544 \uD574\uC548\uAC00\uB97C \uB530\uB77C \uD30C\uC2A4\uD154\uD1A4 \uD06C\uB9AC\uC62C\uD48D \uBCA0\uB780\uB2E4\uB4E4\uC774 \uB530\uC2A4\uD55C \uBE5B\uC744 \uBA38\uAE08\uACE0 \uC788\uC5B4\uC694."
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB0A8\uADF9\uD574\uC758 \uD504\uB9B0\uC2A4 \uC5D0\uB4DC\uC6CC\uB4DC \uC81C\uB3C4\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694! \uB208 \uB36E\uC778 \uB9C8\uC2A4\uCE74\uB7AD\uBD09 \uC544\uB798, \uB098\uBB34 \uB370\uD06C\uB85C \uC5F0\uACB0\uB41C \uBC1D\uC740 \uC8FC\uD669\uC0C9 \uC5F0\uAD6C\uC6A9 \uC219\uC18C\uB4E4\uC774 \uC639\uAE30\uC885\uAE30 \uC790\uB9AC \uC7A1\uACE0 \uC788\uC5B4\uC694."
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/app/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC0B4\uB77C\uB9C8! \uC5EC\uAE30\uB294 \uD1A8\uB77C\uB098\uB85C\uC608\uC694. \uBD80\uCC44 \uBAA8\uC591\uC758 \uBD80\uCC44\uD30C\uCD08\uC640 \uD558\uC580 \uACF6 \uB4F1\uB300\uAC00 \uD478\uB978 \uD53C\uD06C \uC0DD \uB8E8\uC774 \uC544\uB798 \uB193\uC778 \uB098\uBB34 \uD53C\uB85C\uADF8 \uCE74\uB204\uB97C \uAC10\uC2F8\uC548\uC740 \uB4EF\uD55C \uD48D\uACBD\uC774\uC5D0\uC694."
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/app/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB9C8\uB098\uC624\uC544\uB098! \uC548\uD0C0\uB098\uB098\uB9AC\uBCF4\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uB2A5\uC120 \uAF2D\uB300\uAE30\uC5D0 \uC6B0\uB69D \uC19F\uC740 4\uAC1C\uC758 \uD0D1\uC744 \uAC00\uC9C4 \uC11D\uC870 \uB85C\uBC14 \uAD81\uC804\uC774 \uC544\uB178\uC2DC \uD638\uC22B\uAC00\uC5D0 \uCE35\uCE35\uC774 \uB298\uC5B4\uC120 \uBCBD\uB3CC \uC8FC\uD0DD\uB4E4\uACFC \uC790\uCE74\uB780\uB2E4 \uB098\uBB34\uB4E4\uC744 \uB0B4\uB824\uB2E4\uBCF4\uACE0 \uC788\uC5B4\uC694."
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/app/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC7A0\uBCF4! \uC794\uC9C0\uBC14\uB974\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uBAA9\uC870 \uB2E4\uC6B0\uC120\uC758 \uB3DB \uC704\uB97C \uB0A0\uC544\uAC00\uBA70, \uD558\uC6B0\uC2A4 \uC624\uBE0C \uC6D0\uB354\uC2A4\uC758 \uB113\uC740 \uBCA0\uB780\uB2E4\uC640 \uC2A4\uD1A4 \uD0C0\uC6B4\uC758 \uC0B0\uD638\uC11D\uC73C\uB85C \uC9C0\uC5B4\uC9C4 \uC62C\uB4DC \uD3EC\uD2B8\uB97C \uC2A4\uCCD0 \uC9C0\uB098\uAC14\uB2F5\uB2C8\uB2E4."
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/app/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC7A0\uBCF4! \uB098\uC774\uB85C\uBE44\uC5D0 \uC654\uC5B4\uC694. \uB098\uC774\uB85C\uBE44 \uAD6D\uB9BD\uACF5\uC6D0\uC758 \uC0AC\uBC14\uB098 \uCD08\uC6D0 \uC704, \uAE30\uB9B0 \uB450 \uB9C8\uB9AC\uAC00 \uC544\uCE74\uC2DC\uC544 \uB098\uBB34 \uC544\uB798\uC5D0\uC11C \uBC1C\uAC78\uC74C\uC744 \uBA48\uCDC4\uC5B4\uC694. \uAE30\uB9B0\uC758 \uB4A4\uB85C\uB294 \uD14C\uB77C\uCF54\uD0C0 \uBE5B\uAE54\uC758 KICC \uD0C0\uC6CC\uC640 \uB3C4\uC2DC\uC758 \uC2A4\uCE74\uC774\uB77C\uC778\uC774 \uD3BC\uCCD0\uC838 \uC788\uB124\uC694."
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/app/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBC14\uADF8\uB2E4\uB4DC \uC704\uB85C \uB9D1\uC740 \uC0AC\uB9C9\uC758 \uD558\uB298\uC774 \uD3BC\uCCD0\uC84C\uC5B4\uC694! \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uC54C\uD0A4\uC2E4\uB77C\uC758 \uBCBD\uB3CC \uC544\uCE58\uC640 \uB192\uAC8C \uC19F\uC740 \uC2DC\uACC4\uD0D1 \uC704\uB97C \uB0A0\uC544\uAC14\uC5B4\uC694. \uC57C\uC790\uC218 \uC815\uC6D0\uACFC \uD2F0\uADF8\uB9AC\uC2A4\uAC15\uC744 \uAC00\uB85C\uC9C0\uB974\uB294 \uBC1D\uC740 \uB2E4\uB9AC\uB3C4 \uBCF4\uC600\uC5B4\uC694."
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB85C\uC2A4\uD1A0\uD504\uB098\uB3C4\uB204\uC758 \uB3C8\uAC15\uC744 \uB530\uB77C \uB208\uC774 \uB0B4\uB9AC\uB294 \uBC24\uC774\uC5D0\uC694! \uC21C\uB85D\uB4E4\uC740 \uB192\uC774 \uC19F\uC740 \uBCF4\uB85C\uC2E4\uB86D\uC2A4\uD0A4 \uB2E4\uB9AC \uBC14\uB85C \uC606\uC5D0 \uC788\uB294 \uD558\uC580 \uBC30 \uBAA8\uC591\uC758 \uB9AC\uBC84 \uC2A4\uD14C\uC774\uC158\uC744 \uBCF4\uACE0 \uAE5C\uC9DD \uB180\uB790\uB2F5\uB2C8\uB2E4."
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/app/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB36E\uC778 \uBAA8\uC2A4\uD06C\uBC14\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD669\uAE08\uBE5B \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC870\uBA85 \uC544\uCE58 \uC0AC\uC774\uB85C \uBCFC\uC1FC\uC774 \uADF9\uC7A5\uC758 \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uAE30\uB465\uB4E4\uC774 \uBCF4\uC600\uC5B4\uC694. \uACA8\uC6B8\uBC24 \uACA8\uC6B8\uBC24\uC5D0 \uC6B8\uB824 \uD37C\uC9C0\uB294 \uBC1C\uB808 '\uD638\uB450\uAE4C\uAE30 \uC778\uD615'\uC758 \uC74C\uC545\uC774 \uADD3\uAC00\uC5D0 \uB4E4\uB9AC\uB294 \uAC83\uB9CC \uAC19\uC558\uB2F5\uB2C8\uB2E4."
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uC0C1\uD2B8\uD398\uD14C\uB974\uBD80\uB974\uD06C\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uAF41\uAF41 \uC5B8 \uADF8\uB9AC\uBCF4\uC608\uB3C4\uD504 \uC6B4\uD558 \uC704\uB85C \uB0A0\uC544\uAC00\uB294\uB370, \uBC45\uD06C \uBE0C\uB9AC\uC9C0\uC758 \uD669\uAE08\uBE5B \uB0A0\uAC1C\uB97C \uB2E8 \uB124 \uB9C8\uB9AC \uADF8\uB9AC\uD540\uC774 \uB178\uB780\uC0C9 \uC544\uC2DC\uADF8\uB098\uCE58\uC628\uB2C8 \uC740\uD589 \uC606\uC744 \uC9C0\uD0A4\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC21C\uB85D\uB4E4\uB3C4 \uADF8 \uB0A0\uAC1C\uC5D0 \uAC10\uD0C4\uD588\uB2F5\uB2C8\uB2E4!"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/app/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBD81\uADF9\uAD8C\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uC21C\uB85D\uB4E4\uC774 \uAC00\uD30C\uB978 \uC6D0\uBFD4\uD615 \uBAA9\uC7AC \uC9C0\uBD95\uACFC \uB530\uC2A4\uD55C \uD1B5\uB098\uBB34\uC9D1, \uB4F1\uBD88 \uAE30\uB465 \uC0AC\uC774\uB85C \uC370\uB9E4\uB97C \uC774\uB044\uB294 \uB3D9\uC548 \uB208 \uB36E\uC778 \uB77C\uD50C\uB780\uB4DC \uC232 \uC704\uB85C \uCD08\uB85D\uBE5B \uC624\uB85C\uB77C\uAC00 \uC77C\uB801\uC600\uC5B4\uC694."
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/app/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD5EC\uC2F1\uD0A4\uC758 \uB0A8\uD56D\uC774 \uC5F0\uB9D0 \uBD84\uC704\uAE30\uB85C \uBC18\uC9DD\uC774\uACE0 \uC788\uC5B4\uC694. \uB9C8\uCF13 \uAD11\uC7A5\uC758 \uBC18\uC9DD\uC774\uB294 \uB178\uC810\uB4E4\uACFC \uC5F0\uB9D0 \uBD84\uC704\uAE30\uC758 \uAC00\uBB38\uBE44\uB098\uBB34\uAC00 \uBD88\uC744 \uBC1D\uD78C \uB300\uAD00\uB78C\uCC28, \uC5BC\uC5B4\uBD99\uC740 \uB9CC\uC5D0 \uC815\uBC15\uD55C \uB178\uB780\uC0C9 \uD540\uB780\uB4DC \uC1C4\uBE59\uC120 \uACC1\uC5D0\uC11C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/app/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB36E\uC778 \uD0C0\uB974\uD22C\uC758 \uB77C\uC5D0\uCF54\uC57C \uAD11\uC7A5\uC5D0\uC11C \uB9DE\uC774\uD558\uB294 \uC544\uB291\uD55C \uACA8\uC6B8\uBC24\uC774\uB77C\uB2C8, \uC815\uB9D0 \uB0AD\uB9CC\uC801\uC774\uB124\uC694! \uC5F0\uC5B4 \uBE5B\uAE54\uC758 \uBD84\uD64D\uC0C9 \uC2DC\uCCAD\uC0AC\uC640 \uC2DC\uACC4\uD0D1\uC774 \uAD6C\uC2DC\uAC00\uC9C0\uC758 \uCD95\uC81C \uBD84\uC704\uAE30 \uAC00\uB4DD\uD55C \uBAA9\uC870 \uB9C8\uCF13 \uD30C\uBE4C\uB9AC\uC628\uACFC \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uAC00\uBB38\uBE44\uB098\uBB34 \uC704\uB85C \uB530\uC2A4\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/app/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC9C0\uC5D0\uB9C8\uC2A4\uBC30\uD2B8\uCFE0! \uB9AC\uAC00\uC5D0\uC11C \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uC2DC\uCCAD \uAD11\uC7A5\uC774 \uB208 \uB36E\uC778 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uAC00\uBB38\uBE44\uB098\uBB34 \uC606\uC73C\uB85C \uC870\uBA85\uC744 \uBC1B\uC740 \uAC80\uC740 \uBA38\uB9AC \uC804\uB2F9\uC758 \uACC4\uB2E8\uC2DD \uD14C\uB77C\uCF54\uD0C0 \uBC15\uACF5\uACFC \uC5B4\uC6B0\uB7EC\uC838, \uB9C8\uCE58 \uB3D9\uD654 \uC18D \uD55C \uC7A5\uBA74\uCC98\uB7FC \uC544\uB984\uB2E4\uC6CC\uC694."
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/app/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB124\uBB34\uB098\uC2A4\uAC15\uACFC \uB124\uB9AC\uC2A4\uAC15\uC774 \uD569\uB958\uD558\uB294 \uC9C0\uC810, \uCE74\uC6B0\uB098\uC2A4\uC131\uC758 \uBD89\uC740 \uBCBD\uB3CC \uC131\uCC44\uC640 \uB208 \uB36E\uC778 \uAD6C\uC2DC\uAC00\uC9C0\uC758 \uBC15\uACF5\uC9C0\uBD95\uB4E4\uC774 \uB9AC\uD22C\uC544\uB2C8\uC544\uC758 \uACA8\uC6B8\uBC24 \uC18D\uC5D0\uC11C \uB530\uC2A4\uD55C \uBD88\uC528\uCC98\uB7FC \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694!"
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/app/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC5BC\uC5B4\uBD99\uC740 \uC18C\uC2DC\uAC15 \uC704\uB85C \uB192\uC774 \uC19F\uC740 \uD669\uAE08\uBE5B \uC2E0\uACE0\uC804\uC8FC\uC758 \uC591\uC2DD\uC758 \uB8E8\uBA04\uCCB4\uD504-\uD30C\uC2A4\uCF00\uBE44\uCE58 \uAD81\uC804\uACFC \uC2DC\uACC4\uD0D1\uC774, \uB208 \uB36E\uC778 \uACE0\uBA5C\uC758 \uACF5\uC6D0 \uD14C\uB77C\uC2A4\uC640 \uC544\uCE58\uD615 \uAC15 \uB2E4\uB9AC \uC704\uB85C \uBC1D\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694!"
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/app/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC624\uB370\uC0AC\uC5D0\uC11C \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD14C\uC544\uD2B8\uB784\uB098 \uAD11\uC7A5 \uC704\uB97C \uC870\uC6A9\uD788 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uB0A0\uC544\uAC00\uBA70, \uC624\uD398\uB77C \uD558\uC6B0\uC2A4\uC758 \uACE1\uC120\uD615 \uC544\uCE58\uC640 \uB179\uC0C9 \uAD6C\uB9AC \uB3D4 \uC704\uB85C \uCC28\uAC00\uC6B4 \uB208\uC774 \uC18C\uBCF5\uC774 \uC313\uC5EC \uD558\uC597\uAC8C \uBE5B\uB098\uACE0 \uC788\uB294 \uBAA8\uC2B5\uC744 \uBD24\uC5B4\uC694."
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uD074\uB8E8\uC9C0\uB098\uD3EC\uCE74\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uCCB4\uD130\uD22C\uC774\uC544 \uC5B8\uB355 \uC704\uB97C \uB0A0\uC544\uAC00\uB294 \uB3D9\uC548 \uBAA9\uB3C4\uB9AC\uB97C \uBAA9\uC5D0 \uBC14\uC9DD \uB458\uB800\uB2F5\uB2C8\uB2E4. \uC544\uB798\uCABD \uC6B0\uB2C8\uB9AC \uAD11\uC7A5\uC5D0\uC11C\uB294 \uC131 \uBBF8\uCE74\uC5D8 \uC131\uB2F9\uC758 \uB192\uC740 \uCCA8\uD0D1\uC774 \uB9C8\uCE58 \uC6B0\uB9AC \uC370\uB9E4\uB97C \uD5A5\uD558\uB294 \uAC83\uCC98\uB7FC \uC6B0\uB69D \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694!"
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/app/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBD80\uCFE0\uB808\uC288\uD2F0\uC758 \uACA8\uC6B8\uBC24\uC740 \uC815\uB9D0 \uBA4B\uC9C0\uB124\uC694! \uB208 \uB36E\uC778 \uC815\uC6D0\uC5D0 \uC790\uB9AC\uD55C \uB8E8\uB9C8\uB2C8\uC544 \uC544\uD14C\uB124\uC6C0\uC758 \uB3D4\uACFC \uB192\uC740 \uAE30\uB465\uC744 \uD55C \uBC14\uD034 \uB3CC\uC544\uBCF8 \uB4A4, \uCE7C\uB808\uC544 \uBE45\uD1A0\uB9AC\uC5D0\uC774\uB97C \uB530\uB77C \uBE60\uB974\uAC8C \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/app/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uC18C\uD53C\uC544\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uB3C4\uC2DC \uB4A4\uB85C \uC6C5\uC7A5\uD55C \uBE44\uD1A0\uC0E4\uC0B0\uC774 \uC6B0\uB69D \uC19F\uC544 \uC788\uB294 \uAC00\uC6B4\uB370 \uC774\uBC18 \uBC14\uC870\uD504 \uAD6D\uB9BD\uADF9\uC7A5\uACFC \uC2DC\uD2F0 \uAC00\uB4E0 \uBD84\uC218 \uBC14\uB85C \uC606\uC73C\uB85C \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/app/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD14C\uC0B4\uB85C\uB2C8\uD0A4\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD574\uC548 \uC0B0\uCC45\uB85C\uB97C \uB530\uB77C \uC624\uB798\uB41C \uC11D\uC870 \uD654\uC774\uD2B8 \uD0C0\uC6CC\uB97C \uC9C0\uB098 \uB0A0\uC544\uAC00\uB2E4\uAC00, \uB9CC\uC5D0 \uB5A0 \uC788\uB294 \uBAA9\uC870 \uBCF4\uD2B8\uB97C \uBC1C\uACAC\uD588\uC5B4\uC694. \uC5F0\uB9D0\uC744 \uAE30\uB150\uD558\uB294 \uC870\uBA85\uC73C\uB85C \uD654\uB824\uD558\uAC8C \uC7A5\uC2DD\uB418\uC5B4 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uADF8\uB9AC\uC2A4\uC758 \uC774\uB7F0 \uC804\uD1B5\uC740 \uC815\uB9D0 \uB0AD\uB9CC\uC801\uC774\uB124\uC694!"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/app/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB450 \uB300\uB959\uC774 \uB9CC\uB098\uB294 \uB3C4\uC2DC, \uC774\uC2A4\uD0C4\uBD88\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uBCF4\uC2A4\uD3EC\uB8E8\uC2A4 \uD574\uD611 \uC704\uB97C \uB0A0\uC544\uAC00\uBA70 \uBFB0\uC871\uD55C \uC6D0\uBFD4\uD615 \uC11D\uC870 \uC9C0\uBD95\uC774 \uC778\uC0C1\uC801\uC778 \uAC08\uB77C\uD0C0 \uD0C0\uC6CC\uC640 \uC12C\uC5D0 \uC790\uB9AC\uD55C \uCC98\uB140\uC758 \uD0D1, \uCD08\uB85D\uC0C9\uACFC \uD770\uC0C9\uC774 \uC5B4\uC6B0\uB7EC\uC9C4 \uC804\uD1B5 \uD398\uB9AC, \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uB2E4\uB9AC\uB97C \uC9C0\uB098\uAC14\uC5B4\uC694."
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/app/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uACE0\uB300 \uBBF8\uB77C, \uB370\uBBC0\uB808\uB294 \uC81C\uAC8C \uC544\uC8FC \uD2B9\uBCC4\uD55C \uACF3\uC774\uB78D\uB2C8\uB2E4! \uC774\uACF3\uC774 \uBC14\uB85C \uC131 \uB2C8\uCF5C\uB77C\uC2A4\uAC00 \uBAB0\uB798 \uC120\uBB3C\uC744 \uB098\uB204\uC5B4 \uC8FC\uB358 \uC804\uC124\uC774 \uC2DC\uC791\uB41C \uACF3\uC774\uC5D0\uC694. \uC624\uB798\uB41C \uC11D\uC870 \uADF9\uC7A5\uACFC \uBC14\uC704 \uBB34\uB364\uC744 \uC9C0\uB098\uBA70 \uBAA8\uC790\uB97C \uC0B4\uC9DD \uBC97\uC5B4 \uACBD\uC758\uB97C \uD45C\uD588\uB2F5\uB2C8\uB2E4."
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/app/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBCA0\uC774\uB8E8\uD2B8 \uB108\uBA38\uB85C \uACA8\uC6B8\uC758 \uB9C8\uBC95 \uAC19\uC740 \uD48D\uACBD\uC774 \uD3BC\uCCD0\uC9C0\uACE0 \uC788\uC5B4\uC694! \uB808\uBC14\uB17C\uC758 \uB208 \uB36E\uC778 \uBD09\uC6B0\uB9AC\uB4E4\uC744 \uB118\uC5B4 \uBC14\uC54C\uBCA0\uD06C \uC0C1\uACF5\uC744 \uAC00\uB85C\uC9C8\uB7EC \uB0A0\uC558\uC5B4\uC694. \uC544\uB798\uC5D0\uB294 \uB208 \uB36E\uC778 \uC9C0\uBD95\uB4E4\uC774 \uBE7D\uBE7D\uD558\uAC8C \uB4E4\uC5B4\uC11C \uC788\uACE0, \uADF8 \uC704\uB85C \uC6B0\uB69D \uC19F\uC740 6\uAC1C\uC758 \uB85C\uB9C8 \uAE30\uB465\uACFC \uBC14\uCFE0\uC2A4 \uC2E0\uC804\uC758 \uC6C5\uC7A5\uD55C \uBAA8\uC2B5\uC774 \uBCF4\uC600\uC5B4\uC694."
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/app/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB9C8\uB974\uD558\uBC14! \uB2E4\uB9C8\uC2A4\uCFE0\uC2A4\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uC904\uBB34\uB2AC \uC544\uBE14\uB77C\uD06C \uC591\uC2DD\uC758 \uC804\uD1B5 \uC11D\uC870 \uC548\uB730\uACFC \uD314\uAC01\uD615 \uBD84\uC218\uC5D0\uC11C\uB294 \uC624\uB80C\uC9C0 \uD5A5\uC774 \uC740\uC740\uD558\uAC8C \uD48D\uACA8\uC624\uACE0, \uADF8 \uB4A4\uD3B8 \uCE74\uC2DC\uC6B4\uC0B0\uC5D0\uB294 \uC218\uCC9C \uAC1C\uC758 \uB530\uB73B\uD55C \uC9D1 \uBD88\uBE5B\uC774 \uBCF4\uC11D\uCC98\uB7FC \uBC15\uD600 \uC788\uB124\uC694."
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/app/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD558\uC580 \uB3CC\uB85C \uC9C0\uC740 \uBAAC\uD14C\uD53C\uC624\uB808 \uD48D\uCC28\uC640 \uBE68\uAC04 \uC9C0\uBD95\uC758 \uC9D1\uB4E4\uC774 \uBAA8\uC5EC \uC788\uB294 \uBBF8\uC26C\uCF00\uB178\uD2B8 \uC0E4\uC544\uB098\uB2D8\uC5D0\uC11C \uACC4\uACE1 \uB108\uBA38\uB97C \uBC14\uB77C\uBCF4\uB2C8, \uACE0\uB300\uC758 \uD669\uAE08\uBE5B \uC11D\uD68C\uC554 \uC131\uBCBD\uACFC \uC131\uCC44\uC758 \uC0AC\uAC01\uD615 \uD0D1\uB4E4\uC774 \uBC24\uD558\uB298 \uC544\uB798 \uB208\uBD80\uC2DC\uAC8C \uBE5B\uB098\uACE0 \uC788\uB124\uC694!"
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/app/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC54C\uB809\uC0B0\uB4DC\uB9AC\uC544 \uB3D9\uBD80 \uD56D\uAD6C\uC758 \uC815\uB9D0 \uBA4B\uC9C4 \uD48D\uACBD\uC774\uC5C8\uC5B4\uC694! \uBB3C\uACB0\uC5D0 \uD754\uB4E4\uB9AC\uB294 \uB098\uBB34 \uC5B4\uC120\uB4E4 \uB108\uBA38 \uACF6 \uB05D\uC5D0 \uC790\uB9AC\uD55C \uCE74\uC774\uD2B8\uBCA0\uC774 \uC694\uC0C8\uC758 \uD669\uAE08\uBE5B \uB3CC\uBCBD\uC774 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBE45\uD1A0\uB9AC\uC544 \uD3ED\uD3EC\uC758 \uC6C5\uC7A5\uD55C \uAD49\uC74C\uC774 \uC774 \uB192\uC740 \uACF3\uAE4C\uC9C0 \uB4E4\uB824\uC654\uC5B4\uC694! \uC870\uBA85\uC744 \uBC1D\uD78C \uBE45\uD1A0\uB9AC\uC544 \uD3ED\uD3EC \uB2E4\uB9AC \uBC14\uB85C \uC606, \uBAA8\uC2DC\uC624\uC544 \uD230\uC57C\uC758 \uBB3C\uC548\uAC1C \uC0AC\uC774\uB85C \uC740\uC740\uD558\uAC8C \uBE5B\uB098\uB294 \uB2EC\uBB34\uC9C0\uAC1C\uAC00 \uC544\uCE58\uD615\uC73C\uB85C \uD3BC\uCCD0\uC838 \uC788\uC5C8\uC5B4\uC694."
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC694\uD558\uB124\uC2A4\uBC84\uADF8\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD478\uB978 \uC5EC\uB984 \uB098\uBB34\uB4E4\uC774 \uB3C4\uC2EC \uAC70\uB9AC\uB97C \uAC00\uB4DD \uBA54\uC6B4 \uAC00\uC6B4\uB370, \uC6B0\uB9AC \uC370\uB9E4\uB294 \uB12C\uC2A8 \uB9CC\uB378\uB77C \uB2E4\uB9AC\uC758 \uB098\uB780\uD788 \uC19F\uC740 \uB450 \uC8FC\uD0D1\uACFC \uB208\uBD80\uC2E0 \uB3C4\uC2DC \uD48D\uACBD \uC704\uB97C \uBD80\uB4DC\uB7FD\uAC8C \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4."
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/app/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uCF00\uC774\uD504\uD0C0\uC6B4\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uC5EC\uB984\uBC24\uC758 \uBCC4\uBE5B \uC544\uB798, \uBD89\uC740\uC0C9 \uBE45\uD1A0\uB9AC\uC544 \uC591\uC2DD \uC2DC\uACC4\uD0D1\uACFC \uBD88\uC744 \uBC1D\uD78C \uB300\uAD00\uB78C\uCC28, \uBD81\uC801\uC774\uB294 \uD56D\uAD6C\uC758 \uBC30\uB4E4 \uB4A4\uB85C \uC815\uC0C1\uC774 \uD3C9\uD3C9\uD55C \uD14C\uC774\uBE14 \uB9C8\uC6B4\uD2F4\uC774 \uC6C5\uC7A5\uD558\uAC8C \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694."
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/app/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB8E8\uC548\uB2E4\uC758 \uB530\uB73B\uD55C \uD574\uC548 \uACF5\uAE30\uAC00 \uB290\uAEF4\uC9C0\uB124\uC694! \uC0C1\uBBF8\uAC94 \uC694\uC0C8\uC758 \uD558\uC580 \uC131\uBCBD \uC704\uC5D0\uC11C, \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uC544\uBCA0\uB2C8\uB2E4 \uB9C8\uB974\uC9C0\uB0A0\uC774 \uB8E8\uC548\uB2E4\uB9CC\uC744 \uB530\uB77C \uAD7D\uC774\uCE58\uB294 \uBAA8\uC2B5\uC744 \uBC14\uB77C\uBCF4\uC558\uC5B4\uC694."
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/app/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC5D0 \uCFE0 \uC5B4\uB454! \uC5EC\uAE30\uB294 \uB77C\uACE0\uC2A4\uC608\uC694. \uC774\uCF54\uC774\uC640 \uB808\uD0A4\uB97C \uC787\uB294 \uB808\uD0A4-\uC774\uCF54\uC774 \uC5F0\uACB0\uAD50\uC758 \uD669\uAE08\uBE5B \uCF00\uC774\uBE14 \uC704\uB85C \uC9C0\uB098\uAC14\uC5B4\uC694. \uBE45\uD1A0\uB9AC\uC544\uC12C\uC758 \uB208\uBD80\uC2E0 \uC2A4\uCE74\uC774\uB77C\uC778\uC744 \uD5A5\uD574 \uB2EC\uB824\uAC00\uBA70 \uB4E4\uC774\uB9C8\uC2E0 \uACF5\uAE30\uC5D0\uB294 \uCD95\uC81C \uBD84\uC704\uAE30\uC758 \uD65C\uAE30\uCC2C \uC5D0\uB108\uC9C0\uAC00 \uAC00\uB4DD\uD588\uC8E0."
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/app/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uC18C \uB85D\uC758 \uAC70\uB300\uD55C \uD654\uAC15\uC554 \uB3D4\uC774 \uBCC4\uBE5B \uC544\uB798 \uC6B0\uB69D \uC19F\uC544 \uC788\uACE0, \uADF8 \uC704\uB85C \uB9E4\uB044\uB7EC\uC6B4 \uD770\uC0C9 H\uC790 \uBAA8\uC591\uC758 \uC544\uBD80\uC790 \uC2DC\uD2F0 \uAC8C\uC774\uD2B8\uC640 \uBC00\uB808\uB2C8\uC5C4 \uD30C\uD06C\uC758 \uBC18\uC9DD\uC774\uB294 \uBD84\uC218\uB97C \uC9C0\uB098 \uB0A0\uC544\uAC00\uB294 \uC911\uC774\uC5D0\uC694!"
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/app/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC544\uC2AC\uB808\uB9C8! \uD280\uB2C8\uC2A4\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uC2DC\uB514 \uBD80 \uC0AC\uC774\uB4DC \uB192\uC740 \uACF3\uC5D0 \uC790\uB9AC \uC7A1\uC740 \uC0C8\uD558\uC580 \uC9D1\uB4E4\uC774 \uC120\uBA85\uD55C \uD30C\uB780\uC0C9 \uBC1C\uCF54\uB2C8 \uB108\uBA38\uB85C \uD280\uB2C8\uC2A4\uB9CC\uC744 \uB0B4\uB824\uB2E4\uBCF4\uACE0 \uC788\uC5C8\uC5B4\uC694. \uD30C\uB780\uC0C9 \uBB38\uB4E4\uC774 \uC815\uB9D0 \uC608\uBEE4\uB2F5\uB2C8\uB2E4."
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/app/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBA54\uB974\uD750\uBC14! \uACE0\uC870\uC12C\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC5B8\uB355 \uC704 \uCE58\uD0C0\uB378\uB77C\uC758 \uD669\uAE08\uBE5B \uC131\uBCBD \uC704\uB97C \uB0A0\uC544, \uC9C0\uC911\uD574\uB97C \uD5A5\uD574 \uC2DC\uC6D0\uD558\uAC8C \uBED7\uC5B4 \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8\uC2DD \uBC2D\uC758 \uD48D\uACBD\uC744 \uAC10\uC0C1\uD588\uB2F5\uB2C8\uB2E4."
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/app/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uD314\uB808\uB974\uBAA8\uC5D0\uC11C \uCC28\uC624! \uC6B0\uB69D \uC19F\uC740 \uBAAC\uD14C \uD3A0\uB808\uADF8\uB9AC\uB178 \uC808\uBCBD\uC744 \uB3CC\uC544 \uC57C\uC790\uC218 \uB298\uC5B4\uC9C4 \uD56D\uAD6C\uC758 \uB09A\uC2EF\uBC30\uB4E4\uC5D0 \uC190\uC744 \uD754\uB4E4\uC5C8\uC5B4. \uC21C\uB85D\uB4E4\uB3C4 \uB530\uB73B\uD55C \uC2DC\uCE60\uB9AC\uC544 \uBC14\uB2F7\uBC14\uB78C\uC744 \uC815\uB9D0 \uC88B\uC544\uD558\uB354\uAD6C\uB098!"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/app/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC18C\uB80C\uD1A0 \uC808\uBCBD\uC5D0\uC11C \uC2E0\uC120\uD55C \uB808\uBAAC \uD5A5\uC774 \uD48D\uACA8\uC624\uB294 \uAC83 \uAC19\uC558\uC5B4\uC694! \uB9C8\uB9AC\uB098 \uADF8\uB780\uB370\uC758 \uC791\uC740 \uB9CC\uC5D0\uC11C\uB294 \uD30C\uC2A4\uD154 \uD1A4\uC758 \uC5EC\uB7EC \uC9D1\uACFC \uC5B4\uC120\uC774 \uC6B0\uB9AC\uB97C \uBC18\uACA8 \uC8FC\uC5C8\uC5B4\uC694."
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/app/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB85C\uB9C8\uC5D0\uC11C \uBD80\uC628 \uB098\uD0C8\uB808! \uBC18\uC9DD\uC774\uB294 \uBCC4 \uC804\uAD6C\uC640 \uC544\uB291\uD55C \uB3CC\uAE38 \uACE8\uBAA9 \uBC14\uB85C \uC704\uB97C \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uB0A0\uC558\uB294\uB370, \uC544\uB798 \uD2B8\uB77C\uD1A0\uB9AC\uC544\uC5D0\uC11C \uC62C\uB77C\uC624\uB294 \uB9DB\uC788\uB294 \uB0C4\uC0C8\uC5D0 \uC370\uB9E4 \uC804\uCCB4\uAC00 \uC815\uC2E0\uC744 \uBE8F\uAE38 \uBED4\uD588\uB2E8\uB2E4!"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/app/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uC2A4\uD50C\uB9AC\uD2B8\uC758 \uB9AC\uBC14 \uD574\uC548 \uC0B0\uCC45\uB85C\uB97C \uB530\uB77C \uB0A0\uC544\uAC14\uC5B4\uC694! \uB514\uC624\uD074\uB808\uD2F0\uC544\uB204\uC2A4 \uAD81\uC804\uC758 \uC624\uB798\uB41C \uD770 \uC11D\uD68C\uC554 \uC544\uCE58 \uD68C\uB791\uACFC \uD56D\uAD6C\uC758 \uB098\uBB34\uBC30\uB4E4\uC774 \uC794\uC794\uD55C \uC544\uB4DC\uB9AC\uC544\uD574 \uC704\uC5D0 \uD669\uAE08\uBE5B\uC73C\uB85C \uBE44\uCCE4\uB2F5\uB2C8\uB2E4."
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/app/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uAC70\uC8FC\uC544\uB974 \uD06C\uB9AC\uC288\uD2C0\uB9B0\uC867! \uD2F0\uB77C\uB098\uC5D0\uC11C \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uB4F1\uBD88\uC774 \uCF1C\uC9C4 \uB300\uB85C\uC640 \uB208 \uB36E\uC778 \uB2E4\uC774\uD2F0\uC0B0 \uC606\uC73C\uB85C, \uD2F0\uB77C\uB098 \uD53C\uB77C\uBBF8\uB4DC\uC758 \uACC4\uB2E8\uC2DD \uAD6C\uC870\uB97C \uB530\uB77C \uCD95\uC81C \uC870\uBA85\uC774 \uD654\uB824\uD558\uAC8C \uC218\uB193\uC544\uC838 \uC788\uC5B4\uC694."
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/app/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uBCA0\uC624\uADF8\uB77C\uB4DC\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uC870\uBA85\uC774 \uCF1C\uC9C4 \uBC14\uB85C\uD06C \uC591\uC2DD\uC758 \uC2DC\uACC4\uD0D1\uACFC \uC0AC\uBC14\uAC15\uC774 \uB0B4\uB824\uB2E4\uBCF4\uC774\uB294 \uCE7C\uB808\uBA54\uADF8\uB2E8 \uC694\uC0C8\uC758 \uB3CC \uC131\uBCBD, \uC544\uB2E4\uAD50\uC758 \uBE5B\uB098\uB294 \uCCA8\uD0D1\uC744 \uC9C0\uB098 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/app/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB958\uBE14\uB7B4\uB098\uC5D0\uC11C \uBCA0\uC140\uB808 \uD504\uB77C\uC988\uB2C8\uCF00! \uB530\uB73B\uD55C \uAC00\uB85C\uB4F1\uACFC \uBC18\uC9DD\uC774\uB294 \uAD6C\uC2DC\uAC00\uC9C0 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uD2B8\uB9AC \uBC14\uB85C \uC606, \uC6A9\uC758 \uB2E4\uB9AC \uC704\uC5D0 \uC549\uC740 \uC720\uBA85\uD55C \uCD08\uB85D\uBE5B \uC6A9\uB4E4 \uC704\uB85C \uB208\uC774 \uC18C\uBCF5\uC774 \uB0B4\uB824\uC549\uC558\uC5B4\uC694."
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC21C\uB85D\uB4E4\uC774 \uC138\uCF00\uC288\uD398\uD5E4\uB974\uBC14\uB974\uC758 \uBCF4\uB9AC \uC131 \uC704\uB97C \uB0A0\uC544\uB2E4\uB2C8\uB294 \uAC78 \uBB34\uCC99 \uC88B\uC544\uD588\uC5B4\uC694! \uB0AD\uB9CC\uC801\uC778 \uBD84\uC704\uAE30\uC758 \uC11D\uC870 \uC544\uCE58 \uD68C\uB791\uACFC \uD14C\uB77C\uCF54\uD0C0 \uC9C0\uBD95\uC744 \uC5B9\uC740 \uC791\uC740 \uD0D1\uB4E4\uC774 \uB208 \uB36E\uC778 \uC0C1\uB85D\uC218 \uC0AC\uC774\uC5D0\uC11C \uBC18\uC9DD\uC600\uC5B4\uC694. \uD5DD\uAC00\uB9AC\uC758 \uCD94\uC6B4 \uACA8\uC6B8\uBC24\uC744 \uC218\uB193\uC740 \uBA4B\uC9C4 \uD48D\uACBD\uC774\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/app/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBE0C\uB77C\uD2F0\uC2AC\uB77C\uBC14\uC758 \uB2E4\uB274\uBE0C\uAC15 \uC704\uB97C \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uC0C8\uD558\uC580 \uBE0C\uB77C\uD2F0\uC2AC\uB77C\uBC14 \uC131\uC758 \uB124 \uADC0\uD241\uC774\uC5D0 \uC19F\uC740 \uD0D1\uB4E4\uC774 \uB208 \uB0B4\uB9B0 \uC5B8\uB355 \uC704\uC5D0\uC11C \uBC18\uC9DD\uC774\uACE0, \uADF8 \uACC1\uC73C\uB85C\uB294 \uBE44\uD589\uC811\uC2DC \uBAA8\uC591\uC758 \uBBF8\uB798\uC801\uC778 UFO \uB2E4\uB9AC \uC8FC\uD0D1\uC774 \uB208\uAE38\uC744 \uC0AC\uB85C\uC7A1\uC558\uB2F5\uB2C8\uB2E4."
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/app/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBC31 \uAC1C\uC758 \uCCA8\uD0D1\uC774 \uC5B4\uC6B0\uB7EC\uC9C4 \uD504\uB77C\uD558\uC758 \uB9E4\uB825\uC774 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uBD88\uBE5B\uC73C\uB85C \uD55C\uAECF \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694! \uC624\uB798\uB41C \uD669\uAE08\uBE5B \uAC00\uB85C\uB4F1\uC774 \uC5BC\uC5B4\uBD99\uC740 \uBE14\uD0C0\uBC14\uAC15 \uB108\uBA38\uB85C \uCE74\uB97C\uAD50\uC758 \uC0AC\uC554 \uC544\uCE58\uC640 \uACE0\uB515 \uC591\uC2DD\uC758 \uAD6C\uC2DC\uAC00\uC9C0 \uAD50\uD0D1\uC744 \uD658\uD558\uAC8C \uBE44\uCD94\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/app/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBC24\uD558\uB298\uC5D0 \uB610 \uB2E4\uB978 \uBE44\uD589\uC811\uC2DC\uAC00 \uB098\uD0C0\uB0AC\uC5B4\uC694! \uCE74\uD1A0\uBE44\uCCB4\uC758 \uC0C1\uC9D5\uC778 \uAE30\uC6B8\uC5B4\uC9C4 \uC6D0\uBC18 \uBAA8\uC591\uC758 \uC2A4\uD3EC\uB371 \uC544\uB808\uB098\uAC00 \uD669\uAE08\uC0C9\uACFC \uCCAD\uB85D\uC0C9, \uBCF4\uB78F\uBE5B\uC73C\uB85C \uD654\uB824\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uBB38\uD654 \uC9C0\uAD6C\uC758 \uAD11\uC7A5\uB4E4\uC5D0\uB294 \uB208\uC774 \uC0B4\uD3EC\uC2DC \uB0B4\uB824\uC549\uC544 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC798\uCE20\uBD80\uB974\uD06C\uC758 \uBC24\uC740 \uD558\uC597\uACE0 \uACE0\uC694\uD558\uB124\uC694! \uC798\uCC28\uD750\uAC15 \uAC15\uBCC0\uC758 \uD30C\uC2A4\uD154\uD1A4 \uAC74\uBB3C\uB4E4 \uC704\uB85C, \uD638\uC5D4\uC798\uCE20\uBD80\uB974\uD06C\uC131\uC758 \uD558\uC580 \uBCBD\uC774 \uC54C\uD504\uC2A4 \uBD09\uC6B0\uB9AC\uB4E4\uC744 \uBC30\uACBD\uC73C\uB85C \uB208\uBD80\uC2DC\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/app/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC2A4\uC704\uC2A4 \uB8E8\uCCB4\uB978\uC758 \uACF5\uAE30\uB294 \uB9D1\uACE0 \uC0C1\uCF8C\uD558\uB124\uC694! \uB208 \uB36E\uC778 \uD544\uB77C\uD22C\uC2A4\uC0B0\uC744 \uB4A4\uB85C\uD558\uACE0, \uB85C\uC774\uC2A4\uAC15 \uC704\uC5D0 \uB193\uC778 \uBAA9\uC870 \uCE74\uD3A0\uAD50\uC640 \uD314\uAC01\uD615 \uAE09\uC218\uD0D1 \uC704\uB97C \uB0A0\uC544\uAC14\uC5B4\uC694. \uB2E4\uB9AC\uC640 \uD0D1\uC5D0\uB294 \uD658\uD558\uAC8C \uBD88\uC774 \uCF1C\uC838 \uC788\uC5C8\uB2F5\uB2C8\uB2E4!"
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC74C, \uB258\uB978\uBCA0\uB974\uD06C\uC758 \uB208 \uB0B4\uB9AC\uB294 \uACF5\uAE30 \uC18D\uC5D0 \uD5A5\uC2E0\uB8CC\uB97C \uB123\uC740 \uC9C4\uC800\uBE0C\uB808\uB4DC \uD5A5\uC774 \uAC00\uB4DD\uD588\uC5B4\uC694! \uCE74\uC774\uC800\uBD80\uB974\uD06C\uC131\uC744 \uC9C0\uB098 \uD06C\uB9AC\uC2A4\uD2B8\uD0A8\uB4E4\uC2A4\uB9C8\uB974\uD06C\uD2B8\uC758 \uBE68\uAC04\uC0C9\uACFC \uD770\uC0C9 \uAC00\uD310\uB300\uB85C \uACE7\uC7A5 \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4. \uD558\uB9C8\uD130\uBA74 \uAC04\uC2DD \uC0DD\uAC01\uC5D0 \uBA48\uCDB0 \uC124 \uBED4\uD588\uC5B4\uC694!"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/app/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBCA0\uB97C\uB9B0\uC5D0\uC11C \uC804\uD558\uB294 \uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4! \uB208 \uB36E\uC778 \uD30C\uB9AC\uC800 \uAD11\uC7A5\uC5D0\uC11C\uB294 \uB530\uC2A4\uD55C \uC870\uBA85\uC744 \uBC1B\uC740 \uBE0C\uB780\uB374\uBD80\uB974\uD06C \uBB38\uC758 \uC0AC\uC554 \uAE30\uB465 \uC5EC\uC12F \uAC1C\uC640 \uB124 \uB9C8\uB9AC \uB9D0\uC774 \uC774\uB044\uB294 \uCD08\uB85D\uBE5B \uC804\uCC28 \uC870\uAC01\uC0C1 \uCF70\uB4DC\uB9AC\uAC00\uAC00 \uC544\uB984\uB2F5\uAC8C \uBE5B\uB0AC\uC5B4\uC694. \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC7A5\uC2DD\uC73C\uB85C \uBD88\uC744 \uBC1D\uD78C \uBCF4\uB9AC\uC218\uB098\uBB34\uB4E4\uB3C4 \uACC1\uC744 \uC7A5\uC2DD\uD558\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/app/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC5D8\uBCA0\uAC15\uC774 \uD750\uB974\uB294 \uD568\uBD80\uB974\uD06C\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD30C\uB3C4\uCC98\uB7FC \uAD7D\uC774\uCE58\uB294 \uC720\uB9AC \uC9C0\uBD95\uC774 \uC778\uC0C1\uC801\uC778 \uC5D8\uD504\uD544\uD558\uBAA8\uB2C8\uC640 \uBD89\uC740 \uBCBD\uB3CC \uCC3D\uACE0 \uC0AC\uC774\uB85C \uC6B4\uD558\uAC00 \uD750\uB974\uB294 \uC288\uD30C\uC774\uD5C8\uC288\uD0C0\uD2B8\uAC00 \uB9D1\uACE0 \uC300\uC300\uD55C \uACA8\uC6B8\uBC24\uC744 \uC544\uB984\uB2F5\uAC8C \uBE5B\uB0C8\uC5B4\uC694."
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/app/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uCF54\uD39C\uD558\uAC90\uC5D0\uC11C \uC990\uAC70\uC6B4 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uB97C! \uACA8\uC6B8\uC758 \uC544\uB291\uD55C \uBD84\uC704\uAE30\uB97C \uB9CC\uB07D\uD560 \uC218 \uC788\uB294 \uC774\uACF3\uC5D0\uB294 \uB258\uD558\uC6B4 \uC6B4\uD558\uB97C \uB530\uB77C \uB298\uC5B4\uC120 \uC54C\uB85D\uB2EC\uB85D\uD55C 17\uC138\uAE30 \uBC15\uACF5\uC9C0\uBD95 \uAC74\uBB3C\uB4E4\uACFC \uC804\uD1B5 \uBAA9\uC870 \uC120\uBC15\uB4E4\uC774 \uB530\uB73B\uD55C \uC5F0\uB9D0 \uC870\uBA85 \uC544\uB798 \uBC18\uC9DD\uC774\uACE0 \uC788\uC5B4\uC694."
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/app/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC2A4\uD1A1\uD640\uB984\uC758 \uC5BC\uC5B4\uBD99\uC740 \uBB3C\uACB0 \uC704\uB97C \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uC2A4\uD1A1\uD640\uB984 \uC2DC\uCCAD\uC758 \uBD89\uC740 \uBCBD\uB3CC \uD0D1 \uAF2D\uB300\uAE30\uC5D0\uC11C \uD669\uAE08\uBE5B \uC138 \uAC1C\uC758 \uC655\uAD00\uC774 \uBE5B\uB098\uBA70, \uB3CC\uB2E4\uB9AC \uB108\uBA38 \uAC10\uB77C \uC2A4\uD0C4\uC758 \uB530\uC2A4\uD55C \uBC15\uACF5\uC9C0\uBD95\uB4E4\uC744 \uBE44\uCD94\uACE0 \uC788\uC5B4\uC694."
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/app/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uBC24\uC758 \uD2B8\uB860\uD5E4\uC784\uC744 \uB0A0\uC544\uAC14\uC5B4\uC694! \uAD6C\uC2DC\uAC00\uC9C0 \uB2E4\uB9AC\uC758 \uBD89\uC740 \uBAA9\uC870 \uC544\uCE58 \uC704\uB97C \uC3DC\uC0B4\uAC19\uC774 \uB0A0\uC544\uAC00\uBA70, \uB2C8\uB378\uBC14\uAC15\uC744 \uB530\uB77C \uB298\uC5B4\uC120 \uBE0C\uB93C\uAC90\uC758 \uC54C\uB85D\uB2EC\uB85D\uD55C \uC218\uC0C1 \uAC00\uC625 \uBD80\uB450\uB97C \uAC10\uC0C1\uD588\uC5B4\uC694."
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/app/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC554\uC2A4\uD14C\uB974\uB2F4\uC5D0\uC11C \uC804\uD558\uB294 \uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4! \uB3D9\uD654 \uC18D \uD48D\uACBD\uCC98\uB7FC \uC870\uBA85\uC774 \uBC18\uC9DD\uC774\uB294 \uBCBD\uB3CC \uB2E4\uB9AC\uC5D0\uB294 \uC790\uC804\uAC70\uB4E4\uC774 \uB098\uB780\uD788 \uC138\uC6CC\uC838 \uC788\uACE0, \uADF8 \uC544\uB798\uB85C\uB294 \uD3ED\uC774 \uC881\uC740 \uACC4\uB2E8\uC2DD \uBC15\uACF5\uC9C0\uBD95 \uC9D1\uB4E4\uACFC \uBD88\uBE5B\uC744 \uBC1D\uD78C \uC6B4\uD558 \uBCF4\uD2B8 \uD55C \uCC99\uC774 \uC544\uB984\uB2F5\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/app/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uC564\uD2B8\uC6CC\uD504\uC758 \uC2DC\uC7A5\uC740 \uC815\uB9D0 \uC544\uB291\uD558\uB124\uC694! \uADF8\uB85C\uD14C \uB9C8\uB974\uD06C\uD2B8 \uAD11\uC7A5\uC5D0\uB294 \uB098\uBB34\uB85C \uB9CC\uB4E0 \uAC00\uD310\uB300\uC640 \uAC70\uB300\uD55C \uD2B8\uB9AC\uAC00 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC8FC\uBCC0\uC758 \uAE38\uB4DC \uD558\uC6B0\uC2A4\uC640 \uB300\uC131\uB2F9 \uCCA8\uD0D1\uB3C4 \uBB34\uCC99 \uBA4B\uC84C\uB2F5\uB2C8\uB2E4. \uC640\uD50C\uC744 \uBA39\uC73C\uB7EC \uC7A0\uAE50 \uBA48\uCD9C \uBED4\uD588\uC9C0 \uBB50\uC608\uC694!"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/app/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBD09\uC218\uC544! \uC5EC\uAE30\uB294 \uD30C\uB9AC\uC608\uC694. \uC13C\uAC15\uC758 \uB3CC\uB2E4\uB9AC \uC704\uB97C \uAC00\uBCCD\uAC8C \uC2A4\uCE58\uB4EF \uC9C0\uB098, \uC5B4\uB460 \uC18D\uC5D0 \uC6B0\uB69D \uC19F\uC740 \uC5D0\uD3A0\uD0D1 \uC544\uB798\uB85C \uBAB8\uC744 \uB0AE\uCDB0 \uB0A0\uC544\uAC14\uC5B4\uC694. \uC9C0\uBD95 \uC704\uB85C\uB294 \uAC13 \uAD6C\uC6B4 \uB530\uB73B\uD55C \uD398\uC774\uC2A4\uD2B8\uB9AC \uB0C4\uC0C8\uAC00 \uD5A5\uAE0B\uD558\uAC8C \uD53C\uC5B4\uC624\uB974\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uC81C\uAC00 \uC0B4\uC9DD \uC5FF\uBCF8 \uAC74 \uC5D8\uD504\uB4E4\uC5D0\uAC8C \uBE44\uBC00\uC774\uC5D0\uC694!"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/app/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB8E9\uC148\uBD80\uB974\uD06C\uC2DC\uC758 \uACC4\uACE1\uC740 \uC815\uB9D0 \uB3D9\uD654 \uC18D \uD55C \uC7A5\uBA74 \uAC19\uB124\uC694! \uC54C\uC81C\uD2B8\uAC15\uC744 \uB530\uB77C \uB298\uC5B4\uC120 \uADF8\uB8EC\uD2B8 \uB9C8\uC744\uC758 \uC2AC\uB808\uC774\uD2B8 \uC9C0\uBD95 \uC9D1\uB4E4 \uC704\uB85C, \uB208 \uB36E\uC778 \uC808\uBCBD \uB05D\uC5D0 \uC19F\uC740 \uBCF4\uD06C \uD3EC\uB300\uC758 \uC11D\uC870 \uC544\uCE58\uAC00 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/app/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBAAC\uD14C\uCE74\uB97C\uB85C\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uCEE4\uB2E4\uB780 \uBC14\uC704 \uC808\uBCBD \uC704\uC5D0 \uC790\uB9AC\uD55C \uC624\uB798\uB41C \uAD81\uC804 \uC704\uB97C \uB0A0\uC544\uAC00\uBA70, \uC5D0\uB974\uD03C \uD56D\uAD6C\uC5D0 \uB5A0 \uC788\uB294 \uC218\uC2ED \uCC99\uC758 \uD558\uC580 \uBCF4\uD2B8\uB97C \uC138\uC5B4 \uBCF4\uC558\uB2F5\uB2C8\uB2E4. \uACE0\uB4DC\uB984\uC774\uB77C\uACE4 \uCC3E\uC544\uBCFC \uC218\uAC00 \uC5C6\uB124\uC694!"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/app/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB208 \uB36E\uC778 \uD53C\uB808\uB124\uC0B0\uB9E5\uC758 \uACE0\uC9C0\uB300, \uC559\uCE84\uD504\uB97C \uC9C0\uB098\uACE0 \uC788\uC5B4\uC694! \uC2AC\uB808\uC774\uD2B8 \uC9C0\uBD95\uC744 \uC5B9\uC740 \uC11D\uC870 \uC0EC\uB808\uC640 \uAC15 \uC704\uB85C \uB193\uC778 \uC624\uB798\uB41C \uC544\uCE58\uD615 \uB2E4\uB9AC\uB97C \uC9C0\uB0AC\uC5B4\uC694. \uC21C\uB85D\uB4E4\uC740 \uC0C1\uCF8C\uD55C \uC0B0 \uACF5\uAE30\uB97C \uBB34\uCC99\uC774\uB098 \uC88B\uC544\uD588\uB2F5\uB2C8\uB2E4."
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/app/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uBCF4\uB124\uC2A4 \uD398\uC2A4\uD14C\uC2A4! \uBC14\uB974\uC140\uB85C\uB098\uC5D0\uC11C \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uAD6C\uC5D8 \uACF5\uC6D0\uC758 \uC54C\uB85D\uB2EC\uB85D\uD55C \uBAA8\uC790\uC774\uD06C \uD0C0\uC77C \uD14C\uB77C\uC2A4\uC5D0\uC11C \uBCF4\uB2C8, \uC800 \uC544\uB798 \uBC14\uB2E4 \uCABD\uC73C\uB85C \uC6B0\uB69D \uC19F\uC740 \uC0AC\uADF8\uB77C\uB2E4 \uD30C\uBC00\uB9AC\uC544\uC758 \uCCA8\uD0D1\uB4E4\uC774 \uD669\uAE08\uBE5B\uC73C\uB85C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC815\uB9D0 \uBA4B\uC9C4 \uD48D\uACBD\uC774\uB124\uC694!"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/app/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\uB9C8\uB4DC\uB9AC\uB4DC \uB808\uD2F0\uB85C \uACF5\uC6D0\uC758 \uBC24\uC740 \uD658\uC0C1\uC801\uC774\uC5C8\uC5B4\uC694! \uAC70\uB300\uD55C \uC720\uB9AC \uAC74\uBB3C\uC778 \uD06C\uB9AC\uC2A4\uD138 \uAD81\uC804\uC740 \uC370\uB9E4 \uC544\uB798 \uC5F0\uBABB\uC5D0 \uBE44\uCE5C \uAC70\uB300\uD55C \uD669\uAE08 \uB4F1\uBD88 \uAC19\uC558\uB2F5\uB2C8\uB2E4."
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/app/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBD80\uC5D0\uB098\uC2A4 \uB178\uCCB4\uC2A4! \uB530\uB73B\uD55C \uC138\uBE44\uC57C\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uC2A4\uD398\uC778 \uAD11\uC7A5\uC758 \uB110\uCC0D\uD55C \uBCBD\uB3CC \uC544\uCF00\uC774\uB4DC\uC640 \uC544\uAE30\uC790\uAE30\uD55C \uC138\uB77C\uBBF9 \uBCF4\uB3C4\uAD50 \uC704\uB97C \uD55C \uBC14\uD034 \uB3CC\uC544\uBCF4\uC558\uC5B4\uC694. \uC774\uACF3\uC740 \uB208\uC1A1\uC774 \uD558\uB098 \uBCF4\uC774\uC9C0 \uC54A\uB124\uC694!"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/app/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uB298 \uBC24, \uC5D0\uC0AC\uC6B0\uC774\uB77C\uB294 \uBC14\uB78C\uC758 \uB3C4\uC2DC\uB77C\uB294 \uBCC4\uBA85\uC5D0 \uAC78\uB9DE\uC740 \uBAA8\uC2B5\uC744 \uBCF4\uC5EC\uC8FC\uC5C8\uC5B4\uC694. \uB300\uC11C\uC591\uC5D0\uC11C \uBD88\uC5B4\uC624\uB294 \uB3CC\uD48D \uB355\uBD84\uC5D0 \uC544\uC8FC \uC9DC\uB9BF\uD558\uAC8C \uCC29\uB959\uD588\uB2F5\uB2C8\uB2E4! \uC370\uB9E4 \uC544\uB798\uB85C \uD669\uAE08\uBE5B \uC2A4\uCE7C\uB77C \uB4A4 \uD3EC\uD2B8\uAC00 \uC120\uBA85\uD55C \uD30C\uB780\uC0C9 \uBAA9\uC870 \uC5B4\uC120\uB4E4 \uC606\uC5D0\uC11C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/app/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD0A4\uD30C\uC758 \uC0AC\uD558\uB77C \uBCC4\uBE5B \uC544\uB798\uC5D0\uC11C \uD3B8\uC9C0\uB97C \uBCF4\uB0B4\uC694! \uC54C\uB85D\uB2EC\uB85D\uD558\uAC8C \uCE60\uD574\uC9C4 \uC0AC\uC554 \uC548\uB730 \uC704\uB97C \uC9C0\uB098, \uBAA8\uB798 \uC5B8\uB355 \uC606 \uACE0\uC694\uD55C \uC624\uC544\uC2DC\uC2A4 \uC5F0\uBABB \uC8FC\uBCC0\uC5D0 \uC639\uAE30\uC885\uAE30 \uBAA8\uC5EC \uC788\uB294 \uB300\uCD94\uC57C\uC790\uB098\uBB34 \uC704\uB97C \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/app/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCFE0\uB450\uAD6C\uC5D0\uC11C \uB9DE\uC774\uD558\uB294 \uB530\uB73B\uD55C \uC0AC\uD5EC\uC758 \uBC24\uC774\uB124\uC694! \uBD80\uB974\uD0A4\uB098\uBCA0 \uD2B9\uC720\uC758 \uAE30\uD558\uD559\uC801 \uBB38\uC591\uC73C\uB85C \uC7A5\uC2DD\uB41C \uD759\uC9D1\uB4E4\uC774 \uC904\uAE30\uAC00 \uAD75\uC740 \uACE0\uB300 \uBC14\uC624\uBC14\uBE0C\uB098\uBB34\uC640 \uC5B4\uC6B0\uB7EC\uC838, \uB4F1\uBD88\uC774 \uCF1C\uC9C4 \uBD89\uC740 \uC810\uD1A0 \uAE38\uC744 \uB530\uB77C \uC740\uC740\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/app/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC544\uD398\uC2DC\uC544 \uD30C! \uC544\uD06C\uB77C\uC5D0\uC11C \uC0C8\uD574 \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uBE14\uB799 \uC2A4\uD0C0 \uAD11\uC7A5\uC5D0\uB294 \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uAC70\uB9AC\uC640 \uC54C\uB85D\uB2EC\uB85D\uD55C \uC5B4\uC120\uB4E4 \uC606\uC73C\uB85C, \uD669\uAE08\uBE5B \uC870\uBA85\uC744 \uBC1B\uC544 \uBC1D\uAC8C \uBE5B\uB098\uB294 \uB3C5\uB9BD\uBB38\uC758 \uC6B0\uC544\uD55C \uD770\uC0C9 \uACE1\uC120\uC774 \uC790\uB9AC\uD558\uACE0 \uC788\uC5B4\uC694."
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/app/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB514\uBCF4 \uC0C1\uACF5\uC5D0\uB294 \uB530\uB73B\uD55C \uBC14\uB78C\uACFC \uB2EC\uCF64\uD55C \uCF54\uCF54\uC544 \uD5A5\uAE30\uAC00 \uAC00\uB4DD\uD574\uC694! \uD478\uB978 \uC5B8\uB355 \uC544\uB798 \uCD95\uC81C \uC870\uBA85\uC774 \uCF1C\uC9C4 \uD669\uD1A0\uC0C9 \uBCA0\uB780\uB2E4\uC640 \uCE74\uCE74\uC624 \uB18D\uC7A5, \uD0A4 \uD070 \uC57C\uC790\uC218\uB4E4\uC744 \uC9C0\uB098 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/app/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD478\uB978 \uBD09 \uC0B0\uB9E5\uC744 \uB118\uC5B4 \uADF8\uBC29\uAC00\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uB465\uADFC \uCD08\uAC00\uC9C0\uBD95\uC744 \uC5B9\uC740 \uD314\uB77C\uBC14 \uD30C\uBE4C\uB9AC\uC628\uACFC \uB530\uB73B\uD55C \uBCBD\uB3CC\uC0C9 \uBCA0\uB780\uB2E4, \uC870\uB974\uAC15 \uC704\uB97C \uAC00\uB85C\uC9C0\uB974\uB294 \uC544\uCE58\uD615 \uB2E4\uB9AC\uAC00 \uD55C\uB208\uC5D0 \uB4E4\uC5B4\uC654\uB2F5\uB2C8\uB2E4."
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/app/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC2DC\uC5D0\uB77C\uB9AC\uC628\uC758 \uBCF4\uC5D0\uC11C \uB9DE\uC774\uD558\uB294 \uB530\uC2A4\uD55C \uC5F4\uB300\uC758 \uC800\uB141\uC785\uB2C8\uB2E4! \uD30C\uC2A4\uD154 \uD1A4\uC758 \uC2DC\uACC4\uD0D1\uACFC \uC57C\uC790\uC218 \uB300\uB85C\uB97C \uB530\uB77C \uBD88\uC744 \uBC1D\uD78C \uC0C1\uC810 \uBCA0\uB780\uB2E4\uAC00 \uC6B0\uB9AC\uB97C \uBC18\uAC11\uAC8C \uB9DE\uC544 \uC8FC\uC5C8\uC5B4\uC694."
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/app/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uAE30\uB2C8\uC758 \uD478\uD0C0\uC798\uB871 \uACE0\uC6D0, \uB77C\uBCA0\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uC0AC\uC554 \uC808\uBCBD\uACFC \uC138\uCC28\uAC8C \uC3DF\uC544\uC9C0\uB294 \uD3ED\uD3EC \uBC14\uB85C \uC606, \uB79C\uD134 \uBD88\uBE5B\uC774 \uC740\uC740\uD55C \uB465\uADFC \uCD08\uAC00\uC9D1\uB4E4 \uC704\uB85C \uB0AE\uAC8C \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/app/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB2E4\uCE74\uB974\uC5D0\uC11C \uB9DE\uC774\uD558\uB294 \uB300\uC11C\uC591\uC758 \uBC24\uC740 \uC815\uB9D0 \uB530\uC2A4\uD558\uB124\uC694! \uACE0\uB808\uC12C\uC758 \uAD7D\uC774\uC9C4 \uD56D\uAD6C\uB97C \uB530\uB77C \uB298\uC5B4\uC120 \uD30C\uC2A4\uD154 \uD669\uD1A0\uC0C9\uACFC \uD14C\uB77C\uCF54\uD0C0\uC0C9 \uC9D1\uB4E4\uC774 \uC794\uC794\uD55C \uBC14\uB2E4 \uC704 \uB2E4\uCC44\uB85C\uC6B4 \uC0C9\uC0C1\uC758 \uC138\uB124\uAC08 \uBAA9\uC870 \uD53C\uB85C\uADF8 \uC606\uC5D0\uC11C \uB530\uC2A4\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBD80\uC5D0\uB098\uC2A4 \uB178\uCCB4\uC2A4! \uC0B0\uD0C0\uD06C\uB8E8\uC2A4\uB370\uD14C\uB124\uB9AC\uD398\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694. \uC57C\uC790\uC218 \uB4A4\uB85C \uC6B0\uB69D \uC19F\uC740 \uC0B0\uB9E5\uC744 \uBC30\uACBD\uC73C\uB85C, \uC6B0\uC544\uD55C \uD558\uC580 \uD30C\uB3C4 \uBAA8\uC591\uC758 \uCF58\uC11C\uD2B8\uD640\uACFC \uC624\uB798\uB41C \uD654\uC0B0\uC554 \uC694\uC0C8 \uC606\uC744 \uC2DC\uC6D0\uD558\uAC8C \uB0A0\uC544 \uC9C0\uB0AC\uB2F5\uB2C8\uB2E4!"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/app/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBCF4\uC544 \uB178\uC774\uCE58! \uC5EC\uAE30\uB294 \uB9AC\uC2A4\uBCF8\uC774\uC5D0\uC694. \uD0C0\uAD6C\uC2A4\uAC15 \uBCC0\uC5D0 \uC790\uB9AC\uD55C \uBCA8\uB81D\uD0D1\uC758 \uC815\uAD50\uD55C \uC11D\uD68C\uC554 \uBC1C\uCF54\uB2C8\uC640 \uAC10\uC2DC\uD0D1\uC774 \uB530\uC2A4\uD55C \uD669\uAE08\uBE5B\uC73C\uB85C \uBB3C\uB4E4\uACE0, \uADF8 \uB108\uBA38\uB85C 4\uC6D4 25\uC77C \uB2E4\uB9AC\uAC00 \uB208\uBD80\uC2DC\uAC8C \uBC18\uC9DD\uC774\uB124\uC694."
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/app/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBE4C\uBC14\uC624\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uD734 \uC778\uC0AC \uC804\uD574\uC694! \uB124\uB974\uBE44\uC628\uAC15\uC744 \uB530\uB77C \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uC544\uB9AC\uC544\uAC00 \uADF9\uC7A5\uC758 \uC6C5\uC7A5\uD55C \uC544\uCE58\uC640 \uAD6C\uC2DC\uAC00\uC9C0\uC758 \uBC18\uC9DD\uC774\uB294 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uBD88\uBE5B \uC606\uC744 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uB0A0\uC558\uC5B4\uC694."
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/app/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBD09\uC218\uC544! \uD551\uD06C \uC2DC\uD2F0, \uD234\uB8E8\uC988\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uB530\uC2A4\uD55C \uC7A5\uBBF8\uC0C9 \uBCBD\uB3CC \uAC74\uBB3C\uB4E4\uACFC \uD401\uB1CC\uD504\uC758 \uC624\uB798\uB41C \uC11D\uC870 \uC544\uCE58\uAC00 \uAC00\uB860\uAC15 \uAE30\uC2AD\uC744 \uD658\uD558\uAC8C \uBC1D\uD600\uC8FC\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBCC4\uBE5B \uC18D\uC5D0\uC11C \uC131\uC774 \uC19F\uC544\uC624\uB978 \uB4EF\uD55C \uD48D\uACBD\uC774\uC5D0\uC694! \uBABD\uC0DD\uBBF8\uC178\uC758 \uC911\uC138 \uC11D\uC870 \uC131\uBCBD\uACFC \uC639\uAE30\uC885\uAE30 \uBAA8\uC5EC \uC788\uB294 \uC2AC\uB808\uC774\uD2B8 \uC9C0\uBD95\uB4E4\uC774 \uC6B0\uB9AC \uC370\uB9E4 \uC544\uB798\uB85C \uAC70\uC6B8\uCC98\uB7FC \uC794\uC794\uD55C \uB178\uB974\uB9DD\uB514\uC758 \uC870\uC218\uB9CC\uC5D0 \uBC18\uC0AC\uB418\uC5C8\uC5B4\uC694."
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/app/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB7F0\uB358\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uB300\uC154\uB9C8\uC800 \uD15C\uC2A4\uAC15 \uB108\uBA38\uB85C \uD30C\uB780\uC0C9\uACFC \uD669\uAE08\uC0C9 \uC870\uBA85\uC744 \uBC1D\uD78C \uD0C0\uC6CC \uBE0C\uB9AC\uC9C0\uB97C \uAC10\uC0C1\uD558\uB824\uACE0 \uC18D\uB3C4\uB97C \uB2A6\uCDC4\uC5B4\uC694. \uBC14\uB85C \uC606\uC5D0\uB294 \uB7F0\uB358\uD0D1\uC758 \uC720\uC11C \uAE4A\uC740 \uC11D\uC870 \uC131\uBCBD\uB3C4 \uBCF4\uC600\uB2F5\uB2C8\uB2E4."
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/app/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB098\uB3CC\uB9AC\uADF8 \uD758\uB77C\uC6EC! \uC6E8\uC77C\uC2A4\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uC2A4\uC644\uC9C0\uB9CC \uB05D\uC790\uB77D, \uD558\uC597\uAC8C \uCE60\uD574\uC9C4 \uD314\uAC01\uD615\uC758 \uBA48\uBE14\uC2A4 \uB4F1\uB300\uC640 \uBE45\uD1A0\uB9AC\uC544 \uC2DC\uB300\uC758 \uBD80\uB450\uAC00 \uAD7D\uC774\uC9C4 \uC0B0\uCC45\uB85C\uB97C \uB530\uB77C \uC370\uB9E4\uB97C \uC548\uB0B4\uD574 \uC8FC\uC5C8\uC5B4\uC694."
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/app/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB9AC\uBC84\uD480\uC758 \uBA38\uC9C0\uAC15 \uC704\uB85C \uC6CC\uD130\uD504\uB7F0\uD2B8\uAC00 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694! \uB85C\uC5F4 \uC568\uBC84\uD2B8 \uB3C5\uC758 \uBD89\uC740 \uBCBD\uB3CC \uD68C\uB791\uACFC \uD53C\uC5B4 \uD5E4\uB4DC\uC758 \uC6C5\uC7A5\uD55C \uC11D\uC870 \uC678\uAD00\uC774 \uBD80\uB450 \uC548\uCABD \uC794\uC794\uD55C \uC218\uBA74\uC5D0 \uB530\uC2A4\uD558\uAC8C \uBE44\uCE58\uACE0 \uC788\uC5B4\uC694."
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/app/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC5D0\uB4E0\uBC84\uB7EC\uC758 \uCD94\uC6B4 \uC2A4\uCF54\uD2C0\uB79C\uB4DC \uBC24\uC774\uB124\uC694! \uD654\uC0B0\uC554\uC778 \uCE90\uC2AC \uB85D \uAF2D\uB300\uAE30, \uC870\uBA85\uC744 \uBC1B\uC544 \uBE5B\uB098\uB294 \uC5D0\uB4E0\uBC84\uB7EC\uC131\uC758 \uC11D\uC870 \uC131\uBCBD\uC774 \uD504\uB9B0\uC2A4 \uC2A4\uD2B8\uB9AC\uD2B8 \uAC00\uB4E0\uC758 \uBC18\uC9DD\uC774\uB294 \uB098\uBB34\uB4E4\uC744 \uB0B4\uB824\uB2E4\uBCF4\uACE0 \uC788\uC5B4\uC694."
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/app/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB9E8\uC12C \uB354\uAE00\uB7EC\uC2A4 \uBCA0\uC774\uC5D0 \uC9ED\uC9E4\uD55C \uBC14\uB2F7\uBC14\uB78C\uC774 \uBD88\uC5B4\uC624\uACE0 \uC788\uC5B4\uC694! \uCF54\uB2C8\uC2A4\uD130 \uBC14\uC704 \uC704\uC5D0 \uC6B0\uB69D \uC19F\uC740 \uC624\uB798\uB41C \uC11D\uC870 \uD53C\uB09C\uCC98\uC758 \uD0D1\uC744 \uC9C0\uB098, \uC54C\uB85D\uB2EC\uB85D \uBD88\uC744 \uBC1D\uD78C \uD574\uC548 \uC0B0\uCC45\uB85C\uB97C \uD5A5\uD574 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/app/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB354\uBE14\uB9B0\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD558\uD398\uB2C8 \uB2E4\uB9AC\uC758 \uD558\uC580 \uC8FC\uCCA0 \uC544\uCE58 \uC704\uC5D0\uB294 \uC138 \uAC1C\uC758 \uBE48\uD2F0\uC9C0 \uB79C\uD134\uC774 \uC7A5\uC2DD\uB418\uC5B4 \uC788\uACE0, \uC774 \uB2E4\uB9AC\uB294 \uB9AC\uD53C\uAC15\uC744 \uAC00\uB85C\uC9C8\uB7EC \uD15C\uD50C \uBC14\uC758 \uC720\uC11C \uAE4A\uC740 \uAC70\uB9AC\uB4E4\uC744 \uACE7\uC7A5 \uC5F0\uACB0\uD574 \uC918\uC694."
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/app/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBCA8\uD30C\uC2A4\uD2B8\uC5D0\uC11C \uD589\uBCF5\uD55C \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC800 \uC544\uB798 \uBCA8\uD30C\uC2A4\uD2B8\uB9CC \uC606 \uC720\uC11C \uAE4A\uC740 \uC870\uC120\uB300\uC5D0\uC11C\uB294, \uBB3C\uAC00\uB97C \uB530\uB77C \uC19F\uC740 \uAC01\uC9C4 \uC740\uBE5B \uBC43\uBA38\uB9AC \uBAA8\uC591 \uAC74\uBB3C\uC774 \uB530\uC2A4\uD55C \uD669\uAE08\uBE5B\uACFC \uACA8\uC6B8\uC758 \uD478\uB978\uBE5B\uC73C\uB85C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/app/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC544\uC77C\uB79C\uB4DC\uC758 \uC100\uB10C\uAC15 \uD558\uAD6C \uADFC\uCC98\uB97C \uB0A0\uACE0 \uC788\uC5B4\uC694! \uBC84\uB108\uD2F0 \uC131\uC758 \uB3CC\uD0D1 \uB124 \uAC1C\uB97C \uBE59 \uB458\uB800\uB2F5\uB2C8\uB2E4. \uC544\uCE58\uD615 \uAC15 \uB2E4\uB9AC \uC606\uC5D0\uB294 \uD558\uC580 \uBCBD\uACFC \uCD08\uAC00\uC9C0\uBD95\uC774 \uC5B4\uC6B0\uB7EC\uC9C4 \uC544\uB2F4\uD55C \uC624\uB450\uB9C9\uB4E4\uC774 \uBAA8\uC5EC \uC788\uC5C8\uC5B4\uC694."
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/app/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB36E\uC778 \uC544\uCFE0\uB808\uC774\uB9AC\uC5D0\uC11C Gle\xF0ileg j\xF3l! \uCD08\uB85D\uBE5B \uC624\uB85C\uB77C\uAC00 \uD53C\uC624\uB974 \uC704\uC5D0\uC11C \uCDA4\uCD94\uB294 \uB3D9\uC548, \uB9C8\uC744\uC758 \uBA85\uBB3C\uC778 \uBE68\uAC04 \uD558\uD2B8 \uC2E0\uD638\uB4F1\uC774 \uCC9C\uCC9C\uD788 \uB0A0\uBA70 \uD48D\uACBD\uC744 \uAC10\uC0C1\uD558\uB77C\uACE0 \uC54C\uB824\uC8FC\uC5C8\uC5B4\uC694!"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD3EC\uAD6C\uC12C\uC758 \uC0C1\uD544\uB9AC\uD398 \uC704\uB97C \uB0A0\uACE0 \uC788\uC5B4\uC694! \uBC14\uB2E4 \uC704 \uC808\uBCBD\uC5D0 \uB298\uC5B4\uC120 \uD30C\uC2A4\uD154 \uD1A4\uC758 \uC9D1\uB4E4\uC774 \uB530\uB73B\uD55C \uBD88\uBE5B\uC744 \uBC1D\uD788\uACE0, \uB9C8\uC744 \uB4A4\uB85C\uB294 \uAC70\uB300\uD55C \uD654\uC0B0\uC778 \uD53C\uCF54 \uB3C4 \uD3EC\uACE0\uAC00 \uC6B0\uB69D \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694."
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/app/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB0A8\uADF9 \uC8FC\uBCC0\uC758 \uC0AC\uC6B0\uC2A4\uC870\uC9C0\uC544\uC12C, \uBE59\uD558\uB85C \uB4A4\uB36E\uC778 \uBFB0\uC871\uD55C \uC0B0\uBD09\uC6B0\uB9AC \uC544\uB798\uB85C \uADF8\uB9AC\uD2B8\uBE44\uCF04\uC758 \uBE68\uAC04 \uC9C0\uBD95 \uAE30\uC9C0\uC640 \uD0B9 \uC5D0\uB4DC\uC6CC\uB4DC \uCF54\uBE0C\uC5D0 \uC815\uBC15\uD55C \uC5F0\uAD6C\uC120\uC774 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694!"
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/app/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD30C\uD0C0\uACE0\uB2C8\uC544\uC758 \uB05D\uC790\uB77D, \uD47C\uD0C0\uC544\uB808\uB098\uC2A4\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694! \uC5B8\uB355\uC744 \uB530\uB77C \uB298\uC5B4\uC120 \uC54C\uB85D\uB2EC\uB85D\uD55C \uC591\uCCA0 \uC9C0\uBD95 \uC9D1\uB4E4\uACFC \uC624\uB798\uB41C \uB85C\uB808\uD1A0 \uBD80\uB450\uC758 \uD48D\uD654\uB41C \uBAA9\uC7AC \uB9D0\uB69D\uC774 \uBCC4\uBE5B \uAC00\uB4DD\uD55C \uB9C8\uC824\uB780 \uD574\uD611\uC744 \uB530\uB77C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uB124\uC694."
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/app/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBD80\uC5D0\uB178\uC2A4\uC544\uC774\uB808\uC2A4\uC5D0\uC11C \uD3A0\uB9AC\uC2A4 \uB098\uBE44\uB2E4\uB4DC! \uC5EC\uB984 \uBD88\uAF43\uB180\uC774\uC640 \uBCF4\uB78F\uBE5B \uC790\uCE74\uB780\uB2E4 \uB098\uBB34\uAC00 \uC758\uD68C \uAD11\uC7A5\uC744 \uBC1D\uD788\uB294 \uAC00\uC6B4\uB370, \uBE5B\uB098\uB294 \uCCAD\uB85D\uC0C9 \uAD6D\uD68C\uC758\uC0AC\uB2F9 \uB3D4 \uC704\uB97C \uBA4B\uC9C0\uAC8C \uB0A0\uC544\uC62C\uB790\uC5B4\uC694!"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/app/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBAAC\uD14C\uBE44\uB370\uC624\uC758 \uB77C\uD50C\uB77C\uD0C0\uAC15\uC5D0\uC11C \uB530\uB73B\uD55C \uC5EC\uB984\uBC14\uB78C\uC774 \uBD88\uC5B4\uC624\uB124\uC694! \uB78C\uBE14\uB77C\uC758 \uD478\uB978 \uC794\uB514\uBC2D\uC744 \uB530\uB77C \uBC14\uC704\uD22C\uC131\uC774 \uACF6\uC5D0 \uC788\uB294 \uD47C\uD0C0 \uBE0C\uB77C\uBC14 \uB4F1\uB300\uAE4C\uC9C0 \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCF54\uB974\uB3C4\uBC14\uC758 \uC0AC\uB974\uBBF8\uC5D4\uD1A0 \uACF5\uC6D0\uC774 \uB208\uBD80\uC2DC\uAC8C \uBE5B\uB098\uB294 \uBC24\uC774\uB124\uC694! 200\uC8FC\uB144 \uAE30\uB150 \uB4F1\uB300\uAC00 \uC790\uCE74\uB780\uB2E4 \uB098\uBB34\uC640 \uD558\uC580 \uC544\uCE58\uD615 \uB2E4\uB9AC, \uC794\uC794\uD55C \uC11D\uD638 \uACC1\uC5D0\uC11C \uB9C8\uCE58 \uBC18\uC9DD\uC774\uB294 \uAC70\uB300\uD55C \uC5F0\uB9D0 \uD2B8\uB9AC\uCC98\uB7FC \uC6B0\uB69D \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694."
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/app/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC0C1\uD30C\uC6B8\uB8E8\uC758 \uC5EC\uB984\uBC24\uC740 \uC815\uB9D0 \uD654\uB824\uD574\uC694! X\uC790 \uBAA8\uC591\uC758 \uC8FC\uD0D1\uACFC \uAD50\uCC28\uD558\uB294 \uB2E4\uB9AC \uC0C1\uD310\uC73C\uB85C \uC720\uBA85\uD55C \uC5D0\uC2A4\uD0C0\uC774\uC544\uB2E4 \uB2E4\uB9AC\uAC00 \uD53C\uB15C\uC774\uB8E8\uC2A4\uAC15 \uC704\uC5D0\uC11C \uCD95\uC81C \uBD84\uC704\uAE30\uC758 \uC54C\uB85D\uB2EC\uB85D\uD55C \uBD88\uBE5B\uC744 \uBF50\uB0B4\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uACBD\uC774\uB85C\uC6B4 \uB3C4\uC2DC, \uB9AC\uC6B0\uB370\uC790\uB124\uC774\uB8E8\uB97C \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uCF00\uC774\uBE14\uCE74\uB4E4\uC774 \uC288\uAC70\uB85C\uD504\uC0B0\uC744 \uD5A5\uD574 \uC62C\uB77C\uAC00\uACE0, \uD558\uC580 \uB3DB\uB2E8\uBC30\uB4E4\uACFC \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uBCF4\uD0C0\uD3EC\uAD6C\uB9CC\uC740 \uBCC4\uBE5B \uC544\uB798 \uBC18\uC9DD\uC600\uB2F5\uB2C8\uB2E4."
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC870\uC9C0\uD0C0\uC6B4\uC758 \uD574\uC548\uC744 \uB530\uB77C \uC774\uB3D9\uD558\uACE0 \uC788\uC5B4\uC694! \uB300\uC11C\uC591 \uBC29\uD30C\uC81C\uB97C \uB530\uB77C \uB298\uC5B4\uC120 \uBE68\uAC04\uC0C9\uACFC \uD770\uC0C9 \uC904\uBB34\uB2AC \uB4F1\uB300, \uD558\uC580 \uC154\uD130\uAC00 \uB2EC\uB9B0 \uBCA0\uB780\uB2E4 \uB355\uBD84\uC5D0 \uAE38\uC744 \uCC3E\uAE30\uAC00 \uC544\uC8FC \uC218\uC6D4\uD588\uC5B4\uC694."
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD0B9\uC2A4\uD0C0\uC6B4\uC758 \uC11D\uC870 \uC544\uCE58\uB97C \uC9C0\uB098\uACE0 \uC788\uC5B4\uC694! \uC138\uC778\uD2B8\uBE48\uC13C\uD2B8\uC758 \uC794\uC794\uD55C \uB9CC\uC5D0 \uC815\uBC15\uD55C \uBC94\uC120\uB4E4 \uC704\uB85C, \uC624\uB798\uB41C \uC0EC\uB7FF \uC694\uC0C8\uB97C \uD5A5\uD574 \uC778\uC0AC\uB97C \uAC74\uB138\uB2F5\uB2C8\uB2E4."
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/app/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC138\uC778\uD2B8\uB8E8\uC2DC\uC544\uC5D0\uC11C \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC57C\uC790\uC218\uAC00 \uB298\uC5B4\uC120 \uB9CC\uC744 \uB530\uB77C \uC54C\uB85D\uB2EC\uB85D\uD55C \uBCA0\uB780\uB2E4\uAC00 \uC788\uB294 \uC9D1\uB4E4\uC744 \uC9C0\uB098 \uB0A0\uC544\uAC14\uC5B4\uC694. \uBC14\uB2E4 \uC704\uB85C \uC6B0\uB69D \uC19F\uC740 \uAC70\uB300\uD55C \uC30D\uB465\uC774 \uBD09\uC6B0\uB9AC \uD53C\uD1A4\uC988\uB3C4 \uBCF4\uC600\uB2F5\uB2C8\uB2E4!"
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC62C\uB4DC \uC0B0\uD6C4\uC548\uC5D0\uC11C \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uB530\uB73B\uD55C \uBC14\uB78C\uC774 \uC815\uB9D0 \uAE30\uBD84 \uC88B\uB124\uC694. \uCE7C\uB808 \uB370 \uB77C \uD3EC\uB974\uD0C8\uB808\uC790\uB97C \uB530\uB77C \uCB49 \uB0A0\uC544\uAC00\uBA70 \uC54C\uB85D\uB2EC\uB85D\uD55C \uBC1C\uCF54\uB2C8\uB4E4\uACFC \uCEE4\uB2E4\uB780 \uC5F0\uB9D0 \uD2B8\uB9AC\uB97C \uAD6C\uACBD\uD588\uB2F5\uB2C8\uB2E4!"
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/app/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB204\uD06C\uC5D0\uB294 \uC775\uC219\uD55C \uBD81\uADF9\uC758 \uC124\uACBD\uC774 \uD3BC\uCCD0\uC838 \uC788\uB124\uC694! \uCF5C\uB85C\uB2C8\uC5BC \uD558\uBC84\uC758 \uC54C\uB85D\uB2EC\uB85D\uD55C \uC9D1\uB4E4\uACFC \uB5A0\uB2E4\uB2C8\uB294 \uBE59\uC0B0, \uB208 \uB36E\uC778 \uC138\uB974\uBBF8\uCE58\uC544\uD06C\uC0B0\uC744 \uC9C0\uB0A0 \uB54C \uBA38\uB9AC \uC704\uB85C \uCD08\uB85D\uBE5B \uC624\uB85C\uB77C\uAC00 \uC77C\uB801\uC774\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uAF41\uAF41 \uC5BC\uC5B4\uBD99\uC740 \uB274\uD380\uB4E4\uB79C\uB4DC\uC758 \uADF8\uB79C\uB4DC\uD3F4\uC2A4\uC708\uC800\uC5D0\uC11C \uB530\uC2A4\uD55C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uB208 \uB36E\uC778 \uAC00\uBB38\uBE44\uB098\uBB34 \uC232\uC744 \uC9C0\uB098, \uC138\uCC28\uAC8C \uD750\uB974\uB294 \uC775\uC2A4\uD50C\uB85C\uC774\uCE20\uAC15\uC758 \uC5BC\uC74C \uD3ED\uD3EC \uC704\uB85C \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uB2E4\uB9AC\uB97C \uC3DC\uC0B4\uAC19\uC774 \uAC00\uB85C\uC9C8\uB7EC \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4."
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB798\uBE0C\uB77C\uB3C4 \uC2DC\uD2F0\uB97C \uC9C0\uB0A0 \uB550 \uC637\uC744 \uB4E0\uB4E0\uD788 \uCC59\uACA8 \uC785\uC5B4\uC57C\uACA0\uC5B4\uC694! \uCD08\uB85D\uBE5B \uC624\uB85C\uB77C\uAC00 \uC77C\uB801\uC774\uACE0 \uB208\uC774 \uBB34\uAC81\uAC8C \uB0B4\uB824\uC549\uC740 \uAC00\uBB38\uBE44\uB098\uBB34 \uC544\uB798, \uC5BC\uC5B4\uBD99\uC740 \uB9AC\uD2C0 \uC640\uBD80\uC2DC \uD638\uC218\uB97C \uB530\uB77C \uB4F1\uBD88\uC774 \uCF1C\uC9C4 \uC2A4\uD0A4 \uD2B8\uB808\uC77C\uC744 \uC9C0\uB098\uAC14\uC5B4\uC694."
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/app/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC0EC\uB7FF\uD0C0\uC6B4\uC758 \uB208 \uB0B4\uB9B0 \uBE45\uD1A0\uB9AC\uC544 \uB85C\uB97C \uB0A0\uC544\uB2E4\uB154\uC5B4\uC694! \uBCBD\uB3CC\uB85C \uB41C \uC0C1\uC810, \uBD88\uC744 \uBC1D\uD78C \uC544\uCE58\uD615 \uD1B5\uB85C, \uD658\uD55C \uC5F0\uB9D0 \uD2B8\uB9AC\uAC00 \uC5B4\uC6B0\uB7EC\uC838 \uC544\uB2F4\uD55C \uC12C\uB9C8\uC744 \uAC70\uB9AC\uAC00 \uBB34\uCC99 \uC544\uB291\uD574 \uBCF4\uC600\uB2F5\uB2C8\uB2E4."
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/app/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB2E4\uD2B8\uBA38\uC2A4\uC5D0\uC11C \uC544\uD638\uC774, \uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4! \uD53C\uC154\uB9E8\uC2A4 \uCF54\uBE0C\uC758 \uC54C\uB85D\uB2EC\uB85D\uD55C \uC5B4\uBD80 \uC624\uB450\uB9C9\uB4E4\uC774 \uC5BC\uC5B4\uBD99\uC740 \uD56D\uAD6C \uB108\uBA38\uB85C \uBE5B\uB098\uACE0, \uBD80\uB450 \uC606\uC5D0\uC11C\uB294 \uBD88\uBE5B\uC744 \uB450\uB978 \uC791\uC740 \uC5B4\uC120\uC774 \uD754\uB4E4\uB9AC\uACE0 \uC788\uC5C8\uC5B4\uC694!"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uC138\uC778\uD2B8\uC874 \uD0B9\uC2A4 \uC2A4\uD018\uC5B4\uC5D0 \uC74C\uC545\uC774 \uAC00\uB4DD \uC6B8\uB824 \uD37C\uC84C\uC5B4\uC694! \uACA8\uC6B8\uB098\uBB34\uC640 \uCD08\uB85D\uC0C9 \uACF5\uC6D0 \uBCA4\uCE58, \uB530\uB73B\uD55C \uBD88\uBE5B\uC758 \uAC00\uB85C\uB4F1 \uC0AC\uC774\uC5D0 2\uCE35\uC9DC\uB9AC \uC57C\uC678 \uACF5\uC5F0\uC7A5\uC774 \uC790\uB9AC \uC7A1\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uAF2D\uB300\uAE30\uC5D0\uB294 \uC791\uC740 \uD669\uB3D9 \uCF54\uB137\uC774 \uC7A5\uC2DD\uB418\uC5B4 \uC788\uC5C8\uC5B4\uC694."
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/app/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCE74\uB77C\uCE74\uC2A4\uC5D0\uC11C \xA1Feliz Navidad! \uC138\uB85C \uC5D8 \uC544\uBE4C\uB77C \uC544\uB798, \uC54C\uD0C0\uBBF8\uB77C \uAD11\uC7A5\uC758 \uBD88\uBE5B \uC0B0\uCC45\uB85C\uB294 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uB864\uB7EC\uC2A4\uCF00\uC774\uD2B8\uB97C \uD0C8 \uC900\uBE44\uAC00 \uB05D\uB0AC\uC5B4\uC694\u2014\uC21C\uB85D\uB4E4\uB3C4 \uBCA4\uCE58 \uC606\uC5D0 \uB193\uC778 \uC2A4\uCF00\uC774\uD2B8\uB97C \uC2E0\uC5B4 \uBCFC \uBED4\uD588\uB2F5\uB2C8\uB2E4!"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/app/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC544\uB9C8\uC874 \uD55C\uAC00\uC6B4\uB370 \uC790\uB9AC\uD55C \uB9C8\uB098\uC6B0\uC2A4\uC5D0 \uC654\uC5B4\uC694! \uCF54\uB784 \uD551\uD06C\uC0C9 \uC544\uB9C8\uC870\uB098\uC2A4 \uADF9\uC7A5\uACFC \uCD08\uB85D\uC0C9\uACFC \uD669\uAE08\uC0C9 \uD0C0\uC77C\uB85C \uC7A5\uC2DD\uB41C \uB3D4\uC774 \uBB3C\uACB0\uBB34\uB2AC \uBAA8\uC790\uC774\uD06C \uAD11\uC7A5 \uBC14\uB2E5\uACFC \uAC70\uB300\uD55C \uBE45\uD1A0\uB9AC\uC544 \uC218\uB828 \uC704\uB85C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/app/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCFE0\uC774\uC544\uBC14 \uC778\uADFC \uB9C8\uD22C\uADF8\uB85C\uC218\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uBD89\uC740 \uC0AC\uC554 \uC808\uBCBD\uC744 \uBC30\uACBD\uC73C\uB85C \uBCA0\uC6B0 \uC9C0 \uB178\uC774\uBC14 \uD3ED\uD3EC\uAC00 \uD558\uC580 \uB9AC\uBCF8\uCC98\uB7FC \uAE38\uAC8C \uC3DF\uC544\uC838 \uB0B4\uB9AC\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC21C\uB85D\uB4E4\uB3C4 \uACE0\uAC1C\uB97C \uB0B4\uBC00\uACE0 \uAD6C\uACBD\uD588\uB2F5\uB2C8\uB2E4!"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/app/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD398\uB8E8 \uC548\uB370\uC2A4\uC0B0\uB9E5\uC758 \uB192\uC740 \uACF3\uC5D0 \uC790\uB9AC\uD55C \uB9C8\uCD94\uD53D\uCD94 \uC704\uB97C \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uACE0\uB300 \uC789\uCE74\uC758 \uACC4\uB2E8\uC2DD \uC11D\uC870 \uD14C\uB77C\uC2A4\uC640 \uAC00\uD30C\uB974\uACE0 \uD478\uB978 \uC640\uC774\uB098\uD53D\uCD94 \uBD09\uC6B0\uB9AC\uAC00 \uBCC4\uBE5B \uAC00\uB4DD\uD55C \uC0B0\uC545 \uD558\uB298 \uC544\uB798 \uB9C8\uBC95\uCC98\uB7FC \uC544\uB984\uB2E4\uC6CC \uBCF4\uC600\uB2F5\uB2C8\uB2E4."
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/app/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB9AC\uB9C8 \uBBF8\uB77C\uD50C\uB85C\uB808\uC2A4\uC758 \uB192\uACE0 \uD478\uB978 \uC808\uBCBD\uC744 \uB530\uB77C \uBC14\uB2F7\uBC14\uB78C\uC774 \uBD88\uC5B4\uC654\uC5B4\uC694! \uC0AC\uB791\uC758 \uACF5\uC6D0\uC5D0 \uC788\uB294 \uC54C\uB85D\uB2EC\uB85D\uD55C \uBAA8\uC790\uC774\uD06C \uBCBD\uACFC \uD30C\uB3C4 \uC704\uB85C \uC6B0\uB69D \uC19F\uC740 \uC904\uBB34\uB2AC \uB4F1\uB300\uB97C \uC9C0\uB098 \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4."
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/app/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uACFC\uC57C\uD0AC\uC5D0 \uB530\uB73B\uD55C \uC5F0\uB9D0 \uBD84\uC704\uAE30\uAC00 \uAC00\uB4DD\uD574\uC694! \uD65C\uAE30\uCC2C \uAC15\uBCC0 \uB9D0\uB808\uCF58\uC744 \uB530\uB77C, \uC0B0\uD0C0\uC544\uB098 \uC5B8\uB355\uC744 \uC624\uB974\uB4EF \uB298\uC5B4\uC120 \uC54C\uB85D\uB2EC\uB85D\uD55C \uC9D1\uB4E4 \uBC14\uB85C \uC606\uC5D0\uC11C \uCEE4\uB2E4\uB780 \uB300\uAD00\uB78C\uCC28\uAC00 \uD658\uD558\uAC8C \uBC18\uC9DD\uC600\uB2F5\uB2C8\uB2E4!"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/app/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBCF4\uACE0\uD0C0\uC758 \uACE0\uC0B0 \uC9C0\uB300, \uC548\uB370\uC2A4\uC0B0\uB9E5 \uC704\uB97C \uB192\uC774 \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uBAAC\uC138\uB77C\uD14C \uCF00\uC774\uBE14\uCE74\uAC00 \uBD88\uC744 \uBC1D\uD78C \uC815\uC0C1\uC744 \uD5A5\uD574 \uC62C\uB77C\uAC00\uB294 \uB3D9\uC548, \uB77C \uCE78\uB378\uB77C\uB9AC\uC544\uC758 \uC54C\uB85D\uB2EC\uB85D\uD55C \uBC1C\uCF54\uB2C8\uC640 \uBC18\uC9DD\uC774\uB294 \uC54C\uB8F8\uBE0C\uB77C\uB3C4 \uC704\uB97C \uB0A0\uC544\uAC14\uC5B4\uC694."
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/app/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCF54\uCF54 \uC194\uB85C\uC5D0\uC11C \uD30C\uB098\uB9C8 \uC6B4\uD558\uB97C \uC9C0\uB098\uB294 \uBC30 \uD55C \uCC99\uC744 \uAD6C\uACBD\uD558\uACE0 \uC788\uC5B4\uC694! \uAC70\uB300\uD55C \uC218\uBB38\uC2E4\uC744 \uB530\uB77C \uBC1D\uC740 \uD669\uAE08\uBE5B \uC870\uBA85\uC774 \uB298\uC5B4\uC11C \uC788\uACE0, \uADF8 \uB4A4\uB85C\uB294 \uC218\uB85C\uB97C \uAC00\uB85C\uC9C0\uB974\uB294 \uB9E4\uB044\uB7EC\uC6B4 \uB300\uC11C\uC591\uAD50\uAC00 \uD3BC\uCCD0\uC838 \uC788\uB2F5\uB2C8\uB2E4."
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBAAC\uD14C\uACE0 \uBCA0\uC774 \uADFC\uCC98\uC5D0\uC11C \uC2E0\uB098\uB294 \uC5F4\uB300 \uD48D\uACBD\uC744 \uB9CC\uB0AC\uC5B4\uC694! \uC794\uC794\uD55C \uB2EC\uBE5B \uC544\uB798 \uBC14\uB2E4\uB85C \uACE7\uC7A5 \uC3DF\uC544\uC838 \uB0B4\uB9AC\uB294 \uB358\uC2A4\uB9AC\uBC84 \uD3ED\uD3EC\uC758 \uC11D\uD68C\uC554 \uACC4\uB2E8 \uC704\uB97C \uD719 \uD558\uACE0 \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4!"
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/app/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC0B0\uD1A0\uB3C4\uBC0D\uACE0\uC758 \uC870\uB098 \uCF5C\uB85C\uB2C8\uC54C \uC704\uB97C \uB0A0\uC544\uAC00\uACE0 \uC788\uC5B4\uC694! \uC57C\uC790\uC218 \uAD11\uC7A5 \uC704\uB85C \uC19F\uC740 \uC54C\uCE74\uC0AC\uB974 \uB370 \uCF5C\uB860\uC758 \uC624\uB798\uB41C \uC11D\uD68C\uC554 \uC544\uCE58\uB97C \uC9C0\uB098, \uC624\uC0AC\uB9C8\uAC15 \uC704\uB85C \uC870\uBA85\uC774 \uCF1C\uC9C4 \uB2E4\uB9AC\uB97C \uC9C0\uB098\uAC14\uB2F5\uB2C8\uB2E4."
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/app/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC62C\uB79C\uB3C4\uC758 \uC5D0\uC62C\uB77C \uD638\uC218 \uC704\uB85C \uC2E0\uB098\uB294 \uC6C3\uC74C\uC18C\uB9AC\uAC00 \uAC00\uB4DD\uD588\uC5B4\uC694! \uC54C\uB85D\uB2EC\uB85D\uD55C \uBD84\uC218, \uD638\uC22B\uAC00\uC758 \uAC70\uB300\uD55C \uC5F0\uB9D0 \uD2B8\uB9AC, \uC800\uCC98\uB7FC \uC791\uACE0 \uBE68\uAC04 \uBAA8\uC790\uB97C \uC4F4 \uD558\uC580 \uBC31\uC870 \uBCF4\uD2B8\uB97C \uC9C0\uB098 \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4."
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/app/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC0AC\uB78C\uB4E4\uC774 \uC560\uD2C0\uB79C\uD0C0\uB97C \uC65C '\uC232\uC18D\uC758 \uB3C4\uC2DC'\uB77C\uACE0 \uBD80\uB974\uB294\uC9C0 \uC774\uC81C \uC54C\uACA0\uAD6C\uB098! \uC6B0\uB9AC \uC21C\uB85D\uB4E4\uC774 \uB098\uBB34 \uAF2D\uB300\uAE30\uB97C \uC694\uB9AC\uC870\uB9AC \uD53C\uD558\uB294 \uC120\uC218\uB4E4\uC774\uB77C \uB2E4\uD589\uC774\uC9C0\u2014\uD53C\uB4DC\uBAAC\uD2B8 \uACF5\uC6D0 \uC704\uB97C \uD719 \uC9C0\uB098\uAC00\uB2E4\uAC00 \uB2E4\uB9AC \uC704 \uC544\uB291\uD55C \uC815\uC790\uC5D0\uC11C \uCF54\uCF54\uC544 \uD55C \uC794 \uC26C\uC5B4 \uAC08 \uBED4\uD588\uB2E8\uB2E4!"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCC30\uC2A4\uD134\uC5D0\uC11C \uB9DE\uC774\uD558\uB294 \uC628\uD654\uD55C \uB85C\uCEE8\uD2B8\uB9AC\uC758 \uC800\uB141\uC774\uB124\uC694! \uC720\uC11C \uAE4A\uC740 \uC870\uC57D\uB3CC \uAC70\uB9AC\uB97C \uB530\uB77C \uB298\uC5B4\uC120 \uB808\uC778\uBCF4\uC6B0 \uB85C\uC6B0\uC758 \uD30C\uC2A4\uD154\uD1A4 \uC870\uC9C0\uC548 \uD0C0\uC6B4\uD558\uC6B0\uC2A4\uB4E4\uC774 \uD314\uBA54\uD1A0 \uB098\uBB34\uC640 \uBE48\uD2F0\uC9C0 \uAC00\uB85C\uB4F1 \uC0AC\uC774\uB85C \uC740\uC740\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694."
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/app/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC21C\uB85D\uB4E4\uC774 \uB864\uB9AC\uC758 \uD480\uB80C \uACF5\uC6D0\uC744 \uBB34\uCC99 \uC88B\uC544\uD588\uC5B4\uC694! \uC544\uB798\uC5D0\uB294 \uC791\uC740 \uCD95\uC81C\uC6A9 \uAE30\uCC28\uAC00 \uB2EC\uB9AC\uACE0 \uC788\uC5C8\uB294\uB370, \uC21C\uB85D\uB4E4\uC774 \uD68C\uC804\uBAA9\uB9C8\uB3C4 \uD0C0 \uBCF4\uACE0 \uC2F6\uB2E4\uBA70 \uBA48\uCD94\uB824 \uD558\uC9C0 \uBB50\uC608\uC694! \uC21C\uB85D\uB4E4\uC544, \uB0B4\uB144\uC5D0 \uAF2D \uD0C0\uBCF4\uC790!"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/app/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC5B8\uB355\uC744 \uB118\uC5B4 \uC6E8\uC2A4\uD2B8\uBC84\uC9C0\uB2C8\uC544\uC8FC \uCC30\uC2A4\uD134\uC73C\uB85C \uB0A0\uC544\uC654\uC5B4\uC694! \uC8FC \uC758\uC0AC\uB2F9\uC758 \uD669\uAE08\uC0C9 \uB3D4\uC774 \uBC18\uC9DD\uBC18\uC9DD \uBE5B\uB098 \uBA40\uB9AC\uC11C\uB3C4 \uB208\uC5D0 \uB744\uC5C8\uC5B4\uC694. \uC774\uACF3\uC758 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uC591\uB9D0\uB3C4 \uBAA8\uB450 \uC120\uBB3C\uB85C \uBE75\uBE75\uD558\uAC8C \uCC44\uC6CC \uB193\uC558\uB2F5\uB2C8\uB2E4!"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB274\uD3EC\uD2B8\uB274\uC2A4\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uB77C\uC774\uC5B8\uC2A4 \uBE0C\uB9AC\uC9C0\uC758 \uB3CC\uC0AC\uC790\uB4E4 \uBAA9\uC5D0 \uCEE4\uB2E4\uB780 \uB9AC\uC2A4\uC640 \uBE68\uAC04 \uB9AC\uBCF8\uC774 \uAC78\uB824 \uC788\uC5C8\uC9C0 \uBB50\uC608\uC694. \uB355\uBD84\uC5D0 \uD55C\uCC38 \uC6C3\uC5C8\uB2F5\uB2C8\uB2E4. \uC5EC\uB7EC\uBD84\uB3C4 \uBD24\uC73C\uBA74 \uC88B\uC558\uC744 \uD150\uB370\uC694!"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/app/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC27F, \uC624\uB298 \uBC24 \uC6CC\uC2F1\uD134 D.C. \uD0C0\uC774\uB4E4 \uBCA0\uC774\uC2A8 \uC704\uB294 \uC815\uB9D0 \uACE0\uC694\uD558\uAD6C\uB098! \uBC18\uC9DD\uC774\uB294 \uBC9A\uB098\uBB34 \uC606 \uC218\uBA74\uC5D0 \uBE44\uCE5C \uBAA8\uC2B5\uC744 \uC21C\uB85D\uB4E4\uC774 \uC0B4\uC9DD \uAD6C\uACBD\uD560 \uC218 \uC788\uAC8C \uC81C\uD37C\uC2A8 \uAE30\uB150\uAD00 \uC55E\uC5D0\uC11C\uB294 \uC370\uB9E4 \uC18D\uB3C4\uB97C \uD655 \uC904\uC600\uB2E8\uB2E4."
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/app/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC5B4\uD638\uC774! \uBCFC\uD2F0\uBAA8\uC5B4\uC758 \uC774\uB108 \uD558\uBC84\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694. \uC5F0\uB9D0 \uC870\uBA85\uC73C\uB85C \uB4A4\uB36E\uC778 \uC624\uB798\uB41C \uB300\uD615 \uBC94\uC120\uACFC \uBB3C\uAC00\uC758 \uBC18\uC9DD\uC774\uB294 \uC720\uB9AC \uD53C\uB77C\uBBF8\uB4DC \uC218\uC871\uAD00 \uC606\uC744 \uB0A0\uC558\uC5B4\uC694. \uAF43\uAC8C\uB4E4\uC774 \uC798 \uC218 \uC788\uAC8C \uC370\uB9E4 \uBC29\uC6B8 \uC18C\uB9AC\uB97C \uC870\uC6A9\uD788 \uD588\uB2F5\uB2C8\uB2E4!"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/app/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC70C\uBC0D\uD134\uC758 \uD48D\uACBD\uC774 \uC815\uB9D0 \uC7A5\uAD00\uC774\uC5C8\uC5B4\uC694! \uC720\uC11C \uAE4A\uC740 \uC815\uC6D0 \uD68C\uB791\uC758 \uB300\uB9AC\uC11D \uAE30\uB465 \uC0AC\uC774\uB85C \uC5EC\uC12F \uADF8\uB8E8\uC758 \uCEE4\uB2E4\uB780 \uC5F0\uB9D0 \uD2B8\uB9AC\uAC00 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC5D8\uD504\uB4E4\uB3C4 \uC6B0\uB9AC \uC9D1 \uD604\uAD00\uC744 \uC800\uB807\uAC8C \uAFB8\uBBF8\uACE0 \uC2F6\uC5B4 \uD560 \uAC83 \uAC19\uC544\uC694!"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/app/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD5C8\uC26C\uC5D0\uC11C\uB294 \uC815\uB9D0 \uACF5\uAE30 \uC911\uC5D0 \uCD08\uCF5C\uB9BF \uD5A5\uC774 \uB290\uAEF4\uC838\uC694! \uC232\uC744 \uAC00\uB85C\uC9C0\uB974\uB294 \uC791\uC740 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uAE30\uCC28\uB3C4 \uAD6C\uACBD\uD588\uB2F5\uB2C8\uB2E4. \uC774\uCBE4 \uB418\uB2C8 \uC6B0\uC720\uC640 \uCFE0\uD0A4\uAC00 \uC815\uB9D0 \uBA39\uACE0 \uC2F6\uC5B4\uC84C\uC5B4\uC694!"
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/app/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC560\uC988\uBCA0\uB9AC \uD30C\uD06C\uC758 \uB208 \uB36E\uC778 \uC800\uC9C0 \uC1FC\uC5B4\uB97C \uB530\uB77C \uBC14\uB78C\uC744 \uAC00\uB974\uBA70 \uB0A0\uC544\uAC00\uC694! \uACE0\uD48D\uC2A4\uB7EC\uC6B4 \uB465\uADFC \uAC00\uB85C\uB4F1\uB4E4\uC774 \uB098\uBB34\uB85C \uB41C \uD574\uBCC0 \uC0B0\uCC45\uB85C\uB97C \uD658\uD558\uAC8C \uBE44\uCD94\uACE0, \uADF8 \uB108\uBA38\uB85C \uAD6C\uB9AC \uC9C0\uBD95\uC758 \uCEE8\uBCA4\uC158 \uD640 \uC544\uCF00\uC774\uB4DC\uAC00 \uB300\uC11C\uC591\uC758 \uD30C\uB3C4 \uC704\uC5D0 \uC790\uB9AC\uD558\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB274\uC695\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694! \uD56D\uAD6C\uC5D0\uC11C \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uC790\uC720\uC758 \uC5EC\uC2E0\uC0C1 \uD683\uBD88\uC744 \uD5A5\uD574 \uBAA8\uC790\uB97C \uB4E4\uC5B4 \uC778\uC0AC\uD558\uC790, \uB208\uC55E\uC758 \uB9E8\uD574\uD2BC \uC2A4\uCE74\uC774\uB77C\uC778\uC774 \uC628\uD1B5 \uBE68\uAC04\uC0C9\uACFC \uCD08\uB85D\uC0C9\uC73C\uB85C \uBB3C\uB4E4\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uB274\uC695\uC758 \uBC24\uC740 \uC815\uB9D0 \uBD84\uC8FC\uD558\uB124\uC694!"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD558\uD2B8\uD37C\uB4DC\uAC00 \uAC13 \uB0B4\uB9B0 \uB208\uC73C\uB85C \uB4A4\uB36E\uC600\uB124\uC694! \uB9C8\uD06C \uD2B8\uC6E8\uC778\uC774 \uC0B4\uB358 \uC61B\uC9D1\uC744 \uC9C0\uB098\uBA70 \uC190\uC744 \uD754\uB4E4\uC5C8\uC5B4\uC694. \uADF8\uB7F0\uB370 \uB9C8\uD06C \uD2B8\uC6E8\uC778\uC774 \uC608\uC804\uC5D0 \uC0B0\uD0C0\uC778 \uCC99 \uD3B8\uC9C0\uB97C \uC4F4 \uC801\uC774 \uC788\uB2E4\uB294 \uC0AC\uC2E4, \uC54C\uACE0 \uC788\uC5C8\uB098\uC694? \uAF64 \uADF8\uB7F4\uB4EF\uD558\uAC8C \uC37C\uB354\uB77C\uACE0\uC694!"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/app/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB85C\uB4DC\uC544\uC77C\uB79C\uB4DC\uC8FC \uB274\uD3EC\uD2B8\uC758 \uB208 \uB0B4\uB9B0 \uD074\uB9AC\uD504 \uC6CC\uD06C\uB97C \uB530\uB77C \uD30C\uB3C4\uAC00 \uCCA0\uC369\uC774\uBA70 \uBC00\uB824\uC654\uC5B4\uC694! \uBC14\uB2F7\uAC00 \uC808\uBCBD \uC704\uC5D0 \uC790\uB9AC\uD55C \uC6C5\uC7A5\uD55C \uBE0C\uB808\uC774\uCEE4\uC2A4 \uC800\uD0DD\uC740 \uC11D\uD68C\uC554 \uC544\uCE58\uB9C8\uB2E4 \uB530\uB73B\uD55C \uD669\uAE08\uBE5B \uC870\uBA85\uC744 \uBC1D\uD600 \uC544\uB984\uB2F5\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/app/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBCF4\uC2A4\uD134\uC758 \uB208 \uB0B4\uB9B0 \uBC24\uC774 \uCC38 \uD3EC\uADFC\uD558\uAD6C\uB098! \uBA87 \uB9C8\uC77C \uBC16\uC5D0\uC11C\uB3C4 \uC8FC \uC758\uC0AC\uB2F9\uC758 \uBC18\uC9DD\uC774\uB294 \uD669\uAE08 \uB3D4\uC774 \uB2E8\uBC88\uC5D0 \uB208\uC5D0 \uB744\uC5C8\uACE0, \uC55E\uB9C8\uB2F9\uC758 \uCEE4\uB2E4\uB780 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uD2B8\uB9AC\uAC00 \uBE44\uCEE8\uD790\uC5D0\uC11C \uC370\uB9E4\uB97C \uAC00\uC7A5 \uB530\uB73B\uD558\uAC8C \uBC18\uACA8 \uC8FC\uC5C8\uB2E8\uB2E4."
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/app/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uB274\uD584\uD504\uC154\uC8FC \uB9E8\uCCB4\uC2A4\uD130\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uC370\uB9E4\uB97C \uD0C0\uACE0 \uC5BC\uC5B4\uBD99\uC740 \uBA54\uB9AC\uB9E5\uAC15\uC744 \uB530\uB77C \uB0A0\uC544\uAC14\uC5B4\uC694. \uBD89\uC740 \uBCBD\uB3CC\uB85C \uC9C0\uC5B4\uC9C4 \uC544\uBAA8\uC2A4\uCF00\uADF8 \uBC00\uC57C\uB4DC, \uC870\uBA85\uC73C\uB85C \uC7A5\uC2DD\uB41C \uACA8\uC6B8\uB098\uBB34, \uCD08\uB85D\uC0C9 \uC9C0\uBD95\uC758 \uB3C4\uC2EC \uBE4C\uB529\uB4E4\uC744 \uC9C0\uB098\uCCE4\uB2F5\uB2C8\uB2E4."
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/app/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBC8C\uB9C1\uD134 \uADFC\uCC98\uC5D0\uC11C \uBC84\uBAAC\uD2B8\uC758 \uACA8\uC6B8 \uC815\uCDE8\uB97C \uB9CC\uB07D\uD558\uACE0 \uC788\uC5B4\uC694! \uBD89\uC740 \uD5DB\uAC04 \uC0C9\uC73C\uB85C \uCE60\uD55C \uACE0\uD48D\uC2A4\uB7EC\uC6B4 \uBAA9\uC870 \uC9C0\uBD95 \uB2E4\uB9AC\uAC00 \uB208 \uB36E\uC778 \uADF8\uB9B0 \uC0B0\uB9E5 \uC544\uB798 \uC5BC\uC5B4\uBD99\uC740 \uC2DC\uB0C7\uBB3C\uC744 \uAC00\uB85C\uC9C0\uB974\uBA70 \uB530\uB73B\uD55C \uB4F1\uBD88 \uBE5B\uC73C\uB85C \uBC18\uC9DD\uC600\uB2F5\uB2C8\uB2E4."
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/app/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBA54\uC778\uC8FC \uD3EC\uD2C0\uB79C\uB4DC\uC758 \uB208 \uB36E\uC778 \uC62C\uB4DC \uD3EC\uD2B8\uC5D0\uC11C \uC5B4\uD638\uC774! \uC790\uAC08\uC774 \uAE54\uB9B0 \uBD80\uB450\uC5D0\uC11C\uB294 \uC9C4\uC9DC \uB78D\uC2A4\uD130 \uD1B5\uBC1C\uC744 \uC54C\uB85D\uB2EC\uB85D\uD55C \uBD80\uD45C\uC640 \uBC18\uC9DD\uC774\uB294 \uC870\uBA85\uC73C\uB85C \uAFB8\uBA70 \uAC70\uB300\uD55C \uD640\uB9AC\uB370\uC774 \uD2B8\uB9AC\uB85C \uC313\uC544 \uC62C\uB838\uB294\uB370, \uAF2D\uB300\uAE30\uC5D0\uB294 \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uBE68\uAC04 \uB78D\uC2A4\uD130\uAC00 \uC62C\uB77C\uAC00 \uC788\uC5C8\uC5B4\uC694!"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB0B4\uB9AC\uB294 \uD018\uBCA1\uC2DC\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC62C\uB4DC \uD018\uBCA1\uC758 \uACE0\uD48D\uC2A4\uB7EC\uC6B4 \uCD08\uB85D\uBE5B \uAD6C\uB9AC \uC9C0\uBD95\uC744 \uC5B9\uC740 \uC791\uC740 \uD0D1\uB4E4\uACFC \uB354\uD504\uB9B0 \uD14C\uB77C\uC2A4\uC758 \uD654\uC0AC\uD55C \uBAA9\uC870 \uD130\uBCF4\uAC74 \uC2AC\uB77C\uC774\uB4DC\uAC00 \uC5BC\uC5B4\uBD99\uC740 \uC138\uC778\uD2B8\uB85C\uB80C\uC2A4\uAC15 \uC704\uC5D0\uC11C \uB208\uBD80\uC2DC\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/app/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBAAC\uD2B8\uB9AC\uC62C\uC5D0\uC11C \uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4! \uC7A5 \uB4DC\uB77C\uD3EC \uACF5\uC6D0\uC5D0 \uC790\uB9AC\uD55C \uBC14\uC774\uC624\uC2A4\uD53C\uC5B4\uC758 \uAC70\uB300\uD55C \uAC15\uCCA0 \uACA9\uC790 \uAD6C\uC870 \uAD6C\uCCB4\uAC00 \uC5BC\uC5B4\uBD99\uC740 \uC2A4\uCF00\uC774\uD2B8 \uC5F0\uBABB\uACFC \uC790\uD06C \uCE74\uB974\uD2F0\uC5D0 \uB2E4\uB9AC \uC606\uC5D0\uC11C \uC5D0\uBA54\uB784\uB4DC\uBE5B\uACFC \uD669\uAE08\uBE5B\uC73C\uB85C \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/app/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCE90\uB098\uB2E4\uC758 \uC218\uB3C4\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC5BC\uC5B4\uBD99\uC740 \uC624\uD0C0\uC640\uAC15 \uC704\uB85C \uD3C9\uD654\uC758 \uD0D1\uACFC \uAD6D\uD68C\uC758\uC0AC\uB2F9\uC758 \uB179\uC0C9 \uAD6C\uB9AC \uC9C0\uBD95\uC774 \uB192\uC774 \uC19F\uC544 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5B4\uC694. \uB2E4\uC74C \uBAA9\uC801\uC9C0\uB85C \uAC00\uAE30 \uC804\uC5D0 \uB530\uB048\uD55C \uACA8\uC6B8 \uAC04\uC2DD\uC73C\uB85C \uBC30\uB97C \uC880 \uCC44\uC6CC \uBCFC\uAE4C\uC694?"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/app/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB2E4\uC2DC \uBD81\uADF9\uAD8C \uAE4A\uC219\uD55C \uC774\uCE7C\uB8E8\uC774\uD2B8 \uC0C1\uACF5\uC73C\uB85C \uB3CC\uC544\uC654\uC5B4\uC694! \uB208 \uB36E\uC778 \uC0B0\uB4F1\uC131\uC774\uC5D0\uB294 \uB3CC\uC744 \uC313\uC544 \uB9CC\uB4E0 \uC774\uB205\uC288\uD06C\uAC00 \uC6B0\uB69D \uC11C\uC11C \uC9C0\uCF1C\uBCF4\uACE0 \uC788\uC5C8\uACE0, \uC54C\uB85D\uB2EC\uB85D\uD55C \uC9D1\uB4E4\uACFC \uD504\uB85C\uBE44\uC154\uB9CC\uC758 \uBC14\uB2E4 \uC5BC\uC74C \uC704\uB85C\uB294 \uCD08\uB85D\uBE5B \uC624\uB85C\uB77C\uAC00 \uB9AC\uBCF8\uCC98\uB7FC \uD3BC\uCCD0\uC838 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/app/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC628\uD0C0\uB9AC\uC624 \uD638\uC218\uC640 \uC138\uC778\uD2B8\uB85C\uB80C\uC2A4\uAC15\uC774 \uB9CC\uB098\uB294 \uD0B9\uC2A4\uD134\uC5D0 \uCD94\uC6B4 \uACA8\uC6B8\uBC24\uC774 \uCC3E\uC544\uC654\uC5B4\uC694! \uC720\uC11C \uAE4A\uC740 \uBA38\uB2C8 \uD0C0\uC6CC\uC758 \uB465\uADFC \uC11D\uD68C\uC554 \uC131\uBCBD\uC774 \uC5BC\uC5B4\uBD99\uC740 \uD638\uC22B\uAC00 \uC606 \uB208 \uB36E\uC778 \uC5B8\uB355 \uC704\uC5D0\uC11C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/app/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD1A0\uB860\uD1A0 \uC0C1\uACF5\uC740 \uC300\uC300\uD55C \uBC24\uC774\uB124\uC694! \uC628\uD0C0\uB9AC\uC624\uD638 \uBC14\uB85C \uACC1\uC5D0\uC11C \uCEE4\uB2E4\uB780 \uBC14\uB298 \uBAA8\uC591 \uD0C0\uC6CC\uC640 \uD478\uB974\uAC8C \uBE5B\uB098\uB294 \uACBD\uAE30\uC7A5 \uB3D4\uC744 \uB530\uB77C \uB0A0\uC558\uC5B4\uC694. \uD638\uC22B\uAC00\uC640 \uC5BC\uC74C \uB080 \uB9CC\uC5D0 \uB208\uC774 \uC18C\uBCF5\uC774 \uB36E\uC5EC \uC788\uC5B4\uC11C \uB531 \uC81C\uAC00 \uC88B\uC544\uD558\uB294 \uB0A0\uC528\uB78D\uB2C8\uB2E4!"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC288\uD53C\uB9AC\uC5B4\uD638\uC640 \uD734\uB7F0\uD638\uAC00 \uB9CC\uB098\uB294 \uC218\uC138\uC778\uD2B8\uB9C8\uB9AC\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uC5ED\uC0AC \uAE4A\uC740 \uBD89\uC740 \uC0AC\uC554 \uC6B4\uD558 \uAC74\uBB3C\uACFC \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uAD6D\uC81C\uB300\uAD50\uC758 \uAC15\uCCA0 \uC544\uCE58\uAC00 \uC5BC\uC5B4\uBD99\uC740 \uAC15 \uC704\uB85C \uC544\uB984\uB2F5\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/app/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB514\uD2B8\uB85C\uC774\uD2B8\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694. \uCEA0\uD37C\uC2A4 \uB9C8\uB974\uD2F0\uC6B0\uC2A4 \uACF5\uC6D0\uC758 \uC5F0\uB9D0 \uD2B8\uB9AC\uB294 \uC815\uB9D0 \uAC70\uB300\uD588\uACE0, \uC544\uC774\uC2A4\uB9C1\uD06C\uB3C4 \uC5B4\uCC0C\uB098 \uC7AC\uBBF8\uC788\uC5B4 \uBCF4\uC774\uB358\uC9C0, \uD558\uB9C8\uD130\uBA74 \uBD80\uCE20\uB97C \uC2A4\uCF00\uC774\uD2B8\uB85C \uAC08\uC544 \uC2E0\uC744 \uBED4\uD588\uB2F5\uB2C8\uB2E4. \uC790, \uC774\uC81C \uB2E4\uC2DC \uC120\uBB3C\uC744 \uBC30\uB2EC\uD558\uB7EC \uAC00\uC57C\uC8E0!"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/app/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uD558\uC774\uC624\uC8FC \uC0CC\uB354\uC2A4\uD0A4\uC5D0\uC11C \uC815\uB9D0 \uCD95\uC81C \uBD84\uC704\uAE30 \uAC00\uB4DD\uD55C \uACA8\uC6B8 \uD658\uC601\uC744 \uBC1B\uC558\uC5B4\uC694! \uC774\uB9AC\uD638 \uBD80\uB450 \uBC14\uB85C \uC606 \uB208 \uB36E\uC778 \uB3C4\uC2EC \uAD11\uC7A5\uC744 \uBC18\uC9DD\uC774\uB294 \uAC70\uB300\uD55C \uD640\uB9AC\uB370\uC774 \uD2B8\uB9AC\uC640 \uC544\uB291\uD55C \uBE68\uAC04 \uC9C0\uBD95 \uB9C8\uCF13 \uBD80\uC2A4\uB4E4\uC774 \uD658\uD558\uAC8C \uBC1D\uD788\uACE0 \uC788\uC5C8\uC5B4\uC694!"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/app/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCF5C\uB7FC\uBC84\uC2A4\uC5D0\uC11C \uBC1B\uC740 \uB208\uBD80\uC2E0 \uC5F0\uB9D0 \uD658\uC601! \uC544\uB974\uB370\uCF54 \uC591\uC2DD\uC758 \uB808\uBCA1 \uD0C0\uC6CC\uC640 \uBE0C\uB85C\uB4DC \uC2A4\uD2B8\uB9AC\uD2B8 \uB2E4\uB9AC\uC758 \uC544\uCE58\uAC00 \uC0AC\uC774\uC624\uD1A0 \uAC15 \uC704\uB85C \uBE68\uAC15\uACFC \uCD08\uB85D\uBE5B\uC744 \uBFDC\uACE0, \uB208 \uB36E\uC778 \uC0AC\uC774\uC624\uD1A0 \uB9C8\uC77C\uC744 \uB530\uB77C \uC870\uBA85\uC774 \uAC10\uAE34 \uB098\uBB34\uB4E4\uC774 \uBC18\uC9DD\uC600\uC5B4\uC694!"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB0B4\uB9B0 \uC778\uB514\uC560\uB098\uD3F4\uB9AC\uC2A4\uC5D0\uC11C \uD638\uD638\uD638! \uB3C4\uC2EC \uAE30\uB150\uBE44 \uC804\uCCB4\uB97C \uAC70\uB300\uD55C \uC804\uAD6C \uC904\uB85C \uAC10\uC2F8 \uAC70\uB300\uD55C \uD06C\uB9AC\uC2A4\uB9C8\uC2A4\uD2B8\uB9AC\uB85C \uAFB8\uBA84\uB354\uAD70\uC694\u2014\uBA40\uB9AC\uC11C\uB3C4 \uBAA8\uB274\uBA3C\uD2B8 \uC11C\uD074\uC774 \uD55C\uB208\uC5D0 \uBCF4\uC600\uC5B4\uC694!"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/app/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD638\uD638\uD638! \uC81C \uC774\uB984\uC744 \uB534 \uC778\uB514\uC560\uB098\uC8FC \uC0B0\uD0C0\uD074\uB85C\uC2A4 \uB9C8\uC744\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694! \uC21C\uB85D\uB4E4\uC740 \uB298 \uB9C8\uC744\uC758 \uB3D9\uD654 \uAC19\uC740 \uCD95\uC81C \uC131 \uC704\uB97C \uD55C \uBC14\uD034 \uB354 \uB3CC\uC790\uACE0 \uC870\uB978\uB2F5\uB2C8\uB2E4. \uC800\uB77C\uB3C4 \uADF8\uB7EC\uACE0 \uC2F6\uC744 \uD14C\uB2C8 \uB9D0\uB9B4 \uC218\uAC00 \uC5C6\uB124\uC694!"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/app/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB8E8\uC774\uBE4C\uC5D0\uC11C \uBFCC\uC6B0\uBFCC\uC6B0! \uC544\uB798\uC5D0\uC11C \uBB3C\uC0B4\uC744 \uAC00\uB974\uB294 \uBCA8 \uC624\uBE0C \uB8E8\uC774\uBE4C \uC720\uB78C\uC120\uC5D0 \uD06C\uAC8C \uC190\uC744 \uD754\uB4E4\uC5B4 \uC8FC\uC5C8\uB354\uB2C8, \uBE45 \uD3EC \uBE0C\uB9AC\uC9C0\uAC00 \uBE68\uAC15\uACFC \uCD08\uB85D \uBD88\uBE5B\uC73C\uB85C \uBC18\uC9DD\uC774\uC790 \uC21C\uB85D\uB4E4\uC774 \uB369\uC2E4\uB369\uC2E4 \uCDA4\uC744 \uCD9C \uBED4\uD588\uB2E8\uB2E4!"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/app/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB0B4\uC288\uBE4C \uC13C\uD14C\uB2C8\uC5BC \uD30C\uD06C\uC5D0 \uD3C9\uD654\uB85C\uC6B4 \uBC24\uC774 \uCC3E\uC544\uC654\uB124\uC694! \uD669\uAE08\uBE5B \uC870\uBA85\uC744 \uBC1B\uC740 \uD30C\uB974\uD14C\uB17C \uC2E0\uC804\uC758 \uACE0\uC804\uC801\uC778 \uAE30\uB465\uB4E4\uC774 \uC794\uC794\uD55C \uC640\uD0C0\uC6B0\uAC00 \uD638\uC218 \uC704\uB85C \uBE44\uCE58\uACE0, \uADF8 \uACC1\uC5D0\uB294 \uAF2C\uB9C8\uC804\uAD6C\uB85C \uC7A5\uC2DD\uB41C \uACF5\uC6D0\uC758 \uB098\uBB34\uB4E4\uC774 \uBC18\uC9DD\uC5EC\uC694."
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/app/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC138\uC778\uD2B8\uB8E8\uC774\uC2A4\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uC21C\uB85D\uB4E4\uC774 \uAC8C\uC774\uD2B8\uC6E8\uC774 \uC544\uCE58\uB97C \uD1B5\uACFC\uD574 \uB0A0\uC544\uAC00\uACE0 \uC2F6\uB2E4\uACE0 \uC878\uB77C\uC11C, \uACB0\uAD6D \uD55C \uBC14\uD034 \uBE60\uB974\uAC8C \uB3CC\uC558\uB2F5\uB2C8\uB2E4. \uAC71\uC815\uD558\uC9C0 \uB9C8\uC138\uC694, \uBAA8\uC790\uB294 \uAF2D \uBD99\uC7A1\uACE0 \uC788\uC5C8\uC73C\uB2C8\uAE4C\uC694!"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/app/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBABD\uACE0\uBA54\uB9AC\uC5D0\uC11C \uC800\uB141 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC568\uB77C\uBC30\uB9C8\uAC15\uC744 \uB530\uB77C\uAC00\uBA70 \uBC18\uC9DD\uC774\uB294 \uC678\uB95C\uC120, \uD558\uC580\uC0C9 \uC6D0\uD615 \uADF9\uC7A5, \uC720\uB2C8\uC5B8 \uC5ED\uC744 \uC9C0\uB098\uAC14\uC5B4\uC694. \uC7A0\uAE50\uC774\uB098\uB9C8 \uC218\uC5FC\uC5D0 \uC313\uC778 \uCD94\uC704\uB97C \uB179\uC77C \uC218 \uC788\uC5C8\uB2F5\uB2C8\uB2E4!"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD478\uB77C \uBE44\uB2E4! \uCF54\uC2A4\uD0C0\uB9AC\uCE74 \uC0B0\uD638\uC138\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694. \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uAD6D\uB9BD\uADF9\uC7A5 \uC55E, \uD50C\uB77C\uC790 \uB370 \uB77C \uCFE8\uD22C\uB77C\uC758 \uCCB4\uD06C\uBB34\uB2AC \uD0C0\uC77C\uACFC \uC11D\uC870 \uBD84\uC218 \uC704\uB85C \uB530\uC2A4\uD55C \uBD88\uBE5B\uC774 \uAC10\uB3CC\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/app/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uAC08\uB77C\uD30C\uACE0\uC2A4\uC758 \uD398\uB974\uB09C\uB514\uB098\uC12C\uC740 \uC544\uC8FC \uD3C9\uD654\uB86D\uB124\uC694! \uB77C \uCFF0\uBE0C\uB808 \uD654\uC0B0 \uC544\uB798 \uC6A9\uC554 \uBC14\uC704 \uC704\uC5D0\uC11C \uC790\uC774\uC5B8\uD2B8 \uAC70\uBD81\uACFC \uBC14\uB2E4 \uC774\uAD6C\uC544\uB098\uAC00 \uC26C\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uC370\uB9E4 \uC885\uC18C\uB9AC\uAC00 \uB4E4\uB9AC\uC9C0 \uC54A\uAC8C \uC544\uC8FC \uC0B4\uC0B4 \uC6C0\uC9C1\uC5EC\uC57C \uD588\uC5B4\uC694!"
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/app/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB274\uC62C\uB9AC\uC5B8\uC2A4\uC758 \uD504\uB80C\uCE58 \uCFFC\uD130\uC5D0\uC11C \uC7AC\uC988 \uC120\uC728\uC744 \uD0C0\uACE0 \uC5F0\uB9D0\uC5F0\uC2DC\uC758 \uC124\uB818\uC774 \uD758\uB7EC\uC624\uACE0 \uC788\uC5B4\uC694! \uACE0\uC0AC\uB9AC\uC640 \uAC00\uC2A4\uB4F1\uC73C\uB85C \uC7A5\uC2DD\uB41C \uC12C\uC138\uD55C \uC5F0\uCCA0 \uBC1C\uCF54\uB2C8\uAC00 \uBE48\uD2F0\uC9C0 \uC804\uCC28\uAC00 \uC9C0\uB098\uAC08 \uB54C\uB9C8\uB2E4 \uD658\uD558\uAC8C \uBE5B\uB098\uB124\uC694."
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/app/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBBF8\uC2DC\uC2DC\uD53C\uC8FC \uC7AD\uC2A8\uC758 \uB530\uB73B\uD55C 12\uC6D4 \uBC24\uC774\uB124\uC694! \uCD08\uB85D\uC0C9\uACFC \uD669\uAE08\uC0C9\uC73C\uB85C \uC7A5\uC2DD\uB41C \uC8FC \uC758\uC0AC\uB2F9 \uB3D4 \uC704\uC758 \uAE08\uBE5B \uB3C5\uC218\uB9AC\uAC00 \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uBC14\uB85C \uC606 \uB3C4\uC2EC\uC758 \uBE68\uAC04 \uC2DC\uACC4\uD0D1\uB3C4 \uC5F0\uB9D0\uC744 \uAE30\uB150\uD558\uBA70 \uBC18\uC9DD\uC774\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uC774\uACF3\uC758 \uC591\uB9D0\uB3C4 \uBAA8\uB450 \uC120\uBB3C\uB85C \uAC00\uB4DD \uCC44\uC6E0\uC5B4\uC694!"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/app/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD398\uC774\uC5E3\uBE4C\uC740 \uB3C4\uCC29\uD558\uAE30 \uD55C\uCC38 \uC804\uBD80\uD130 \uC54C\uC544\uBCFC \uC218 \uC788\uC5C8\uC5B4\uC694! \uC624\uC790\uD06C\uC758 \uD654\uB824\uD55C \uBD88\uBE5B\uC774 \uB9C8\uC744 \uAD11\uC7A5 \uC804\uCCB4\uB97C \uAC00\uB4DD \uCC44\uC6B0\uACE0 \uC788\uC5C8\uAC70\uB4E0\uC694. \uC544\uB798\uAC00 \uC5B4\uCC0C\uB098 \uD658\uD55C\uC9C0 \uC9C0\uB3C4\uB97C \uBCFC \uD544\uC694\uB3C4 \uC5C6\uC5C8\uB2F5\uB2C8\uB2E4!"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC2DC\uB354\uB798\uD53C\uC988 \uD55C\uBCF5\uD310\uC5D0 \uC12C\uC774 \uC788\uB2E4\uB2C8\uC694! \uC5BC\uC5B4\uBD99\uC740 \uAC15 \uC704\uB85C \uB193\uC778 \uB450 \uAC1C\uC758 \uB2E4\uB9AC\uB97C \uAC74\uB108 \uBA54\uC774\uC2A4\uC12C\uC73C\uB85C \uD5A5\uD588\uC5B4\uC694. \uCC28\uAC00\uC6B4 \uACF5\uAE30 \uC18D\uC5D0\uC11C \uC6B8\uB824 \uD37C\uC9C0\uB294 \uC370\uB9E4 \uC885\uC18C\uB9AC\uAC00 \uCC38 \uB4E3\uAE30 \uC88B\uC558\uB2F5\uB2C8\uB2E4."
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/app/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBD80\uB974\uB974, '\uBC14\uB78C\uC758 \uB3C4\uC2DC'\uB77C\uB294 \uBCC4\uBA85\uC774 \uAD1C\uD788 \uBD99\uC740 \uAC8C \uC544\uB2C8\uB124\uC694! \uB450 \uC190\uC73C\uB85C \uBAA8\uC790\uB97C \uAF2D \uBD99\uC7A1\uC740 \uCC44 \uC5BC\uC5B4\uBD99\uC740 \uC2DC\uCE74\uACE0\uAC15\uC758 \uB2E4\uB9AC\uB4E4 \uC704\uB97C \uB0AE\uAC8C \uC2A4\uCCD0 \uB0A0\uC558\uC5B4\uC694. \uC21C\uB85D\uB4E4\uC774 \uBC14\uB78C\uCBE4\uC740 \uB044\uB5A1\uC5C6\uC5B4\uC11C \uC815\uB9D0 \uB2E4\uD589\uC774\uC5D0\uC694!"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/app/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB0B4\uB9B0 \uBC00\uC6CC\uD0A4\uC5D0\uC11C \uD638\uD638\uD638! \uB208 \uB36E\uC778 \uB3C4\uC2EC \uC9C0\uBD95 \uC704\uB97C \uC329\uD558\uACE0 \uC9C0\uB098\uAC00\uB294 \uC21C\uAC04 \uC720\uC11C \uAE4A\uC740 \uC2DC\uCCAD\uC758 \uB192\uC740 \uC885\uD0D1\uC774 \uC6B8\uB838\uB2E8\uB2E4. \uB2E4\uD589\uD788 \uC624\uB298 \uBC24 \uC77C\uC815\uC5D0 \uB531 \uB9DE\uCDB0 \uAC00\uACE0 \uC788\uC5B4!"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/app/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB530\uB73B\uD558\uAC8C \uAF41\uAF41 \uC2F8\uB9E4\uC138\uC694. \uBBF8\uB2C8\uC560\uD3F4\uB9AC\uC2A4\uB294 \uC815\uB9D0 \uCD94\uC6CC\uC694! \uC2A4\uD1A4 \uC544\uCE58 \uBE0C\uB9AC\uC9C0\uB97C \uAC74\uB108 \uC5BC\uC5B4\uBD99\uC740 \uBBF8\uC2DC\uC2DC\uD53C\uAC15\uC744 \uC9C0\uB098\uAC14\uB2F5\uB2C8\uB2E4. \uC624\uB298 \uBC24\uC740 \uCF54\uD2B8\uB9CC\uD07C\uC774\uB098 \uC81C \uCF54\uB3C4 \uC0C8\uBE68\uAC1C\uC84C\uC5B4\uC694!"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/app/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC73C\uC73C, \uC704\uB2C8\uD399\uC740 \uC300\uC300\uD558\uB124\uC694! \uB354 \uD3EC\uD06C\uC2A4\uC758 \uC5BC\uC5B4\uBD99\uC740 \uAC15 \uC704 \uC2A4\uCF00\uC774\uD2B8 \uAE38\uC744 \uB530\uB77C \uB530\uB73B\uD55C \uBD88\uBE5B\uC758 \uB4F1\uBD88\uB4E4\uC774 \uB298\uC5B4\uC11C \uC788\uC5C8\uC5B4\uC694. \uBC14\uB85C \uC704\uB85C\uB294 \uC5D0\uC2A4\uD50C\uB7EC\uB124\uC774\uB4DC \uB9AC\uC5D8\uC758 \uB192\uACE0 \uD558\uC580 \uCCA8\uD0D1\uC774 \uC6B0\uB69D \uC19F\uC544 \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uAC00\uC7A5 \uB530\uB73B\uD55C \uC7A5\uAC11\uC744 \uCC59\uACA8 \uC624\uAE38 \uC815\uB9D0 \uC798\uD588\uC5B4\uC694!"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/app/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD30C\uACE0\uC758 \uBC24\uC740 \uC815\uB9D0 \uCDA5\uB124\uC694! \uC62C\uB4DC \uBA54\uC778\uC758 \uC791\uACE0 \uBE68\uAC04 \uD0D1\uACFC \uADF8 \uC544\uB798 \uB208 \uB36E\uC778 \uC0C1\uB85D\uC218 \uC704\uB97C \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4. \uC21C\uB85D\uB4E4\uC774 \uCD94\uC6B4 \uB0A0\uC528\uB97C \uC88B\uC544\uD574\uC11C \uB2E4\uD589\uC774\uC5D0\uC694!"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/app/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC218\uD3F4\uC2A4 \uD3ED\uD3EC \uACF5\uC6D0\uC758 \uBB3C\uC548\uAC1C \uB54C\uBB38\uC5D0 \uC218\uC5FC\uC774 \uB2E4 \uC5BC\uC5B4\uBD99\uC744 \uBED4\uD588\uC5B4\uC694! \uC5BC\uC5B4\uBD99\uC740 \uD3ED\uD3EC\uAC00 \uC624\uB798\uB41C \uC11D\uC870 \uBC29\uC557\uAC04 \uC606\uC5D0\uC11C \uCD08\uB85D\uBE5B\uACFC \uD669\uAE08\uBE5B\uC73C\uB85C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uD558\uB298\uC744 \uB0A0\uACE0 \uC788\uC5B4\uC11C \uC5BC\uB9C8\uB098 \uB2E4\uD589\uC778\uC9C0!"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/app/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB124\uBE0C\uB798\uC2A4\uCE74\uC8FC \uB9C1\uCEE8\uC5D0\uC11C \uBC30\uB2EC\uC744 \uB9C8\uCCE4\uC5B4\uC694! \uD669\uAE08\uBE5B \uC8FC \uC758\uC0AC\uB2F9 \uB3D4\uC744 \uD5A5\uD574 \uC190\uC744 \uD754\uB4E4\uC5B4 \uC778\uC0AC\uD558\uACE0, \uD5E4\uC774\uB9C8\uCF13\uC5D0 \uC8FC\uCC28\uB41C \uC624\uB798\uB41C \uC99D\uAE30 \uAE30\uAD00\uCC28\uC640 \uBE68\uAC04 \uD654\uBB3C\uCC28\uB3C4 \uB4E4\uC5EC\uB2E4\uBCF4\uC558\uB2F5\uB2C8\uB2E4. \uC628\uD1B5 \uC870\uBA85\uC73C\uB85C \uC7A5\uC2DD\uB418\uC5B4 \uC788\uC5C8\uC5B4\uC694!"
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/app/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB0B4\uB9B0 \uB85C\uB7F0\uC2A4\uC5D0\uC11C \uD638\uD638\uD638! \uC0AC\uC6B0\uC2A4 \uD30C\uD06C\uC758 \uBC18\uC9DD\uC774\uB294 \uD669\uAE08\uBE5B \uC870\uBA85 \uD130\uB110\uACFC \uC54C\uB85D\uB2EC\uB85D\uD55C \uC5F0\uB9D0 \uB098\uBB34\uB4E4 \uBC14\uB85C \uB9DE\uC740\uD3B8\uC5D0\uC11C \uB3C4\uC2EC \uC2DC\uACC4\uD0D1\uC774 \uACA8\uC6B8 \uC131\uCC98\uB7FC \uD658\uD558\uAC8C \uBE5B\uB0AC\uC5B4\uC694!"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/app/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD138\uC0AC\uC758 \uB3C4\uC2EC\uC5D0\uC11C \uC18C\uC2DD\uC744 \uC804\uD574\uC694! \uB192\uC774 \uC19F\uC740 \uC544\uB974\uB370\uCF54 \uC591\uC2DD\uC758 \uAC74\uBB3C\uB4E4\uC774 \uC624\uB298 \uBC24 \uCD08\uB85D\uC0C9\uACFC \uD669\uAE08\uC0C9\uC73C\uB85C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694. \uBC14\uB85C \uC544\uB798 \uAD11\uC7A5\uC5D0\uB294 \uCEE4\uB2E4\uB780 \uC5F0\uB9D0 \uD2B8\uB9AC\uB3C4 \uC11C \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/app/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB308\uB7EC\uC2A4\uC5D0\uC11C \uC548\uB155! \uD14D\uC0AC\uC2A4\uB294 \uC815\uB9D0 \uBAA8\uB4E0 \uAC8C \uD06C\uB354\uAD6C\uB098. \uB3C4\uC2DC \uC704\uB97C \uAC00\uB85C\uC9C0\uB974\uBA70 \uB0A0\uC544\uAC08 \uB54C, \uD669\uAE08\uBE5B \uAF2C\uB9C8\uC804\uAD6C\uB85C \uBE5B\uB098\uB294 \uB098\uBB34\uB4E4 \uBC14\uB85C \uC704\uB85C \uB9AC\uC720\uB2C8\uC5B8 \uD0C0\uC6CC\uC758 \uBE5B\uB098\uB294 \uAD6C\uCCB4\uC640 \uB124\uC628 \uC2A4\uCE74\uC774\uB77C\uC778\uC774 \uD658\uD558\uAC8C \uBC18\uC9DD\uC600\uC5B4!"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/app/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBAAC\uD14C\uB808\uC774\uC5D0\uC11C \uC804\uD558\uB294 \uD3A0\uB9AC\uC2A4 \uB098\uBE44\uB2E4\uB4DC! \uC138\uB85C \uB370 \uB77C \uC2DC\uC57C \uC0B0 \uC544\uB798, \uC0B0\uCC45\uB85C\uC758 \uB530\uC2A4\uD55C \uB4F1\uBD88\uC774 \uAD6C\uBD88\uAD6C\uBD88\uD55C \uD30C\uC138\uC624 \uC0B0\uD0C0 \uB8E8\uC2DC\uC544 \uC6B4\uD558\uB97C \uB530\uB77C \uD30C\uB974\uCF00 \uD47C\uB514\uB3C4\uB77C\uC758 \uC720\uC11C \uAE4A\uC740 \uBCBD\uB3CC \uC6A9\uAD11\uB85C\uAE4C\uC9C0 \uC774\uC5B4\uC9C0\uB124\uC694."
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/app/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uACFC\uB2EC\uB77C\uD558\uB77C\uC5D0\uC11C \uAC10\uBBF8\uB85C\uC6B4 \uB9C8\uB9AC\uC544\uCE58 \uC120\uC728\uC774 \uB4E4\uB824\uC624\uB124\uC694! \uC624\uC2A4\uD53C\uCE58\uC624 \uCE74\uBC14\uB0D0\uC2A4\uC758 \uD669\uD1A0\uC0C9 \uC544\uCE58\uC640 \uD654\uB824\uD55C \uC5F0\uCCA0 \uAD11\uC7A5 \uC815\uC790\uAC00 \uD478\uB978 \uC544\uAC00\uBCA0 \uC904 \uC0AC\uC774\uC5D0\uC11C \uB530\uC2A4\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uB2F5\uB2C8\uB2E4."
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBA55\uC2DC\uCF54\uC2DC\uD2F0\uC5D0\uC11C \uC804\uD558\uB294 \uD3A0\uB9AC\uC988 \uB098\uBE44\uB2E4\uB4DC! \uD770\uC0C9 \uB300\uB9AC\uC11D\uC758 \uD314\uB77C\uC2DC\uC624 \uB370 \uBCA8\uB77C\uC2A4 \uC544\uB974\uD14C\uC2A4\uC640 \uAE08\uC794\uD654 \uBC0F \uC5D0\uBA54\uB784\uB4DC\uBE5B \uD0C0\uC77C\uB85C \uC7A5\uC2DD\uB41C \uB3D4\uC774 \uD3EC\uC778\uC138\uD2F0\uC544, \uB4F1\uBD88\uC744 \uBC1D\uD78C \uC54C\uB77C\uBA54\uB2E4 \uC13C\uD2B8\uB7F4 \uACC1\uC5D0\uC11C \uB208\uBD80\uC2DC\uAC8C \uBE5B\uB098\uACE0 \uC788\uB2F5\uB2C8\uB2E4."
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/app/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB0A8\uD0DC\uD3C9\uC591 \uC800 \uBA40\uB9AC \uB77C\uD30C \uB204\uC774\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uBCC4\uBE5B \uC544\uB798 \uD574\uC548\uC758 \uBC1B\uCE68\uB300 \uC704\uC5D0 \uC870\uC6A9\uD788 \uC11C \uC788\uB294 \uACE0\uB300 \uBAA8\uC544\uC774 \uC11D\uC0C1 \uB2E4\uC12F \uAC1C\uC5D0 \uBAA8\uC790\uB97C \uC0B4\uC9DD \uBC97\uC5B4 \uACBD\uC758\uB97C \uD45C\uD588\uB2F5\uB2C8\uB2E4."
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD0DC\uD3C9\uC591\uACFC \uCF54\uB974\uD14C\uC2A4\uD574\uAC00 \uB9CC\uB098\uB294 \uC774\uACF3\uC5D0\uC11C, \uBD80\uC5D0\uB098\uC2A4 \uB178\uCCB4\uC2A4! \uCE74\uBCF4 \uC0B0 \uB8E8\uCE74\uC2A4\uC5D0\uC11C\uB294 \uB7EC\uBC84\uC2A4 \uBE44\uCE58\uC758 \uD669\uAE08\uBE5B \uBAA8\uB798\uC0AC\uC7A5\uC774 \uC5D8 \uC544\uB974\uCF54\uC640 \uC808\uBCBD \uC704 \uCE74\uB974\uB3C8 \uC120\uC778\uC7A5\uAE4C\uC9C0 \uC6B0\uC544\uD55C \uACE1\uC120\uC744 \uADF8\uB9AC\uBA70 \uC774\uC5B4\uC838 \uC788\uC5B4\uC694."
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/app/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC5D8\uD328\uC18C \uC704\uB97C \uD658\uD558\uAC8C \uBE44\uCD94\uB294 \uC0B0 \uC704\uC758 \uBCC4\uC744 \uBC14\uB77C\uBCF4\uACE0 \uC788\uC5B4\uC694! \uD504\uB7AD\uD074\uB9B0\uC0B0\uB9E5\uC758 \uD5D8\uC900\uD55C \uB2A5\uC120 \uC544\uB798, \uC0AC\uB9C9\uC758 \uC5B4\uB3C4\uBE44 \uBCBD\uC744 \uB530\uB77C \uB530\uC2A4\uD55C \uC885\uC774\uBD09\uD22C \uB4F1\uBD88\uC774 \uC904\uC9C0\uC5B4 \uBE5B\uB098\uACE0 \uC788\uB124\uC694."
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/app/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uB298 \uBC24 \uB85C\uC988\uC6F0 \uD558\uB298\uC744 \uB098\uB294 \uAC8C \uC6B0\uB9AC\uBFD0\uC77C\uAE4C? \uBA54\uC778 \uC2A4\uD2B8\uB9AC\uD2B8\uC758 \uCD08\uB85D\uBE5B \uC678\uACC4\uC778 \uAC00\uB85C\uB4F1\uACFC \uB124\uC628 \uD589\uC131 \uCC3D\uBB38\uC744 \uD5A5\uD574 \uBAA8\uC790\uB97C \uB4E4\uC5B4 \uC778\uC0AC\uD588\uB354\uB2C8 \uC21C\uB85D\uB4E4\uB3C4 \uC2E0\uB098\uAC8C \uC719\uD06C\uB97C \uBCF4\uB0B4\uB354\uAD6C\uB098!"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/app/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCF5C\uB85C\uB77C\uB3C4 \uC2A4\uD504\uB9C1\uC2A4\uC758 \uC0C1\uCF8C\uD55C \uBC24, \uB85C\uD0A4\uC0B0\uB9E5 \uC704\uB97C \uB0A0\uACE0 \uC788\uC5B4\uC694! \uB208 \uB36E\uC778 \uC2E0\uB4E4\uC758 \uC815\uC6D0\uC758 \uBD89\uC740 \uC0AC\uC554 \uC554\uBCBD\uB4E4\uC774 \uC7A5\uC5C4\uD55C \uD30C\uC774\uD06C\uC2A4 \uD53C\uD06C \uC55E\uC5D0\uC11C \uB530\uC2A4\uD55C \uBE5B\uC744 \uBA38\uAE08\uACE0 \uC788\uB2F5\uB2C8\uB2E4."
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/app/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB208 \uB36E\uC778 \uBCFC\uB354\uC5D0\uC11C \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uBCF4\uB0B4\uC694! \uC1FC\uD1A0\uCFFC \uACF5\uC6D0\uC5D0\uC11C \uD50C\uB7AB\uC544\uC774\uC5B8\uC2A4 \uBC14\uB85C \uC606 \uD50C\uB798\uADF8\uC2A4\uD0DC\uD504 \uC0B0\uC5D0 \uBE5B\uB098\uB294 \uAC70\uB300\uD55C \uBCC4\uC744 \uBCF4\uC558\uC5B4\uC694\u2014\uC370\uB9E4\uB97C \uC774\uB044\uB294 \uBA4B\uC9C4 \uB4F1\uB300\uC600\uB2F5\uB2C8\uB2E4!"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/app/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC640\uC774\uC624\uBC0D\uC758 \uC0C1\uCF8C\uD55C \uBC24\uACF5\uAE30\uB97C \uAC00\uB974\uBA70 \uB798\uB7EC\uBBF8 \uC0C1\uACF5\uC744 \uB192\uC774 \uB0A0\uACE0 \uC788\uC5B4\uC694! \uC720\uC11C \uAE4A\uC740 \uBCBD\uB3CC \uAE30\uCC28\uC5ED\uACFC \uBE48\uD2F0\uC9C0\uD55C \uC81C\uC124 \uC5F4\uCC28\uB97C \uB530\uB77C \uC7A5\uC2DD\uB41C \uC870\uBA85\uC774 \uC5F0\uB9D0 \uBD84\uC704\uAE30\uB97C \uB354\uD574\uC92C\uB2F5\uB2C8\uB2E4. \uD3C9\uC6D0 \uC704\uB85C\uB294 \uB208 \uB36E\uC778 \uBCA0\uB2E4\uC6B0\uC6B0\uC758 \uD654\uAC15\uC554 \uBC14\uC704\uAC00 \uC6B0\uB69D \uC19F\uC544 \uC788\uC5C8\uC5B4\uC694."
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/app/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uCE98\uAC70\uB9AC\uC758 \uB9D1\uACE0 \uCC28\uAC00\uC6B4 \uACA8\uC6B8\uBC24\uC774\uC5D0\uC694! \uBCF4\uAC15\uC744 \uB530\uB77C \uACE1\uC120\uD615\uC758 \uBD89\uC740\uC0C9 \uD3C9\uD654\uC758 \uB2E4\uB9AC\uB97C \uC9C0\uB098\uAC14\uC5B4\uC694. \uD658\uD558\uAC8C \uBE5B\uB098\uB294 \uB3C4\uC2EC\uC758 \uC2A4\uCE74\uC774\uB77C\uC778\uC774 \uB208 \uB36E\uC778 \uAC15\uB451\uC744 \uBC1D\uD600 \uC8FC\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/app/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uB298 \uBC24 \uC5D0\uB4DC\uBA3C\uD134\uC758 \uAC15 \uACC4\uACE1\uC5D0\uB294 \uB208\uC774 \uC18C\uBCF5\uC774 \uC313\uC600\uC5B4\uC694! \uB3C4\uC2EC\uC758 \uB192\uC740 \uBE4C\uB529\uB4E4\uC744 \uBC30\uACBD\uC73C\uB85C \uD669\uAE08\uC0C9, \uCD08\uB85D\uC0C9, \uBE68\uAC04\uC0C9\uC73C\uB85C \uBE5B\uB098\uB294 \uBB34\uD0C0\uD2B8 \uC2DD\uBB3C\uC6D0\uC758 \uC720\uB9AC \uD53C\uB77C\uBBF8\uB4DC \uB124 \uAC1C\uB97C \uC9C0\uB098 \uC3DC\uC0B4\uAC19\uC774 \uB0A0\uC544\uAC14\uB2F5\uB2C8\uB2E4."
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/app/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB2E4\uB9AC\uC758 \uB3C4\uC2DC, \uC0C8\uC2A4\uCEE4\uD230\uC5D0\uC11C \uAF41\uAF41 \uC5B8 \uACA8\uC6B8 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uCD08\uB85D\uBE5B \uAD6C\uB9AC \uCCA8\uD0D1\uC774 \uC19F\uC544 \uC788\uB294 \uC131 \uBAA8\uC591\uC758 \uAC15\uBCC0 \uD638\uD154\uC744 \uD55C \uBC14\uD034 \uB3CC\uACE0, \uAF41\uAF41 \uC5BC\uC5B4\uBD99\uC740 \uAC15 \uC704\uB85C \uB193\uC778 \uC544\uCE58\uD615 \uBE0C\uB85C\uB4DC\uC6E8\uC774 \uB2E4\uB9AC\uB97C \uAC74\uB11C\uB2F5\uB2C8\uB2E4."
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/app/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBD81\uCABD\uC73C\uB85C \uBA40\uB9AC \uB5A8\uC5B4\uC9C4 \uADF8\uB808\uC774\uD2B8\uBCA0\uC5B4\uD638\uC758 \uC5D0\uCF54 \uBCA0\uC774\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694! \uB208 \uB36E\uC778 \uAC70\uCE5C \uC808\uBCBD\uACFC \uAC00\uBB38\uBE44\uB098\uBB34\uAC00 \uC6B8\uCC3D\uD55C \uC12C\uB4E4, \uB05D\uC5C6\uC774 \uD3BC\uCCD0\uC9C4 \uD478\uB978 \uD638\uC218\uC758 \uC5BC\uC74C\uC774 \uBC1C\uC544\uB798\uB85C \uC7A5\uAD00\uC744 \uC774\uB8E8\uACE0, \uBA38\uB9AC \uC704\uB85C\uB294 \uC624\uB85C\uB77C\uAC00 \uC544\uB984\uB2F5\uAC8C \uC77C\uB801\uC774\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/app/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uACE0\uC694\uD55C \uC720\uCF58\uC758 \uBC24, \uC5ED\uC0AC\uC801\uC778 \uD3EC\uD2F0 \uB9C8\uC77C \uC704\uB97C \uC9C0\uB098\uACE0 \uC788\uC5B4\uC694! \uBCC4\uBE5B \uC544\uB798 \uC5BC\uC5B4\uBD99\uC740 \uD3EC\uD2F0\uB9C8\uC77C\uAC15\uACFC \uC720\uCF58\uAC15\uC774 \uB9CC\uB098\uB294 \uACF3\uC5D0\uC11C, \uB208 \uB36E\uC778 \uD074\uB860\uB2E4\uC774\uD06C \uD1B5\uB098\uBB34 \uAC74\uBB3C\uB4E4 \uC0AC\uC774\uB97C \uC9C0\uB098\uAC14\uC5B4\uC694."
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/app/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBBF8\uC904\uB77C\uC5D0\uC11C\uB294 \uC21C\uB85D\uB4E4\uC774 \uC370\uB9E4\uB97C \uC138\uC6B8 \uBED4\uD588\uC5B4\uC694! \uD074\uB77C\uD06C \uD3EC\uD06C \uAC15\uBCC0\uC5D0\uC11C \uBC18\uC9DD\uC774\uB294 \uD68C\uC804\uBAA9\uB9C8\uB97C \uBC1C\uACAC\uD558\uACE0\uB294 \uD55C \uBC88 \uD0C0\uBCF4\uACE0 \uC2F6\uC5B4 \uD588\uAC70\uB4E0\uC694. \uB300\uC2E0 \uB2F9\uADFC\uC744 \uB354 \uC8FC\uACA0\uB2E4\uACE0 \uC57D\uC18D\uD588\uB2F5\uB2C8\uB2E4."
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/app/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uB298 \uBC24\uC740 \uBCF4\uC774\uC2DC\uC5D0 \uB4E4\uB800\uC5B4\uC694! 1925\uB144\uC5D0 \uC9C0\uC5B4\uC9C4 \uC624\uB798\uB41C \uAE30\uCC28\uC5ED\uC774 \uD50C\uB7AB \uAC00\uB4E0\uC758 \uC5BC\uC5B4\uBD99\uC740 \uC5F0\uBABB \uC704\uB85C \uBA4B\uC9C4 \uBAA8\uC2B5\uC744 \uB4DC\uB7EC\uB0B4\uACE0 \uC788\uC5C8\uC5B4\uC694. \uB4A4\uD3B8\uC73C\uB85C\uB294 \uB208 \uB36E\uC778 \uC5B8\uB355\uB3C4 \uBCF4\uC600\uB2F5\uB2C8\uB2E4. \uC774\uACF3\uC758 \uAD74\uB69D\uC5D0\uB3C4 \uC120\uBB3C\uC744 \uBE60\uC9D0\uC5C6\uC774 \uBC30\uB2EC\uD588\uC5B4\uC694!"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/app/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB124\uBC14\uB2E4\uC8FC \uC5D8\uCF54\uC5D0\uC11C \uC548\uBD80\uB97C \uC804\uD574\uC694! \uB208 \uB36E\uC778 \uB8E8\uBE44 \uC0B0\uB9E5 \uC544\uB798\uB85C \uD3BC\uCCD0\uC9C4 \uBC24\uD558\uB298\uC5D0\uB294 \uBCC4\uB4E4\uC774 \uC3DF\uC544\uC9C8 \uB4EF \uAC00\uB4DD\uD588\uB2F5\uB2C8\uB2E4. \uC6C5\uC7A5\uD55C \uC11D\uC870 \uBC95\uC6D0\uACFC \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uC0C1\uB85D\uC218\uAC00 \uACA8\uC6B8\uBC24\uC744 \uC544\uB984\uB2F5\uAC8C \uC218\uB193\uACE0 \uC788\uC5C8\uC5B4\uC694!"
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC194\uD2B8\uB808\uC774\uD06C\uC2DC\uD2F0\uC758 \uC5EC\uB7EC \uC0B0\uC5D0 \uC0C8\uD558\uC580 \uB208\uC774 \uC18C\uBCF5\uC774 \uC313\uC600\uC5B4\uC694! \uC2A4\uD0A4 \uC2AC\uB85C\uD504\uC640 \uD55C\uC801\uD55C \uB9AC\uD504\uD2B8 \uC704\uB97C \uB0A0\uC544\uAC14\uC5B4\uC694. \uC21C\uB85D\uB4E4\uC740 \uD558\uB9C8\uD130\uBA74 \uBC1C\uAD7D\uC744 \uC2A4\uD0A4\uB85C \uBC14\uAFB8\uACE0 \uC2F6\uB2E4\uACE0 \uD560 \uBED4\uD588\uC5B4\uC694!"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/app/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD53C\uB2C9\uC2A4\uC5D0\uC11C \uBCF4\uB0B4\uB294 \uB530\uB73B\uD55C \uC0AC\uB9C9 \uC778\uC0AC! \uC57C\uC790\uC218 \uC544\uB798 \uBC18\uC9DD\uC774\uB294 \uD558\uC580 \uD68C\uC804\uCD08 \uCC9C \uAC1C\uB97C \uC313\uC544 \uAC70\uB300\uD55C \uD640\uB9AC\uB370\uC774 \uD2B8\uB9AC\uB97C \uB9CC\uB4E4\uB2E4\uB2C8 \uC5ED\uC2DC \uC560\uB9AC\uC870\uB098\uC608\uC694\u2014\uC21C\uB85D\uB4E4\uB3C4 \uC6C3\uC74C\uC744 \uBA48\uCD94\uC9C0 \uBABB\uD588\uB2F5\uB2C8\uB2E4!"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/app/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD22C\uC190\uC758 \uC18C\uB178\uB77C \uC0AC\uB9C9 \uC704\uC5D0\uC11C \uBCC4\uC744 \uAC10\uC0C1\uD558\uB294 \uC911\uC774\uC5D0\uC694! \uB2A5\uC120 \uC704\uC5D0\uC11C \uD558\uC597\uAC8C \uBE5B\uB098\uB294 \uB9DD\uC6D0\uACBD \uB3D4 \uC544\uB798, \uBC14\uC704 \uACBD\uC0AC\uBA74\uC5D0\uB294 \uC5EC\uB7EC \uAC08\uB798\uB85C \uD314\uC774 \uBED7\uC740 \uAC70\uB300\uD55C \uC0AC\uAD6C\uC544\uB85C \uC120\uC778\uC7A5\uB4E4\uC774 \uC6B0\uB69D \uC11C \uC788\uB2F5\uB2C8\uB2E4."
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC0CC\uB514\uC5D0\uC774\uACE0\uC5D0\uC11C\uB294 \uBC29\uD55C \uBD80\uCE20\uAC00 \uD544\uC694\uD558\uC9C0 \uC54A\uACA0\uC5B4\uC694! \uBC1C\uBCF4\uC544 \uACF5\uC6D0 \uC0C1\uACF5\uC744 \uB0A0\uC544\uAC00\uBA70 \uBAA9\uB3C4\uB9AC\uB3C4 \uB290\uC2A8\uD558\uAC8C \uD480\uC5C8\uB2F5\uB2C8\uB2E4. \uC2DD\uBB3C\uC6D0\uC744 \uC7A5\uC2DD\uD558\uB294 \uBE68\uAC04\uC0C9, \uCD08\uB85D\uC0C9, \uD669\uAE08\uC0C9 \uC870\uBA85\uC774 \uBC31\uD569 \uC5F0\uBABB\uC5D0 \uADF8\uB300\uB85C \uBE44\uCCD0 \uBC18\uC9DD\uC774\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/app/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB85C\uC2A4\uC564\uC824\uB808\uC2A4\uC5D0\uC11C \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uC57C\uC790\uC218\uAC00 \uC6B0\uAC70\uC9C4 \uC5B8\uB355 \uC704, \uCD08\uB85D\uC0C9 \uB3D4\uC774 \uB2EC\uB9B0 \uCEE4\uB2E4\uB780 \uCC9C\uBB38\uB300\uB97C \uD5A5\uD574 \uC190\uC744 \uD754\uB4E4\uC5C8\uC5B4\uC694. \uB9DD\uC6D0\uACBD\uC73C\uB85C \uC370\uB9E4\uB97C \uBCF8 \uC0AC\uB78C\uC774 \uC5C6\uAE30\uB97C \uBC14\uB784 \uBFD0\uC774\uC5D0\uC694. \uC800 \uC544\uB798\uB85C \uB3C4\uC2DC\uC758 \uBD88\uBE5B\uC774 \uB05D\uC5C6\uC774 \uD3BC\uCCD0\uC838 \uC788\uB124\uC694."
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/app/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB77C\uC2A4\uBCA0\uC774\uAC70\uC2A4\uC758 \uB208\uBD80\uC2E0 \uD658\uC601! \uC0AC\uB9C9\uC758 \uBCC4\uBE5B\uACFC \uBC18\uC9DD\uC774\uB294 \uC57C\uC790\uC218 \uC544\uB798 \uBE48\uD2F0\uC9C0 \uB124\uC628\uC0AC\uC778\uC774 \uD654\uB824\uD558\uAC8C \uBE5B\uB098\uC11C \uC21C\uB85D\uB4E4\uAE4C\uC9C0 \uC5BC\uB978 \uC0AC\uC9C4\uC744 \uCC0D\uACE0 \uC2F6\uC5B4 \uD588\uC5B4\uC694!"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/app/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC694\uC138\uBBF8\uD2F0 \uACC4\uACE1\uC758 \uD48D\uACBD\uC774 \uC815\uB9D0 \uC228 \uB9C9\uD790 \uC815\uB3C4\uB85C \uC544\uB984\uB2F5\uB124\uC694! \uB2EC\uBE5B\uC744 \uBC1B\uC740 \uC5D8\uCE90\uD53C\uD0C4\uACFC \uB208 \uB36E\uC778 \uD558\uD504 \uB3D4, \uC740\uBE5B \uBE0C\uB77C\uC774\uB4E4\uBCA0\uC77C \uD3ED\uD3EC\uAC00 \uD658\uD558\uAC8C \uBD88\uC744 \uBC1D\uD78C \uC0B0\uC7A5\uACFC \uBA38\uC138\uB4DC\uAC15 \uC704\uB85C \uC6C5\uC7A5\uD558\uAC8C \uC19F\uC544 \uC788\uC5B4\uC694."
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/app/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uB298 \uBC24 \uC0CC\uD504\uB780\uC2DC\uC2A4\uCF54\uC5D4 \uC548\uAC1C\uAC00 \uC804\uD600 \uC5C6\uB124, \uC6B4\uC774 \uC88B\uAD6C\uB098! \uC21C\uB85D\uB4E4\uC774 \uAE08\uBB38\uAD50 \uBC14\uB85C \uC704\uB97C \uC2E0\uB098\uAC8C \uC2A4\uCCD0 \uB0A0\uC558\uACE0, \uC54C\uCE74\uD2B8\uB77C\uC988\uC758 \uD658\uD55C \uB4F1\uB300\uAC00 \uCF54\uC774\uD2B8 \uD0C0\uC6CC\uB85C \uAC00\uB294 \uBA4B\uC9C4 \uAE38\uC7A1\uC774\uAC00 \uB418\uC5B4 \uC8FC\uC5C8\uB2E8\uB2E4!"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/app/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB808\uB529\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uB9D0 \uC778\uC0AC \uC804\uD55C\uB2E4! \uB208 \uB36E\uC778 \uC0E4\uC2A4\uD0C0\uC0B0 \uC544\uB798 \uAC15\uAC00\uC758 \uBC18\uC9DD\uC774\uB294 \uC870\uBA85 \uC0AC\uC774\uB85C \uAF2C\uB9C8 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uAE30\uCC28\uAC00 \uB2EC\uB9AC\uB294 \uAC78 \uBCF4\uB290\uB77C \uC21C\uB85D\uB4E4\uC774 \uD558\uB298\uC5D0\uC11C \uBA48\uCD9C \uBED4\uD588\uC9C0 \uBB50\uB2C8!"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/app/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uB9AC\uAC74\uC8FC \uC720\uC9C4 \uC0C1\uACF5\uC744 \uC81C\uC2DC\uAC04\uC5D0 \uB9DE\uCDB0 \uD1B5\uACFC\uD558\uACE0 \uC788\uC5B4\uC694! \uBE44\uC5D0 \uC816\uC5B4 \uB9E4\uB048\uD55C \uC120\uB85C\uB97C \uB530\uB77C \uBD89\uC740 \uBCBD\uB3CC\uC758 \uC624\uB798\uB41C \uAE30\uCC28\uC5ED\uC774 \uC740\uC740\uD558\uAC8C \uBE5B\uB098\uACE0, \uBB38\uB9C8\uB2E4 \uAC78\uB9B0 \uB9AC\uC2A4\uC640 \uAD11\uC7A5\uC5D0\uC11C \uBC18\uC9DD\uC774\uB294 \uC804\uB098\uBB34\uAC00 \uC6B0\uB9AC\uB97C \uBC18\uACA8\uC8FC\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/app/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC624\uB9AC\uAC74\uC8FC \uD3EC\uD2C0\uB79C\uB4DC\uC5D0\uC11C \uD589\uBCF5\uD55C \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uD0A4 \uD070 \uC804\uB098\uBB34 \uC544\uB798 \uBE44\uC5D0 \uC816\uC740 \uD53C\uCF55 \uB808\uC778\uC758 \uB3D9\uD654 \uAC19\uC740 \uD29C\uB354 \uC591\uC2DD \uC9D1\uB4E4\uC774 \uD658\uD558\uAC8C \uBE5B\uB098 \uB9C8\uCE58 \uC0AC\uD0D5 \uC9C0\uD321\uC774 \uD65C\uC8FC\uB85C\uB97C \uB098\uB294 \uAE30\uBD84\uC774\uC5C8\uC5B4\uC694!"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/app/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD0C0\uCF54\uB9C8 \uC704\uB97C \uB0A0\uB2E4\uAC00 \uC370\uB9E4 \uC18D\uB3C4\uB97C \uC904\uC600\uB2F5\uB2C8\uB2E4! \uD3EC\uC2A4 \uC218\uB85C \uC704\uC5D0\uC11C \uBC14\uB77C\uBCF4\uB2C8 \uBA38\uB808\uC774 \uBAA8\uAC74 \uB2E4\uB9AC\uAC00 \uC800 \uBA40\uB9AC \uB808\uC774\uB2C8\uC5B4\uC0B0\uC744 \uC561\uC790\uCC98\uB7FC \uB458\uB7EC\uC2F8\uACE0 \uC788\uC5C8\uC5B4\uC694. \uC815\uB9D0 \uBA4B\uC9C4 \uC804\uB9DD\uC774\uC5C8\uC8E0!"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/app/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC7A0\uB4E4\uC9C0 \uC54A\uACE0 \uBC18\uC9DD\uC774\uB294 \uC2DC\uC560\uD2C0\uC774\uC5D0\uC694! \uBE44\uD589\uC811\uC2DC \uBAA8\uC591 \uAF2D\uB300\uAE30\uAC00 \uBE5B\uB098\uB294 \uD0C0\uC6CC\uC640 \uC6B0\uC544\uD55C \uD558\uC580 \uC544\uCE58, \uADF8\uB9AC\uACE0 \uCD08\uB85D\uC0C9\uACFC \uD558\uC580\uC0C9 \uD398\uB9AC\uC120\uC774 \uC5D8\uB9AC\uC5C7\uB9CC \uB108\uBA38\uB85C \uD658\uD558\uAC8C \uBE5B\uB098\uACE0 \uC788\uC5C8\uC5B4\uC694."
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/app/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uBC34\uCFE0\uBC84 \uD574\uC548\uC5D0\uC11C \uC990\uAC70\uC6B4 \uC5F0\uB9D0 \uC778\uC0AC\uB97C \uC804\uD574\uC694! \uBC84\uB77C\uB4DC \uB9CC \uAC74\uB108\uD3B8 \uB208 \uB36E\uC778 \uC0B0\uBD09\uC6B0\uB9AC \uC544\uB798 \uD574\uC548\uAC00\uC758 \uB3DB \uB2E4\uC12F \uAC1C\uAC00 \uBE68\uAC04\uC0C9, \uCD08\uB85D\uC0C9 \uC870\uBA85\uC744 \uBE5B\uB0B4\uBA70 \uC5F0\uB9D0 \uBD84\uC704\uAE30\uB97C \uB354\uD558\uACE0 \uC788\uC5C8\uC5B4\uC694. \uB108\uBB34 \uC544\uB984\uB2E4\uC6CC\uC11C \uAC10\uD0C4\uD588\uB2F5\uB2C8\uB2E4!"
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/app/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD504\uB9B0\uC2A4 \uC870\uC9C0\uC758 \uB124\uCC28\uCF54\uAC15\uACFC \uD504\uB808\uC774\uC800\uAC15\uC774 \uB9CC\uB098\uB294 \uACF3\uC744 \uC9C0\uB098\uACE0 \uC788\uC5B4\uC694! \uB208 \uB36E\uC778 \uAC00\uBB38\uBE44\uB098\uBB34 \uC704\uB85C \uCD08\uB85D\uBE5B \uC624\uB85C\uB77C\uAC00 \uC77C\uB801\uC774\uB294 \uAC00\uC6B4\uB370, \uC870\uBA85\uC744 \uBC1D\uD78C \uD3EC\uD2B8 \uC870\uC9C0 \uCCA0\uAD50\uB97C \uAC74\uB11C\uC5B4\uC694."
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/app/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uD574\uC548\uC744 \uB530\uB77C \uC54C\uB798\uC2A4\uCE74 \uC2EF\uCE74\uAE4C\uC9C0 \uC62C\uB77C\uC654\uC5B4\uC694! \uD56D\uAD6C\uC5D0 \uAC00\uB4DD \uB4E4\uC5B4\uCC2C \uBD88 \uBC1D\uD78C \uC5B4\uC120\uB4E4\uC744 \uD5A5\uD574 \uC190\uC744 \uD754\uB4E4\uC5C8\uC5B4\uC694. \uADF8 \uB4A4\uB85C\uB294 \uD0A4 \uD070 \uC2DC\uD2B8\uCE74 \uAC00\uBB38\uBE44\uB098\uBB34 \uC0AC\uC774\uB85C \uB208 \uB36E\uC778 \uC4F0\uB9AC \uC2DC\uC2A4\uD130\uC988 \uBD09\uC6B0\uB9AC\uAC00 \uBCF4\uC600\uC5B4\uC694."
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/app/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC575\uCEE4\uB9AC\uC9C0\uC758 \uC5BC\uC5B4\uBD99\uC740 \uCFE1 \uB9CC \uC704\uB85C \uBD88\uAF43\uB180\uC774\uAC00 \uD3BC\uCCD0\uC84C\uC5B4\uC694! \uB3C4\uC2EC \uC704\uC5D0\uC11C \uD658\uD558\uAC8C \uD130\uC9C0\uB294 \uBD88\uAF43\uC744 \uD53C\uD574 \uC370\uB9E4\uB97C \uBAB0\uBA70, \uB208 \uB36E\uC778 \uCD94\uAC1C\uCE58 \uC0B0\uB9E5 \uC704\uB85C \uBE5B\uB098\uB294 \uCEE4\uB2E4\uB780 \uBCC4\uC5D0\uB3C4 \uC190\uC744 \uD754\uB4E4\uC5B4 \uC778\uC0AC\uD588\uB2F5\uB2C8\uB2E4!"
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/app/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC54C\uB798\uC2A4\uCE74 \uB9E5\uADF8\uB798\uC2A4\uC5D0\uC11C \uCE5C\uAD6C\uAC00 \uC0DD\uACBC\uC5B4\uC694! \uC5BC\uC5B4\uBD99\uC740 \uCFE0\uC2A4\uCF54\uD044\uAC15 \uC704, \uD1B5\uB098\uBB34 \uC624\uB450\uB9C9 \uBC14\uB85C \uC606\uC5D0 \uC2A4\uD0A4\uAC00 \uB2EC\uB9B0 \uC791\uC740 \uBE68\uAC04\uC0C9 \uBD80\uC2DC \uBE44\uD589\uAE30\uAC00 \uBA48\uCDB0 \uC11C \uC788\uC5C8\uB2F5\uB2C8\uB2E4. \uACA8\uC6B8 \uD558\uB298\uC744 \uB098\uB294 \uB3D9\uB8CC\uB97C \uB610 \uB9CC\uB098\uB2E4\uB2C8 \uC815\uB9D0 \uBC18\uAC11\uB124\uC694!"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/app/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC774\uB7B4, \uC21C\uB85D\uB4E4\uC544 \uB2EC\uB824! \uBC29\uAE08 \uC54C\uB798\uC2A4\uCE74\uC8FC \uB188\uC758 \uBA85\uBB3C\uC778 \uAC00\uBB38\uBE44\uB098\uBB34 \uACB0\uC2B9\uC120 \uC544\uCE58 \uC704\uB97C \uB0A0\uC544\uAC14\uC5B4\uC694. \uBA38\uB9AC \uC704\uB85C\uB294 \uCD08\uB85D\uBE5B \uC624\uB85C\uB77C\uAC00 \uB118\uC2E4\uAC70\uB9AC\uACE0, \uBC14\uB2E4 \uC704\uC5D0\uB294 \uC720\uBE59\uC774 \uC720\uC720\uD788 \uB5A0\uB2E4\uB2C8\uACE0 \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/app/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC54C\uB85C\uD558! \uCE74\uC6B0\uC544\uC774\uC12C\uC758 \uB9AC\uD6C4\uC5D0\uC5D0\uC11C \uC778\uC0AC\uB4DC\uB824\uC694. \uC57C\uC790\uC218\uB85C \uB458\uB7EC\uC2F8\uC778 \uC815\uAE00 \uC5F0\uBABB\uC73C\uB85C \uC3DF\uC544\uC9C0\uB294 \uC640\uC77C\uB8E8\uC544 \uC30D\uB465\uC774 \uD3ED\uD3EC\uB97C \uBCF4\uB824\uACE0 \uC21C\uB85D\uB4E4\uC774 \uC18D\uB3C4\uB97C \uD655 \uC904\uC600\uB2F5\uB2C8\uB2E4. \uC774 \uC5EC\uC815\uC774 \uB05D\uB098\uBA74 \uD574\uBCC0\uC5D0\uC11C \uC7A0\uAE50 \uB0AE\uC7A0\uC744 \uC790\uC57C\uACA0\uC5B4\uC694!"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/app/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC54C\uB85C\uD558! \uC5EC\uAE30\uB294 \uC640\uC774\uD30C\uD6C4\uC608\uC694. \uC54C\uB798\uC2A4\uCE74\uC5D0 \uC788\uB2E4\uAC00 \uC624\uC544\uD6C4\uC5D0 \uC624\uB2C8 \uB530\uB73B\uD55C \uBC14\uB78C\uC774 \uC815\uB9D0 \uC88B\uB124\uC694. \uD558\uC640\uC774 \uD50C\uB79C\uD14C\uC774\uC158 \uBE4C\uB9AC\uC9C0\uC5D0\uC11C\uB294 \uC5F0\uB9D0\uC5F0\uC2DC \uC870\uBA85\uC774 \uBD89\uC740\uC0C9 \uD640, \uC624\uB798\uB41C \uC624\uB450\uB9C9, \uC57C\uC790\uC218\uB97C \uB530\uB77C \uB298\uC5B4\uC11C \uC788\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/app/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC54C\uB85C\uD558! \uC5EC\uAE30\uB294 \uBAB0\uB85C\uCE74\uC774\uC12C\uC774\uC5D0\uC694. \uD478\uB978 \uD574\uC548 \uC808\uBCBD\uC744 \uC2A4\uCCD0 \uB0A0\uC544\uC624\uB97C \uB54C, \uCE7C\uB77C\uC6B0\uD30C\uD30C \uBC18\uB3C4\uC758 \uD558\uC597\uACE0 \uB192\uC740 \uB4F1\uB300\uB97C \uD5A5\uD574 \uC6B0\uB9AC\uB3C4 \uBC18\uAC11\uAC8C \uC190\uC744 \uD754\uB4E4\uC5C8\uB2F5\uB2C8\uB2E4."
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/app/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uB9C8\uC6B0\uC774\uC5D0\uC11C \uC815\uB9D0 \uBA4B\uC9C4 \uAD11\uACBD\uC744 \uBD24\uC5B4\uC694! \uC370\uB9E4 \uC544\uB798\uB85C \uD639\uB4F1\uACE0\uB798\uAC00 \uB9CC\uC5D0\uC11C \uBB3C \uC704\uB85C \uD798\uCC28\uAC8C \uB6F0\uC5B4\uC62C\uB790\uB2F5\uB2C8\uB2E4! \uD574\uC548\uC5D0\uB294 \uC870\uBA85\uC774 \uBC18\uC9DD\uC774\uB294 \uC57C\uC790\uC218\uC640 \uC5F0\uB9D0 \uD2B8\uB9AC\uAC00 \uC6E8\uC2A4\uD2B8 \uB9C8\uC6B0\uC774 \uC0B0\uB9E5 \uC544\uB798\uB85C \uB298\uC5B4\uC11C \uC788\uC5C8\uC5B4\uC694. \uC2AC\uC2AC \uB05D\uC774 \uBCF4\uC774\uB124\uC694!"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/app/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/app/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\uC54C\uB85C\uD558! \uB9C8\uC9C0\uB9C9 \uBAA9\uC801\uC9C0\uC778 \uD790\uB85C\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694. \uC624\uB298 \uBC24\uC5D0\uB294 \uB9C8\uC6B0\uB098\uCF00\uC544\uC0B0 \uC815\uC0C1\uC5D0\uB3C4 \uB208\uC774 \uB0B4\uB838\uB124\uC694. \uBE68\uAC04 \uB2E4\uB9AC\uC640 \uC57C\uC790\uC218 \uBC14\uB85C \uB4A4\uB85C \uADF8 \uBAA8\uC2B5\uC774 \uBCF4\uC5EC\uC694. \uCC3B\uBB3C\uC744 \uC62C\uB824 \uB450\uC138\uC694. \uC774\uC81C \uC9D1\uC73C\uB85C \uB3CC\uC544\uAC00\uB2C8\uAE4C\uC694!"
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
    <h1>${"\uC0B0\uD0C0 \uCD94\uC801\uAE30"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"\uD0D0\uC0C9"}</modvil-arrow>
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
      aria-label=${"\uC804\uCCB4\uD654\uBA74"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"\uC804\uCCB4\uD654\uBA74"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"\uC0B0\uD0C0 \uCD94\uC801"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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