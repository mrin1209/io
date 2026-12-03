import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class SideGunner extends Tank {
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
            aim    : 25, // 拡散角度
            recoil : 0, // 発射反動
            type: 'wide',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                power  : 25, // 攻撃力
                recoil : 0, // 着弾反動
            }
        ]

        this.previewColor = Color.yellow;

        super.setup(param);
    }
}