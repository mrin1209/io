import Single from "../tank/tier1/Single.js";
import Twin from "../tank/tier2/twin.js";
import Side from "../tank/tier2/side.js";
import Wide from "../tank/tier2/wide.js";
import Sniper from "../tank/tier2/Sniper.js";
import Triple from "../tank/tier3/Twin/Triple.js";
import Trio from "../tank/tier3/Twin/Trio.js";
import Machinegun from "../tank/tier3/Twin/Machinegun.js";
import Hitting from "../tank/tier3/Twin/Hitting.js";
import Quad from "../tank/tier3/Side/Quad.js";
import SideTwin from "../tank/tier3/Side/SideTwin.js";
import SideGunner from "../tank/tier3/Side/SideGunner.js";
import Rocket from "../tank/tier3/Side/Rocket.js";
import Gunner from "../tank/tier3/Wide/Gunner.js";
import Shotgun from "../tank/tier3/Wide/Shotgun.js";
import Cannon from "../tank/tier3/Sniper/Cannon.js";
import Diffusion from "../tank/tier3/Wide/Diffusion.js";
import Assassin from "../tank/tier3/Sniper/Assassin.js";
import HighSpeed from "../tank/tier3/Sniper/HighSpeed.js";
import Double from "../tank/tier3/Sniper/Double.js";
import Trap from "../tank/tier3/Wide/Trap.js";
import Penta from "../tank/tier4/Triple/Penta.js";
import WidePellet from "../tank/tier4/Trio/WidePellet.js";
import Gatling from "../tank/tier4/Machinegun/Gatling.js";
import Octopus from "../tank/tier4/Quad/Octopus.js"
import Booster from "../tank/tier4/Rocket/Booster.js"
import ShotRifle from "../tank/tier4/Shotgun/ShotRifle.js"
import DoubleBarrel from "../tank/tier4/Shotgun/DoubleBarrel.js"
import MicroShot from "../tank/tier4/Shotgun/MicroShot.js"
import Gardener from "../tank/tier4/Shotgun/Gardener.js"
import Crown from "../tank/tier5/Octopus/Crown.js";
import Mix from "../tank/tier4/Diffusion/Mix.js";
import Third from "../tank/tier4/Double/Third.js";
import Burst from "../tank/tier4/Double/Burst.js";
import CrossFire from "../tank/tier4/Diffusion/CrossFire.js";
import Trinity from "../tank/tier4/Diffusion/Trinity.js";
import Focus from "../tank/tier4/Hitting/Focus.js";
import Deadeye from "../tank/tier4/Assassin/Deadeye.js";
import Oneshot from "../tank/tier5/Deadeye/Oneshot.js";
import Laser from "../tank/tier5/Third/Laser.js";
import Speedstar from "../tank/tier4/HighSpeed/Speedstar.js"
import Lightning from "../tank/tier5/Speedstar/Lightning.js"
import Broken from "../tank/tier4/Gunner/Broken.js"
import Tritrap from "../tank/tier4/Trap/Tritrap.js"
import Launcher from "../tank/tier4/Cannon/Launcher.js"
import Destroy from "../tank/tier5/Launcher/Destroy.js"
import Blitz from "../tank/tier5/Burst/Blitz.js"
import Hybrid from "../tank/tier4/Trap/Hybrid.js";
import MegaTrap from "../tank/tier4/Trap/MegaTrap.js";
import MicroTrap from "../tank/tier4/Trap/MicroTrap.js";
import Spread from "../tank/tier4/Trio/Spread.js";
import QuadTwin from "../tank/tier4/SideTwin/QuadTwin.js";
import QuadGunner from "../tank/tier4/SideGunner/QuadGunner.js";
import BeamSaber from "../tank/tier4/Double/BeamSaber.js";
import Sakura from "../tank/tier4/Trio/Sakura.js";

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
        }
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
            Double: Double,
            Cannon: Cannon,
        },
    },
    tier4: {
        Triple : {
            Penta: Penta,
            WidePellet: WidePellet,
            Spread: Spread,
            Sakura: Sakura,
        },
        Trio: {
            Penta: Penta,
            WidePellet: WidePellet,
            Spread: Spread,
            Sakura: Sakura,
        },
        Machinegun: {
            Gatling: Gatling,
            Sakura: Sakura,
            MicroTrap: MicroTrap,
            MicroShot: MicroShot,
        },
        Hitting: {
            Focus: Focus,
            Deadeye: Deadeye,
            ShotRifle: ShotRifle,
            Penta: Penta,
        },
        Quad: {
            Octopus: Octopus,
            QuadTwin: QuadTwin,
            QuadGunner: QuadGunner,
            Booster: Booster,
        },
        SideTwin: {
            Octopus: Octopus,
            QuadTwin: QuadTwin,
            QuadGunner: QuadGunner,
            Booster: Booster,
        },
        SideGunner: {
            Octopus: Octopus,
            QuadTwin: QuadTwin,
            QuadGunner: QuadGunner,
            Booster: Booster,
        },
        Rocket: {
            Booster: Booster,
            Tritrap: Tritrap,
            QuadTwin: QuadTwin,
            QuadGunner: QuadGunner,
        },
        Gunner: {
            Broken: Broken,
            Gardener: Gardener,
            Trinity: Trinity,
            CrossFire: CrossFire,
        },
        Shotgun: {
            DoubleBarrel: DoubleBarrel,
            Gardener: Gardener,
            MicroShot: MicroShot,
            ShotRifle: ShotRifle,
        },
        Cannon: {
            Launcher: Launcher,
            Mix: Mix,
            MegaTrap: MegaTrap,
            Deadeye: Deadeye,
        },
        Diffusion: {
            CrossFire: CrossFire,
            Mix: Mix,
            Trinity: Trinity,
            Third: Third,
        },
        Assassin: {
            Deadeye: Deadeye,
            Focus: Focus,
            Speedstar: Speedstar,
            Burst: Burst,
        },
        Double: {
            Third: Third,
            BeamSaber: BeamSaber,
            Burst: Burst,
            Mix: Mix,
        },
        HighSpeed: {
            Speedstar: Speedstar,
            Focus: Focus,
            Burst: Burst,
            Third: Third,
        },
        Trap: {
            Tritrap: Tritrap,
            MegaTrap: MegaTrap,
            MicroTrap: MicroTrap,
            Hybrid: Hybrid,
        },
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