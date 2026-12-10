import { Frame, MessageCircle, MousePointer2, PenTool, SplinePointer, SquareTerminal, TextCursor } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import { CVGESSO } from "$lib/models/constants.data";
import GessoCursor from "$lib/components/plumber/GessoCursor.svelte";
import GessoContainers from "$lib/components/plumber/GessoContainers.svelte";
import GessoShapes from "$lib/components/plumber/GessoShapes.svelte";
import GessoDesign from "$lib/components/plumber/GessoDesign.svelte";
import GessoTypography from "$lib/components/plumber/GessoTypography.svelte";
import GessoMetadata from "$lib/components/plumber/GessoMetadata.svelte";
import GessoActions from "$lib/components/plumber/GessoActions.svelte";

// frames: 
// section: multiple frames
// slice: a region of a frame
// where design actually happens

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
    "cursor":{Icon: MousePointer2, PlumberComponent:GessoCursor,},
    "containers":{Icon: Frame, PlumberComponent:GessoContainers,},
    "shapes":{Icon: SplinePointer, PlumberComponent:GessoShapes,},
    "design":{Icon: PenTool, PlumberComponent:GessoDesign,},
    "typography":{Icon: TextCursor, PlumberComponent:GessoTypography,},
    "metadata":{Icon: MessageCircle, PlumberComponent:GessoMetadata,},
    "actions":{Icon: SquareTerminal, PlumberComponent:GessoActions,},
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