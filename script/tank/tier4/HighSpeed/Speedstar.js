import Tank from "../../tank.js";

export default class Speedstar extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.8, // ズーム率
        }

        this.gun = [
            {
                ...this.gun[0],
                aim    : 5, // 拡散角度
                length : 25,  // 砲身長さ
                recoil : 0.3, // 発射反動
                type: 'highSpeed'
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 8, // 弾丸速度
                armor  : 30, // 弾丸耐久力
                power  : 30, // 弾丸耐久力
                penetration : 30, // 弾丸攻撃力
                duration: 75, // 初速持続時間
                recoil : 0.3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}