import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Octopus extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [45, 16],
            [135, 16],
            [225, 16],
            [315, 16],
            [0, 0],
            [90, 0],
            [180, 0],
            [270, 0],
        ].map(([angle, shot]) => ({
            ...this.gun[0],
            angle: angle,
            shot: shot,
            recoil : 0, // 発射反動
            type: 'normal',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                radius   : 7.5, // 弾丸半径
            }
        ]

        this.previewColor = Color.red;

        super.setup(param);
    }
}