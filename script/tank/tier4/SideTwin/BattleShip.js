import Tank from "../../tank.js";

export default class BattleShip extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [8, 90, 18],
            [-8, 90, 0],
            [8, 270, 18],
            [-8, 270, 0],
        ].map(([y,angle, shot]) => ({
            ...this.gun[0],
            y: y,
            angle: angle,
            reload: 36,
            shot: shot,
            radius : 10, // 砲身太さ
            recoil : 0, // 発射反動
            type: 'battleShip',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                speed: 3,
                armor  : 7.5, // 弾丸耐久力
                power  : 7.5, // 攻撃力
                penetration : 7.5, // 弾丸攻撃力
                radius : 4, // 砲身太さ
                recoil : 0.1, // 着弾反動
                type: 'battleShip',
            }
        ]

        super.setup(param);
    }
}