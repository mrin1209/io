import Tank from "../../tank.js";

export default class OverBurst extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 25],
            [4, 20],
            [8, 15],
        ].map(([shot, length]) => ({
            ...this.gun[0],
            shot: shot,
            reload: 72,
            length : length,  // 砲身サイズ
            aim    : 5, // 拡散角度
            recoil : 0.1, // 発射反動
            type: 'overHeat',
            overHeat: 600,
            shotRate: 2,
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20, // 弾丸耐久力
                power  : 17.5, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                recoil : 0.1, // 着弾反動
            }
        ]

        super.setup(param);
    }
}