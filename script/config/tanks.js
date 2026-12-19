import Tank from "../tank/tier1/Single.js";
import Double from "../tank/tier2/Single/Double.js";
import Side from "../tank/tier2/Single/Side.js";
import Single from "../tank/tier2/Single/Single.js";
import Sniper from "../tank/tier2/Single/Sniper.js";
import Twin from "../tank/tier2/Single/Twin.js";
import Wide from "../tank/tier2/Single/Wide.js";
import BeamSaber from "../tank/tier3/Double/BeamSaber.js";
import Burst from "../tank/tier3/Double/Burst.js";
import Third from "../tank/tier3/Double/Third.js";
import Quad from "../tank/tier3/Side/Quad.js";
import Rocket from "../tank/tier3/Side/Rocket.js";
import SideGunner from "../tank/tier3/Side/SideGunner.js";
import SideTwin from "../tank/tier3/Side/SideTwin.js";
import Auto from "../tank/tier3/Single/Auto.js";
import Charge from "../tank/tier3/Single/Charge.js";
import Drone from "../tank/tier3/Sniper/Drone.js";
import Homing from "../tank/tier3/Single/Homing.js";
import Smash from "../tank/tier3/Wide/Smash.js";
import Assassin from "../tank/tier3/Sniper/Assassin.js";
import HighSpeed from "../tank/tier3/Sniper/HighSpeed.js";
import Hitting from "../tank/tier3/Twin/Hitting.js";
import Machinegun from "../tank/tier3/Twin/Machinegun.js";
import Trio from "../tank/tier3/Twin/Trio.js";
import Triple from "../tank/tier3/Twin/Triple.js";
import Diffusion from "../tank/tier3/Double/Diffusion.js";
import Cannon from "../tank/tier3/Sniper/Cannon.js";
import Gunner from "../tank/tier3/Wide/Gunner.js";
import OverHeat from "../tank/tier3/Single/OverHeat.js";
import Shotgun from "../tank/tier3/Wide/Shotgun.js";
import Trap from "../tank/tier3/Wide/Trap.js";
import AutoSniper from "../tank/tier4/Assassin/AutoSniper.js";
import ChargeSniper from "../tank/tier4/Assassin/ChargeSniper.js";
import Deadeye from "../tank/tier4/Assassin/Deadeye.js";
import Hunter from "../tank/tier4/Assassin/Hunter.js";
import Stealth from "../tank/tier4/Assassin/Stealth.js";
import Lightsaber from "../tank/tier4/BeamSaber/Lightsaber.js";
import Blitz from "../tank/tier4/Burst/Blitz.js";
import OverBurst from "../tank/tier4/Burst/OverBurst.js";
import ChargeCannon from "../tank/tier4/Cannon/ChargeCannon.js";
import Launcher from "../tank/tier4/Cannon/Launcher.js";
import CrossFire from "../tank/tier4/Diffusion/CrossFire.js";
import Mix from "../tank/tier4/Diffusion/Mix.js";
import Trinity from "../tank/tier4/Diffusion/Trinity.js";
import AutoDrone from "../tank/tier4/Drone/AutoDrone.js";
import DroneCannon from "../tank/tier4/Drone/DroneCannon.js";
import Handler from "../tank/tier4/Drone/Handler.js";
import Phantom from "../tank/tier4/Drone/Phantom.js";
import Broken from "../tank/tier4/Gunner/Broken.js";
import OverGunner from "../tank/tier4/Gunner/OverGunner.js";
import OverSpeed from "../tank/tier4/HighSpeed/OverSpeed.js";
import Speedstar from "../tank/tier4/HighSpeed/Speedstar.js";
import Focus from "../tank/tier4/Hitting/Focus.js";
import AutoMachinegun from "../tank/tier4/Machinegun/AutoMachinegun.js";
import Gatling from "../tank/tier4/Machinegun/Gatling.js";
import LockOn from "../tank/tier4/Machinegun/LockOn.js";
import Octopus from "../tank/tier4/Quad/Octopus.js";
import Radar from "../tank/tier4/Quad/Radar.js";
import Booster from "../tank/tier4/Rocket/Booster.js";
import Missile from "../tank/tier4/Rocket/Missile.js";
import ChargeShotgun from "../tank/tier4/Shotgun/ChargeShotgun.js";
import DoubleBarrel from "../tank/tier4/Shotgun/DoubleBarrel.js";
import Gardener from "../tank/tier4/Shotgun/Gardener.js";
import MicroShot from "../tank/tier4/Shotgun/MicroShot.js";
import ShotRifle from "../tank/tier4/Shotgun/ShotRifle.js";
import QuadGunner from "../tank/tier4/SideGunner/QuadGunner.js";
import BattleShip from "../tank/tier4/SideTwin/BattleShip.js";
import QuadTwin from "../tank/tier4/SideTwin/QuadTwin.js";
import Seeker from "../tank/tier4/SideTwin/Seeker.js";
import AutoSmash from "../tank/tier4/Smash/AutoSmash.js";
import Landmine from "../tank/tier4/Smash/Landmine.js";
import Spike from "../tank/tier4/Smash/Spike.js";
import ChargeThird from "../tank/tier4/Third/ChargeThird.js";
import ChargeDouble from "../tank/tier4/Third/ChargeThird.js";
import Laser from "../tank/tier4/Third/Laser.js";
import Hybrid from "../tank/tier4/Trap/Hybrid.js";
import MegaTrap from "../tank/tier4/Trap/MegaTrap.js";
import MicroTrap from "../tank/tier4/Trap/MicroTrap.js";
import Tritrap from "../tank/tier4/Trap/Tritrap.js";
import Sakura from "../tank/tier4/Trio/Sakura.js";
import Spread from "../tank/tier4/Trio/Spread.js";
import WidePellet from "../tank/tier4/Trio/WidePellet.js";
import OverTwin from "../tank/tier4/Triple/OverTwin.js";
import Penta from "../tank/tier4/Triple/Penta.js";

const Tanks = {
    1: {
        Tank
    },
    2: {
        Single: {
            Twin,
            Side,
            Double,
            Wide,
            Sniper,
            Single,
        },
    },
    3: {
        Twin: {
            Triple,
            Trio,
            Machinegun,
            Hitting,
        },
        Side: {
            Quad,
            SideTwin,
            SideGunner,
            Rocket,
        },
        Double: {
            Third,
            Burst,
            Diffusion,
            BeamSaber,
        },
        Wide: {
            Gunner,
            Shotgun,
            Trap,
            Smash,
        },
        Sniper: {
            Assassin,
            HighSpeed,
            Cannon,
            Drone,
        },
        Single: {
            Auto,
            OverHeat,
            Charge,
            Homing,
        },
    },
    4: {
        // Twin
        Triple : {
            Penta,
            WidePellet: WidePellet,
            Spread: Spread,
            OverTwin,
        },
        Trio: {
            Spread,
            WidePellet,
            Sakura,
            Penta: Penta,
        },
        Machinegun: {
            Gatling,
            LockOn,
            AutoMachinegun,
            MicroShot: MicroShot,
        },
        Hitting: {
            Focus,
            LockOn: LockOn,
            ShotRifle: ShotRifle,
            Penta: Penta,
        },
        // Side
        Quad: {
            Octopus,
            QuadTwin: QuadTwin,
            QuadGunner: QuadGunner,
            Radar,
        },
        SideTwin: {
            QuadTwin,
            QuadGunner: QuadGunner,
            Seeker,
            BattleShip,
        },
        SideGunner: {
            QuadGunner,
            QuadTwin: QuadTwin,
            Radar: Radar,
            BattleShip: BattleShip,
        },
        Rocket: {
            Booster,
            Missile,
            QuadTwin: QuadTwin,
            QuadGunner: QuadGunner,
        },
        // Double
        Third: {
            Laser,
            Mix: Mix,
            ChargeThird,
            OverBurst: OverBurst,
        },
        Burst: {
            Blitz,
            Trinity: Trinity,
            ChargeThird: ChargeThird,
            OverBurst,
        },
        Diffusion: {
            CrossFire,
            Trinity,
            Mix,
            Laser: Laser,
        },
        BeamSaber: {
            Lightsaber,
            Laser: Laser,
            Blitz: Blitz,
            Mix: Mix,
        },
        // Wide
        Gunner: {
            Broken,
            Trinity: Trinity,
            CrossFire: CrossFire,
            OverGunner,
        },
        Shotgun: {
            DoubleBarrel,
            Gardener,
            ShotRifle,
            ChargeShotgun,
        },
        Trap: {
            Tritrap,
            MicroTrap,
            MegaTrap,
            Hybrid,
        },
        Smash: {
            Spike,
            Landmine,
            AutoSmash,
            Missile: Missile,
        },
        // Sniper
        Assassin: {
            Deadeye,
            ChargeSniper,
            Hunter,
            Stealth,
        },
        HighSpeed: {
            Speedstar,
            OverSpeed,
            Laser: Laser,
            Blitz: Blitz,
        },
        Cannon: {
            Launcher,
            Mix: Mix,
            ChargeCannon,
            DroneCannon: DroneCannon,
        },
        Drone: {
            Handler,
            Phantom,
            AutoDrone,
            DroneCannon,
        },
        // Single
        Auto: {
            AutoSniper: AutoSniper,
            AutoMachinegun: AutoMachinegun,
            AutoDrone: AutoDrone,
            AutoSmash: AutoSmash,
        },
        OverHeat: {
            OverTwin: OverTwin,
            OverGunner: OverGunner,
            OverBurst: OverBurst,
            OverSpeed: OverSpeed,
        },
        Charge: {
            ChargeDouble: ChargeDouble,
            ChargeCannon: ChargeCannon,
            ChargeSniper: ChargeSniper,
            ChargeShotgun: ChargeShotgun,
        },
        Homing: {
            Hunter: Hunter,
            LockOn: LockOn,
            Seeker: Seeker,
            Radar: Radar,
        },
    },
};

/**
 * 迫撃砲　時間経過で消滅するドローン
 * チャージ　チャージするほど強力
 * オーバーヒート　撃ち続けるとオーバーヒートする
 *
 */

export default Tanks;