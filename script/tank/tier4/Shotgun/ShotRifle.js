import Tank from "../../tank.js";

export default class ShotRifle extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.9, // ズーム率
        }

        this.gun = [
            [1, "shotgun"],
            [2, ""],
            [3, ""],
        ].map(([id,  type]) => ({
            ...this.gun[0],
            id: id,
            reload: 108,
            aim    : 5, // 拡散角度
            length : 25,  // 砲身長さ
            recoil : 0.3, // 発射反動
            type: type,
        }));

        this.bullet = [
            [1, 6, 140],
            [2, 5.75, 150],
            [3, 5.5, 160],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            speed: speed,
            armor  : 15, // 弾丸耐久力
            power  : 25, // 攻撃力
            penetration : 15, // 弾丸攻撃力
            duration: 100, // 初速持続時間
            deceleration: 3 / 30, // 減速率
            range: range,
        }));

        super.setup(param);
    }
}