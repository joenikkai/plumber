import { BENCH_ARCH } from "$lib/models/constants.data";
import { Brush, DiagramFlowHorizontal, WifiPen } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import BenchArchCanvas from "$lib/components/plumber/BenchArchCanvas.svelte";
import BenchArchDataflow from "$lib/components/plumber/BenchArchDataflow.svelte";
import BenchArchSignals from "$lib/components/plumber/BenchArchSignals.svelte";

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
    "canvas":  {Icon:Brush,PlumberComponent: BenchArchCanvas,},
    "flows":   {Icon:DiagramFlowHorizontal,PlumberComponent:BenchArchDataflow,},
    "signals": {Icon:WifiPen,PlumberComponent:BenchArchSignals,},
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