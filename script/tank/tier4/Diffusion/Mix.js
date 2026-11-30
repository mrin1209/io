import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Mix extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [3, 16, 24, 25, 25, 5, 0.05],
            [1, 36, 0, 15, 20, 10, 0.1],
            [2, 72, 12, 5, 10, 15, 0.5],
        ].map(([id, reload, shot, aim, length, radius, recoil ]) => ({
            ...this.gun[0],
            id: id,
            reload: reload,
            shot: shot,
            aim    : aim, // 拡散角度
            length : length,  // 砲身サイズ
            radius: radius,
            recoil : recoil, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            [1, 20, 10, 0.1],
            [2, 5, 15, 0.05],
            [3, 30, 5, 0.5],
        ].map(([id, power, radius, recoil]) => ({
            ...this.bullet[0],
            id: id,
            armor  : power, // 弾丸耐久力
            power  : power, // 攻撃力
            penetration : power, // 弾丸攻撃力
            radius   : radius, // 弾丸半径
            recoil : recoil, // 着弾反動
        }));

        this.previewColor = Color.blue;

        super.setup(param);
    }
}