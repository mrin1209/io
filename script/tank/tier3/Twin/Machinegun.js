import Tank from "../../tank.js";

export default class Machinegun extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [16, 8, 10],
            [-16, 8, 10],
            [6, 0, 15],
            [-6, 0, 15],
        ].map(([y, shot, length]) => ({
            ...this.gun[0],
            y: y,
            shot: shot,
            reload : 16, // 連射速度
            aim    : 20, // 拡散角度
            length : length,  // 砲身サイズ
            radius   : 4, // 砲身太さ
            recoil: 0.1 / 4 / 2, // 発射反動
            type: "normal",
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 3.75, // 弾丸耐久力
                power  : 3.75, // 攻撃力
                penetration : 3.75, // 弾丸攻撃力
                duration: 90, // 初速持続時間
                deceleration: 2 / 30, // 減速率
                range  : 120, // 消滅時間
                radius   : 4, // 弾丸半径
                recoil : 0.1 / 4 / 2, // 着弾反動
            }
        ]

        super.setup(param);
    }
}