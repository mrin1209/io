import Tank from "../../tank.js";

export default class AutoDrone extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                id: 1,
                reload: 108,
                recoil : 0, // 発射反動
                max : 4,
                type: 'drone',
            },
            {
                ...this.gun[0],
                id: 2,
                aim    : 0, // 拡散角度
                radius : 7.5, // 砲身太さ
                recoil : 0, // 発射反動
                type: 'auto',
            }
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                armor  : 20, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                type: 'drone',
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