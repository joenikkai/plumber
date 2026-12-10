import { Ellipse, PenTool, RectangleHorizontal, Spline, Star, VectorPolygon } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import {CVGESSO_SHAPES } from "$lib/models/constants.data";


type CanvasGessoState_t = "rectangle"
    | "ellipse"
    | "line"
    | "polygon"
    | "star"
    | "vector"
; 
const CanvasGessoStates:CanvasGessoState_t[] = [
    "rectangle",
    "ellipse",
    "line",
    "polygon",
    "star",
    "vector",
] as const;

const ResourceMap = {
    "rectangle":{Icon: RectangleHorizontal, },
    "ellipse": { Icon: Ellipse, },
    "line": { Icon: Spline, },
    "polygon": { Icon: VectorPolygon, },
    "star": { Icon: Star, },
    "vector": { Icon: PenTool, },
};

export class CVGessoShapes extends StateNavigator<CanvasGessoState_t> {
    constructor () {
        super({
            init:"rectangle",
            default_state:"rectangle",
            possible_states:CanvasGessoStates,
            objects:[{key:"",value:null}],
            resource_map:ResourceMap,
            serialize_key:CVGESSO_SHAPES,
        });
    }
}