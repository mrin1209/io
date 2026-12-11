import Tank from "../../tank.js";

export default class LockOn extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [10, 20, 17.5],
            [-10, -20, 17.5],
            [6, 2.5, 20],
            [-6, -2.5, 20],
        ].map(([y, angle,length]) => ({
            ...this.gun[0],
            y: y,
            angle: angle,
            reload : 27, // 連射速度
            aim    : 20, // 拡散角度
            length : length,  // 砲身サイズ
            radius   : 5, // 砲身太さ
            recoil: 0.1 / 4 / 2, // 発射反動
            type: "homing",
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 4, // 弾丸耐久力
                power  : 4, // 攻撃力
                penetration : 4, // 弾丸攻撃力
                duration: 90, // 初速持続時間
                deceleration: 2 / 30, // 減速率
                range  : 120, // 消滅時間
                radius   : 5, // 弾丸半径
                recoil : 0.1 / 4 / 2, // 着弾反動
                type: 'homing',
            }
        ]

        super.setup(param);
    }
}