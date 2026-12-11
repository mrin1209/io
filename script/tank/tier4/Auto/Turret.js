import Tank from "../../tank.js";

export default class Turret extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0],
            [120],
            [240],
        ].map(([angle]) => ({
                ...this.gun[0],
                x: this.tank.radius,
                angle: angle,
                aim    : 0, // 拡散角度
                radius : 7.5, // 砲身太さ
                recoil : 0, // 発射反動
                type: 'turret',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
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