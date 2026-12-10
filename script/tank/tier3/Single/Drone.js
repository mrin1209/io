import Tank from "../../tank.js";

export default class Drone extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                reload: 108,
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