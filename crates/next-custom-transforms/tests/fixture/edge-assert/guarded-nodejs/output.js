if (typeof clearImmediate === 'function') {
    console.log(clearImmediate());
}

const scheduleTimeoutA = typeof setImmediate === 'function' ? setImmediate : setTimeout;
const scheduleTimeoutB = typeof setImmediate !== 'function' ? setTimeout : setImmediate;
