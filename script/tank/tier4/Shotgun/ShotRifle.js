import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class ShotRifle extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.9, // ズーム率
        }

        this.gun = [
            [1, 5, "shotgun"],
            [2, 5, ""],
            [3, 5, ""],
        ].map(([id, aim, type]) => ({
            ...this.gun[0],
            id: id,
            reload: 90,
            aim: aim,
            length: 25,
            type: type,
        }));

        this.bullet = [
            [1, 6, 160],
            [2, 5.75, 170],
            [3, 5.5, 180],
        ].map(([id, speed, range]) => ({
            ...this.bullet[0],
            id: id,
            speed: speed,
            range: range,
            duration: 100, // 初速持続時間
        }));

        this.previewColor = Color.red;

        super.setup(param);
    }
}