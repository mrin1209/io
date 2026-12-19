import Tank from "../../tank.js";

export default class OverTwin extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [10, 0],
            [-10, 16],
        ].map(([y, shot]) => ({
            ...this.gun[0],
            y: y,
            shot: shot,
            radius : 7.5, // 砲身太さ
            recoil : 0.1 / 2, // 発射反動
            type: 'overHeat',
            overHeat: 600,
            shotRate: 2,
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 15, // 弾丸耐久力
                power  : 12.5, // 攻撃力
                penetration : 15, // 弾丸攻撃力
                radius : 7.5, // 砲身太さ
                recoil : 0.1 / 2, // 着弾反動
            }
        ]

        super.setup(param);
    }
}