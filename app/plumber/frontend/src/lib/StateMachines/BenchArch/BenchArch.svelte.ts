import { BENCH_ARCH } from "$lib/models/constants.data";
import { Brush, DiagramFlowHorizontal, WifiPen } from "@lucide/svelte";
import BenchArchCanvas from "$lib/components/plumber/IDE/Bench/BenchArchCanvas.svelte";
import BenchArchDataflow from "$lib/components/plumber/IDE/Bench/BenchArchDataflow.svelte";
import BenchArchSignals from "$lib/components/plumber/IDE/Bench/BenchArchSignals.svelte";
import { StateNavigator } from "../index.svelte";

type BenchArchState_t = "canvas"
    | "flows"
    | "signals"
;

const BenchArchStates:BenchArchState_t[] = [
    "canvas",
    "flows",
    "signals",
] as const;


const ResourceMap = {
    "canvas":  { Icon: Brush,                 Description: "Switch to Canvas",           PlumberComponent: BenchArchCanvas,},
    "flows":   { Icon: DiagramFlowHorizontal, Description: "Switch to Data Flow Editor", PlumberComponent: BenchArchDataflow,},
    "signals": { Icon: WifiPen,               Description: "Switch to Signal Editor",    PlumberComponent: BenchArchSignals,},
};

export class BenchArch extends StateNavigator<BenchArchState_t>{
    constructor() {
        super({
            init:"canvas",
            default_state:"canvas",
            possible_states:BenchArchStates,
            objects:[{key:"",value:null}],
            serialize_key:BENCH_ARCH,
            resource_map:ResourceMap,
        });
    }
}