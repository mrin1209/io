import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Gardener extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 45, "shotgun"],
            [2, 40, ""],
            [3, 35, ""],
            [4, 30, ""],
            [1, 25, ""],
            [2, 20, ""],
            [3, 15, ""],
            [4, 10, ""],
        ].map(([id, aim, type]) => ({
            ...this.gun[0],
            id: id,
            aim: aim,
            length: 15,
            radius : 12.5,
            type: type,
        }));

        this.bullet = [
            [1, 2, 60],
            [2, 1.75, 65],
            [3, 1.5, 70],
            [4, 1.25, 75],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            speed: speed,
            range: range,
        }));

        this.previewColor = Color.red;

        super.setup(param);
    }
}