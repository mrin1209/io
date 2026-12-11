import Tank from "../../tank.js";

export default class AutoMachinegun extends Tank {
    constructor(param) {
        super(param);

        const baseGun = this.gun[0];

        this.gun = [
            [16, 9, 10],
            [-16, 9, 10],
            [6, 0, 15],
            [-6, 0, 15],
        ].map(([y, shot, length]) => ({
            ...baseGun,
            id: 1,
            y: y,
            shot: shot,
            reload : 18, // 連射速度
            aim    : 20, // 拡散角度
            length : length,  // 砲身サイズ
            radius   : 5, // 砲身太さ
            recoil: 0.1 / 4 / 2, // 発射反動
            type: "normal",
        }));

        this.gun.push(
            {
                ...baseGun,
                id: 2,
                aim    : 0, // 拡散角度
                radius : 7.5, // 砲身太さ
                recoil : 0, // 発射反動
                type: 'auto',
            }
        )

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                armor  : 4, // 弾丸耐久力
                power  : 4, // 攻撃力
                penetration : 4, // 弾丸攻撃力
                duration: 90, // 初速持続時間
                deceleration: 2 / 30, // 減速率
                range  : 120, // 消滅時間
                radius   : 5, // 弾丸半径
                recoil : 0.1 / 4 / 2, // 着弾反動
            },
            {
                ...this.bullet[0],
                id: 2,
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