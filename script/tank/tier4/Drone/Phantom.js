import Tank from "../../tank.js";

export default class Phantom extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            type: 'transparent',
        }

        this.gun = [
            {
                ...this.gun[0],
                reload: 90,
                radius: 7.5,
                length: 10,
                recoil : 0, // 発射反動
                type: 'drone',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                type: 'drone',
            }
        ]

        super.setup(param);
    }
}