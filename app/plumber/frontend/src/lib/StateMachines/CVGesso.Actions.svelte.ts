import { CircleBounce, Cpu, Ear, Mic, Save } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO_ACTIONS} from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


type CanvasGessoState_t = "save"
    | "make_signal_emmiter"
    | "make_signal_sensor"
    | "make_interactive"
    | "make_processor"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "save",
    "make_signal_emmiter",
    "make_signal_sensor",
    "make_interactive",
    "make_processor",
] as const;

const ResourceMap = {
    "save":{Icon: Save, PlumberComponent:PlumberTerminatingComponent,},
    "make_signal_emmiter": { Icon: Mic, PlumberComponent: PlumberTerminatingComponent,},
    "make_signal_sensor": { Icon: Ear, PlumberComponent: PlumberTerminatingComponent,},
    "make_interactive": { Icon: CircleBounce, PlumberComponent: PlumberTerminatingComponent,},
    "make_processor": { Icon: Cpu, PlumberComponent: PlumberTerminatingComponent,},
};

export class CVGessoActions extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"save",
            default_state:"save",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_ACTIONS,
        });
    }
}