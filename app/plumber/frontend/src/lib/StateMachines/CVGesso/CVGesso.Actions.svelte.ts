import { CircleBounce, Cpu, Ear, Mic, Save } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
import { CVGESSO_ACTIONS} from "$lib/models/constants.data";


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
    "save":                { Icon: Save, Description: "Save Project", },
    "make_signal_emmiter": { Icon: Mic, Description: "Make signal emmitter", },
    "make_signal_sensor":  { Icon: Ear, Description: "Make signal sensor", },
    "make_interactive":    { Icon: CircleBounce, Description: "Make interactive", },
    "make_processor":      { Icon: Cpu, Description: "Make processor", },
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