import Tank from "../../tank.js";

export default class AutoDrone extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                id: 1,
                reload: 90,
                recoil : 0, // 発射反動
                type: 'drone',
            },
            {
                ...this.gun[0],
                id: 2,
                aim    : 0, // 拡散角度
                radius : 7.5, // 砲身太さ
                recoil : 0, // 発射反動
                type: 'auto',
            }
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                type: 'drone',
            },
            {
                ...this.bullet[0],
                id: 2,
                type: 'auto',
            }
        ]

        super.setup(param);
    }
}