import { CircleBounce, Frame, MessageCircle, MousePointer2, PenTool, SplinePointer, SquareTerminal, TextCursor } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
import { CVGESSO } from "$lib/models/constants.data";
import { Description } from "$lib/components/ui/dialog";

// frames: 
// section: multiple frames
// slice: a region of a frame
// where design actually happens

type CanvasGessoState_t = "cursor"
    | "containers" // frames, sections, slices
    | "shapes" // rectangles, and other shapes
    | "design" // shape builder, svg editor
    | "typography" // text, text on path
    | "collaborate" // Comments, extra data,
    | "actions"
;
const CanvasGessoStates:CanvasGessoState_t[] = [
    "cursor",
    "containers",
    "shapes",
    "design",
    "typography",
    "collaborate",
    "actions",
] as const;

const ResourceMap = {
    "cursor":      { Icon: MousePointer2,  Description: "Cursor",},
    "containers":  { Icon: Frame,          Description: "Containers",},
    "shapes":      { Icon: SplinePointer,  Description: "Shapes",},
    "design":      { Icon: CircleBounce,        Description: "Design",},
    "typography":  { Icon: TextCursor,     Description: "Typography",},
    "collaborate": { Icon: MessageCircle,  Description: "Collaborate",},
    "actions":     { Icon: SquareTerminal, Description: "Actions",},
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