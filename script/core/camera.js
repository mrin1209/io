import Config from "../config/config.js";

export default class Camera {
    constructor(p) {
        this.p = p;
    }

    run(target) {
        const p = this.p;

        const zoom = target.class === "object"
            ? 1
            : target.zoom
                ? Math.max(
                    p.width / (Config.view.width / target.zoom),
                    p.height / (Config.view.height / target.zoom)
                )
                : Math.max(
                    p.width / Config.map.width,
                    p.height / Config.map.height
                );

        const width = p.width / zoom;
        const height = p.height / zoom;

        p.translate(p.width / 2, p.height / 2);
        p.scale(zoom);
        p.translate(-target.x, -target.y);

        return {
            left: target.x - width / 2,
            right: target.x + width / 2,
            top: target.y - height / 2,
            bottom: target.y + height / 2,
        };
    }
}
