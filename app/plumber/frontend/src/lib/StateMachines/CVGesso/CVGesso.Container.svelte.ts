import { Frame, Slice, Square } from "@lucide/svelte";
import { CVGESSO_CONTAINER } from "$lib/models/constants.data";
import { StateNavigator } from "../index.svelte";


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
    "frame":   { Icon: Frame, Description: "Frame",},
    "section": { Icon: Square, Description: "Section",},
    "slice":   { Icon: Slice, Description: "Slice",},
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