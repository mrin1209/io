import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Rocket extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            move : 'rocket',
        }

        this.gun = [
            [1, 0, 0, 0.1],
            [2, 135, 16, 0.5],
            [2, 225, 16, 0.5],
        ].map(([id, angle, shot, recoil]) => ({
            ...this.gun[0],
            id: id,
            angle: angle,
            shot: shot,
            recoil: recoil,
            type: "normal",
        }));

        this.bullet = [
            [1, 20],
            [2, 10],
            [2, 10],
        ].map(([id, power]) => ({
            ...this.bullet[0],
            id: id,
            armor  : power, // 弾丸耐久力
            power  : power, // 攻撃力
            penetration : power, // 弾丸攻撃力
        }));

        super.setup(param);
    }
}