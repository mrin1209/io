import Tank from "../tank.js";
import Color from "../../config/color.js";

export default class Side extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 0],
            [180, 16],
        ].map(([angle, shot]) => ({
            ...this.gun[0],
            angle: angle,
            shot: shot,
            recoil : 0, // 発射反動
            type: 'normal',
        }));

        this.previewColor = Color.red;

        super.setup(param);
    }
}