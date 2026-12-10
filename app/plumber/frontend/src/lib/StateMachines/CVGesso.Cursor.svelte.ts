import { Expand, Frame, HandGrab, Lens, MessageCircle, MousePointer2, PenTool, SquareMousePointer, SquareTerminal, TextCursor } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO, CVGESSO_CURSOR } from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


type CanvasGessoState_t = "select"
    | "panning"
    | "move"
    | "zoom"
    | "draw"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "select",
    "panning",
    "move",
    "zoom",
    "draw",
] as const;

const ResourceMap = {
    "select":{Icon: SquareMousePointer, PlumberComponent:PlumberTerminatingComponent,},
    "panning": { Icon: Expand, PlumberComponent: PlumberTerminatingComponent,},
    "move": { Icon: HandGrab, PlumberComponent: PlumberTerminatingComponent,},
    "zoom": { Icon: Lens, PlumberComponent: PlumberTerminatingComponent,},
    "draw": { Icon: PenTool, PlumberComponent: PlumberTerminatingComponent,},
};

export class CVGessoCursor extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"select",
            default_state:"select",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_CURSOR,
        });
    }
}