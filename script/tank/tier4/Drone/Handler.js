import Tank from "../../tank.js";

export default class Handler extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [90],
            [270],
        ].map(([angle]) => ({
            ...this.gun[0],
            angle: angle,
            reload: 144,
            recoil : 0, // 発射反動
            type: 'drone',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                type: 'drone',
            }
        ]

        super.setup(param);
    }
}