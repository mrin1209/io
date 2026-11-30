import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class MicroShot extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 16, 15, 10, "shotgun"],
            [2, -16, 15, 10, "shotgun"],
            [3, 6, 15, 15, "shotgun"],
            [4, -6, 15, 15, "shotgun"],
            [5, 16, 45, 10, ""],
            [6, -16, 45, 10, ""],
            [7, 6, 45, 15, ""],
            [8, -6, 45, 15, ""],
        ].map(([id, y, aim, length, type]) => ({
            ...this.gun[0],
            id: id,
            y: y,
            reload : 72, // 連射速度
            aim: aim,
            length: length,
            radius   : 4, // 砲身太さ
            count  : 2, // 同時発射数
            recoil: 0.1 / 4, // 発射反動
            type: type,
        }));

        this.bullet = [
            [1, 4, 160],
            [2, 3.75, 162],
            [3, 3.5, 165],
            [4, 3.25, 168],
            [5, 3, 171],
            [6, 2.75, 174],
            [7, 2.5, 177],
            [8, 2.25, 180],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            speed: speed,
            armor  : 20 / 4, // 弾丸耐久力
            power  : 20 / 4, // 攻撃力
            penetration : 20 / 4, // 弾丸攻撃力
            radius   : 4, // 弾丸半径
            recoil : 0.1 / 4, // 着弾反動
            range: range,
        }));

        this.previewColor = Color.red;

        super.setup(param);
    }
}