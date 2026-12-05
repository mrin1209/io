import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Seeker extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [7.5, 15, 0],
            [-7.5, -15, 0],
            [7.5, 195, 0],
            [-7.5, 165, 0],
        ].map(([y, angle, shot]) => ({
            ...this.gun[0],
            y: y,
            angle: angle,
            shot: shot,
            recoil : 0, // 発射反動
            radius: 7.5,
            type: 'homing',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                radius: 7.5,
                type: 'homing',
            }
        ]

        super.setup(param);
    }
}