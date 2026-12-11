import Tank from "../../tank.js";

export default class AutoSmash extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            power  : 50,  // 機体攻撃力
            penetration : 50, // 弾丸攻撃力
            armor  : 150, // 機体体力
            regeneration: 400, // 再生時間
            heal: 0.5, // 再生力
            move : 'smash',
        }

        this.gun = [
            {
                x: 0,
                y: 0,
                angle: 0,
                length: 3,
                drones: [],
                type: 'smash',
            },
            {
                ...this.gun[0],
                id: 1,
                aim    : 0, // 拡散角度
                radius : 7.5, // 砲身太さ
                recoil : 0, // 発射反動
                type: 'auto',
            }
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                armor  : 12.5, // 弾丸耐久力
                power  : 12.5, // 攻撃力
                penetration : 12.5, // 弾丸攻撃力
                radius : 7.5, // 砲身太さ
                type: 'auto',
            }
        ]

        super.setup(param);
    }
}