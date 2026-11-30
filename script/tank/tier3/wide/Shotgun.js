import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Shotgun extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 25, "shotgun"],
            [2, 20, ""],
            [3, 15, ""],
            [4, 10, ""],
        ].map(([id, aim, type]) => ({
            ...this.gun[0],
            id: id,
            reload: 72,
            aim: aim,
            length: 20,
            type: type,
        }));

        this.bullet = [
            [1, 4, 150],
            [2, 3.75, 160],
            [3, 3.5, 170],
            [4, 3.25, 180],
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