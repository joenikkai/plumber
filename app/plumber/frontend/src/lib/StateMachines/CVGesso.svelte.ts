import { Frame, MessageCircle, MousePointer2, PenTool, SquareMousePointer, SquareTerminal, TextCursor } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO } from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


type CanvasGessoState_t = "cursor"
    | "containers" // frames, sections, slices
    | "shapes" // rectangles, and other shapes
    | "design" // shape builder, svg editor
    | "typography" // text, text on path
    | "metadata" // Comments, extra data,
    | "actions"
;
const CanvasGessoStates:CanvasGessoState_t[] = [
    "cursor",
    "containers",
    "shapes",
    "design",
    "typography",
    "metadata",
    "actions",
] as const;

const ResourceMap = {
    "cursor":{Icon: MousePointer2, PlumberComponent:PlumberTerminatingComponent,},
    "containers":{Icon: Frame, PlumberComponent:PlumberTerminatingComponent,},
    "shapes":{Icon: SquareMousePointer, PlumberComponent:PlumberTerminatingComponent,},
    "design":{Icon: PenTool, PlumberComponent:PlumberTerminatingComponent,},
    "typography":{Icon: TextCursor, PlumberComponent:PlumberTerminatingComponent,},
    "metadata":{Icon: MessageCircle, PlumberComponent:PlumberTerminatingComponent,},
    "actions":{Icon: SquareTerminal, PlumberComponent:PlumberTerminatingComponent,},
};

export class CVGesso extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"cursor",
            default_state:"cursor",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO,
        });
    }
}