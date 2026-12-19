import Tank from "../../tank.js";

export default class OverHeat extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                type: 'overHeat',
                overHeat: 600,
                shotRate: 2,
            },
        ]

        super.setup(param);
    }
}