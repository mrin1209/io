import Tank from "../../tank.js";

export default class ChargeCannon extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                reload : 90, // 連射速度
                aim    : 7.5, // 拡散角度
                radius : 15, // 砲身太さ
                recoil : 0.3, // 発射反動
                type: 'charge',
                charge: 300,
                shotRate: 5,
                rapidCharge: false,
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 200, // 弾丸耐久力
                power  : 50, // 攻撃力
                penetration : 200, // 弾丸攻撃力
                radius : 15, // 砲身太さ
                recoil : 0.3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}