export default class Input {
    constructor(p, game) {
        this.p = p;
        this.game = game;
    }

    pressed(x, y) {
        this.game.pressed(x, y)
    }

    released(x, y) {
        this.game.released();
    }

    mouseIsPressed(mx, my) {
        this.game.mouseIsPressed(mx, my);
    }

    mouseIsReleased(mx, my) {
        this.game.mouseIsReleased(mx, my);
    }

    mouseWheel(delta) {
        this.game.mouseWheel(delta);
    }

    keyPressed(key) {
        this.game.keyPressed(key);
    }

    keyReleased(key) {
        this.game.keyReleased(key);
    }

    keyIsPressed(key) {
        let dx = 0;
        let dy = 0;

        if (this.p.keyIsDown('a')) dx -= 1;
        if (this.p.keyIsDown('d')) dx += 1;
        if (this.p.keyIsDown('w')) dy -= 1;
        if (this.p.keyIsDown('s')) dy += 1;

        // 斜め移動が早くならないよう制御
        if (dx !== 0 && dy !== 0) {
            dx *= Math.SQRT1_2;
            dy *= Math.SQRT1_2;
        }

        this.game.move(dx, dy);

        if (this.p.keyIsDown('Space')) {
            this.game.treeDraw(key)
        } else {
            this.game.treeReset(key)
        }
    }

    keyIsReleased() {
        let dx = 0;
        let dy = 0;

        this.game.move(dx, dy);
    }
}