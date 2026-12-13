import Tank from "../../tank.js";

export default class MicroTrap extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [10, 0],
            [-10, 8],
        ].map(([y, shot]) => ({
            ...this.gun[0],
            y: y,
            shot: shot,
            reload : 18, // 連射速度
            aim    : 20, // 拡散角度
            radius   : 5, // 砲身太さ
            recoil : 0, // 発射反動
            type: 'trap',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 3, // 弾丸速度
                armor  : 30, // 弾丸耐久力
                power  : 10, // 攻撃力
                penetration : 50, // 弾丸攻撃力
                duration: 30, // 初速持続時間
                deceleration: 3 / 30, // 減速率
                range  : 300, // 消滅時間
                radius : 5, // 弾丸半径
                recoil : 0, // 着弾反動
                type: 'trap',
            }
        ]

        super.setup(param);
    }
}