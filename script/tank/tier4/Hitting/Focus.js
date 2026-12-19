import Tank from "../../tank.js";
import Config from "../../../config/config.js";

export default class Focus extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [15, 10],
            [-15, -10],
            [7.5, 5],
            [-7.5, -5],
            [0, 0],
        ].map(([y, angle]) => ({
            ...this.gun[0],
            y: y,
            reload : 72, // 連射速度
            angle: angle,
            radius : 7.5, // 砲身太さ
            aim    : 0, // 拡散角度
            recoil : 0.1 / 5, // 発射反動
            type: 'normal',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 15, // 弾丸耐久力
                power  : 15, // 攻撃力
                penetration : 15, // 弾丸攻撃力
                radius   : 7.5, // 弾丸半径
                recoil : 0.1 / 5, // 着弾反動
            }
        ]

        super.setup(param);
    }

    shot(mx, my) {
        if (mx && my) {
            const zoom = Math.max(
                this.p.width / (Config.view.width / this.tank.zoom),
                this.p.height / (Config.view.height / this.tank.zoom)
            );

            const dx = (mx - this.p.width / 2) / zoom;
            const dy = (my - this.p.height / 2) / zoom;

            this.gun.forEach(gun => {
                const gunX =
                    gun.x * Math.cos(this.angle) -
                    gun.y * Math.sin(this.angle);

                const gunY =
                    gun.x * Math.sin(this.angle) +
                    gun.y * Math.cos(this.angle);

                const x = dx - gunX;
                const y = dy - gunY;

                const targetAngle = Math.atan2(y, x);

                gun.angle = (targetAngle - this.angle) * 180 / Math.PI;
            });
        }

        return super.shot(mx, my);
    }
}