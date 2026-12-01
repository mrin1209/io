export default class Watch {
    constructor() {
        this.watch = null; 
    }

    changeWatch(tank) {
        if (!tank) return;
        if (!tank.get().active) return;
        if (tank.get().type === 'player') return;

        this.watch = tank;
        this.player = null;
    }

    setWatch(tanks) {
        this.watch = tanks
            .filter(tank =>
                tank.get().active &&
                tank.get().type === 'cpu'
            )
            .sort((a, b) =>
                b.get().level - a.get().level
            )[0] ?? null;

        return this.watch;
    }

    clearWatch() {
        this.watch = null;
    }
}