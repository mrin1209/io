import Tank from "../../tank.js";

export default class Missile extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            move : 'rocket',
        }

        this.gun = [
            [15, 175, 8, 90, 10, 7.5, "missile"],
            [-15, 185, 8, 90, 10, 7.5, "missile"],
            [0, 180, 0, 30, 20, 12.5, "missile"],
        ].map(([y, angle, shot, aim, length, radius, type]) => ({
            ...this.gun[0],
            y: y,
            angle: angle,
            reload: 16,
            aim: aim,
            shot: shot,
            length: length,
            radius: radius,
            recoil: 0.75,
            type: type,
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 3 / 2, // 弾丸耐久力
                power  : 20 / 3 / 2, // 攻撃力
                penetration : 20 / 3 / 2, // 弾丸攻撃力
                radius   : 7.5, // 弾丸半径
                recoil : 0.1, // 着弾反動
                type: 'normal',
            }
        ]

        super.setup(param);
    }
}