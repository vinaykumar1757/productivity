let isRunning = false;
let isPaused = false;

let startTime = null;
let pauseTime = null;

let durationMs = 0; // total time in ms
let remainingMs = 0;

export const service = {

    start(durationMinutes) {
        durationMs = durationMinutes * 60 * 1000;
        remainingMs = durationMs;

        startTime = Date.now();
        isRunning = true;
        isPaused = false;

        return {
            message: "Timer started",
            durationMinutes
        };
    },

    stop() {
        isRunning = false;
        isPaused = false;

        return {
            message: "Timer stopped",
            completed: remainingMs <= 0
        };
    },

    pause() {
        if (!isRunning || isPaused)
            return { message: "Timer is not running or already paused" };

        isPaused = true;
        pauseTime = Date.now();

        remainingMs -= (pauseTime - startTime);

        return {
            message: "Timer paused",
            remainingMs
        };
    },

    resume() {
        if (!isPaused)
            return { message: "Timer is not paused" };

        isPaused = false;
        startTime = Date.now();

        return { message: "Timer resumed" };
    },

    status() {
        if (!isRunning)
            return { running: false, message: "No active timer" };

        let currentRemaining = remainingMs;

        if (!isPaused) {
            const now = Date.now();
            currentRemaining -= (now - startTime);
        }

        if (currentRemaining <= 0) {
            isRunning = false;
            return { running: false, completed: true };
        }

        return {
            running: true,
            paused: isPaused,
            remainingMs: currentRemaining,
            remainingMinutes: (currentRemaining / 60000).toFixed(2)
        };
    }
};
