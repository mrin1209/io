import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class DoubleBarrel extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [1, 12, 25, ""],
            [2, 12, 20, "shotgun"],
            [3, 12, 15, ""],
            [4, 12, 10, ""],
            [1, -12, 25, ""],
            [2, -12, 20, "shotgun"],
            [3, -12, 15, ""],
            [4, -12, 10, ""],
        ].map(([id, y, aim, type]) => ({
            ...this.gun[0],
            id: id,
            y: y,
            reload: 72,
            aim: aim,
            length: 20,
            radius : 7.5,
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