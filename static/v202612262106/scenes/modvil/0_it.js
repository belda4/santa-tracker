import { s as sceneApi } from '../../_8bd78be3.js';
import { L as LitElement, h as html, i as ifDefined } from '../../_cede45dd.js';
import { p as prepareAsset, s as scenesWithColor } from "../../_bc2ed2ba_it.js";
import { l as loadAnimation, b as buildSafeResize } from '../../_36ce2a0a.js';
import { l as localStorage } from '../../_43929e88.js';
import '../../_e746bcde.js';
import { j as play, k as go, b as preload, t as timeout } from '../../_7108bf0d.js';
import { l as load } from '../../_0fe9bffc.js';
import { m as mapstyles } from '../../_f66735ca.js';
import '../../_09ed9c1b.js';
import { s as scenes } from "../../_3a2cb20e_it.js";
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
const routeHourDuration = 25;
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
  const r = await fetch(url);
  const data = await r.json();
  return data['destinations'] || [];
}
function skewDestinations(destinations, year = new Date().getFullYear()) {
  if (!destinations || !destinations.length) {
    return destinations || [];
  }
  const from = +Date.UTC(year, 11, 24, 10, 0, 0);
  const to = from + routeHourDuration * 60 * 60 * 1000;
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
async function fetchRoute(url, year = new Date().getFullYear()) {
  const langUrl = resolveRouteUrl(url);
  const fallbackUrl = url.replace('|LANG|', 'en');
  const localFallbackUrl = "/santa-tracker/static/v202612262106/data/santa_it.json";
  let destinations;
  try {
    destinations = await destinationsFor(langUrl);
  } catch (e) {
    console.warn('failed to fetch route', langUrl, e);
    try {
      destinations = await destinationsFor(localFallbackUrl);
    } catch (e2) {
      console.warn('failed to fetch local fallback', localFallbackUrl, e2);
      try {
        destinations = await destinationsFor(fallbackUrl);
      } catch (e3) {
        console.warn('failed to fetch fallback', fallbackUrl, e3);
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
      const year = new Date().getFullYear();
      const countdownTo = +Date.UTC(year, 11, 24, 10, 0, 0);
      this._destinations = [{
        id: 'takeoff',
        location: northpoleLocation,
        presentsDelivered: 0,
        arrival: 0,
        departure: +countdownTo,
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
      url: "/santa-tracker/static/v202612262106/img/tracker/marker.png",
      size: new google.maps.Size(15, 18),
      scaledSize: new google.maps.Size(15, 18)
    };
    const homeIcon = {
      url: "/santa-tracker/static/v202612262106/img/tracker/northpole.png",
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
const assetPath = "/santa-tracker/static/v202612262106/scenes/modvil/img/modules/";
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
sheet$8.replaceSync(":host{display:block;width:100%}#top{height:1050px;display:flex;align-items:center;background:linear-gradient(180deg, #00C1F2 0%, #B4E5E6 17.71%, #FFF8BD 41.67%);color:#fff;flex-flow:column;z-index:10;position:relative;max-width:1920px;margin:0 auto}@media(max-width: 1024px){#top{height:720px}}#top santa-weather{position:absolute;top:0;left:0;right:0;bottom:0}#top-divider{position:relative;height:72px;background:#eee url(/santa-tracker/static/v202612262106/scenes/modvil/img/village/divider.svg) center repeat-x;background-size:auto 72px;z-index:1000000;box-shadow:0 0 0 2px rgba(0,0,0,.125);max-width:1920px;margin:0 auto}.village{overflow-x:hidden;position:absolute;top:0;left:0;right:0;bottom:0}.village>div{position:absolute;top:0;left:0;right:0;bottom:0;background:transparent center bottom no-repeat;background-size:2040px;overflow:hidden}.village .layer1{background-image:url(/santa-tracker/static/v202612262106/scenes/modvil/img/village/1.svg)}.village .layer2{background-image:url(/santa-tracker/static/v202612262106/scenes/modvil/img/village/2.svg)}.village .layer2 .elfski1{position:absolute;top:130px;left:calc(50% + 1040px);width:58px;height:67px;background-image:url(/santa-tracker/static/v202612262106/scenes/modvil/img/village/elfski1.svg);background-repeat:no-repeat}.village .layer2 .elfski2{position:absolute;top:110px;left:calc(50% + 1050px);width:58px;height:67px;background-image:url(/santa-tracker/static/v202612262106/scenes/modvil/img/village/elfski2.svg);background-repeat:no-repeat}.village .layer2 .elfski1,.village .layer2 .elfski2{animation:modvil-village__elfski 5000ms infinite linear forwards}.village .layer2 .elfski2{animation-delay:80ms}@keyframes modvil-village__elfski{0%{transform:translate3d(0, 0, 0) rotateZ(10deg)}30%{transform:translate3d(-500px, 20px, 0) rotateZ(0deg)}40%{transform:translate3d(-750px, 190px, 0) rotateZ(0deg)}50%{transform:translate3d(-1000px, 260px, 0) rotateZ(10deg)}100%{transform:translate3d(-2150px, 260px, 0) rotateZ(10deg)}}@media(max-width: 1024px){.village .layer2 .elfski1{top:280px}.village .layer2 .elfski2{top:260px}}.village .layer3{background-image:url(/santa-tracker/static/v202612262106/scenes/modvil/img/village/3.svg)}.village .layer3 .elfbike1,.village .layer3 .elfbike2,.village .layer3 .elfbike3,.village .layer3 .elfbike4,.village .layer3 .elfbike5,.village .layer3 .elfbike6,.village .layer3 .elfchair,.village .layer3 .elfboard1,.village .layer3 .elfboard2,.village .layer3 .elf-glitch{position:absolute}.village .layer3 .elf-glitch{width:84px;height:133px;left:calc(50% - 477px);top:494px}.village .layer3 .elf-glitch *{position:absolute;top:0;left:0;width:100%;height:100%;background-image:url(img/village/elf-glitch-front.svg);background-color:transparent;background-size:cover;transform:translate3d(0, 0, 0);background-blend-mode:transparent}.village .layer3 .elf-glitch *:nth-child(3){background-color:rgba(255,255,255,.2);background-blend-mode:overlay;opacity:0}.village .layer3 .elf-glitch.glitch *:nth-child(2){transform:translate3d(3px, 0, 0);animation:glitch-anim-1-horizontal 3s infinite linear alternate}.village .layer3 .elf-glitch.glitch *:nth-child(3){opacity:1;transform:translate3d(calc(-1 * 3px), 0, 0);animation:glitch-anim-2-horizontal 3s infinite linear alternate}.village .layer3 .elf-glitch.glitch *:nth-child(4){transform:translate3d(0, calc(-1 * 7px), 0) scale3d(-1, -1, 1);animation:glitch-anim-3-horizontal 3s infinite linear alternate}.village .layer3 .elf-glitch.glitch *:nth-child(5){animation:glitch-anim-flash .5s steps(1, end) infinite}@keyframes glitch-anim-1-horizontal{0%{clip-path:polygon(0 2%, 100% 2%, 100% 5%, 0 5%)}10%{clip-path:polygon(0 15%, 100% 15%, 100% 15%, 0 15%)}20%{clip-path:polygon(0 10%, 100% 10%, 100% 20%, 0 20%)}30%{clip-path:polygon(0 1%, 100% 1%, 100% 2%, 0 2%)}40%{clip-path:polygon(0 33%, 100% 33%, 100% 33%, 0 33%)}50%{clip-path:polygon(0 44%, 100% 44%, 100% 44%, 0 44%)}60%{clip-path:polygon(0 50%, 100% 50%, 100% 20%, 0 20%)}70%{clip-path:polygon(0 70%, 100% 70%, 100% 70%, 0 70%)}80%{clip-path:polygon(0 80%, 100% 80%, 100% 80%, 0 80%)}90%{clip-path:polygon(0 50%, 100% 50%, 100% 55%, 0 55%)}100%{clip-path:polygon(0 70%, 100% 70%, 100% 80%, 0 80%)}}@keyframes glitch-anim-2-horizontal{0%{clip-path:polygon(0 25%, 100% 25%, 100% 30%, 0 30%)}15%{clip-path:polygon(0 3%, 100% 3%, 100% 3%, 0 3%)}22%{clip-path:polygon(0 5%, 100% 5%, 100% 20%, 0 20%)}31%{clip-path:polygon(0 20%, 100% 20%, 100% 20%, 0 20%)}45%{clip-path:polygon(0 40%, 100% 40%, 100% 40%, 0 40%)}51%{clip-path:polygon(0 52%, 100% 52%, 100% 59%, 0 59%)}63%{clip-path:polygon(0 60%, 100% 60%, 100% 60%, 0 60%)}76%{clip-path:polygon(0 75%, 100% 75%, 100% 75%, 0 75%)}81%{clip-path:polygon(0 65%, 100% 65%, 100% 40%, 0 40%)}94%{clip-path:polygon(0 45%, 100% 45%, 100% 50%, 0 50%)}100%{clip-path:polygon(0 14%, 100% 14%, 100% 33%, 0 33%)}}@keyframes glitch-anim-3-horizontal{0%{clip-path:polygon(0 1%, 100% 1%, 100% 3%, 0 3%)}5%{clip-path:polygon(0 10%, 100% 10%, 100% 9%, 0 9%)}10%{clip-path:polygon(0 5%, 100% 5%, 100% 6%, 0 6%)}25%{clip-path:polygon(0 20%, 100% 20%, 100% 20%, 0 20%)}27%{clip-path:polygon(0 10%, 100% 10%, 100% 10%, 0 10%)}30%{clip-path:polygon(0 30%, 100% 30%, 100% 25%, 0 25%)}33%{clip-path:polygon(0 15%, 100% 15%, 100% 16%, 0 16%)}37%{clip-path:polygon(0 40%, 100% 40%, 100% 39%, 0 39%)}40%{clip-path:polygon(0 20%, 100% 20%, 100% 21%, 0 21%)}45%{clip-path:polygon(0 60%, 100% 60%, 100% 55%, 0 55%)}50%{clip-path:polygon(0 30%, 100% 30%, 100% 31%, 0 31%)}53%{clip-path:polygon(0 70%, 100% 70%, 100% 69%, 0 69%)}57%{clip-path:polygon(0 40%, 100% 40%, 100% 41%, 0 41%)}60%{clip-path:polygon(0 80%, 100% 80%, 100% 75%, 0 75%)}65%{clip-path:polygon(0 50%, 100% 50%, 100% 51%, 0 51%)}70%{clip-path:polygon(0 90%, 100% 90%, 100% 90%, 0 90%)}73%{clip-path:polygon(0 60%, 100% 60%, 100% 60%, 0 60%)}80%{clip-path:polygon(0 100%, 100% 100%, 100% 99%, 0 99%)}100%{clip-path:polygon(0 70%, 100% 70%, 100% 71%, 0 71%)}}.village .layer3 .elfbike1{width:80px;height:94px;background-image:url(img/village/elfbike1.svg);left:calc(50% + -165px);top:590px;animation:elfbike1 14s infinite linear forwards}@keyframes elfbike1{0%{transform:translate3d(-945px, -145px, 0) rotateZ(20deg)}10%{transform:translate3d(-945px, -145px, 0) rotateZ(20deg)}25%{transform:translate3d(-425px, 25px, 0) rotateZ(-10deg)}50%{transform:translate3d(335px, -15px, 0) rotateZ(10deg)}65%{transform:translate3d(745px, 75px, 0) rotateZ(30deg)}90%{transform:translate3d(1005px, 465px, 0) rotateZ(50deg)}100%{transform:translate3d(1005px, 465px, 0) rotateZ(50deg)}}.village .layer3 .elfbike2{width:77px;height:78px;background-image:url(img/village/elfbike2.svg);left:calc(50% + -85px);top:580px;animation:elfbike2 14s infinite linear forwards}@keyframes elfbike2{0%{transform:translate3d(-1015px, -45px, 0) rotateZ(15deg)}16%{transform:translate3d(-1015px, -45px, 0) rotateZ(15deg)}33%{transform:translate3d(-495px, 55px, 0) rotateZ(2deg)}49%{transform:translate3d(115px, -35px, 0) rotateZ(2deg)}62%{transform:translate3d(465px, -25px, 0) rotateZ(12deg)}85%{transform:translate3d(875px, 485px, 0) rotateZ(52deg)}100%{transform:translate3d(875px, 485px, 0) rotateZ(52deg)}}.village .layer3 .elfbike3{width:81px;height:93px;background-image:url(img/village/elfbike3.svg);left:calc(50% + 243px);top:580px;animation:elfbike3 14s infinite linear forwards}@keyframes elfbike3{0%{transform:translate3d(-1355px, -56px, 0) rotateZ(5deg)}14%{transform:translate3d(-1355px, -56px, 0) rotateZ(5deg)}32%{transform:translate3d(-695px, 50px, 0) rotateZ(-5deg)}50%{transform:translate3d(-205px, -3px, 0) rotateZ(3deg)}65%{transform:translate3d(275px, 47px, 0) rotateZ(13deg)}90%{transform:translate3d(685px, 477px, 0) rotateZ(33deg)}100%{transform:translate3d(685px, 477px, 0) rotateZ(33deg)}}.village .layer3 .elfbike4{width:104px;height:113px;background-image:url(img/village/elfbike4.svg);left:calc(50% + 15px);top:540px;animation:elfbike4 14s infinite linear forwards}@keyframes elfbike4{0%{transform:translate3d(-1135px, -75px, 0) rotateZ(15deg)}26%{transform:translate3d(-1135px, -75px, 0) rotateZ(15deg)}48%{transform:translate3d(-655px, 55px, 0) rotateZ(-5deg)}70%{transform:translate3d(-35px, -35px, 0) rotateZ(2deg)}84%{transform:translate3d(435px, 65px, 0) rotateZ(2deg)}99%{transform:translate3d(1015px, 515px, 0) rotateZ(42deg)}100%{transform:translate3d(1015px, 515px, 0) rotateZ(42deg)}}.village .layer3 .elfbike5{width:103px;height:120px;background-image:url(img/village/elfbike5.svg);left:calc(50% + 125px);top:560px;animation:elfbike5 14s infinite linear forwards}@keyframes elfbike5{0%{transform:translate3d(-1255px, -65px, 0) rotateZ(2deg)}20%{transform:translate3d(-1255px, -65px, 0) rotateZ(2deg)}40%{transform:translate3d(-615px, 15px, 0) rotateZ(2deg)}60%{transform:translate3d(-45px, -15px, 0) rotateZ(0deg)}75%{transform:translate3d(445px, 15px, 0) rotateZ(18deg)}95%{transform:translate3d(715px, 505px, 0) rotateZ(29deg)}100%{transform:translate3d(715px, 505px, 0) rotateZ(29deg)}}.village .layer3 .elfbike6{width:104px;height:119px;background-image:url(img/village/elfbike6.svg);left:calc(50% + -265px);top:550px;animation:elfbike6 14s infinite linear forwards}@keyframes elfbike6{0%{transform:translate3d(-865px, -115px, 0) rotateZ(19deg)}20%{transform:translate3d(-865px, -115px, 0) rotateZ(19deg)}45%{transform:translate3d(-245px, 65px, 0) rotateZ(-1deg)}65%{transform:translate3d(325px, -45px, 0) rotateZ(3deg)}80%{transform:translate3d(785px, 65px, 0) rotateZ(16deg)}97%{transform:translate3d(1215px, 515px, 0) rotateZ(36deg)}100%{transform:translate3d(1215px, 515px, 0) rotateZ(36deg)}}.village .layer3 .elfchair{width:97px;height:77px;background-image:url(img/village/elfchair.svg);left:calc(50% + 392px);top:620px;animation:elfchair 14s infinite linear forwards}.village .layer3 .elfchair::after{content:\"\";background-image:url(img/village/elfchair-wheel.svg);width:30px;height:30px;position:absolute;left:20px;top:40px;animation:rotate 500ms infinite linear}@keyframes rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes elfchair{0%{transform:translate3d(-1555px, -165px, 0) rotateZ(0deg)}1%{transform:translate3d(-1555px, -165px, 0) rotateZ(0deg)}15%{transform:translate3d(-965px, 35px, 0) rotate(-6deg)}40%{transform:translate3d(-25px, -45px, 0) rotate(-6deg)}47%{transform:translate3d(204px, 35px, 0) rotate(8deg)}65%{transform:translate3d(534px, 435px, 0) rotate(15deg)}100%{transform:translate3d(534px, 435px, 0) rotate(15deg)}}.village .layer3 .elfboard1{width:72px;height:108px;background-image:url(img/village/elfboard1.svg);left:calc(50% + 449px);top:636px;animation:elfboard1 14s infinite linear forwards}@keyframes elfboard1{0%{transform:translate3d(-1555px, -175px, 0) rotateZ(5deg)}6%{transform:translate3d(-1555px, -175px, 0) rotateZ(5deg)}25%{transform:translate3d(-935px, -15px, 0) rotateZ(-15deg)}47.5%{transform:translate3d(-215px, -115px, 0) rotateZ(15deg)}60%{transform:translate3d(150px, 0, 0) rotateZ(-5deg)}72%{transform:translate3d(305px, 415px, 0) rotateZ(5deg)}100%{transform:translate3d(305px, 415px, 0) rotateZ(5deg)}}.village .layer3 .elfboard2{width:65px;height:94px;background-image:url(img/village/elfboard2.svg);left:calc(50% + 545px);top:624px;animation:elfboard2 14s infinite linear forwards}@keyframes elfboard2{0%{transform:translate3d(-1650px, -150px, 0) rotateZ(5deg)}4%{transform:translate3d(-1650px, -150px, 0) rotateZ(5deg)}20%{transform:translate3d(-1060px, -10px, 0) rotateZ(-15deg)}40%{transform:translate3d(-500px, -50px, 0) rotateZ(15deg)}55%{transform:translate3d(0, 0, 0) rotateZ(-5deg)}70%{transform:translate3d(410px, 430px, 0) rotateZ(5deg)}100%{transform:translate3d(410px, 430px, 0) rotateZ(5deg)}}@media(max-width: 1024px){.village .layer3 .elfbike1{top:740px}.village .layer3 .elfbike2{top:730px}.village .layer3 .elfbike3{top:730px}.village .layer3 .elfbike4{top:690px}.village .layer3 .elfbike5{top:710px}.village .layer3 .elfbike6{top:700px}.village .layer3 .elfchair{top:770px}.village .layer3 .elfboard1{top:786px}.village .layer3 .elfboard2{top:744px}.village .layer3 .elf-glitch{top:644px}}.village .layer4{background-image:url(/santa-tracker/static/v202612262106/scenes/modvil/img/village/4.svg)}.village .layer4 .retro{position:absolute;width:83px;height:96px;top:500px;left:calc(50% - 476px);border:0;background:transparent;padding:0;margin:0;cursor:pointer}.village .layer4 .waterspout{position:absolute;width:117px;height:132px;left:calc(50% - 55px);top:607px;overflow:hidden}.village .layer4 .waterspout-bottom{width:9px;height:79px;position:absolute;left:53px;top:54px;background-image:url(img/village/waterspout-bottom.svg);background-repeat:no-repeat;animation:waterspout-bottom 5000ms infinite ease-in-out}.village .layer4 .waterspout-top{top:0;left:0;width:116px;height:82px;position:absolute;background-image:url(img/village/waterspout-top.svg);background-repeat:no-repeat;animation:waterspout-top 5000ms infinite ease-in-out}@keyframes waterspout-bottom{0%{transform:translate3d(0, 130px, 0) scale(0.6)}30%{transform:translate3d(0, 0, 0) scale(1)}80%{transform:translate3d(0, 0, 0) scale(1)}100%{transform:translate3d(0, 130px, 0) scale(0.6)}}@keyframes waterspout-top{0%{transform:translate3d(0, 145px, 0) scale(0, 0) rotateZ(5deg)}33%{transform:translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg)}40%{transform:translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg)}50%{transform:translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg)}60%{transform:translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg)}70%{transform:translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg)}80%{transform:translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg)}100%{transform:translate3d(0, 145px, 0) scale(0, 0) rotateZ(5deg)}}.village .layer4 .snowman-build{position:absolute;width:122px;height:188px;left:calc(50% + 20px);top:807px}.village .layer4 .snowman-build-bottom{top:0;left:0;width:100%;height:100%;position:absolute;background-image:url(img/village/snowman-build-bottom.svg);background-repeat:no-repeat;background-size:contain}.village .layer4 .snowman-build-top{top:0;left:0;width:100%;height:100%;position:absolute;background-image:url(img/village/snowman-build-top.svg);background-repeat:no-repeat;background-size:contain;transform-origin:center center;animation:heavy-snow 7000ms infinite ease-in-out}@keyframes heavy-snow{0%{transform:translate3d(0, 3px, 0) rotateZ(0deg)}50%{transform:translate3d(-20px, 11px, 0) rotateZ(-30deg)}100%{transform:translate3d(0, 3px, 0) rotateZ(0deg)}}.village .layer4 .peekaboo{position:absolute;top:619px;left:calc(50% - 506px);width:108px;height:161px}.village .layer4 .peekaboo-elf{position:absolute;width:73px;height:95px;top:11px;background-image:url(img/village/tree-elf.svg);background-repeat:no-repeat;background-size:contain;animation:peekaboo 8000ms infinite ease-in-out}.village .layer4 .peekaboo-tree{position:absolute;background-image:url(img/village/tree.svg);background-repeat:no-repeat;background-size:contain;width:98px;height:161px;left:12px}@keyframes peekaboo{0%{transform:translate3d(20px, 28px, 0) rotateZ(39deg)}10%{transform:translate3d(0, 0, 0) rotateZ(0deg)}50%{transform:translate3d(20px, 28px, 0) rotateZ(39deg)}60%{transform:translate3d(53px, 0, 0) rotateZ(40deg)}100%{transform:translate3d(20px, 28px, 0) rotateZ(39deg)}}@media(max-width: 1024px){.village .layer4 .waterspout,.village .layer4 .snowman-build,.village .layer4 .peekaboo,.village .layer4 .retro{transform:translateY(150px)}}@media(max-width: 1024px){.village{transform:scale(0.6);height:1200px;width:166.6666666667vw;transform-origin:top left}}header{text-align:center;display:flex;flex-flow:column;align-items:center;padding-top:60px;box-sizing:border-box;position:relative;z-index:0;width:100%}.ornament{background:url(/santa-tracker/static/v202612262106/scenes/modvil/img/ornament.svg) 50% 20% no-repeat;background-size:contain;width:450px;height:250px;margin-top:-60px;position:absolute;z-index:-1}");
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
sheet$7.replaceSync(":host{display:flex;position:relative;padding-bottom:72px}.map{width:100%;height:100%}.map santa-santa{display:inline-block;transform:translate(-50%, -50%)}.top{position:absolute;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:center}@media(max-width: 600px){.top{display:none}}.top h1{font-family:\"Lobster\";color:#fff;margin-top:.5em;text-shadow:0 2px 0 rgba(0,0,0,.125);opacity:.75}#top-divider{position:relative;height:72px;background:#eee url(/santa-tracker/static/v202612262106/scenes/modvil/img/divider-tracker.svg) center repeat-x;background-size:auto 72px;z-index:1000000;box-shadow:0 0 0 2px rgba(0,0,0,.125);max-width:1920px;margin:0 auto}.buttons{position:absolute;right:16px;top:12px;display:flex;flex-direction:column;align-items:flex-end;gap:12px}.buttons.countdown-shown{top:88px}.buttons santa-button{display:inline-block;transition:opacity .25s ease-in-out}@media(max-width: 600px){.buttons santa-button.fullscreen-btn{display:none}}.buttons santa-button.fullscreen-btn svg{width:28px;height:28px}.buttons santa-button.gone{pointer-events:none;opacity:0}.buttons santa-button svg{width:38px;height:38px;filter:drop-shadow(1px 2px 0 rgba(0, 0, 0, 0.25))}.outer{position:relative;width:100%;height:100%}.outer .overflow{position:absolute;height:100%;left:0;right:0;pointer-events:none;bottom:0;overflow:hidden}.outer .info{pointer-events:auto;position:absolute;bottom:20px;left:0;right:0;display:flex;justify-content:space-around;max-width:1024px;margin:0 auto;z-index:1000000}.outer .info>*{margin:0 4px 8px;min-width:180px;min-height:140px;height:140px;flex-grow:1}.outer .info>*:not(modvil-tracker-photos){position:relative;z-index:-1}@media(max-width: 600px){.outer .info{flex-flow:row wrap;justify-content:stretch;max-width:512px}.outer .info modvil-tracker-photos{order:-100}.outer .info modvil-tracker-feed{order:-50}.outer .info>*{min-width:180px}}@media(min-width: 601px){.outer .info>*{max-width:240px}.outer .info modvil-tracker-feed{height:180px;margin-top:-40px}.outer .info modvil-tracker-stats{height:160px;margin-top:-20px}}.outer .info .explore{min-width:0;margin-right:0;flex-grow:0}@media(max-width: 767px){.outer .info .explore{display:none}}.explore{display:flex;justify-content:center;align-items:center;flex-flow:column}.explore modvil-arrow{--arrow-dim: 42px;font-size:16px;text-shadow:0 1px 0 rgba(0,0,0,.25);margin-right:6px}");
const sheet$6 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$6.replaceSync(":host([hidden]){display:none !important}#outer{position:relative;display:flex;align-items:center;justify-content:center;width:68px;height:84px}@media(min-width: 768px){#outer{width:102px;height:126px}}#outer button{cursor:pointer;border:none;padding:0;margin:0;position:absolute;top:0;left:0;right:0;bottom:0;width:100%;font-size:0px;background:transparent;color:transparent;z-index:100}.presents{width:95px;min-width:95px;height:83px;background:transparent center/contain no-repeat;filter:drop-shadow(0 1px 1px rgba(0, 0, 0, 0.25))}.presents.mode0{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/chimney0.gif)}.presents.mode1{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/chimney1.gif)}.sleigh{filter:drop-shadow(2px 4px 1px rgba(0, 0, 0, 0.25));width:100%;height:100%;position:absolute}@media(min-width: 768px){.sleigh{filter:drop-shadow(3px 6px 1px rgba(0, 0, 0, 0.25))}}.sleigh div{width:100%;height:100%;position:absolute;top:0;left:0;background:transparent center no-repeat;background-size:85%;will-change:transform;animation:tracker-sleigh-bounce 6s infinite ease-in-out}.sleigh div.front,.sleigh div.back{animation-name:tracker-santa-bounce}.sleigh div.santa:after{content:\"\";background:url(/santa-tracker/static/v202612262106/img/sleigh/effects.svg) 50% 0 no-repeat;position:absolute;left:0;width:100%;top:66%;height:52%;z-index:1}.sleigh[data-dir=n] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-n-front.svg)}.sleigh[data-dir=n] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-n-santa.svg)}.sleigh[data-dir=n] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-n-back.svg)}.sleigh[data-dir=ne] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-ne-front.svg)}.sleigh[data-dir=ne] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-ne-santa.svg)}.sleigh[data-dir=ne] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-ne-back.svg)}.sleigh[data-dir=e] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-e-front.svg)}.sleigh[data-dir=e] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-e-santa.svg)}.sleigh[data-dir=e] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-e-back.svg)}.sleigh[data-dir=se] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-se-front.svg)}.sleigh[data-dir=se] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-se-santa.svg)}.sleigh[data-dir=se] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-se-back.svg)}.sleigh[data-dir=s] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-s-front.svg)}.sleigh[data-dir=s] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-s-santa.svg)}.sleigh[data-dir=s] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-s-back.svg)}.sleigh[data-dir=sw] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-sw-front.svg)}.sleigh[data-dir=sw] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-sw-santa.svg)}.sleigh[data-dir=sw] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-sw-back.svg)}.sleigh[data-dir=w] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-w-front.svg)}.sleigh[data-dir=w] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-w-santa.svg)}.sleigh[data-dir=w] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-w-back.svg)}.sleigh[data-dir=nw] .front{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-nw-front.svg)}.sleigh[data-dir=nw] .santa{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-nw-santa.svg)}.sleigh[data-dir=nw] .back{background-image:url(/santa-tracker/static/v202612262106/img/sleigh/sleigh-nw-back.svg)}@keyframes tracker-sleigh-bounce{0%{transform:translateY(0)}10%{transform:translateY(-3px)}20%{transform:translateY(3px)}30%{transform:translateY(-2px)}40%{transform:translateY(2px)}55%{transform:translateY(-6px)}65%{transform:translateY(7px)}80%{transform:translateY(-3px)}90%{transform:translateY(3px)}100%{transform:translateY(0)}}@keyframes tracker-santa-bounce{0%{transform:translateY(0)}10%{transform:translateY(-4px)}20%{transform:translateY(4px)}30%{transform:translateY(-3px)}40%{transform:translateY(3px)}55%{transform:translateY(-7px)}65%{transform:translateY(8px)}80%{transform:translateY(-4px)}90%{transform:translateY(4px)}100%{transform:translateY(0)}}");
const santaDir = 'n ne e se s sw w nw'.split(' ');
const assetRoot = "/santa-tracker/static/v202612262106/img/sleigh";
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
  <button>${"Babbo Natale"}</button>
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
    <h1>${"Feed in tempo reale"}</h1>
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
    return "Babbo Natale sta per arrivare";
  }
  let floor = Math.floor(hours);
  const frac = hours % 1;
  let suffix = '';
  if (frac > 0.75) {
    ++floor;
  } else if (frac > 0.25) {
    suffix = '½';
  }
  const value = floor + suffix;
  const raw = "Babbo Natale arriver\xE0 tra circa {{hours}} ore";
  return raw.replace('{{hours}}', value);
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
    <h1>${showArrivalHours ? "Arrivo" : "Distanza percorsa"}</h1>
    <h2>${showArrivalHours ? formatArrivalTime(arrivalTime) : formatNumber(Math.round(d.distance / 1000), 'km')}</h2>
    <h1>${"Regali consegnati"}</h1>
    <h2>${formatNumber(d.presents)}</h2>
  </div>
  <hr />
  <div class="sides grow">
    <div>
      <h1>${d.stop ? "Fermata attuale" : "Prossima fermata"}</h1>
      <div class="icon">
        ${stopIcon}
        <h2>${d.raw.city}, ${d.raw.region}</h2>
      </div>
    </div>
    <div>
      <h1>${d.stop ? "Partenza tra" : "Arrivo tra"}</h1>
      <h2>${formatDuration(d.next)}</h2>
    </div>
  </div>
</div>
    `;
  }
}
customElements.define('modvil-tracker-stats', ModvilTrackerStatsElement$1);
const sheet$3 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$3.replaceSync(".outer{width:100%;height:100%;position:static}.outer .grow{flex-grow:1}button.hint{position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;font-size:0;color:transparent;margin:0;padding:0;border:2px solid transparent;box-sizing:border-box;z-index:1000000;cursor:pointer;background:transparent}button.hint:focus{outline:0;border-color:rgba(0,0,0,.33)}.photos{filter:drop-shadow(2px 4px 0 rgba(0, 0, 0, 0.125));height:100%;width:100%;position:relative;z-index:100}.view-closed{position:relative;top:calc(-100%);left:0;right:0;height:100%;border:4px solid transparent;box-sizing:border-box;transition:opacity .25s ease-in-out;z-index:200}.view-closed::after{content:\"\";position:absolute;bottom:0;left:0;width:116px;height:66px;background:url(/santa-tracker/static/v202612262106/img/tracker/localguides.svg) bottom left/contain no-repeat;transition:transform .25s ease-in-out,opacity .25s ease-in-out;opacity:1}.photos:empty+.view-closed::after{opacity:0}.photos.open+.view-closed{top:0;opacity:0;pointer-events:none}.photos.open+.view-closed .button-open{display:none}.view-open{position:absolute;left:0;right:0;bottom:-20px;height:calc(138% + 54px);transition:opacity .25s ease-in-out;z-index:10}.view-open::before{content:\"\";position:absolute;left:-50vw;right:-50vw;background:#00cc81;top:0;height:100%}.view-open .button-close{height:54px}.view-open .top{height:54px;padding:0 .8%;white-space:nowrap;text-overflow:ellipsis;overflow-y:hidden;display:flex;justify-content:space-between;align-items:center;position:relative}.view-open .top svg{fill:#eefda5;margin:0 6px}.photos:not(.open)~.view-open{pointer-events:none;opacity:0}.photos:not(.open)~.view-open .button-close{display:none}.view-open .title{display:flex;justify-content:center;align-items:center}.view-open .title h1{font-size:24px;line-height:24px;margin:0;color:#eefda5;font-weight:500}.view-closed .title{position:absolute;top:0;left:0;right:0;padding:4px 12px 0;transition:transform .25s ease-in-out,opacity .25s ease-in-out}.view-closed .title.gone{transform:translateY(10%);opacity:0}.view-closed .title h1{font-family:\"Lobster\";font-size:32px;font-weight:300;line-height:.75em;margin:6px -6px 0;color:#fff;transform:rotate(-3.5deg);max-width:100%;text-shadow:0 1px 0 rgba(0,0,0,.125);word-wrap:break-word}@media(max-width: 767px){.view-closed .title h1{font-size:24px}}.view-closed .title h2{font-size:11px;line-height:13px;color:#eefda5;font-weight:500}modvil-tracker-photo{pointer-events:none;width:100%;height:100%;position:absolute;transform-origin:center;transition:transform .25s ease-in-out;z-index:-1000}modvil-tracker-photo:nth-child(1){z-index:-1}modvil-tracker-photo:nth-child(2){z-index:-2}modvil-tracker-photo:nth-child(3){z-index:-3}modvil-tracker-photo:nth-child(4){z-index:-4}modvil-tracker-photo:nth-child(5){z-index:-5}modvil-tracker-photo:nth-child(6){z-index:-6}modvil-tracker-photo:nth-child(7){z-index:-7}modvil-tracker-photo:nth-child(8){z-index:-8}modvil-tracker-photo:nth-child(9){z-index:-9}modvil-tracker-photo:nth-child(10){z-index:-10}modvil-tracker-photo[destroy]{z-index:-1000}.photos.open{position:absolute;left:-12%;bottom:calc(-2% - 20px);height:140%}.photos.open modvil-tracker-photo{position:absolute;width:24%;height:96%}.photos.open modvil-tracker-photo.leave{--gone-direction: -1}.photos.open modvil-tracker-photo[data-position=\"0\"]{left:12.8%}.photos.open modvil-tracker-photo[data-position=\"1\"]{left:37.6%}.photos.open modvil-tracker-photo[data-position=\"2\"]{left:62.4%}.photos.open modvil-tracker-photo[data-position=\"3\"]{left:87.2%}@media(max-width: 600px){.photos.open{left:-24%;bottom:calc(-34% - 20px)}.photos.open modvil-tracker-photo{width:48%;height:48%}.photos.open modvil-tracker-photo[data-position=\"0\"]{left:25%;bottom:25%}.photos.open modvil-tracker-photo[data-position=\"1\"]{left:75%;bottom:25%}.photos.open modvil-tracker-photo[data-position=\"2\"]{left:25%;bottom:75%}.photos.open modvil-tracker-photo[data-position=\"3\"]{left:75%;bottom:75%}}.photos:not(.open) modvil-tracker-photo{transform:scale(0)}.photos:not(.open) modvil-tracker-photo:nth-child(1){--photo-darken: 0.25;transform:translateY(0)}.photos:not(.open) modvil-tracker-photo:nth-child(2){transform:translateY(-13.8px) scale(0.95)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(2){transform:translateY(-29.8px) scale(0.95) rotate(2deg) translateX(4px)}.photos:not(.open) modvil-tracker-photo:nth-child(3){transform:translateY(-29.6px) scale(0.9)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(3){transform:translateY(-61.6px) scale(0.9) rotate(4deg) translateX(8px)}.photos:not(.open) modvil-tracker-photo:nth-child(4){transform:translateY(-45.4px) scale(0.85)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(4){transform:translateY(-93.4px) scale(0.85) rotate(6deg) translateX(12px)}.photos:not(.open) modvil-tracker-photo:nth-child(5){transform:translateY(-61.2px) scale(0.8)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(5){transform:translateY(-125.2px) scale(0.8) rotate(8deg) translateX(16px)}.photos:not(.open) modvil-tracker-photo:nth-child(6){transform:translateY(-77px) scale(0.75)}.outer:hover .photos:not(.open) modvil-tracker-photo:nth-child(6){transform:translateY(-157px) scale(0.75) rotate(10deg) translateX(20px)}");
const sheet$2 = new (window.CSSStyleSheetConstructor || CSSStyleSheet)();
sheet$2.replaceSync(":host{display:inline-block}.inner{width:100%;height:100%;box-sizing:border-box;border:4px solid #fff;position:relative;transition:transform .4s ease-in-out,opacity .2s ease-in-out;overflow:hidden;display:block;color:inherit;text-decoration:none;transform:translateY(0);opacity:1}.inner::after{content:\"\";position:absolute;top:0;left:0;right:0;bottom:0;background:#000;opacity:var(--photo-darken, 0);transition:opacity .4s;pointer-events:none}:host([appear]) .inner{transform:translateY(12.5%);opacity:0}:host([destroy]) .inner{transform:translateY(0) scale(0)}.inner:hover>.attribution>span{text-decoration:underline}.attribution{position:absolute;bottom:0;left:0;right:0;color:#fff;font-size:11px;line-height:13px;padding:30px 0 0;transition:opacity .5s;background:linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.5));text-shadow:0 1px 0 rgba(0,0,0,.25);display:flex;flex-flow:row wrap;align-items:flex-end;justify-content:space-between}.attribution span{color:inherit;text-decoration:none;padding:0 10px 8.5px;flex-grow:100}.attribution span::after{content:\"\";position:absolute;height:4em;transform:translateY(-50%);left:0;right:0;opacity:.25;z-index:100}:host(:not([large])) .attribution{opacity:0;transition:none}.attribution.brand::after{content:\"\";background:url(/santa-tracker/static/v202612262106/img/tracker/localguides.svg) bottom right/contain no-repeat;min-width:100px;height:40px;margin-top:-12px;margin-bottom:-4px;filter:drop-shadow(0 1px 0 rgba(0, 0, 0, 0.25));position:relative;right:0;justify-self:flex-end;flex-grow:1}:host([large]) .inner{pointer-events:auto !important}::slotted(img){position:relative;object-fit:cover;width:100%;height:100%}");
preload.images("/santa-tracker/static/v202612262106/img/tracker/localguides.svg");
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
preload.images("/santa-tracker/static/v202612262106/img/tracker/localguides.svg");
const defaultAssetCount = 4;
const displayPhotoCount = 4;
const delayPhotoLoad = 750;
function chooseDefaultAsset() {
  const defaultPhotoAsset = "/santa-tracker/static/v202612262106/img/tracker/default";
  const count = Math.floor(Math.random() * defaultAssetCount);
  return defaultPhotoAsset + count + '.png';
}
const sizeTarget = `=w480`;
const sizingRegexp = /(=\w\d+|)$/;
const lhHostnameRegexp = /^lh\d+\.googleusercontent\.com$/;
const urlForPhoto = url => {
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
  mailboxUrl: "/santa-tracker/static/v202612262106/img/postcards/mailbox.png",
  stampUrl: "/santa-tracker/static/v202612262106/img/postcards/postcard_stamp.svg",
  geminiSparkUrl: "/santa-tracker/static/v202612262106/img/postcards/gemini_spark.png",
  postmarkUrl: "/santa-tracker/static/v202612262106/img/postcards/postcard_postmark.png"
};
const POSTCARD_UI_STRINGS = {
  mailboxLabel: () => "Cartoline di Babbo Natale",
  flip: () => "Gira",
  flipToBack: () => "Gira per leggere il messaggio",
  flipToFront: () => "Gira sul fronte",
  download: () => "Scarica cartolina",
  share: () => "Condividi cartolina",
  journalTitle: () => "Diario di bordo di Babbo Natale",
  recipientName: () => "Mamma Natale",
  recipientStreet: () => "Via degli Elfi 123",
  recipientCity: () => "88888 Polo Nord",
  madeWithGemini: () => "Creata con Gemini",
  nextStop: city => "Prossima tappa: {city}!".replace('{city}', city),
  santaSignature: () => "Babbo Natale",
  emptyMailbox: () => "Ancora nessuna cartolina! Ripassa mentre Babbo Natale fa tappa in giro per il mondo.",
  previous: () => "Cartolina precedente",
  next: () => "Cartolina successiva",
  viewAll: () => "Vedi tutte le cartoline",
  back: () => "Torna alla cartolina",
  close: () => "Chiudi cassetta della posta"
};
const POSTCARD_FALLBACK_NOTES = [{
  stickerKind: 'cookie',
  stickerUrl: "/santa-tracker/static/v202612262106/img/postcards/sticker_cookie.svg",
  getMessage: () => "{city} \xE8 stata una tappa dolcissima! Ho consegnato tutti i regali, poi quei dolcetti deliziosi mi hanno distratto e ho dimenticato la cartolina. L'anno prossimo scatto la foto prima del biscotto!"
}, {
  stickerKind: 'santa',
  stickerUrl: "/santa-tracker/static/v202612262106/img/postcards/sticker_santa.svg",
  getMessage: () => "Stanotte {city} era cos\xEC quieta! Ho consegnato ogni regalo in punta di piedi e non ho osato far scattare la fotocamera. Tranquilla: \xE8 in cima alla lista delle cartoline per l'anno prossimo!"
}, {
  stickerKind: 'reindeer',
  stickerUrl: "/santa-tracker/static/v202612262106/img/postcards/sticker_reindeer.svg",
  getMessage: () => "Che spasso {city}! \xC8 stato bellissimo sorvolare i tetti a consegnare regali, ma una delle renne era cos\xEC emozionata che si \xE8 intrufolata nella foto della cartolina! Andr\xE0 meglio con lo scatto l'anno prossimo!"
}, {
  stickerKind: 'sleigh',
  stickerUrl: "/santa-tracker/static/v202612262106/img/postcards/sticker_sleigh.svg",
  getMessage: () => "{city} \xE8 volata via in un lampo! Le renne volavano a tutta velocit\xE0 per consegnare ogni regalo in tempo, cos\xEC non ho avuto un secondo per la cartolina. Tengo un francobollo speciale per l'anno prossimo!"
}, {
  stickerKind: 'presents',
  stickerUrl: "/santa-tracker/static/v202612262106/img/postcards/sticker_presents.svg",
  getMessage: () => "Per {city} avevo cos\xEC tanti regali in lista che la fotocamera \xE8 finita sepolta in fondo alla slitta! Ogni dono \xE8 arrivato a destinazione e l'anno prossimo terr\xF2 la fotocamera nella tasca del cappotto!"
}];
const NON_CITY_STOP_IDS = new Set(['takeoff', 'landing']);
const POSTCARDS_BY_STOP_ID = {
  provideniya: {
    id: 'provideniya',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/provideniya.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/provideniya_1200.webp",
    postmarkDay: 24,
    getMessage: () => "La nostra prima tappa della serata nella nevosa Providenija! Le renne sono sfrecciate proprio sopra la baia di Emma mentre le luci del porto scintillavano sul ghiaccio."
  },
  anadyr: {
    id: 'anadyr',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/anadyr.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/anadyr_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Anche nella gelida notte invernale, le case dai colori vivaci di Anadyr brillano di allegria natalizia. Fulmine e Ballerina stanno gi\xE0 andando a pieno ritmo."
  },
  'petropavlovsk-kamchatsky': {
    id: 'petropavlovsk-kamchatsky',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/petropavlovsk-kamchatsky.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/petropavlovsk-kamchatsky_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che vista maestosa sulla baia di Avacha! Abbiamo sorvolato i vulcani innevati della Kam\u010Datka sotto un manto di stelle scintillanti."
  },
  majuro: {
    id: 'majuro',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/majuro.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/majuro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Yokwe da Majuro! Seguendo il nastro di luci lungo lo stretto atollo corallino tra la placida laguna e l'immenso Oceano Pacifico."
  },
  tarawa: {
    id: 'tarawa',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tarawa.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tarawa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mauri da Tarawa! Le fronde delle palme stormiscono nella calda brezza equatoriale mentre le renne guidano la slitta sorvolando le lucenti barriere coralline."
  },
  funafuti: {
    id: 'funafuti',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/funafuti.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/funafuti_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa dalla minuscola Funafuti! La laguna \xE8 cos\xEC calma stasera che le stelle sembrano galleggiare sull'acqua."
  },
  atafu: {
    id: 'atafu',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/atafu.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/atafu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "M\u0101l\u014D ni dal minuscolo Atafu! Questo atollo corallino ricco di palme da cocco circonda la laguna pi\xF9 tranquilla delle isole Tokelau: le renne hanno sorvolato l'intero villaggio in un unico giro sulle ali del vento."
  },
  apia: {
    id: 'apia',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/apia.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/apia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Talofa da Apia! L'aria tiepida tropicale e i canti festosi dell'isola ci hanno dato il benvenuto mentre la slitta volteggiava sul monte Vaea e sul porto."
  },
  suva: {
    id: 'suva',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/suva.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/suva_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bula da Suva! Le lussureggianti colline verdi e le luci del porto delle Fiji avevano un'aria magica mentre consegnavamo i regali in ogni angolo dell'isola."
  },
  auckland: {
    id: 'auckland',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/auckland.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/auckland_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kia ora da T\u0101maki Makaurau! Abbiamo guidato la slitta oltre l'alta guglia cittadina illuminata di rosso e verde, lo skyline scintillante e il vivace porto di Waitemat\u0101, con gli yacht ormeggiati nella baia."
  },
  wellington: {
    id: 'wellington',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/wellington.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/wellington_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Non c'\xE8 nemmeno vento stasera a Wellington! Le renne hanno fatto a gara con la piccola funicolare rossa, sfrecciando su per le verdi colline che dominano il porto. Abbiamo vinto per un pelo!"
  },
  christchurch: {
    id: 'christchurch',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/christchurch.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/christchurch_1200.webp",
    postmarkDay: 24,
    getMessage: () => "L'estate \xE8 arrivata a Christchurch! Sotto la slitta, un vecchio tram sferragliava sul ponte che attraversa il fiume Avon, mentre i salici ondeggiavano dolcemente lungo le rive."
  },
  mcmurdo_station: {
    id: 'mcmurdo_station',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mcmurdo_station.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mcmurdo_station_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ora mi sento proprio come a casa in Antartide! Abbiamo lasciato dei dolcetti caldi alla stazione McMurdo mentre le renne restavano a bocca aperta davanti ai giganteschi iceberg."
  },
  queenstown: {
    id: 'queenstown',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/queenstown.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/queenstown_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Oh, che vista a Queenstown! Le vette frastagliate dei Remarkables si specchiavano nell'intera distesa del lago Wakatipu. Mi sono quasi fermato con la slitta solo per restare a guardare."
  },
  noumea: {
    id: 'noumea',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/noumea.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/noumea_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir da Noum\xE9a! Place des Cocotiers brillava sotto le palme da cocco, con fili di luci attorno allo storico chiosco della musica e un enorme albero di Natale in piazza!"
  },
  gizo: {
    id: 'gizo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/gizo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/gizo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Una tranquilla tappa tropicale a Gizo! Abbiamo sorvolato le piccole palafitte sulla laguna, mentre alle loro spalle svettava il maestoso cono vulcanico di Kolombangara."
  },
  'yuzhno-sakhalinsk': {
    id: 'yuzhno-sakhalinsk',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/yuzhno-sakhalinsk.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/yuzhno-sakhalinsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Siamo sopra l'isola innevata di Sakhalin, adesso! Proprio alle porte di Ju\u017Eno-Sachalinsk, le cabine della funivia risalivano il fianco della montagna sorvolando i tetti della citt\xE0. Sembra proprio una pista perfetta per gli slittini!"
  },
  vladivostok: {
    id: 'vladivostok',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/vladivostok.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/vladivostok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Aria di mare frizzante a Vladivostok! Il piccolo faro Tokarevskij brillava bianco all'estremit\xE0 della lingua di sabbia innevata, mentre i piloni del ponte dell'isola Russkij luccicavano in lontananza, dall'altra parte dello stretto."
  },
  'chichi-jima_island': {
    id: 'chichi-jima_island',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/chichi-jima_island.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/chichi-jima_island_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa dall'isola subtropicale di Chichi-jima! Cometa ha avvistato una coppia di megattere fare un balzo fuori dall'acqua nella baia di Futami, proprio sotto il belvedere in legno sulla collina."
  },
  hagatna: {
    id: 'hagatna',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hagatna.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hagatna_1200.webp",
    postmarkDay: 24,
    getMessage: () => "H\xE5fa Adai da Hag\xE5t\xF1a! Qui a Guam fa cos\xEC caldo che per poco non mi toglievo le muffole. Gi\xF9 tra le palme, abbiamo visto le antiche pietre latte dei Chamorro illuminate per la notte."
  },
  port_moresby: {
    id: 'port_moresby',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/port_moresby.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/port_moresby_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un saluto a Port Moresby! Circondato da alte palme a Waigani, l'ampio tetto del Parlamento si stagliava imponente contro il cielo notturno."
  },
  cairns: {
    id: 'cairns',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cairns.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cairns_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un saluto dalla tropicale Cairns! Persino a mezzanotte, la calda brezza marina accarezzava le palme da cocco lungo la passerella del lungomare, mentre le stelle brillavano specchiandosi nella baia silenziosa. Non servono i guanti qui!"
  },
  townsville: {
    id: 'townsville',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/townsville.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/townsville_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Tiepide carezze d'estate nella brezza di Townsville! Siamo sfrecciati proprio accanto ai grandi pendii rosa di Castle Hill sopra The Strand e lo scintillante porto turistico sottostante."
  },
  mackay: {
    id: 'mackay',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mackay.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mackay_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un saluto dalla costa stellata di Mackay! Laggi\xF9, sulla tranquilla spiaggia sabbiosa vicino al promontorio roccioso, un gruppetto di canguri \xE8 uscito saltellando per guardarci volare via!"
  },
  brisbane: {
    id: 'brisbane',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/brisbane.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/brisbane_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un saluto dalla stellata Brisbane! Le strutture d'acciaio dello Story Bridge brillavano a festa di rosso e di verde sopra l'acqua, mentre volavamo oltre Kangaroo Point."
  },
  sydney: {
    id: 'sydney',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sydney.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sydney_1200.webp",
    postmarkDay: 24,
    getMessage: () => "G'day dalla soleggiata \u2014 anzi, stellata \u2014 Sydney! Le renne hanno provato a fare a gara con un traghetto sotto il grande Harbour Bridge mentre le celebri vele bianche illuminavano la baia. Altro che cumuli di neve!"
  },
  wollongong: {
    id: 'wollongong',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/wollongong.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/wollongong_1200.webp",
    postmarkDay: 24,
    getMessage: () => "In viaggio lungo la costa dell'Illawarra verso Wollongong! Non c'\xE8 niente di paragonabile all'ampia curva del Sea Cliff Bridge che abbraccia la ripida scarpata a picco sulle onde dell'oceano."
  },
  canberra: {
    id: 'canberra',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/canberra.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/canberra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Canberra brilla pi\xF9 che mai questa notte! Siamo scesi in picchiata sul lago Burley Griffin, mentre le calde luci della riva e il bagliore della fontana scintillavano sulle calme acque estive!"
  },
  melbourne: {
    id: 'melbourne',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/melbourne.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/melbourne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sfrecciando lungo il fiume Yarra a Melbourne! Un tram storico verde sferragliava sul Princes Bridge dalla stazione di Flinders Street verso la guglia luminosa dell'Arts Centre."
  },
  hobart: {
    id: 'hobart',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hobart.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hobart_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Raggiungiamo l'accogliente Hobart, in Tasmania! I magazzini in arenaria di Salamanca Place e le barche a vela nel porto risplendevano nella luce calda sotto le scogliere del Monte Wellington."
  },
  adelaide: {
    id: 'adelaide',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/adelaide.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/adelaide_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che meravigliosa atmosfera di festa ad Adelaide! Gi\xF9 in Victoria Square, il gigantesco albero decorato scintillava proprio accanto alla storica torre dell'orologio dell'ufficio postale."
  },
  alice_springs: {
    id: 'alice_springs',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/alice_springs.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/alice_springs_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sotto le grandi stelle luminose dell'Outback, nel cuore di Alice Springs! Abbiamo seguito il corso sabbioso e in secca del fiume Todd, proprio tra le pareti di roccia rossa di Heavitree Gap. Neanche l'ombra di una nuvola all'orizzonte!"
  },
  darwin: {
    id: 'darwin',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/darwin.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/darwin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Il vento caldo del Top End sul porto di Darwin! Le imbarcazioni da crociera del porto dondolavano accanto agli edifici illuminati del molo di Stokes Hill in questa notte mite nel Territorio del Nord."
  },
  ambon: {
    id: 'ambon',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/ambon.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/ambon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat malam dall'isola delle spezie di Ambon! I piloni rosso vivo del ponte Merah Putih splendevano sulla baia di Ambon, proprio sopra le canoe di legno a bilanciere."
  },
  naha: {
    id: 'naha',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/naha.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/naha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u3081\u3093\u305D\u30FC\u308C da Naha, Okinawa! Dall'alto delle sue mura ricurve in pietra, il rosso Castello di Shuri dominava le palme tropicali e le acque limpide dell'isola. Qui il clima \xE8 decisamente pi\xF9 mite che al Polo Nord!"
  },
  fukuoka: {
    id: 'fukuoka',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/fukuoka.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/fukuoka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che notte frizzante e piena di vita a Fukuoka! Vivaci luci al neon illuminavano lo skyline di Nakasu, proprio alle spalle delle file di yatai, le bancarelle di noodle illuminate lungo il fiume Naka. Che profumino quass\xF9!"
  },
  busan: {
    id: 'busan',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/busan.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/busan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo da Busan! Davanti ai nostri occhi, l'immenso ponte a due livelli di Gwangan rischiarava l'intera baia, unendo idealmente la spiaggia di Gwangalli alle torri di Marine City."
  },
  kyoto: {
    id: 'kyoto',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kyoto.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kyoto_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che pace in questa Kyoto innevata! Calde lanterne e neve fresca hanno imbiancato i tranquilli tetti di legno e i giardini scintillanti attorno agli stagni l\xE0 sotto: mi hanno quasi fatto venir voglia di fermarmi a bere un t\xE8 caldo!"
  },
  fuji: {
    id: 'fuji',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/fuji.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/fuji_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che notte d'inverno mozzafiato sul Monte Fuji! La sua cima innevata si specchiava nitida come Sakasa-Fuji capovolto nelle acque immobili del lago Kawaguchiko, accanto alle accoglienti locande sulla riva."
  },
  yokohama: {
    id: 'yokohama',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/yokohama.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/yokohama_1200.webp",
    postmarkDay: 24,
    getMessage: () => "In volo sul lungomare di Minato Mirai a Yokohama! La gigantesca ruota panoramica, i magazzini portuali in mattoni rossi e l'hotel a forma di vela illuminavano la baia nella notte invernale."
  },
  tokyo: {
    id: 'tokyo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tokyo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tokyo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Konbanwa da Tokyo! Quella grande torre rosso-arancio illuminava l'intero skyline come una gigantesca candela delle feste sopra gli alberi del parco. Qui ci sono milioni di tetti: meno male che le renne sono veloci!"
  },
  sendai: {
    id: 'sendai',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sendai.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sendai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Notte scintillante su Sendai, la Citt\xE0 degli Alberi! Centinaia di alberi di zelkova illuminati lungo la nevosa Jozenji-dori hanno acceso l'intero cielo invernale proprio sotto la nostra slitta!"
  },
  hakodate: {
    id: 'hakodate',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hakodate.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hakodate_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Aspetta di vedere Hakodate da quass\xF9! Sotto la nostra slitta, il forte innevato di Goryokaku brilla come una gigantesca stella dorata proprio sotto il monte Hakodate. La tappa pi\xF9 facile sulla mia mappa!"
  },
  seoul: {
    id: 'seoul',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/seoul.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/seoul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Annyeonghaseyo dalla nevosa Seul! Siamo passati in volo accanto alla torre panoramica illuminata sulla collina e abbiamo seguito l'antica fortezza di pietra che serpeggia lungo il monte Namsan coperto di pini, sopra la citt\xE0."
  },
  pyongyang: {
    id: 'pyongyang',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/pyongyang.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/pyongyang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "La notte era gelida e pungente mentre sorvolavamo Pyongyang! Lungo il gelido fiume Taedong, i tetti ricurvi della storica Porta di Taedong e i lampioni del ponte Okryu vegliavano silenziosi nella neve invernale."
  },
  yakutsk: {
    id: 'yakutsk',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/yakutsk.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/yakutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Brrr! Persino le renne hanno sentito i 40 gradi sottozero del gelo siberiano a Jakutsk! Gli alberi coperti di brina, la torre in legno della Citt\xE0 Vecchia e la torre della TV illuminata scintillavano tra i quartieri innevati della citt\xE0."
  },
  irkutsk: {
    id: 'irkutsk',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/irkutsk.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/irkutsk_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che notte d'inverno accogliente a Irkutsk! Le persiane in legno bianco traforato delle storiche case di tronchi del 130\xB0 quartiere emanavano una luce calda lungo il vicolo innevato illuminato dalle lanterne."
  },
  hohhot: {
    id: 'hohhot',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hohhot.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hohhot_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un vento freddo da nord soffia su Hohhot! Abbiamo costeggiato yurte bianche e rotonde e il Museo della Mongolia Interna, con la sua forma ad ali spiegate sotto le montagne innevate, sognando di avere tempo per scaldarci con del t\xE8 al latte e degli shaomai."
  },
  beijing: {
    id: 'beijing',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/beijing.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/beijing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ni hao da Pechino! Abbiamo sorvolato in cerchio il tetto circolare blu del Tempio del Cielo, in cima alle sue terrazze di marmo bianco coperte di neve. Che vista spettacolare nella notte d'inverno!"
  },
  xian: {
    id: 'xian',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/xian.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/xian_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Circondati dalle lanterne di carta rossa nell'antica Xi'an! Abbiamo volato lungo le gigantesche mura in pietra della citt\xE0 fino alla Torre della Campana. Impossibile non vederli dal cielo!"
  },
  chongqing: {
    id: 'chongqing',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/chongqing.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/chongqing_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che splendida citt\xE0 di montagna \xE8 Chongqing! Costruite a ridosso della ripida scogliera lungo il fiume Jialing, le case su palafitte in legno su pi\xF9 livelli di Hongya Cave brillavano accanto al ponte Qiansimen di colore rosso mentre sfrecciavamo in volo sopra di loro."
  },
  shanghai: {
    id: 'shanghai',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/shanghai.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/shanghai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Planando sopra il fiume Huangpu a Shanghai! Le storiche facciate in pietra del Bund e le torri futuristiche di Pudong scintillavano sull'acqua."
  },
  changsha: {
    id: 'changsha',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/changsha.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/changsha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "In volo sul fiume Xiang di Changsha in una frizzante notte d'inverno. Sotto di noi, il Padiglione Du Fu illuminato di luce dorata e il Padiglione Wangjiang sull'Isola Orange brillavano sotto i fuochi d'artificio delle feste e il monte Yuelu."
  },
  kowloon: {
    id: 'kowloon',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kowloon.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kowloon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sing Daan Faai Lok da Kowloon! Una tradizionale giunca dalle vele rosse scivolava sul porto di Victoria, passando proprio davanti alla storica torre dell'orologio in mattoni sul lungomare."
  },
  taipei: {
    id: 'taipei',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/taipei.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/taipei_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un caro saluto da Taipei! Sorvolando le lussureggianti felci arboree sulla montagna dell'Elefante, abbiamo ammirato i luminosi segmenti di bamb\xF9 del grattacielo Taipei 101 che svetta sulla citt\xE0."
  },
  baguio: {
    id: 'baguio',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/baguio.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/baguio_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bella aria fresca di montagna a Baguio! I pini intorno alla laguna di Burnham Park sono tutti punteggiati di luci a festa, e le renne non riuscivano a staccare gli occhi dalle piccole barche a forma di cigno!"
  },
  manila: {
    id: 'manila',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/manila.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/manila_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maligayang Pasko da Manila! Grandi lanterne parol a forma di stella guidavano il nostro volo sopra Intramuros, mentre un vivace jeepney sfrecciava sui ciottoli sottostanti."
  },
  cebu: {
    id: 'cebu',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cebu.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cebu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Maayong Pasko da Cebu! Abbiamo scorto delle lanterne parol a forma di stella che dondolavano tra le fronde delle enormi acacie di Plaza Independencia, proprio accanto all'antico Forte San Pedro."
  },
  muara: {
    id: 'muara',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/muara.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/muara_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Si sta proprio bene stasera vicino a Muara, nel Brunei! Abbiamo sfrecciato proprio lungo l'immenso ponte Sultan Haji Omar 'Ali Saifuddien, sorvolando le acque della baia del Brunei. Le renne erano felici di volare tra tutte quelle luci sul ponte!"
  },
  denpasar: {
    id: 'denpasar',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/denpasar.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/denpasar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Selamat Hari Natal da Bali! La luce calda delle lanterne di pietra illuminava un portale Candi Bentar scolpito che incorniciava la cima silenziosa del Monte Agung sotto il cielo stellato dell'isola."
  },
  broome: {
    id: 'broome',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/broome.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/broome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che spettacolo magico sopra la Roebuck Bay a Broome! La \"Staircase to the Moon\" emergeva scintillante come una scala dorata sull'acqua, accanto alle scogliere rosse e alle barche a vela per la pesca delle perle."
  },
  perth: {
    id: 'perth',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/perth.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/perth_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che splendida serata estiva a Perth! Abbiamo compiuto un ampio giro oltre i candidi archi ricurvi dell'Elizabeth Quay Bridge, proprio davanti allo skyline illuminato del centro."
  },
  the_settlement: {
    id: 'the_settlement',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/the_settlement.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/the_settlement_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ovviamente non potevamo non visitare l'Isola di Natale! Granchi rosso vivo si muovevano lungo il sentiero illuminato dalle lanterne sopra Flying Fish Cove."
  },
  jakarta: {
    id: 'jakarta',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/jakarta.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/jakarta_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che gran fermento stasera a Giacarta! Sopra le fontane illuminate di Piazza Merdeka, l'intero profilo della citt\xE0 scintillava di una luce calda nell'aria della notte tropicale. Meno male che alle renne piace la brezza!"
  },
  pelambang: {
    id: 'pelambang',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/pelambang.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/pelambang_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un caro saluto lungo l'ampio fiume Musi a Palembang! Lanterne accese illuminavano le barche fluviali tradizionali in legno e le antiche mura bianche del forte lungo la riva. Le renne continuavano a sbirciare le increspature dell'acqua!"
  },
  singapore: {
    id: 'singapore',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/singapore.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/singapore_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che calda tappa tropicale a Singapore! Le renne non riuscivano a staccare gli occhi dalle torri sormontate da una nave gigante e da quelle luminose a forma di albero sulla baia. Quasi dimenticavo che a casa \xE8 inverno!"
  },
  kuala_lumpur: {
    id: 'kuala_lumpur',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kuala_lumpur.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kuala_lumpur_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Buone feste da Kuala Lumpur! Che skyline: le iconiche torri gemelle, la torre panoramica in collina e l'altissima guglia slanciata si stagliavano sopra i verdi parchi cittadini."
  },
  bangkok: {
    id: 'bangkok',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/bangkok.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/bangkok_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee da Bangkok! Abbiamo sfrecciato in picchiata sul luminoso fiume Chao Phraya, proprio davanti al vecchio forte bianco di Phra Sumen, mentre l\xE0 sotto scivolavano sull'acqua vivaci battelli accesi di lanterne!"
  },
  siem_reap: {
    id: 'siem_reap',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/siem_reap.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/siem_reap_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Una calda notte tropicale a Siem Reap! Abbiamo sorvolato proprio le cinque torri di pietra di Angkor Wat, scorgendole riflesse nelle acque calme del fossato sottostante. Che vista!"
  },
  hanoi: {
    id: 'hanoi',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hanoi.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hanoi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Lanterne ovunque nel cuore di Hanoi! Abbiamo sorvolato le curve del ponte di legno rosso The Huc sul lago Hoan Kiem, per poi sfrecciare tra le botteghe gialle e i tetti di tegole del Quartiere Vecchio."
  },
  kunming: {
    id: 'kunming',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kunming.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kunming_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Saluti da Kunming, la citt\xE0 dell'eterna primavera! Anche a dicembre il clima \xE8 mite qui, mentre sorvoliamo gli archi scolpiti del Cavallo d'oro e del Gallo di giada."
  },
  lhasa: {
    id: 'lhasa',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lhasa.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lhasa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sull'Himalaya stellato sopra Lhasa! Le mura spioventi bianche e rosse del Palazzo del Potala si stagliavano sopra la piazza spolverata di neve e le cime delle montagne in lontananza."
  },
  urumqi: {
    id: 'urumqi',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/urumqi.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/urumqi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Una frizzante notte d'inverno a Urumqi! Dalla scogliera innevata di Red Hill, l'antica pagoda di mattoni risplendeva sopra le luci scintillanti della citt\xE0, con le bianche montagne Tianshan che svettavano alle nostre spalle!"
  },
  astana: {
    id: 'astana',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/astana.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/astana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salem da Astana! La sfera dorata in cima alla torre bianca di Baiterek e l'ampia tenda di Khan Shatyr stasera brillano sul fiume Ishim ghiacciato."
  },
  samarkand: {
    id: 'samarkand',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/samarkand.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/samarkand_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom da Samarcanda! In piazza Registan, le cupole a mosaico turchese e gli slanciati archi rivestiti di piastrelle scintillavano come gioielli lungo l'antica Via della Seta. Persino le renne si sono fermate un attimo ad ammirare lo spettacolo!"
  },
  dushanbe: {
    id: 'dushanbe',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/dushanbe.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/dushanbe_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salom da Du\u0161anbe! Abbiamo sorvolato la grandiosa rotonda colonnata del Palazzo Navruz e la sua ampia cupola turchese a costoloni che brillavano accanto ai gazebo sul lago e alle colline di Hissar innevate."
  },
  mount_everest: {
    id: 'mount_everest',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mount_everest.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mount_everest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaste dal tetto del mondo! Persino Salterello ha dovuto volare pi\xF9 in alto del solito per superare il Monte Everest innevato sopra le minuscole tende gialle delle spedizioni al campo base."
  },
  kolkata: {
    id: 'kolkata',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kolkata.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kolkata_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar da Calcutta! Sotto di noi, l'imponente sagoma d'acciaio del ponte Howrah si \xE8 accesa di colpo mentre sorvolavamo il fiume Hooghly, lasciandoci alle spalle il Prinsep Ghat e le imbarcazioni fluviali in legno."
  },
  dhaka: {
    id: 'dhaka',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/dhaka.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/dhaka_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Nomoshkar e salam da Dacca! Abbiamo salutato un battello a vapore illuminato sul fiume Buriganga, proprio di fronte all'Ahsan Manzil con la sua cupola rosa."
  },
  chiang_mai: {
    id: 'chiang_mai',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/chiang_mai.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/chiang_mai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawasdee da Chiang Mai! Lanterne di carta si alzavano verso le colline settentrionali mentre piccole candele a forma di loto galleggiavano oltre la porta in mattoni rossi di Tha Phae."
  },
  yangon: {
    id: 'yangon',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/yangon.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/yangon_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mingalaba da Yangon! Ho avvistato la chiatta reale dorata della Karaweik Hall sul lago Kandawgyi, mentre calde lanterne illuminavano la passerella di legno sottostante."
  },
  maldives: {
    id: 'maldives',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/maldives.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/maldives_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Calde brezze marine alle Maldive! Volavamo dolcemente sopra le ville sull'acqua dai tetti di paglia, allineate lungo un pontile di legno, mentre l\xE0 sotto una barca dhoni scivolava lenta sull'oceano. Quasi dimenticavo che siamo a dicembre!"
  },
  galle: {
    id: 'galle',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/galle.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/galle_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ayubowan da Galle! Il candido faro in cima alle antiche mura di pietra del Forte di Galle ha scortato la nostra slitta proprio sopra i caldi tetti in terracotta che punteggiano la costa."
  },
  mumbai: {
    id: 'mumbai',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mumbai.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mumbai_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Namaskar dalla calda Mumbai! Siamo passati proprio accanto al grande arco in pietra della Porta dell'India, mentre le barche di legno del porto galleggiavano nella baia. Per poco non scambiavo il mio pesante cappotto rosso con una camicia estiva!"
  },
  taj_mahal: {
    id: 'taj_mahal',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/taj_mahal.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/taj_mahal_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che vista mozzafiato ad Agra! Le cupole di marmo bianco avorio del Taj Mahal brillano dolcemente sotto le stelle e si riflettono nella tranquilla vasca sottostante, circondata dai cipressi."
  },
  new_delhi: {
    id: 'new_delhi',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/new_delhi.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/new_delhi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un allegro saluto serale da Nuova Delhi! Abbiamo seguito il viale alberato Kartavya Path, dall'arco in pietra della Porta dell'India fino alla grande cupola del Rashtrapati Bhavan."
  },
  mussoorie: {
    id: 'mussoorie',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mussoorie.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mussoorie_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Su per le gelide colline di Mussoorie! Accoglienti cottage adagiati sul fianco della collina e una funivia se ne stavano proprio ai piedi delle vette innevate dell'Himalaya del Garhwal. Mi ricorda il nostro villaggio al nord!"
  },
  karachi: {
    id: 'karachi',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/karachi.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/karachi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab da Karachi! Le lanterne del giardino illuminavano di luce calda le cupole in pietra rosa e gialla del Palazzo Mohatta, tra i viali orlati di palme e i prati silenziosi a Clifton."
  },
  islamabad: {
    id: 'islamabad',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/islamabad.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/islamabad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Adaab da Islamabad! Adagiati ai piedi delle verdi colline di Margalla, i petali di granito che formano il fiore del Monumento del Pakistan si affacciavano sulle acque tranquille del lago Rawal."
  },
  ashgabat: {
    id: 'ashgabat',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/ashgabat.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/ashgabat_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Oltre le antiche orme dei dinosauri e la leggendaria terra dei cavalli, verso Ashgabat! Abbiamo sorvolato viali di marmo bianco, fontane dorate e una ruota panoramica incorniciata da una stella, ai piedi dei monti Kopet Dag."
  },
  tbilisi: {
    id: 'tbilisi',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tbilisi.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tbilisi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gamarjoba da Tbilisi! I balconi in legno intagliato sulle scogliere, le calde cupole in mattoni delle terme sulfuree e il luminoso Ponte della Pace offrono uno spettacolo magico lungo il fiume Mtkvari."
  },
  baku: {
    id: 'baku',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/baku.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/baku_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Notte ventosa sul Mar Caspio a Baku! Abbiamo planato lungo il Baku Boulevard illuminato da lanterne oltre l'antica Torre della Vergine in pietra e le Flame Towers fiammeggianti sulla baia. Tienti stretto il cappello!"
  },
  yerevan: {
    id: 'yerevan',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/yerevan.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/yerevan_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Barev da Yerevan! Le calde luci delle feste brillavano sulle famose terrazze e sugli archi in pietra rosa della citt\xE0, mentre il monte Ararat innevato ci osservava nel cielo terso della notte!"
  },
  tehran: {
    id: 'tehran',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tehran.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tehran_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salam da Teheran! Sotto i monti Alborz innevati, l'ampio arco bianco della Torre Azadi, l'alta Torre Milad e il ponte del parco Tabiat in cima alla collina illuminavano il profilo della citt\xE0 nella sua veste invernale."
  },
  kuwait_city: {
    id: 'kuwait_city',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kuwait_city.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kuwait_city_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba da Kuwait City! Abbiamo sfiorato le sfere luccicanti a piastrelle blu delle Kuwait Towers e salutato un tradizionale dhow in legno che scivolava sul lungomare orlato di palme!"
  },
  doha: {
    id: 'doha',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/doha.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/doha_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Notte ventilata su Doha! I tradizionali dhow in legno scivolavano davanti alle pareti a gradoni in calcare del museo sul mare mentre le torri luminose di West Bay accendevano la baia. Nemmeno un fiocco di neve!"
  },
  'saint-denis': {
    id: 'saint-denis',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/saint-denis.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/saint-denis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Commen i le da Saint-Denis! Le verande creole dai colori pastello affacciate sul lungomare di Barachois, orlato di palme, brillavano di luce calda sotto le ripide scogliere vulcaniche di La Montagne, accanto all'Oceano Indiano."
  },
  prince_edward_islands: {
    id: 'prince_edward_islands',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/prince_edward_islands.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/prince_edward_islands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Saluti dalle isole subantartiche del Principe Edoardo! Le casette dei ricercatori colorate di arancione brillante, collegate da passerelle in legno, spiccavano calde e accoglienti ai piedi del picco Mascarin innevato."
  },
  taolagnaro: {
    id: 'taolagnaro',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/taolagnaro.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/taolagnaro_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salama da Taolagnaro! Le palme del viaggiatore a ventaglio e un faro bianco sul promontorio incorniciavano le piroghe di legno ai piedi del verdeggiante Pic Saint Louis."
  },
  antananarivo: {
    id: 'antananarivo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/antananarivo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/antananarivo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Manahoana da Antananarivo! In alto sul crinale, il palazzo del Rova in pietra, con le sue quattro torri, dominava le case in mattoni della collina e gli alberi di jacaranda vicino al lago Anosy."
  },
  zanzibar: {
    id: 'zanzibar',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/zanzibar.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/zanzibar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo da Zanzibar! Abbiamo sorvolato le vele dei dhow in legno, passando proprio davanti alle ampie verande della Casa delle Meraviglie e al Forte Vecchio in pietra corallina di Stone Town."
  },
  nairobi: {
    id: 'nairobi',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/nairobi.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/nairobi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Jambo da Nairobi! Nella savana del Parco nazionale di Nairobi, due giraffe si riposavano sotto le acacie, con la torre del KICC in terracotta e lo skyline sullo sfondo."
  },
  baghdad: {
    id: 'baghdad',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/baghdad.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/baghdad_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Cielo limpido del deserto su Baghdad! Abbiamo sorvolato gli archi in mattoni illuminati e l'alta torre dell'orologio di Al-Qishla, tra giardini di palme e un ponte scintillante che attraversa il fiume Tigri."
  },
  rostov_on_don: {
    id: 'rostov_on_don',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/rostov_on_don.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/rostov_on_don_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Notte di neve lungo il Don a Rostov sul Don! Le renne sono rimaste a bocca aperta nel vedere la stazione fluviale bianca a forma di nave, proprio accanto all'imponente ponte Voroshilovsky!"
  },
  moscow: {
    id: 'moscow',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/moscow.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/moscow_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet dalla nevosa Mosca! Archi di luci dorate incorniciavano le colonne illuminate del Teatro Bolshoi: riuscivamo quasi a sentire le note del balletto Lo Schiaccianoci che si diffondevano nella notte invernale."
  },
  st_petersburg: {
    id: 'st_petersburg',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/st_petersburg.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/st_petersburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Privet dalla nevosa San Pietroburgo! Sul canale Griboedov ghiacciato, i quattro grifoni dalle ali dorate del Ponte della Banca facevano la guardia accanto all'edificio giallo della Banca degli Assegnati: persino le renne ammiravano le loro ali!"
  },
  rovaniemi: {
    id: 'rovaniemi',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/rovaniemi.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/rovaniemi_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Casa dolce casa: il Circolo polare artico! L'aurora boreale verde danzava sopra la foresta innevata della Lapponia mentre Freccia ci guidava oltre i tetti spioventi conici in legno, le calde baite di tronchi e i lampioni della piazza del villaggio di Rovaniemi."
  },
  helsinki: {
    id: 'helsinki',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/helsinki.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/helsinki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Il Porto Sud di Helsinki brillava di allegria natalizia! Le bancarelle illuminate della Piazza del Mercato e l'abete addobbato risplendevano accanto alle luci della ruota panoramica e al rompighiaccio finlandese giallo ormeggiato nella baia ghiacciata."
  },
  tartu: {
    id: 'tartu',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tartu.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tartu_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che notte d'inverno accogliente sulla Raekoja plats di Tartu coperta di neve! Il municipio color rosa salmone e la sua torre dell'orologio risplendevano di luce calda sui padiglioni in legno del mercatino delle feste della Citt\xE0 Vecchia e sull'albero di Natale illuminato."
  },
  riga: {
    id: 'riga',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/riga.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/riga_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ziemassv\u0113tku sveicieni da Riga! La piazza del municipio sembrava uscita da un libro di fiabe natalizie, con la facciata in terracotta della Casa delle Teste Nere illuminata accanto a un abete addobbato nella neve."
  },
  kaunas: {
    id: 'kaunas',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kaunas.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kaunas_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Alla confluenza dei fiumi Nemunas e Neris, il mastio rotondo in mattoni rossi del Castello di Kaunas e i tetti innevati della Citt\xE0 Vecchia brillavano come braci ardenti nella notte invernale lituana."
  },
  gomel: {
    id: 'gomel',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/gomel.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/gomel_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Arroccati in alto sopra il fiume So\u017E ghiacciato, il dorato Palazzo Rumyantsev-Paskevich, in stile neoclassico, e la sua torre dell'orologio splendevano sulle terrazze innevate del parco e sul ponte ad arco sul fiume a Gomel."
  },
  odessa: {
    id: 'odessa',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/odessa.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/odessa_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Saluti invernali da Odessa! Abbiamo sorvolato silenziosamente la piazza Teatralna, mentre la neve fresca imbiancava gli archi e la cupola di rame verde del Teatro dell'Opera."
  },
  cluj_napoca: {
    id: 'cluj_napoca',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cluj_napoca.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cluj_napoca_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Salut dalla nevosa Cluj-Napoca! Mi sono stretto la sciarpa mentre volavamo sopra la collina di Cet\u0103\u021Buia. Gi\xF9 in Piazza Unirii, l'alta guglia della Chiesa di San Michele puntava dritta verso la nostra slitta."
  },
  bucharest: {
    id: 'bucharest',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/bucharest.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/bucharest_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Una serata d'inverno davvero speciale a Bucarest! Abbiamo girato attorno alla cupola e alle alte colonne dell'Ateneo rumeno, immerso nel suo giardino innevato, prima di sfrecciare lungo Calea Victoriei."
  },
  sofia: {
    id: 'sofia',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sofia.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sofia_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Un saluto innevato da Sofia! Con l'imponente monte Vito\u0161a che si erge alle spalle della citt\xE0, abbiamo sorvolato il Teatro Nazionale Ivan Vazov e la fontana del Giardino cittadino."
  },
  thessaloniki: {
    id: 'thessaloniki',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/thessaloniki.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/thessaloniki_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Kalispera da Salonicco! Abbiamo sorvolato il lungomare, oltrepassando l'antica Torre Bianca in pietra, e abbiamo avvistato una barca di legno tutta addobbata con luci natalizie nella baia. Adoro questa tradizione greca!"
  },
  istanbul: {
    id: 'istanbul',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/istanbul.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/istanbul_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Merhaba da Istanbul, dove si incontrano due continenti! Abbiamo sorvolato il Bosforo passando accanto alla punta conica in pietra della Torre di Galata, alla Torre della Fanciulla sull'isolotto, a un classico traghetto verde e bianco e al ponte illuminato."
  },
  myra: {
    id: 'myra',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/myra.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/myra_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Una tappa davvero speciale per me a Demre, l'antica Myra! \xC8 qui che San Nicola ha dato inizio alla leggenda dei regali segreti. Ho salutato con un tocco di cappello l'antico teatro in pietra e le tombe rupestri!"
  },
  beirut: {
    id: 'beirut',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/beirut.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/beirut_1200.webp",
    postmarkDay: 24,
    getMessage: () => "La magia dell'inverno appena fuori Beirut! Valicando le vette innevate del Libano, abbiamo sorvolato Baalbek, dove sei imponenti colonne romane e il Tempio di Bacco svettavano sopra i tetti innevati sottostanti."
  },
  damascus: {
    id: 'damascus',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/damascus.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/damascus_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Marhaba da Damasco! Il profumo delle arance si diffondeva da un tradizionale cortile in pietra ablaq a strisce con la sua fontana ottagonale, mentre migliaia di luci calde delle case punteggiavano il monte Qasioun alle sue spalle."
  },
  jerusalem: {
    id: 'jerusalem',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/jerusalem.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/jerusalem_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Guardando la valle dal mulino a vento di Montefiore in pietra bianca e dai cottage dai tetti rossi di Mishkenot Sha'ananim, gli antichi bastioni di calcare dorato e le torri quadrate della Cittadella brillavano nella notte."
  },
  alexandria: {
    id: 'alexandria',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/alexandria.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/alexandria_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che spettacolo lungo il Porto Orientale di Alessandria! Le mura dorate della Cittadella di Qaitbay splendevano sul promontorio oltre le barche da pesca in legno che dondolavano."
  },
  victoria_falls: {
    id: 'victoria_falls',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/victoria_falls.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/victoria_falls_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Abbiamo sentito il fragore delle Cascate Vittoria dall'alto del cielo! Un arcobaleno lunare luminoso si inarcava tra la nebbia delle cascate Mosi-oa-Tunya, proprio accanto al Ponte delle Cascate Vittoria illuminato."
  },
  johannesburg: {
    id: 'johannesburg',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/johannesburg.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/johannesburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sawubona da Johannesburg! Alberi con le verdi fronde estive costeggiavano le strade del centro mentre la nostra slitta planava sopra i piloni gemelli strallati del ponte Nelson Mandela e sullo skyline luminoso della citt\xE0."
  },
  cape_town: {
    id: 'cape_town',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cape_town.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cape_town_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Howzit da Citt\xE0 del Capo! La Table Mountain, con la sua cima piatta, si stagliava fiera sotto le stelle estive dietro la rossa Torre dell'orologio vittoriana, la ruota panoramica illuminata e le barche lungo il vivace lungomare del porto."
  },
  luanda: {
    id: 'luanda',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/luanda.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/luanda_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che piacevole aria tiepida lungo la costa di Luanda! Dall'alto delle mura bianche della Fortaleza de S\xE3o Miguel, abbiamo ammirato l'Avenida Marginal che, fiancheggiata dalle palme, segue tutta la curva della baia di Luanda."
  },
  lagos: {
    id: 'lagos',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lagos.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lagos_1200.webp",
    postmarkDay: 24,
    getMessage: () => "\u1EB8 k\xFA \u1ECDd\xFAn da Lagos! L'atmosfera festosa si respirava nell'aria mentre la nostra slitta scivolava sui cavi dorati del Lekki-Ikoyi Link Bridge che collega Ikoyi e Lekki verso lo skyline luminoso di Victoria Island."
  },
  abuja: {
    id: 'abuja',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/abuja.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/abuja_1200.webp",
    postmarkDay: 24,
    getMessage: () => "L'imponente cupola di granito di Aso Rock svettava sotto le stelle mentre sorvolavamo l'elegante Abuja City Gate bianco a forma di H e la fontana luminosa del Millennium Park."
  },
  tunis: {
    id: 'tunis',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tunis.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tunis_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Asslema da Tunisi! Dall'alto di Sidi Bou Said, candide case dai balconi blu brillante si affacciavano sul Golfo di Tunisi. Adoro quelle porte blu!"
  },
  gozo: {
    id: 'gozo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/gozo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/gozo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mer\u0127ba da Gozo! Abbiamo sorvolato le mura della Cittadella, che brillavano di un caldo color miele sulla cima della collina, e ammirato i campi terrazzati che scivolano gi\xF9 verso il Mar Mediterraneo."
  },
  palermo: {
    id: 'palermo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/palermo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/palermo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Ciao da Palermo! Abbiamo virato attorno alle grandi scogliere di Monte Pellegrino e salutato le barchette da pesca lungo il porto alberato di palme: le renne hanno adorato la dolce brezza siciliana!"
  },
  sorrento: {
    id: 'sorrento',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sorrento.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sorrento_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Potevo sentire il profumo dei limoni freschi salire fin quass\xF9 dalle scogliere di Sorrento! Nella piccola insenatura di Marina Grande, siamo stati accolti da case color pastello e barche da pesca."
  },
  rome: {
    id: 'rome',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/rome.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/rome_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Buon Natale da Roma! Siamo planati proprio sopra le ghirlande di stelle luminose e i vicoli di sampietrini, e il profumo caldo delle trattorie ha quasi distratto l'intera slitta!"
  },
  split: {
    id: 'split',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/split.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/split_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sul lungomare Riva di Spalato, fiancheggiato dalle palme, le antiche arcate in pietra calcarea bianca del Palazzo di Diocleziano e le barche in legno del porto si riflettevano come oro nelle acque calme del Mar Adriatico."
  },
  tirana: {
    id: 'tirana',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tirana.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tirana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Gezuar Krishtlindjet da Tirana! Le luci festive risalivano le gradinate della Piramide di Tirana, accanto ai viali illuminati dalle lanterne e al Monte Dajti innevato."
  },
  belgrade: {
    id: 'belgrade',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/belgrade.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/belgrade_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Saluti innevati da Belgrado! Abbiamo sorvolato la Torre dell'orologio barocca illuminata e i bastioni in pietra della Fortezza di Kalemegdan che si affacciano sul fiume Sava e il pilone luminoso del ponte Ada."
  },
  ljubljana: {
    id: 'ljubljana',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/ljubljana.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/ljubljana_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vesele praznike da Lubiana! La neve imbiancava i celebri draghi verdi del Ponte dei Draghi, proprio accanto ai lampioni luminosi e a uno scintillante albero di Natale nel centro storico."
  },
  szekesfehervar: {
    id: 'szekesfehervar',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/szekesfehervar.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/szekesfehervar_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Le renne erano felici di volare sopra il Castello di Bory a Sz\xE9kesfeh\xE9rv\xE1r. Le sue romantiche arcate in pietra e le torrette con il tetto in terracotta brillavano tra i sempreverdi carichi di neve in questa gelida notte ungherese."
  },
  bratislava: {
    id: 'bratislava',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/bratislava.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/bratislava_1200.webp",
    postmarkDay: 24,
    getMessage: () => "In volo sul Danubio a Bratislava! Le quattro torrette angolari del candido Castello di Bratislava brillavano sulla collina innevata proprio accanto al pilone futuristico a forma di disco volante del Ponte UFO."
  },
  prague: {
    id: 'prague',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/prague.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/prague_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Il fascino delle cento guglie di Praga era al massimo dello splendore per le feste! Gli antichi lampioni dorati illuminavano gli archi in arenaria del Ponte Carlo e la torre gotica del ponte della Citt\xE0 Vecchia sulla Moldava ghiacciata."
  },
  katowice: {
    id: 'katowice',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/katowice.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/katowice_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Guarda, un altro disco volante nel cielo notturno! L'iconica arena inclinata Spodek di Katowice risplendeva di vivaci tonalit\xE0 oro, verde acqua e viola accanto alle piazze innevate della Zona della Cultura."
  },
  salzburg: {
    id: 'salzburg',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/salzburg.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/salzburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Astro del ciel, notte di neve a Salisburgo! In alto sopra le facciate dai colori pastello lungo il fiume Salzach, le mura imbiancate della Fortezza di Hohensalzburg risplendevano sullo sfondo delle vette alpine."
  },
  lucerne: {
    id: 'lucerne',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lucerne.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lucerne_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che bella aria frizzante a Lucerna! Con il monte Pilatus innevato alle nostre spalle, abbiamo sorvolato proprio il Ponte della Cappella in legno illuminato e l'ottagonale Torre dell'Acqua sul fiume Reuss."
  },
  nuremberg: {
    id: 'nuremberg',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/nuremberg.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/nuremberg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Mmm, il profumo del pan di zenzero speziato riempiva l'aria innevata di Norimberga! Abbiamo sfrecciato oltre il Castello Imperiale, puntando dritti verso le bancarelle bianche e rosse del Christkindlesmarkt. Stavo quasi per fermarmi a fare merenda!"
  },
  berlin: {
    id: 'berlin',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/berlin.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/berlin_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Frohe Weihnachten da Berlino! Sulla Pariser Platz innevata, caldi fasci di luce illuminavano le sei colonne di arenaria e la quadriga verde della Porta di Brandeburgo, accanto ai tigli addobbati di luci per le feste."
  },
  hamburg: {
    id: 'hamburg',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hamburg.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hamburg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Moin da Amburgo sull'Elba! La corona di vetro a forma di onda dell'Elbphilharmonie e i canali tra i magazzini in mattoni rossi della Speicherstadt illuminano la pungente notte invernale."
  },
  copenhagen: {
    id: 'copenhagen',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/copenhagen.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/copenhagen_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Glaedelig Jul e puro hygge invernale a Copenaghen! Le case a schiera colorate del XVII secolo e le classiche navi in legno costeggiavano il canale di Nyhavn con le luci calde delle festivit\xE0."
  },
  stockholm: {
    id: 'stockholm',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/stockholm.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/stockholm_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Planando sulle acque ghiacciate di Stoccolma! Le tre corone dorate in cima alla torre in mattoni rossi del municipio di Stoccolma brillavano oltre il ponte di pietra verso i caldi frontoni di Gamla Stan."
  },
  trondheim: {
    id: 'trondheim',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/trondheim.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/trondheim_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Notte di neve a Trondheim! Ci siamo tuffati in volo sopra l'arco di legno rosso del Ponte della Citt\xE0 Vecchia, ammirando i variopinti moli su palafitte di Bryggene che si affacciano sul fiume Nidelva."
  },
  netherlands: {
    id: 'netherlands',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/netherlands.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/netherlands_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Vrolijk Kerstfeest da Amsterdam! Le biciclette erano allineate sul ponte di mattoni sul canale, ornato da piccole luci, mentre le case strette con i tetti a gradoni e un battello illuminato brillavano sotto la nostra slitta."
  },
  antwerp: {
    id: 'antwerp',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/antwerp.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/antwerp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che incanto questo mercatino ad Anversa! Gi\xF9 al Grote Markt, bancarelle in legno e un albero gigantesco illuminavano la piazza, proprio sotto le case delle corporazioni e la guglia della Cattedrale. Stavo quasi per fermarmi a mangiare dei waffle!"
  },
  paris: {
    id: 'paris',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/paris.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/paris_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir da Parigi! Abbiamo sfiorato i ponti in pietra della Senna, siamo sfrecciati accanto alla sagoma scura della Torre Eiffel e abbiamo sentito il profumo dei dolci appena sfornati che saliva dai tetti. Non dire agli elfi che ho sbirciato!"
  },
  luxembourg: {
    id: 'luxembourg',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/luxembourg.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/luxembourg_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Che valle da favola nella citt\xE0 di Lussemburgo! Gli archi in pietra delle Casemates du Bock risplendevano in alto sulla rupe innevata sopra le case dai tetti in ardesia del Grund lungo il fiume Alzette."
  },
  monte_carlo: {
    id: 'monte_carlo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/monte_carlo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/monte_carlo_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bonsoir da Monte Carlo! Abbiamo sorvolato il vecchio palazzo arroccato sulla grande scogliera rocciosa e contato decine di barche bianche che dondolavano nel Port Hercule. Non si vede neanche un ghiacciolo!"
  },
  encamp: {
    id: 'encamp',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/encamp.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/encamp_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Sui Pirenei innevati a Encamp! Le renne hanno adorato quest'aria frizzante di montagna mentre passavamo accanto a chalet in pietra e ardesia e a un vecchio ponte ad arco sul fiume."
  },
  barcelona: {
    id: 'barcelona',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/barcelona.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/barcelona_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Bones Festes da Barcellona! Dalla colorata terrazza a mosaico di Park G\xFCell abbiamo scorto le svettanti guglie dorate della Sagrada Fam\xEDlia splendere verso il mare. Che panorama!"
  },
  madrid: {
    id: 'madrid',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/madrid.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/madrid_1200.webp",
    postmarkDay: 24,
    getMessage: () => "Incanto notturno nel Parco del Retiro di Madrid! L'imponente Palacio de Cristal sembrava una lanterna d'oro gigante, riflessa proprio nello stagno sotto la nostra slitta."
  },
  seville: {
    id: 'seville',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/seville.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/seville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches dalla calda Siviglia! Abbiamo sorvolato i grandi portici in mattoni e i ponticelli in ceramica di Plaza de Espa\xF1a. Qui non c'\xE8 neanche un fiocco di neve!"
  },
  essaouira: {
    id: 'essaouira',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/essaouira.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/essaouira_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Essaouira si \xE8 davvero guadagnata il soprannome di Citt\xE0 del vento stasera: quelle raffiche atlantiche hanno reso l'atterraggio movimentato! Sotto la nostra slitta, la dorata Sqala du Port brillava accanto a file di barche da pesca in legno di un blu brillante."
  },
  kiffa: {
    id: 'kiffa',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kiffa.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kiffa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sotto un tappeto di stelle del Sahara a Kiffa! Abbiamo sorvolato cortili in arenaria dipinta e palme da dattero raggruppate attorno a una tranquilla pozza nell'oasi, proprio accanto alle dune."
  },
  koudougou: {
    id: 'koudougou',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/koudougou.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/koudougou_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una calda notte del Sahel a Koudougou! Case con cortili in terra battuta decorate con motivi geometrici burkinab\xE9 e antichi baobab dal tronco enorme brillavano lungo viali di argilla rossa illuminati dalle lanterne."
  },
  accra: {
    id: 'accra',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/accra.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/accra_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Afehyia Pa da Accra! Sulla Piazza della Stella Nera, l'ampia curva bianca dell'Arco dell'Indipendenza si stagliava luminosa sotto i riflettori dorati, accanto a viali costeggiati da palme e canoe da pesca dipinte."
  },
  divo: {
    id: 'divo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/divo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/divo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dolce profumo di cacao nella calda brezza di Divo! Siamo sfrecciati tra verande in terracotta addobbate con luci a festa, piantagioni di cacao e alte palme ai piedi delle verdi colline."
  },
  gbarnga: {
    id: 'gbarnga',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/gbarnga.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/gbarnga_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oltre le verdi montagne del Bong Range, verso Gbarnga! Abbiamo avvistato un padiglione palava circolare con il tetto di paglia, calde verande in mattoni e un ponte ad arco sul fiume Jor."
  },
  bo: {
    id: 'bo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/bo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/bo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una calda serata tropicale a Bo, in Sierra Leone! La torre dell'orologio dai toni pastello e le verande illuminate dei negozi lungo il viale delle palme ci hanno accolto con allegria."
  },
  labe: {
    id: 'labe',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/labe.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/labe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sull'altopiano di Fouta Djallon, in Guinea, a Lab\xE9! Siamo scesi in picchiata accanto ai villaggi di case rotonde dal tetto di paglia illuminate dalle lanterne, proprio a ridosso delle rupi di arenaria e di una cascata spumeggiante."
  },
  dakar: {
    id: 'dakar',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/dakar.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/dakar_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Che calda notte atlantica a Dakar! Le case color ocra e terracotta lungo il porto ricurvo dell'isola di Gor\xE9e risplendevano accanto alle variegate piroghe senegalesi di legno sul mare calmo."
  },
  santa_cruz_de_tenerife: {
    id: 'santa_cruz_de_tenerife',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/santa_cruz_de_tenerife.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/santa_cruz_de_tenerife_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches da Santa Cruz de Tenerife! Abbiamo planato oltre la grande sala da concerto bianca a forma d'onda e l'antico forte in pietra vulcanica, con imponenti montagne dietro le palme!"
  },
  lisbon: {
    id: 'lisbon',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lisbon.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lisbon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boa noite da Lisbona! I balconi in pietra calcarea scolpita e le torrette di guardia della Torre di Bel\xE9m brillavano di una calda luce dorata sulla riva del fiume Tago, con il Ponte 25 de Abril che splendeva sullo sfondo."
  },
  bilbao: {
    id: 'bilbao',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/bilbao.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/bilbao_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste da Bilbao! Lungo il fiume Nervi\xF3n, siamo planati davanti ai grandi archi illuminati del Teatro Arriaga e alle luci natalizie scintillanti del centro storico."
  },
  toulouse: {
    id: 'toulouse',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/toulouse.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/toulouse_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Bonsoir da Tolosa, la citt\xE0 rosa! Gli edifici in mattoni rosa e gli antichi archi in pietra del Pont Neuf illuminavano per noi le rive della Garonna."
  },
  mont_saint_michel: {
    id: 'mont_saint_michel',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mont_saint_michel.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mont_saint_michel_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Come un castello che sorge dalle stelle! I bastioni medievali in pietra di Mont Saint-Michel e l'intreccio dei tetti in ardesia si riflettevano nella baia della Normandia, liscia come uno specchio per la marea, sotto la nostra slitta."
  },
  london: {
    id: 'london',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/london.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/london_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste da Londra! Anche Fulmine ha rallentato per ammirare il Tower Bridge illuminato di blu e oro sul Tamigi, proprio accanto alle antiche mura in pietra della Torre di Londra."
  },
  swansea: {
    id: 'swansea',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/swansea.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/swansea_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nadolig Llawen dal Galles! Sulla punta della baia di Swansea, il faro ottagonale imbiancato di Mumbles e il molo vittoriano hanno guidato la nostra slitta lungo la curva della costa."
  },
  liverpool: {
    id: 'liverpool',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/liverpool.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/liverpool_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Il lungomare di Liverpool brillava sul fiume Mersey. I colonnati in mattoni rossi del Royal Albert Dock e le imponenti facciate in pietra del Pier Head creavano caldi riflessi sull'acqua."
  },
  edinburgh: {
    id: 'edinburgh',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/edinburgh.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/edinburgh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una gelida notte scozzese a Edimburgo! Dall'alto della roccia vulcanica di Castle Rock, i bastioni in pietra illuminati del Castello di Edimburgo sorvegliavano gli alberi addobbati di luci dei Princes Street Gardens."
  },
  douglas: {
    id: 'douglas',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/douglas.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/douglas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Salsedine nell'aria sulla baia di Douglas, sull'Isola di Man! Siamo sfrecciati accanto all'antica Tower of Refuge in pietra su Conister Rock, diretti verso le luci colorate del lungomare."
  },
  dublin: {
    id: 'dublin',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/dublin.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/dublin_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste da Dublino! Tre antiche lanterne coronavano l'arco in ghisa bianca dell'Ha'penny Bridge, che collega le strade storiche di Temple Bar direttamente attraverso il fiume Liffey."
  },
  belfast: {
    id: 'belfast',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/belfast.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/belfast_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste da Belfast! Gi\xF9 sugli storici scali di alaggio del Belfast Lough, le spigolose prue argentate sul lungomare risplendevano di oro caldo e blu invernale."
  },
  shannon: {
    id: 'shannon',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/shannon.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/shannon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Vicino all'estuario dello Shannon, in Irlanda! Abbiamo girato attorno alle quattro torri in pietra del Castello di Bunratty e ai cottage imbiancati a calce con il tetto di paglia, proprio accanto al ponte ad arco sul fiume."
  },
  akureyri: {
    id: 'akureyri',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/akureyri.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/akureyri_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Gle\xF0ileg j\xF3l da Akureyri innevata! Aurore boreali verdi danzavano sul fiordo mentre i famosi semafori rossi a forma di cuore ci invitavano a rallentare e ammirare il panorama!"
  },
  sao_filipe: {
    id: 'sao_filipe',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sao_filipe.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sao_filipe_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sopra S\xE3o Filipe sull'isola di Fogo! Luci calde ci hanno dato il benvenuto tra le case color pastello in cima alla scogliera, proprio sopra le onde dell'oceano, mentre l'imponente vulcano Pico do Fogo svettava alle spalle della citt\xE0."
  },
  grytviken: {
    id: 'grytviken',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/grytviken.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/grytviken_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nella Georgia del Sud subantartica, la stazione polare dai tetti rossi di Grytviken e una nave da ricerca nella King Edward Cove risplendevano sotto le frastagliate vette montuose ricoperte di ghiacciai."
  },
  punta_arenas: {
    id: 'punta_arenas',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/punta_arenas.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/punta_arenas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ai confini della Patagonia, a Punta Arenas! Le case colorate dai tetti in lamiera sulla collina e i pali di legno consumati dal tempo del vecchio molo Loreto brillavano sotto le stelle lungo lo Stretto di Magellano."
  },
  buenos_aires: {
    id: 'buenos_aires',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/buenos_aires.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/buenos_aires_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad da Buenos Aires! Abbiamo sorvolato la cupola turchese illuminata del Congresso Nazionale mentre i fuochi d'artificio estivi e le jacarande viola illuminavano Plaza del Congreso!"
  },
  montevideo: {
    id: 'montevideo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/montevideo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/montevideo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una calda brezza estiva soffia dal R\xEDo de la Plata a Montevideo! Abbiamo seguito i prati verdeggianti della Rambla dritti fino al Faro di Punta Brava, proprio sulla punta rocciosa."
  },
  cordoba: {
    id: 'cordoba',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cordoba.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cordoba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Il Parque Sarmiento di Cordoba era luminosissimo stasera! Il Faro del Bicentenario si ergeva come un gigantesco albero di Natale scintillante accanto agli alberi di jacaranda, al ponte ad arco bianco e alle acque tranquille della laguna."
  },
  sao_paulo: {
    id: 'sao_paulo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sao_paulo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sao_paulo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "San Paolo sa come illuminare una notte d'estate! L'iconico pilone a forma di X e le carreggiate incrociate del ponte Estaiada brillavano di colori festivi sul fiume Pinheiros."
  },
  rio_de_janeiro: {
    id: 'rio_de_janeiro',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/rio_de_janeiro.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/rio_de_janeiro_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sorvolando la Citt\xE0 Meravigliosa di Rio de Janeiro! Le funivie illuminate salivano verso il Pan di Zucchero, mentre le barche a vela bianche e la baia di Botafogo, costeggiata dalle palme, brillavano sotto le stelle."
  },
  georgetown: {
    id: 'georgetown',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/georgetown.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/georgetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Terra in vista lungo la costa di Georgetown! Il faro a strisce rosse e bianche e le verande con le persiane bianche lungo il muraglione dell'Atlantico ci hanno aiutato a trovare la strada."
  },
  kingstown: {
    id: 'kingstown',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kingstown.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kingstown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sfrecciando tra gli archi di pietra di Kingstown! Abbiamo salutato dall'alto l'antico Fort Charlotte, mentre le barche a vela riposavano tranquille nelle acque calme della baia di Saint Vincent."
  },
  castries: {
    id: 'castries',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/castries.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/castries_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un caloroso saluto da Santa Lucia! Abbiamo sorvolato i colorati cottage con veranda lungo la baia costeggiata da palme, mentre le gigantesche cime gemelle dei Pitons svettavano fuori dal mare."
  },
  san_juan: {
    id: 'san_juan',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/san_juan.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/san_juan_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Felices Fiestas dalla Vecchia San Juan! Adoro questa brezza calda. Abbiamo sorvolato Calle de la Fortaleza, passando accanto a tutti i balconi colorati e a un gigantesco albero di Natale."
  },
  nuuk: {
    id: 'nuuk',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/nuuk.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/nuuk_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Di nuovo tra la vera neve artica a Nuuk! Un'aurora boreale verde danzava nel cielo sopra di noi, mentre passavamo sopra le case variopinte del Porto Coloniale, tra gli iceberg alla deriva e il monte Sermitsiaq coperto di neve."
  },
  'grand_falls-windsor': {
    id: 'grand_falls-windsor',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/grand_falls-windsor.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/grand_falls-windsor_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un gelido benvenuto da Grand Falls-Windsor, a Terranova! Abbiamo sfrecciato sopra boschi di abeti innevati e il ponte illuminato che sovrasta le cascate ghiacciate e impetuose del fiume Exploits."
  },
  labrador_city: {
    id: 'labrador_city',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/labrador_city.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/labrador_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tutti coperti sopra Labrador City! Abbiamo seguito le piste da sci illuminate dalle lanterne lungo le sponde del lago Little Wabush ghiacciato, sotto un'aurora boreale verde e abeti carichi di neve."
  },
  charlottetown: {
    id: 'charlottetown',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/charlottetown.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/charlottetown_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Abbiamo appena sorvolato la innevata Victoria Row a Charlottetown! Le facciate in mattoni, l'arco illuminato e un luminoso albero di Natale rendevano questa stradina dell'isola cos\xEC accogliente."
  },
  dartmouth: {
    id: 'dartmouth',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/dartmouth.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/dartmouth_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoy e buon Natale da Dartmouth! Le coloratissime casette dei pescatori di Fisherman's Cove illuminavano il porto ghiacciato mentre una barchetta piena di luci dondolava vicino al molo!"
  },
  st_john: {
    id: 'st_john',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/st_john.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/st_john_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Musica nell'aria innevata di King's Square a Saint John! Abbiamo girato attorno al chiosco della musica a due piani sormontato dalla sua piccola cornetta in ottone, incastonato tra alberi invernali, panchine verdi del parco e lampioni dalla luce calda."
  },
  caracas: {
    id: 'caracas',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/caracas.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/caracas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "\xA1Feliz Navidad da Caracas! Sotto il Cerro El \xC1vila, la passeggiata illuminata di Plaza Altamira \xE8 pronta per pattinare a Natale: le renne stavano quasi per provare i pattini posati accanto alle panchine!"
  },
  manaus: {
    id: 'manaus',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/manaus.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/manaus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Nel cuore dell'Amazzonia, a Manaus! Il Teatro Amazonas color rosa corallo e la sua cupola rivestita di maioliche verdi e dorate brillavano sopra il mosaico a onde della piazza e le gigantesche ninfee Victoria."
  },
  cuiaba: {
    id: 'cuiaba',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cuiaba.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cuiaba_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Boas Festas dal Mato Grosso, vicino a Cuiab\xE1! Le scogliere di arenaria rossa incorniciavano l'alto nastro bianco della cascata V\xE9u de Noiva e persino le renne si sono sporte per ammirare lo spettacolo!"
  },
  machu_picchu: {
    id: 'machu_picchu',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/machu_picchu.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/machu_picchu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sulle Ande peruviane, sopra Machu Picchu! Le antiche terrazze inca a gradoni in pietra e la ripida vetta verdeggiante di Huayna Picchu apparivano magiche sotto il cielo stellato della montagna."
  },
  lima: {
    id: 'lima',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lima.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lima_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una carezza di brezza oceanica lungo le alte scogliere verdi di Miraflores a Lima! Abbiamo sorvolato le luminose pareti a mosaico del Parque del Amor e il faro a strisce che svetta sopra le onde."
  },
  guayaquil: {
    id: 'guayaquil',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/guayaquil.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/guayaquil_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Calda atmosfera di festa a Guayaquil! Sul vivace lungofiume Malec\xF3n, la grande ruota panoramica illuminata scintillava accanto alle case colorate che si arrampicano sul Cerro Santa Ana!"
  },
  bogota: {
    id: 'bogota',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/bogota.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/bogota_1200.webp",
    postmarkDay: 25,
    getMessage: () => "In alto sulle Ande, sopra Bogot\xE1! Abbiamo sorvolato i balconi colorati e gli alumbrados scintillanti di La Candelaria mentre la funivia di Monserrate saliva verso la vetta illuminata."
  },
  coco_solo: {
    id: 'coco_solo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/coco_solo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/coco_solo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ammirando una nave che attraversa il Canale di Panama a Coco Solo! Le intense luci dorate costeggiavano le enormi chiuse, con l'elegante ponte dell'Atlantico che attraversava il canale sullo sfondo."
  },
  montego_bay: {
    id: 'montego_bay',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/montego_bay.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/montego_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sosta tropicale a tutto splash vicino a Montego Bay! Siamo scesi in picchiata sopra i gradoni calcarei delle cascate di Dunn's River, che precipitavano direttamente nelle acque calme di una baia illuminata dalla luna."
  },
  santo_domingo: {
    id: 'santo_domingo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/santo_domingo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/santo_domingo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "In volo sulla Zona Colonial di Santo Domingo! Abbiamo sorvolato gli antichi archi in pietra calcarea dell'Alc\xE1zar de Col\xF3n, sopra la piazza punteggiata di palme e il ponte illuminato sul fiume Ozama."
  },
  orlando: {
    id: 'orlando',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/orlando.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/orlando_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Grandi sorrisi sul lago Eola a Orlando! Abbiamo sfrecciato oltre la fontana colorata, un enorme albero di Natale sul lago e tante barchette bianche a forma di cigno con piccoli cappelli rossi proprio come il mio!"
  },
  atlanta: {
    id: 'atlanta',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/atlanta.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/atlanta_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ora capisco perch\xE9 chiamano Atlanta la Citt\xE0 nella Foresta! Meno male che le mie renne sono bravissime a schivare le cime degli alberi: siamo sfrecciati su Piedmont Park e ci siamo quasi fermati in quel grazioso gazebo sul ponte per una cioccolata calda!"
  },
  charleston: {
    id: 'charleston',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/charleston.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/charleston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una mite serata nel Lowcountry a Charleston! Le case a schiera georgiane dai colori pastello di Rainbow Row brillavano dietro le palme nane e i lampioni antichi lungo la storica strada lastricata."
  },
  raleigh: {
    id: 'raleigh',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/raleigh.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/raleigh_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oh, le renne sono impazzite per il Pullen Park di Raleigh! C'\xE8 un trenino di Natale laggi\xF9 e volevano fermarsi per fare un giro sulla giostra. Magari l'anno prossimo, ragazzi!"
  },
  charleston_wv: {
    id: 'charleston_wv',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/charleston_wv.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/charleston_wv_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Al di l\xE0 delle colline, eccoci a Charleston, in West Virginia! La cupola d'oro dello State Capitol brilla cos\xEC tanto che sono riuscito a scorgerla da chilometri di distanza. Qui le calze sono tutte stracolme!"
  },
  newport_news: {
    id: 'newport_news',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/newport_news.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/newport_news_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Saluti da Newport News! Qualcuno ha addobbato i leoni di pietra del Lions Bridge con delle enormi ghirlande natalizie complete di fiocchi rossi. Mi ha strappato una bella risata. Magari potessi vederli!"
  },
  washington: {
    id: 'washington',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/washington.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/washington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Shhh, che silenzio stasera sopra il Tidal Basin a Washington! Ho rallentato la slitta davanti al Jefferson Memorial cos\xEC le renne hanno potuto sbirciare il loro riflesso accanto a quei ciliegi scintillanti."
  },
  baltimore: {
    id: 'baltimore',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/baltimore.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/baltimore_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoy dall'Inner Harbor di Baltimora! Abbiamo sorvolato un antico veliero coperto di luci delle feste e l'acquario a piramide di vetro illuminato sull'acqua. Ho tenuto a bada i campanelli per far dormire i granchi blu!"
  },
  wilmington: {
    id: 'wilmington',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/wilmington.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/wilmington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Che vista spettacolare a Wilmington! Sei grandi alberi di Natale illuminati, allineati proprio tra le colonne di marmo dello storico colonnato del giardino. Secondo me i folletti impazzirebbero all'idea di decorare il nostro portico proprio cos\xEC!"
  },
  hershey: {
    id: 'hershey',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hershey.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hershey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Si sente davvero profumo di cioccolato nell'aria qui a Hershey! Abbiamo sorvolato un trenino di Natale che si snodava tra i boschi e ora mi \xE8 proprio venuta voglia di latte e biscotti."
  },
  asbury_park: {
    id: 'asbury_park',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/asbury_park.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/asbury_park_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sfrecciando lungo la costa innevata del New Jersey ad Asbury Park! I lampioni d'epoca sferici illuminavano la passerella in legno che conduce al porticato della Convention Hall con il tetto in rame, sopra le onde dell'Atlantico."
  },
  new_york: {
    id: 'new_york',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/new_york.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/new_york_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ciao da New York City! Ho fatto un cenno di saluto con il cappello alla torcia accesa della Statua della Libert\xE0 nel porto, mentre l'intero skyline di Manhattan si illuminava di rosso e di verde davanti a noi. Notte movimentata nella Grande Mela!"
  },
  new_haven: {
    id: 'new_haven',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/new_haven.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/new_haven_1200.webp",
    postmarkDay: 25,
    getMessage: () => "La neve fresca ricopre Hartford! Ho fatto un saluto con la mano alla vecchia casa di Mark Twain mentre sfrecciavamo via. Sapevi che una volta ha scritto una lettera di auguri fingendo di essere me? Se l'\xE8 cavata davvero bene!"
  },
  newport: {
    id: 'newport',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/newport.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/newport_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Le onde si infrangevano lungo la Cliff Walk innevata di Newport, nel Rhode Island. In cima alla scogliera a picco sull'oceano, i grandi archi in pietra calcarea della villa The Breakers brillavano di una calda luce dorata."
  },
  boston: {
    id: 'boston',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/boston.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/boston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Che accogliente notte innevata a Boston! Ho avvistato la scintillante cupola dorata della State House da chilometri di distanza, e quel grande albero di Natale davanti ha dato alla slitta il pi\xF9 caloroso benvenuto su Beacon Hill."
  },
  manchester: {
    id: 'manchester',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/manchester.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/manchester_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Saluti innevati da Manchester, nel New Hampshire! La nostra slitta scivolava lungo il fiume ghiacciato Merrimack, superando i mattoni rossi illuminati dell'Amoskeag Millyard, gli alberi invernali scintillanti di lucine e le torri dalle cime verdi del centro citt\xE0."
  },
  burlington: {
    id: 'burlington',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/burlington.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/burlington_1200.webp",
    postmarkDay: 25,
    getMessage: () => "La magia dell'inverno del Vermont vicino a Burlington! Un classico ponte coperto in legno rosso scuro brillava nella luce calda delle lanterne, su un ruscello ghiacciato sotto le Green Mountains innevate."
  },
  maine: {
    id: 'maine',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/maine.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/maine_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ahoy dall'innevato Old Port di Portland, nel Maine! Gi\xF9 sul molo acciottolato hanno impilato vere nasse per aragoste con boe colorate e lucine luccicanti fino a formare un gigantesco albero delle feste, con un'aragosta rossa luminosa in cima!"
  },
  quebec_city: {
    id: 'quebec_city',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/quebec_city.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/quebec_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste dalla innevata Quebec City! Le maestose torrette in rame verde della Vecchia Qu\xE9bec e la pista di legno illuminata per gli slittini sulla Terrazza Dufferin risplendevano alte sopra le acque ghiacciate del fiume San Lorenzo."
  },
  montreal: {
    id: 'montreal',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/montreal.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/montreal_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Joyeux Noel da Montreal! Nel Parc Jean-Drapeau, la gigantesca sfera reticolare in acciaio della Biosfera risplendeva di verde smeraldo e oro accanto a un laghetto ghiacciato per il pattinaggio e al ponte Jacques Cartier."
  },
  ottawa: {
    id: 'ottawa',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/ottawa.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/ottawa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste dalla capitale del Canada! La Peace Tower e i tetti in rame verde di Parliament Hill brillavano sopra il fiume Ottawa ghiacciato. Tempo di gustare una dolce sfoglia invernale appena sfornata, prima di volare via!"
  },
  iqaluit: {
    id: 'iqaluit',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/iqaluit.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/iqaluit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Di nuovo nell'alto Artico, sopra Iqaluit! Un inukshuk di pietra vegliava su un crinale innevato sotto i nastri verdi dell'aurora boreale, sopra case colorate e il ghiaccio marino della baia di Frobisher."
  },
  kingston: {
    id: 'kingston',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/kingston.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/kingston_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una notte gelida dove il lago Ontario incontra il San Lorenzo a Kingston! Le mura circolari in pietra calcarea della storica Murney Tower brillavano sulla collina innevata accanto alla riva ghiacciata del lago."
  },
  toronto: {
    id: 'toronto',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/toronto.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/toronto_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Notte frizzante su Toronto! Abbiamo seguito la grande torre ad ago e la cupola blu illuminata dello stadio sul lago Ontario. La neve ricopre la riva e la baia ghiacciata: proprio il clima che piace a me!"
  },
  sault_ste_marie: {
    id: 'sault_ste_marie',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sault_ste_marie.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sault_ste_marie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Dove il Lago Superiore incontra il Lago Huron a Sault Ste. Marie! Lo storico edificio del canale in arenaria rossa e gli archi in acciaio illuminati dell'International Bridge brillavano sul fiume ghiacciato."
  },
  detroit: {
    id: 'detroit',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/detroit.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/detroit_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un saluto da Detroit! L'albero di Natale del Campus Martius Park \xE8 davvero immenso, e la pista di pattinaggio sembrava cos\xEC invitante che per poco non scambiavo i miei stivali con un paio di pattini. Si torna alle consegne!"
  },
  sandusky: {
    id: 'sandusky',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sandusky.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sandusky_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Che festosa accoglienza invernale a Sandusky, in Ohio! Un gigantesco albero delle feste scintillante e accoglienti bancarelle dal tetto rosso hanno illuminato la piazza innevata del centro, proprio accanto al molo del lago Erie!"
  },
  columbus: {
    id: 'columbus',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/columbus.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/columbus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Che accoglienza luminosa a Columbus! La torre Art D\xE9co LeVeque e gli archi del ponte di Broad Street risplendevano di rosso e verde sul fiume Scioto, mentre gli alberi illuminati brillavano lungo la Scioto Mile innevata!"
  },
  indianapolis: {
    id: 'indianapolis',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/indianapolis.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/indianapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho da una Indianapolis innevata! Hanno avvolto l'intero monumento del centro in enormi fili di luci per trasformarlo in un gigantesco albero di Natale: abbiamo avvistato Monument Circle da chilometri di distanza!"
  },
  santa_claus: {
    id: 'santa_claus',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/santa_claus.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/santa_claus_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oh oh oh dalla mia citt\xE0, Santa Claus, nell'Indiana! Le renne insistono sempre per fare un giro in pi\xF9 sopra il fiabesco castello delle feste in citt\xE0. Come dar loro torto!"
  },
  louisville: {
    id: 'louisville',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/louisville.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/louisville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tuuu-tuuu da Louisville! Ho salutato con entusiasmo il battello a pale Belle of Louisville che scivolava sotto di noi, e le renne si sono quasi messe a ballare quando il Big Four Bridge si \xE8 acceso di rosso e verde!"
  },
  nashville: {
    id: 'nashville',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/nashville.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/nashville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una notte armoniosa sul Centennial Park a Nashville! Le colonne classiche del Partenone, illuminate di luce dorata, si riflettevano nelle acque calme del lago Watauga, accanto agli alberi del parco addobbati di luci."
  },
  st_louis: {
    id: 'st_louis',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/st_louis.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/st_louis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Siamo arrivati a St. Louis! Le renne hanno insistito tanto per sfrecciare proprio sotto il Gateway Arch, cos\xEC li ho accontentati con una rapida piroetta tutto intorno. Non preoccuparti, cara, ho tenuto il cappello!"
  },
  montgomery: {
    id: 'montgomery',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/montgomery.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/montgomery_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buonasera da Montgomery! Abbiamo seguito il corso dell'Alabama River, scivolando accanto al bagliore del battello a vapore, al candido anfiteatro e alla Union Station. Ci voleva proprio sbrinare un po' la barba!"
  },
  san_jose: {
    id: 'san_jose',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/san_jose.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/san_jose_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Pura vida da San Jos\xE9, Costa Rica! Luci calde risplendevano sulla pavimentazione a scacchi e sulla fontana in pietra di Plaza de la Cultura, davanti al profilo luminoso del Teatro Nazionale."
  },
  fernandina: {
    id: 'fernandina',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/fernandina.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/fernandina_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sosta su un'isola tranquilla a Fernandina, nelle Gal\xE1pagos! Tartarughe giganti e iguane marine riposavano sulle rocce laviche ai piedi del vulcano La Cumbre. Ho fatto in modo che i campanelli della slitta non facessero troppo rumore."
  },
  new_orleans: {
    id: 'new_orleans',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/new_orleans.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/new_orleans_1200.webp",
    postmarkDay: 25,
    getMessage: () => "La musica jazz e l'allegria delle feste si diffondevano dal quartiere francese di New Orleans. I balconi in ferro battuto traforato, adornati di felci e lampade a gas, brillavano mentre passava un tram d'epoca."
  },
  jackson: {
    id: 'jackson',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/jackson.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/jackson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una calda notte di dicembre a Jackson, nel Mississippi! L'aquila dorata sulla cupola verde e oro del Campidoglio brillava intensa proprio accanto alla torre dell'orologio del centro, illuminata di rosso festivo. Non c'\xE8 pi\xF9 spazio nelle calze!"
  },
  fayetteville: {
    id: 'fayetteville',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/fayetteville.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/fayetteville_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Abbiamo avvistato Fayetteville da chilometri di distanza! Le luci del festival \"Lights of the Ozarks\" illuminano tutta la piazza principale. C'\xE8 cos\xEC tanta luce laggi\xF9 che non ho quasi avuto bisogno di controllare la mappa!"
  },
  cedar_rapids: {
    id: 'cedar_rapids',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cedar_rapids.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cedar_rapids_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un'isola proprio nel cuore di Cedar Rapids! Abbiamo attraversato i due ponti sul fiume ghiacciato per raggiungere Mays Island. Il suono delle campanelle della slitta era piacevole nell'aria fredda."
  },
  chicago: {
    id: 'chicago',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/chicago.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/chicago_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, non scherzano quando la chiamano la Citt\xE0 del Vento! Siamo volati bassi sui ponti del fiume Chicago ghiacciato mentre mi tenevo il cappello con entrambe le mani. Meno male che le renne non temono la brezza!"
  },
  milwaukee: {
    id: 'milwaukee',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/milwaukee.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/milwaukee_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oh oh oh dalla Milwaukee innevata! L'alto campanile dello storico Municipio ha rintoccato proprio mentre sfrecciavamo sui tetti imbiancati del centro: per fortuna stanotte sono in perfetto orario!"
  },
  minneapolis: {
    id: 'minneapolis',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/minneapolis.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/minneapolis_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Copriti bene, qui a Minneapolis si gela! Abbiamo sorvolato il Mississippi ghiacciato passando proprio sopra lo Stone Arch Bridge. Stasera il mio naso \xE8 rosso quasi quanto il mio cappotto!"
  },
  winnipeg: {
    id: 'winnipeg',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/winnipeg.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/winnipeg_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, fa freddo a Winnipeg! Calde lanterne punteggiavano il sentiero ghiacciato lungo il fiume a The Forks, proprio all'ombra dell'alta guglia bianca dell'Esplanade Riel. Meno male che ho portato i miei guanti pi\xF9 caldi!"
  },
  fargo: {
    id: 'fargo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/fargo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/fargo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, si gela a Fargo stasera! Siamo scivolati proprio sopra la torretta rossa di Old Main e tutti i sempreverdi innevati sottostanti. Meno male che le renne amano il freddo!"
  },
  sioux_falls: {
    id: 'sioux_falls',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sioux_falls.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sioux_falls_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Brrr, la nebbia al Falls Park di Sioux Falls mi ha quasi congelato i baffi! Le cascate ghiacciate risplendono di luci verdi e dorate accanto all'antico mulino di pietra. Meno male che siamo in volo!"
  },
  lincoln: {
    id: 'lincoln',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lincoln.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lincoln_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Tappe concluse a Lincoln, nel Nebraska! Abbiamo salutato la cupola dorata del Campidoglio e dato un'occhiata al vecchio treno a vapore e al vagone rosso parcheggiati nell'Haymarket, tutti coperti di luci."
  },
  lawrence: {
    id: 'lawrence',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lawrence.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lawrence_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho ho ho da una Lawrence innevata! La torre dell'orologio in centro brillava come un castello d'inverno proprio di fronte allo scintillante tunnel dorato di luci e agli alberi festosi e colorati di South Park!"
  },
  tulsa: {
    id: 'tulsa',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tulsa.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tulsa_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un saluto dal centro di Tulsa! Le alte torri in stile Art d\xE9co sono illuminate di verde e oro stasera e c'\xE8 un grande albero di Natale proprio nella piazza sottostante."
  },
  dallas: {
    id: 'dallas',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/dallas.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/dallas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Saluti da Dallas! In Texas \xE8 davvero tutto in grande: la sfera luminosa della Reunion Tower e i grattacieli al neon splendevano proprio sopra le cime dorate degli alberi mentre sfrecciavamo sulla citt\xE0!"
  },
  monterrey: {
    id: 'monterrey',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/monterrey.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/monterrey_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad da Monterrey! Le calde luci del lungomare seguivano il sinuoso canale del Paseo Santa Lucia, passando accanto allo storico altoforno in mattoni del Parque Fundidora, ai piedi del Cerro de la Silla."
  },
  guadalajara: {
    id: 'guadalajara',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/guadalajara.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/guadalajara_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Le calde melodie dei mariachi salivano da Guadalajara! Gli archi color ocra dell'Hospicio Caba\xF1as e un gazebo in ferro battuto decorato in una piazza risplendevano accanto a file di agave blu."
  },
  mexico_city: {
    id: 'mexico_city',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mexico_city.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mexico_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Feliz Navidad da Citt\xE0 del Messico! Il Palacio de Bellas Artes, in marmo bianco, e la sua cupola rivestita di piastrelle color calendula e smeraldo brillavano accanto alle stelle di Natale e all'Alameda Central illuminata dalle lanterne."
  },
  easter_island: {
    id: 'easter_island',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/easter_island.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/easter_island_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Sperduti nel Pacifico meridionale, a Rapa Nui! Ho rivolto un cenno di saluto con il mio cappello a cinque antichi moai di pietra scolpita, che vegliavano silenziosi sulla loro piattaforma costiera sotto il manto di stelle."
  },
  cabo_san_lucas: {
    id: 'cabo_san_lucas',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/cabo_san_lucas.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/cabo_san_lucas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buenas noches, dove il Pacifico incontra il Mare di Cortez! A Cabo San Lucas, la curva di sabbia dorata di Lover's Beach conduceva a El Arco e ai cactus cardon sulle scogliere."
  },
  el_paso: {
    id: 'el_paso',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/el_paso.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/el_paso_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Guarda la Stella sulla montagna brillare sopra El Paso! Calde luminarias fatte di sacchetti di carta fiancheggiavano le pareti di adobe nel deserto, ai piedi della cresta frastagliata dei Monti Franklin."
  },
  roswell: {
    id: 'roswell',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/roswell.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/roswell_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Siamo gli unici a sorvolare Roswell stanotte? Abbiamo salutato i lampioni verdi a forma di alieno e una vetrina con un pianeta al neon su Main Street: persino le renne gli hanno fatto l'occhiolino!"
  },
  colorado_springs: {
    id: 'colorado_springs',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/colorado_springs.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/colorado_springs_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una frizzante notte sulle Montagne Rocciose sopra Colorado Springs. Le rocce di arenaria rossa spolverate di neve del Garden of the Gods brillavano di una luce calda davanti al maestoso Pikes Peak."
  },
  boulder: {
    id: 'boulder',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/boulder.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/boulder_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste da Boulder innevata! Da Chautauqua Park abbiamo visto quella gigantesca stella luminosa brillare su Flagstaff Mountain proprio accanto ai Flatirons: che splendido faro per la slitta!"
  },
  laramie: {
    id: 'laramie',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/laramie.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/laramie_1200.webp",
    postmarkDay: 25,
    getMessage: () => "In alto nella frizzante notte del Wyoming sopra Laramie! Le luci natalizie scintillavano lungo lo storico deposito ferroviario in mattoni e il treno d'epoca, mentre i massi di granito innevati di Vedauwoo si stagliavano sulle pianure."
  },
  calgary: {
    id: 'calgary',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/calgary.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/calgary_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Una frizzante notte d'inverno sopra Calgary! Abbiamo seguito il fiume Bow proprio oltre le curve rosse del Peace Bridge, mentre lo skyline illuminato del centro rischiarava le sponde innevate."
  },
  edmonton: {
    id: 'edmonton',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/edmonton.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/edmonton_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Stasera sorvoliamo la valle del fiume innevata a Edmonton! Abbiamo sorvolato le quattro piramidi di vetro del Muttart Conservatory, illuminate di oro, verde e rosso, davanti alle torri del centro citt\xE0."
  },
  saskatoon: {
    id: 'saskatoon',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/saskatoon.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/saskatoon_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un gelido saluto da Saskatoon, la citt\xE0 dei ponti! Abbiamo girato intorno all'hotel sulla riva del fiume, che con la sua guglia di rame verde sembra quasi un castello, e abbiamo attraversato l'arco del Broadway Bridge sopra il fiume ghiacciato."
  },
  echo_bay: {
    id: 'echo_bay',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/echo_bay.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/echo_bay_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Molto a nord, a Echo Bay sul Grande Lago degli Orsi! Sotto di noi si estendevano aspre scogliere innevate, isole ricoperte di abeti rossi e un vasto lago ghiacciato blu, mentre l'aurora boreale danzava sopra di noi."
  },
  forty_mile: {
    id: 'forty_mile',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/forty_mile.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/forty_mile_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Notte tranquilla nello Yukon sopra la storica Forty Mile. Abbiamo sorvolato dolcemente le baite in legno innevate del Klondike, nel punto in cui i fiumi Fortymile e Yukon ghiacciati si incontrano sotto le stelle."
  },
  missoula: {
    id: 'missoula',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/missoula.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/missoula_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un momento, le renne hanno quasi fermato la slitta a Missoula! Hanno avvistato la giostra illuminata gi\xF9 lungo il fiume Clark Fork e volevano farci un giro. In cambio, ho promesso loro delle carote extra."
  },
  boise: {
    id: 'boise',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/boise.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/boise_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Stasera abbiamo fatto un salto a Boise! Il vecchio deposito ferroviario del 1925 \xE8 uno splendore sospeso sopra lo stagno ghiacciato di Platt Gardens, con le colline innevate a fargli da cornice. Qui non abbiamo saltato nemmeno un camino!"
  },
  elko: {
    id: 'elko',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/elko.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/elko_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Un saluto da Elko, in Nevada! Quass\xF9, ai piedi delle Ruby Mountains innevate, il cielo \xE8 un tappeto di stelle. L'imponente tribunale in pietra e l'albero sempreverde illuminato risplendevano nella notte invernale!"
  },
  salt_lake_city: {
    id: 'salt_lake_city',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/salt_lake_city.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/salt_lake_city_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Neve fresca su tutte le montagne a Salt Lake City! Abbiamo sorvolato le piste da sci e una seggiovia immersa nel silenzio, e per poco le renne non chiedevano di scambiare i loro zoccoli con un paio di sci!"
  },
  phoenix: {
    id: 'phoenix',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/phoenix.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/phoenix_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Calorosi saluti dal deserto di Phoenix! Solo in Arizona impilano mille cespugli rotolanti bianchi e scintillanti per creare un albero natalizio gigante sotto le palme: persino le renne non riuscivano a smettere di ridacchiare!"
  },
  tucson: {
    id: 'tucson',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tucson.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tucson_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Osservando le stelle nel deserto di Sonora a Tucson. Giganteschi cactus saguaro dalle molte braccia si ergevano sui pendii rocciosi sotto le cupole bianche e luminose dei telescopi sul crinale."
  },
  san_diego: {
    id: 'san_diego',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/san_diego.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/san_diego_1200.webp",
    postmarkDay: 25,
    getMessage: () => "A San Diego non servono gli scarponi da neve! Ho allentato la sciarpa mentre sorvolavamo Balboa Park. Tutte le luci rosse, verdi e dorate del Botanical Building si specchiavano proprio l\xEC, nelle acque del Lily Pond."
  },
  los_angeles: {
    id: 'los_angeles',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/los_angeles.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/los_angeles_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ciao da Los Angeles! Ho fatto un saluto all'osservatorio dalla grande cupola verde su in cima alle colline punteggiate di palme: spero che nessuno abbia avvistato la nostra slitta con un telescopio! Le luci della citt\xE0 laggi\xF9 sembrano non finire mai."
  },
  las_vegas: {
    id: 'las_vegas',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/las_vegas.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/las_vegas_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Che accoglienza scintillante a Las Vegas! La storica insegna al neon brillava sotto le stelle del deserto e le palme illuminate: persino le renne volevano una foto veloce!"
  },
  yosemite: {
    id: 'yosemite',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/yosemite.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/yosemite_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Che vista mozzafiato sulla Yosemite Valley! El Capitan illuminato dalla luna, l'Half Dome innevato e la cascata argentata Bridalveil Fall si stagliavano sopra il lodge luminoso e il fiume Merced."
  },
  san_francisco: {
    id: 'san_francisco',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/san_francisco.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/san_francisco_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Niente nebbia stasera a San Francisco, che fortuna! Le renne si sono divertite un mondo a planare proprio sopra il Golden Gate Bridge, e quel faro luminoso su Alcatraz ci ha guidati dritti verso la Coit Tower!"
  },
  redding: {
    id: 'redding',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/redding.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/redding_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste da Redding! Le renne si sono quasi fermate a mezz'aria per guardare un trenino natalizio snodarsi tra le luci scintillanti lungo il fiume ai piedi del Monte Shasta innevato!"
  },
  eugene: {
    id: 'eugene',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/eugene.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/eugene_1200.webp",
    postmarkDay: 25,
    getMessage: () => "In perfetto orario sopra Eugene, in Oregon! Il vecchio deposito ferroviario in mattoni rossi risplendeva lungo i binari lucidi di pioggia, con ghirlande alle porte e un abete scintillante nella piazza."
  },
  portland: {
    id: 'portland',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/portland.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/portland_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste da Portland, Oregon! Ogni casetta in stile Tudor lungo Peacock Lane brillava sulla strada bagnata dalla pioggia sotto gli alti abeti: sembrava di volare lungo una pista di bastoncini di zucchero!"
  },
  tacoma: {
    id: 'tacoma',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/tacoma.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/tacoma_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho dovuto rallentare la slitta sopra Tacoma! Sorvolando il Foss Waterway, il Murray Morgan Bridge incornicia perfettamente il maestoso Monte Rainier in lontananza. Che vista mozzafiato!"
  },
  seattle: {
    id: 'seattle',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/seattle.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/seattle_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Insonne e scintillante, Seattle! La torre illuminata dal tetto a disco volante, gli eleganti archi bianchi e un traghetto bianco e verde splendevano su Elliott Bay."
  },
  vancouver: {
    id: 'vancouver',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/vancouver.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/vancouver_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Buone feste dal lungomare di Vancouver! Oltre le acque del Burrard Inlet, abbiamo salutato con gioia le cinque vele illuminate sul lungomare, accese di un rosso e un verde festosi ai piedi delle vette innevate."
  },
  prince_george: {
    id: 'prince_george',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/prince_george.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/prince_george_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Lass\xF9, dove il Nechako si unisce al fiume Fraser, a Prince George! Abbiamo attraversato il ponte ferroviario illuminato di Fort George sopra abeti innevati, con l'aurora boreale verde che danzava nel cielo."
  },
  sitka: {
    id: 'sitka',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/sitka.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/sitka_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Lungo la costa fino a Sitka, in Alaska! Ho salutato con la mano i pescherecci illuminati ormeggiati nel porto, mentre le cime innevate delle Three Sisters vegliavano da dietro gli alti abeti di Sitka."
  },
  anchorage: {
    id: 'anchorage',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/anchorage.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/anchorage_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Fuochi d'artificio sopra le acque ghiacciate del Cook Inlet ad Anchorage! Abbiamo volato lontano dai bagliori dei fuochi d'artificio sopra il centro e abbiamo salutato con la mano quella grande stella che brillava sulle cime innevate dei monti Chugach!"
  },
  mcgrath: {
    id: 'mcgrath',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/mcgrath.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/mcgrath_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Ho fatto amicizia a McGrath, in Alaska! Un piccolo aereo da boscaglia rosso con i pattini era parcheggiato proprio accanto a un lodge in tronchi sul fiume Kuskokwim ghiacciato. Che bello vedere un altro esploratore dei cieli invernali!"
  },
  nome_alaska: {
    id: 'nome_alaska',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/nome_alaska.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/nome_alaska_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Forza, ragazzi, forza! Abbiamo appena sorvolato il famoso arco di arrivo in legno di abete rosso a Nome, in Alaska, con l'aurora boreale verde che danza sopra di noi e il ghiaccio marino che va alla deriva sull'acqua."
  },
  lihue: {
    id: 'lihue',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/lihue.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/lihue_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha da Lihue, a Kauai! Le renne hanno rallentato per guardare le cascate gemelle di Wailua tuffarsi in uno specchio d'acqua tra giungla e palme. Dopo questo giro mi servir\xE0 un pisolino in spiaggia!"
  },
  waipahu: {
    id: 'waipahu',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/waipahu.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/waipahu_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha da Waipahu! Che sollievo la brezza calda di Oahu dopo il gelo dell'Alaska. Gi\xF9 all'Hawaii's Plantation Village, le luci delle feste illuminano la sala rossa, i vecchi cottage e le palme."
  },
  molokai: {
    id: 'molokai',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/molokai.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/molokai_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha da Moloka\u02BBi! Abbiamo salutato con la mano l'alto faro bianco sulla penisola di Kalaupapa mentre volavamo oltre le verdi scogliere sul mare."
  },
  maui: {
    id: 'maui',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/maui.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/maui_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Oh, che tuffo spettacolare a Maui! Le megattere balzavano fuori dall'acqua proprio sotto la nostra slitta! Sulla riva, tra le palme illuminate, un albero di Natale brillava ai piedi delle montagne di West Maui. Ormai siamo quasi al traguardo!"
  },
  hilo: {
    id: 'hilo',
    frontUrl: "/santa-tracker/static/v202612262106/img/postcards/hilo.webp",
    frontSmallUrl: "/santa-tracker/static/v202612262106/img/postcards/hilo_1200.webp",
    postmarkDay: 25,
    getMessage: () => "Aloha da Hilo, la nostra ultima tappa. Stasera perfino il Mauna Kea ha la cima innevata, proprio dietro il ponte rosso e le palme. Metti su il bollitore, cara, sto tornando a casa!"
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
preload.images("/santa-tracker/static/v202612262106/img/tracker/marker.png", "/santa-tracker/static/v202612262106/img/tracker/northpole.png");
const year = new Date().getFullYear();
const countdownTo = +Date.UTC(year, 11, 24, 10, 0, 0);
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
    this.trackerOffset = 0;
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
    const jitter = routeJitterRatio * (this.routeJitter || 0) * 1000;
    return +new Date() + (this.trackerOffset || 0) + jitter;
  }
  _updateNow() {
    this.now = this._computeNow();
  }
  get _hasLaunched() {
    return +new Date() + (this.trackerOffset || 0) >= countdownTo;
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
    const remaining = countdownTo - (+new Date() + (this.trackerOffset || 0));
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
    return window.top !== window && +new Date() + (this.trackerOffset || 0) < countdownTo;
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
    const userLocation = Promise.resolve().then(async () => {
      const r = await fetch('https://santa-api.appspot.com/info?client=web');
      const data = await r.json();
      const raw = data.location.split(',');
      return {
        lat: +raw[0],
        lng: +raw[1]
      };
    });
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
    <h1>${"Segui Babbo Natale"}</h1>
  </div>
  ${this._mapNode}
  <div class="overflow">
    <div class="info">
      <div class="explore">
        <div class="row">
          <modvil-arrow dir="down" target="village">${"Esplora"}</modvil-arrow>
        </div>
      </div>
      <modvil-tracker-feed .stops=${this._stops}></modvil-tracker-feed>
      <modvil-tracker-stats .details=${this._details} .arrivalTime=${this._closestArrival - this.now}></modvil-tracker-stats>
      <modvil-tracker-photos .destination=${destination}></modvil-tracker-photos>
    </div>
  </div>
  <div class="buttons ${countdownShown ? 'countdown-shown' : ''}">
    ${this.showPostcards ? html`<modvil-tracker-mailbox ?hidden=${countdownShown} .destinations=${this.destinations} .stops=${this._stops} .atStop=${!countdownShown && Boolean(this._details && this._details.stop && !this._details.home)} .fullscreen=${this.fullscreen} .originProvider=${this._getSantaScreenPoint}></modvil-tracker-mailbox>` : ''}
    <santa-button
      class="fullscreen-btn"
      color="green"
      aria-label=${"Schermo intero"}
      aria-pressed=${this.fullscreen ? 'true' : 'false'}
      title=${"Schermo intero"}
      @click=${this._onFullscreenClick}
    >
      ${this.fullscreen ? html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/></svg>` : html`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>`}
    </santa-button>
    <santa-button aria-label=${"Segui Babbo Natale"} color="green" class=${this._focusOnSanta ? 'gone' : ''} @click=${this._onFocusSantaClick}>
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
  trackerElement.trackerOffset = trackerOffset || 0;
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
      featuredImage.src = "/santa-tracker/static/v202612262106/img/featured/" + featured + '.svg';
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