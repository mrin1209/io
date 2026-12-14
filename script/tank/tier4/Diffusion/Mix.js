import Tank from "../../tank.js";

export default class Mix extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [3, 16, 8, 15, 25, 5, 0.05],
            [1, 36, 0, 20, 20, 10, 0.1],
            [2, 108, 16, 10, 10, 15, 0.5],
        ].map(([id, reload, shot, aim, length, radius, recoil ]) => ({
            ...this.gun[0],
            id: id,
            reload: reload,
            shot: shot,
            aim    : aim, // 拡散角度
            length : length,  // 砲身サイズ
            radius: radius,
            recoil : recoil, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            [1, 10, 20, 10, 0.1],
            [2, 20, 100, 15, 0.05],
            [3, 4, 4, 5, 0.5],
        ].map(([id, power, armor, radius, recoil]) => ({
            ...this.bullet[0],
            id: id,
            armor  : armor, // 弾丸耐久力
            power  : power, // 攻撃力
            penetration : armor, // 弾丸攻撃力
            radius   : radius, // 弾丸半径
            recoil : recoil, // 着弾反動
        }));

        super.setup(param);
    }
}