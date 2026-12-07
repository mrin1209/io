import Tank from "../../tank.js";

export default class BattleShip extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [8, 90, 16],
            [-8, 90, 0],
            [8, 270, 0],
            [-8, 270, 16],
        ].map(([y,angle, shot]) => ({
            ...this.gun[0],
            y: y,
            angle: angle,
            reload: 32,
            shot: shot,
            radius : 10, // 砲身太さ
            recoil : 0, // 発射反動
            type: 'battleShip',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                speed: 3,
                armor  : 20 / 4, // 弾丸耐久力
                power  : 20 / 4, // 攻撃力
                penetration : 20 / 4, // 弾丸攻撃力
                duration: 120, // 初速持続時間
                deceleration: 2 / 60, // 減速率
                range  : 180, // 消滅時間
                radius : 4, // 砲身太さ
                recoil : 0.1, // 着弾反動
                type: 'battleShip',
            }
        ]

        super.setup(param);
    }
}