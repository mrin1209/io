import Tank from "../../tank.js";

export default class OverSpeed extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.9, // ズーム率
        }

        this.gun = [
            {
                ...this.gun[0],
                aim    : 7.5, // 拡散角度
                length : 20,  // 砲身長さ
                recoil : 0.2, // 発射反動
                type: 'overHeat',
                overHeat: 600,
                shotRate: 2,
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed : 6, // 弾丸速度
                armor : 25, // 弾丸耐久力
                penetration : 25, // 弾丸攻撃力
                duration: 100, // 初速持続時間
                recoil : 0.2, // 発射反動
            }
        ]
        super.setup(param);
    }
}