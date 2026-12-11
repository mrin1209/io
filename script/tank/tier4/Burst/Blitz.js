import Tank from "../../tank.js";

export default class Blitz extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 30],
            [4, 25],
            [8, 20],
            [12, 15],
            [16, 10],
        ].map(([shot, length]) => ({
            ...this.gun[0],
            shot: shot,
            reload: 108,
            length : length,  // 砲身サイズ
            aim    : 2.5, // 拡散角度
            recoil : 0.1, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 17.5, // 弾丸耐久力
                power  : 17.5, // 攻撃力
                penetration : 17.5, // 弾丸攻撃力
                recoil : 0.1, // 着弾反動
            }
        ]

        super.setup(param);
    }
}