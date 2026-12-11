import Tank from "../../tank.js";

export default class Gatling extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [20, 12, 5],
            [-20, 12, 5],
            [14, 6, 10],
            [-14, 6, 10],
            [7, 0, 15],
            [-7, 0, 15],
        ].map(([y, shot, length]) => ({
            ...this.gun[0],
            y: y,
            shot: shot,
            reload : 18, // 連射速度
            aim    : 45, // 拡散角度
            length : length,  // 砲身サイズ
            radius   : 5, // 砲身太さ
            recoil: 0.1 / 8 / 2, // 発射反動
            type: "normal",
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
                recoil : 0.1 / 8 / 2, // 着弾反動
            }
        ]

        super.setup(param);
    }
}