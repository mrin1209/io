import Tank from "../../tank.js";

export default class Single extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                reload : 27, // 連射速度
                aim    : 5, // 拡散角度
                recoil : 0.1, // 発射反動
                type: 'normal'
            }
        ]

        super.setup(param);
    }
}