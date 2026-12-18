import Tank from "../../tank.js";

export default class Charge extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                type: 'normal',
                charge: 
            },
        ]

        super.setup(param);
    }

    shot(mx, my) {
        if (mx, my) {
            console.log('test');
        }
    }
}