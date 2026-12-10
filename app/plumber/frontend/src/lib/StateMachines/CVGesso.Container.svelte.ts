import { Frame, Slice, Square } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO, CVGESSO_CONTAINER } from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


type CanvasGessoState_t = "frame"
    | "section"
    | "slice"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "frame",
    "section",
    "slice",
] as const;

const ResourceMap = {
    "frame":{Icon: Frame, PlumberComponent:PlumberTerminatingComponent,},
    "section": { Icon: Square, PlumberComponent: PlumberTerminatingComponent,},
    "slice": { Icon: Slice, PlumberComponent: PlumberTerminatingComponent,},
};

export class CVGessoContainer extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"frame",
            default_state:"frame",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_CONTAINER,
        });
    }
}