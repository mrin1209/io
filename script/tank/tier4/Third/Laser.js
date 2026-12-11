import Tank from "../../tank.js";

export default class Laser extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 30],
            [7, 24],
            [14, 18],
            [21, 12],
            [28, 6],
        ].map(([shot, length ]) => ({
            ...this.gun[0],
            reload: 35,
            shot: shot,
            length : length,  // 砲身サイズ
            aim    : 2.5, // 拡散角度
            recoil : 0.1 / 5, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 7.5, // 弾丸耐久力
                power  : 7.5, // 攻撃力
                penetration : 7.5, // 弾丸攻撃力
                radius   : 7.5, // 弾丸半径
                recoil : 0.1 / 5, // 着弾反動
            }
        ]

        super.setup(param);
    }
}