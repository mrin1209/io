import Tank from "../../tank.js";

export default class DoubleBarrel extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 12, 45, ""],
            [2, 12, 42.5, "shotgun"],
            [3, 12, 40, ""],
            [4, 12, 37.5, ""],
            [5, -12, 35, ""],
            [6, -12, 32.5, "shotgun"],
            [7, -12, 30, ""],
            [8, -12, 27.5, ""],
        ].map(([id, y, aim, type]) => ({
            ...this.gun[0],
            id: id,
            y: y,
            reload: 108,
            aim: aim,
            length: 20,
            radius : 5,
            count  : 4, // 同時発射数
            recoil: 0.1 / 4, // 発射反動
            type: type,
        }));

        this.bullet = [
            [1, 4, 120],
            [2, 3.75, 125],
            [3, 3.5, 130],
            [4, 3.25, 135],
            [5, 3, 140],
            [6, 2.75, 145],
            [7, 2.5, 150],
            [8, 2.25, 155],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            armor  : 4, // 弾丸耐久力
            power  : 4, // 攻撃力
            penetration : 4, // 弾丸攻撃力
            speed: speed,
            duration: 90, // 初速持続時間
            deceleration: 2 / 30, // 減速率
            range: range,
            radius   : 5, // 弾丸半径
            recoil : 0.1 / 4 / 2, // 着弾反動
        }));

        super.setup(param);
    }
}