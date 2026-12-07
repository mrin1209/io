import Tank from "../../tank.js";

export default class Handler extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0],
            [180],
        ].map(([angle, shot]) => ({
            ...this.gun[0],
            angle: angle,
            reload: 108,
            recoil : 0, // 発射反動
            type: 'drone',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                type: 'drone',
            }
        ]

        super.setup(param);
    }
}