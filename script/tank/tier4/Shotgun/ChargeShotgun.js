import Tank from "../../tank.js";

export default class ChargeShotgun extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 25],
            [2, 20],
            [3, 15],
            [4, 10],
        ].map(([id, aim, type]) => ({
            ...this.gun[0],
            id: id,
            reload: 90,
            aim: aim,
            length: 20,
            type: 'charge',
            charge: 300,
            shotRate: 5,
            rapidCharge: false,
        }));

        this.bullet = [
            [1, 4, 120],
            [2, 3.75, 130],
            [3, 3.5, 140],
            [4, 3.25, 150],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            power  : 15, // 攻撃力
            speed: speed,
            range: range,
        }));

        super.setup(param);
    }
}