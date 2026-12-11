import Tank from "../../tank.js";

export default class Shotgun extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 25, "shotgun"],
            [2, 20, ""],
            [3, 15, ""],
            [4, 10, ""],
        ].map(([id, aim, type]) => ({
            ...this.gun[0],
            id: id,
            reload: 72,
            aim: aim,
            length: 20,
            type: type,
        }));

        this.bullet = [
            [1, 4, 150],
            [2, 3.75, 160],
            [3, 3.5, 170],
            [4, 3.25, 180],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            armor  : 12.5, // 弾丸耐久力
            power  : 12.5, // 攻撃力
            penetration : 12.5, // 弾丸攻撃力
            speed: speed,
            range: range,
        }));

        super.setup(param);
    }
}