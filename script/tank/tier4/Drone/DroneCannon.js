import Tank from "../../tank.js";

export default class DroneCannon extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                id: 1,
                reload : 72, // 連射速度
                aim    : 7.5, // 拡散角度
                radius : 15, // 砲身太さ
                recoil : 0.3, // 発射反動
                type: 'normal',
            },
            {
                ...this.gun[0],
                id: 2,
                angle: 180,
                reload: 108,
                radius: 7.5,
                length: 10,
                recoil : 0, // 発射反動
                max : 4,
                type: 'drone',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                armor  : 200, // 弾丸耐久力
                power  : 50, // 攻撃力
                penetration : 200, // 弾丸攻撃力
                radius : 15, // 砲身太さ
                recoil : 0.3, // 着弾反動
            },
            {
                ...this.bullet[0],
                id: 2,
                armor  : 20, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                type: 'drone',
            }
        ]

        super.setup(param);
    }
}