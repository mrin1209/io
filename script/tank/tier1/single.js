import Tank from "../tank.js";

export default class Single extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                type: 'normal'
            },
        ]

        super.setup(param);
    }
}