// Tier 1
import Single from "../tank/tier1/Single.js";

// Tier 2
import Twin from "../tank/tier2/twin.js";
import Side from "../tank/tier2/side.js";
import Wide from "../tank/tier2/wide.js";
import Sniper from "../tank/tier2/Sniper.js";

// Tier 3 - Single
import Homing from "../tank/tier3/Single/Homing.js";
import Drone from "../tank/tier3/Single/Drone.js";
import Trap from "../tank/tier3/Wide/Trap.js";
import Smash from "../tank/tier3/Single/Smash.js";

// Tier 3 - Twin
import Triple from "../tank/tier3/Twin/Triple.js";
import Trio from "../tank/tier3/Twin/Trio.js";
import Machinegun from "../tank/tier3/Twin/Machinegun.js";
import Hitting from "../tank/tier3/Twin/Hitting.js";

// Tier 3 - Side
import Quad from "../tank/tier3/Side/Quad.js";
import SideTwin from "../tank/tier3/Side/SideTwin.js";
import SideGunner from "../tank/tier3/Side/SideGunner.js";
import Rocket from "../tank/tier3/Side/Rocket.js";

// Tier 3 - Wide
import Gunner from "../tank/tier3/Wide/Gunner.js";
import Diffusion from "../tank/tier3/Wide/Diffusion.js";
import Shotgun from "../tank/tier3/Wide/Shotgun.js";

// Tier 3 - Sniper
import Assassin from "../tank/tier3/Sniper/Assassin.js";
import HighSpeed from "../tank/tier3/Sniper/HighSpeed.js";
import Cannon from "../tank/tier3/Sniper/Cannon.js";
import Double from "../tank/tier3/Sniper/Double.js";

// Tier 4 - Triple
import Penta from "../tank/tier4/Triple/Penta.js";

// Tier 4 - Trio
import WidePellet from "../tank/tier4/Trio/WidePellet.js";
import Spread from "../tank/tier4/Trio/Spread.js";
import Sakura from "../tank/tier4/Trio/Sakura.js";

// Tier 4 - Machinegun
import Gatling from "../tank/tier4/Machinegun/Gatling.js";

// Tier 4 - Hitting
import Focus from "../tank/tier4/Hitting/Focus.js";
import ShotRifle from "../tank/tier4/Shotgun/ShotRifle.js";

// Tier 4 - Quad
import Octopus from "../tank/tier4/Quad/Octopus.js";
import QuadTwin from "../tank/tier4/SideTwin/QuadTwin.js";
import QuadGunner from "../tank/tier4/SideGunner/QuadGunner.js";
import Booster from "../tank/tier4/Rocket/Booster.js";
import Tritrap from "../tank/tier4/Trap/Tritrap.js";

// Tier 4 - Gunner
import Broken from "../tank/tier4/Gunner/Broken.js";
import Trinity from "../tank/tier4/Diffusion/Trinity.js";
import CrossFire from "../tank/tier4/Diffusion/CrossFire.js";
import Gardener from "../tank/tier4/Shotgun/Gardener.js";

// Tier 4 - Shotgun
import DoubleBarrel from "../tank/tier4/Shotgun/DoubleBarrel.js";
import MicroShot from "../tank/tier4/Shotgun/MicroShot.js";

// Tier 4 - Cannon
import Launcher from "../tank/tier4/Cannon/Launcher.js";
import Mix from "../tank/tier4/Diffusion/Mix.js";
import Deadeye from "../tank/tier4/Assassin/Deadeye.js";
import MegaTrap from "../tank/tier4/Trap/MegaTrap.js";

// Tier 4 - Diffusion
import Third from "../tank/tier4/Double/Third.js";

// Tier 4 - Assassin
import Speedstar from "../tank/tier4/HighSpeed/Speedstar.js";
import Burst from "../tank/tier4/Double/Burst.js";

// Tier 4 - Double
import BeamSaber from "../tank/tier4/Double/BeamSaber.js";

// Tier 4 - Trap
import Hybrid from "../tank/tier4/Trap/Hybrid.js";
import MicroTrap from "../tank/tier4/Trap/MicroTrap.js";

// Tier 4 - Drone
import Handler from "../tank/tier4/Drone/Handler.js";

// Tier 5
import Crown from "../tank/tier5/Octopus/Crown.js";
import Oneshot from "../tank/tier5/Deadeye/Oneshot.js";
import Laser from "../tank/tier5/Third/Laser.js";
import Lightning from "../tank/tier5/Speedstar/Lightning.js";
import Destroy from "../tank/tier5/Launcher/Destroy.js";
import Blitz from "../tank/tier5/Burst/Blitz.js";
import Spike from "../tank/tier4/Smash/Spike.js";
import Stealth from "../tank/tier4/Assassin/Stealth.js";
import Landmine from "../tank/tier4/Smash/Landmine.js";
import Phantom from "../tank/tier4/Drone/Phantom.js";
import Seeker from "../tank/tier4/SideTwin/Seeker.js";
import Hunter from "../tank/tier4/Assassin/Hunter.js";
import LockOn from "../tank/tier4/Machinegun/LockOn.js";
import Radar from "../tank/tier4/Quad/Radar.js";
import AutoSniper from "../tank/tier4/Assassin/AutoSniper.js";
import AutoDrone from "../tank/tier4/Drone/AutoDrone.js";
import AutoSmash from "../tank/tier4/Smash/AutoSmash.js";
import Auto from "../tank/tier3/Single/Auto.js";
import AutoMachinegun from "../tank/tier4/Machinegun/AutoMachinegun.js";
import BattleShip from "../tank/tier4/SideTwin/BattleShip.js";

const Tanks = {
    tier1: {
        Single: Single,
    },
    tier2: {
        Single: {
            Twin: Twin,
            Side: Side,
            Wide: Wide,
            Sniper: Sniper,
            Single: Single,
        },
    },
    tier3: {
        Twin: {
            Triple : Triple,
            Trio: Trio,
            Machinegun: Machinegun,
            Hitting: Hitting,
        },
        Side: {
            Quad: Quad,
            SideTwin: SideTwin,
            SideGunner: SideGunner,
            Rocket: Rocket,
        },
        Wide: {
            Gunner: Gunner,
            Diffusion: Diffusion,
            Shotgun: Shotgun,
            Trap: Trap,
        },
        Sniper: {
            Assassin: Assassin,
            highSpeed: HighSpeed,
            Cannon: Cannon,
            Double: Double,
        },
        Single: {
            Auto: Auto,
            Homing: Homing,
            Drone: Drone,
            Smash: Smash,
        },
    },
    tier4: {
        Triple : {
            Penta: Penta,
            // WidePellet: WidePellet,
            // Spread: Spread,
            // Sakura: Sakura,
        },
        Trio: {
            WidePellet: WidePellet,
            Spread: Spread,
            Sakura: Sakura,
            // Penta: Penta,
        },
        Machinegun: {
            Gatling: Gatling,
            LockOn: LockOn,
            AutoMachinegun: AutoMachinegun,
            // MicroShot: MicroShot,
        },
        Hitting: {
            Focus: Focus,
            // Penta: Penta,
            // LockOn: LockOn,
            // ShotRifle: ShotRifle,
        },
        Quad: {
            Octopus: Octopus,
            Radar: Radar,
            // QuadTwin: QuadTwin,
            // QuadGunner: QuadGunner,
        },
        SideTwin: {
            QuadTwin: QuadTwin,
            Seeker: Seeker,
            BattleShip: BattleShip,
            // Booster: Booster,
        },
        SideGunner: {
            QuadGunner: QuadGunner,
            // QuadTwin: QuadTwin,
            // Octopus: Octopus,
            // Booster: Booster,
        },
        Rocket: {
            Booster: Booster,
            // QuadTwin: QuadTwin,
            // QuadGunner: QuadGunner,
            // Tritrap: Tritrap,
        },
        Gunner: {
            Broken: Broken,
            // Trinity: Trinity,
            // CrossFire: CrossFire,
            // Gardener: Gardener,
        },
        Shotgun: {
            DoubleBarrel: DoubleBarrel,
            Gardener: Gardener,
            ShotRifle: ShotRifle,
            MicroShot: MicroShot,
        },
        Diffusion: {
            CrossFire: CrossFire,
            Trinity: Trinity,
            Mix: Mix,
            // Third: Third,
        },
        Trap: {
            Tritrap: Tritrap,
            MegaTrap: MegaTrap,
            MicroTrap: MicroTrap,
            Hybrid: Hybrid,
        },
        Assassin: {
            Deadeye: Deadeye,
            Hunter: Hunter,
            AutoSniper: AutoSniper,
            Stealth: Stealth,
        },
        Double: {
            Third: Third,
            Burst: Burst,
            // Mix: Mix,
            BeamSaber: BeamSaber,
        },
        HighSpeed: {
            Speedstar: Speedstar,
            // Deadeye: Deadeye,
            // Third: Third,
            // Burst: Burst,
        },
        Cannon: {
            Launcher: Launcher,
            // Mix: Mix,
            // Deadeye: Deadeye,
            // MegaTrap: MegaTrap,
        },
        Auto: {
            AutoSniper: AutoSniper,
            AutoMachinegun: AutoMachinegun,
            AutoDrone: AutoDrone,
            AutoSmash: AutoSmash,
        },
        Homing: {
            Hunter: Hunter,
            LockOn: LockOn,
            Seeker: Seeker,
            Radar: Radar,
        },
        Drone: {
            Handler: Handler,
            Phantom: Phantom,
            AutoDrone: AutoDrone,
            BattleShip: BattleShip,
        },
        Smash: {
            Spike: Spike,
            Landmine: Landmine,
            AutoSmash: AutoSmash,
        }
    },
    // tier5: {
    //     // Converge
    //     // Balkan
    //     Octopus: {
    //         Crown: Crown,
    //     },
    //     // Barrage
    //     // Oneshot
    //     // Laser
    //     Launcher: {
    //         Destroy: Destroy,
    //     },
    //     Deadeye: {
    //         Oneshot: Oneshot,
    //     },
    //     Third: {
    //         Laser: Laser,
    //     },
    //     Speedstar: {
    //         Lightning: Lightning,
    //     },
    //     Burst: {
    //         Blitz: Blitz
    //     }
    // }
};

export default Tanks;