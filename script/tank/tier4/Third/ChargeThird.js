import Tank from "../../tank.js";

export default class ChargeThird extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 24],
            [12, 16],
            [24, 8],
        ].map(([shot, length ]) => ({
            ...this.gun[0],
            shot: shot,
            length : length,  // 砲身サイズ
            aim    : 5, // 拡散角度
            recoil : 0.1 / 3, // 発射反動
            type: 'charge',
            charge: 300,
            shotRate: 5,
            rapidCharge: true,
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 15, // 弾丸耐久力
                power  : 10, // 攻撃力
                penetration : 15, // 弾丸攻撃力
                recoil : 0.1 / 3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}