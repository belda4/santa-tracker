// Santa Tracker must still open when browser storage is readable but
// writes are blocked, or when accessing storage throws altogether.
// Keep an in-memory copy for this page so callers can use the normal
// localStorage property syntax without each one needing a try/catch.
let realStorage = null;
try {
  realStorage = window.localStorage;
} catch (e) {
  realStorage = null;
}

const memory = new Map();
const removed = new Set();

function readValue(key) {
  key = String(key);
  if (memory.has(key)) {
    return memory.get(key);
  }
  if (removed.has(key) || !realStorage) {
    return null;
  }
  try {
    return realStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function writeValue(key, value) {
  key = String(key);
  value = String(value);
  try {
    if (!realStorage) {
      throw new Error('localStorage unavailable');
    }
    realStorage.setItem(key, value);
    memory.delete(key);
  } catch (e) {
    memory.set(key, value);
  }
  removed.delete(key);
}

function removeValue(key) {
  key = String(key);
  memory.delete(key);
  try {
    if (!realStorage) {
      throw new Error('localStorage unavailable');
    }
    realStorage.removeItem(key);
    removed.delete(key);
  } catch (e) {
    removed.add(key);
  }
}

function storedKeys() {
  const keys = [];
  if (realStorage) {
    try {
      for (let i = 0; i < realStorage.length; i++) {
        const key = realStorage.key(i);
        if (key !== null && !removed.has(key) && !keys.includes(key)) {
          keys.push(key);
        }
      }
    } catch (e) {}
  }
  for (const key of memory.keys()) {
    if (!keys.includes(key)) {
      keys.push(key);
    }
  }
  return keys;
}

const methods = {
  getItem(key) {
    return readValue(key);
  },
  setItem(key, value) {
    writeValue(key, value);
  },
  removeItem(key) {
    removeValue(key);
  },
  clear() {
    const keys = new Set([...storedKeys(), ...removed]);
    memory.clear();
    try {
      if (!realStorage) {
        throw new Error('localStorage unavailable');
      }
      realStorage.clear();
      removed.clear();
    } catch (e) {
      removed.clear();
      for (const key of keys) {
        removed.add(key);
      }
    }
  },
  key(index) {
    const keys = storedKeys();
    return index >= 0 && index < keys.length ? keys[index] : null;
  }
};

const localStorage = new Proxy({}, {
  get(target, property) {
    if (property === 'length') {
      return storedKeys().length;
    }
    if (Object.prototype.hasOwnProperty.call(methods, property)) {
      return methods[property];
    }
    if (typeof property === 'string') {
      const value = readValue(property);
      return value === null ? undefined : value;
    }
    return undefined;
  },
  set(target, property, value) {
    if (typeof property === 'string') {
      writeValue(property, value);
    }
    return true;
  },
  deleteProperty(target, property) {
    if (typeof property === 'string') {
      removeValue(property);
    }
    return true;
  },
  has(target, property) {
    return property === 'length' ||
      Object.prototype.hasOwnProperty.call(methods, property) ||
      (typeof property === 'string' && readValue(property) !== null);
  },
  ownKeys() {
    return storedKeys();
  },
  getOwnPropertyDescriptor(target, property) {
    if (typeof property === 'string') {
      const value = readValue(property);
      if (value !== null) {
        return {
          value,
          writable: true,
          enumerable: true,
          configurable: true
        };
      }
    }
    return undefined;
  }
});

export { localStorage as l };
