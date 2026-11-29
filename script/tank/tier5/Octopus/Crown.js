import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Crown extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [22.5, 16, 15],
            [67.5, 16, 15],
            [112.5, 16, 15],
            [157.5, 16, 15],
            [202.5, 16, 15],
            [247.5, 16, 15],
            [292.5, 16, 15],
            [337.5, 16, 15],
            [45, 0, 20],
            [135, 0, 20],
            [225, 0, 20],
            [315, 0, 20],
            [0, 0, 20],
            [90, 0, 20],
            [180, 0, 20],
            [270, 0, 20],
        ].map(([angle, shot, length]) => ({
            ...this.gun[0],
            angle: angle,
            shot: shot,
            length: length,
            recoil : 0, // 発射反動
            type: 'normal',
        }));

        this.previewColor = Color.red;

        super.setup(param);
    }
}