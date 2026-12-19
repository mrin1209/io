import Tank from "../../tank.js";

export default class Charge extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                length: 25,
                type: 'charge',
                charge: 300,
                shotRate: 5,
                rapidCharge: true,
            },
        ]

        super.setup(param);
    }
}