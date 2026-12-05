import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Radar extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 0],
            [90, 16],
            [180, 0],
            [270, 16],
        ].map(([angle, shot]) => ({
            ...this.gun[0],
            angle: angle,
            shot: shot,
            recoil : 0, // 発射反動
            type: 'homing',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                type: 'homing',
            }
        ]

        super.setup(param);
    }
}