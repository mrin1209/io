import Tank from "../../tank.js";

export default class DoubleBarrel extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 12, 25, ""],
            [2, 12, 20, "shotgun"],
            [3, 12, 15, ""],
            [4, 12, 10, ""],
            [1, -12, 25, ""],
            [2, -12, 20, "shotgun"],
            [3, -12, 15, ""],
            [4, -12, 10, ""],
        ].map(([id, y, aim, type]) => ({
            ...this.gun[0],
            id: id,
            y: y,
            reload: 144,
            aim: aim,
            length: 20,
            radius : 7.5,
            type: type,
        }));

        this.bullet = [
            [1, 4, 120],
            [2, 3.75, 130],
            [3, 3.5, 140],
            [4, 3.25, 150],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            armor  : 15, // 弾丸耐久力
            power  : 15, // 攻撃力
            penetration : 15, // 弾丸攻撃力
            speed: speed,
            range: range,
        }));

        super.setup(param);
    }
}