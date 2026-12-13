import Tank from "../../tank.js";

export default class Homing extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                length: 25,
                type: 'homing'
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 25, // 弾丸耐久力
                penetration : 25, // 弾丸攻撃力
                homing  : 90, // 追尾
                type: 'homing'
            }
        ]

        super.setup(param);
    }
}