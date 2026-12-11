import { Ellipse, PenTool, RectangleHorizontal, Spline, Star, VectorPolygon } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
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
    "rectangle": { Icon: RectangleHorizontal, Description: "Draw a rectangle",},
    "ellipse":   { Icon: Ellipse,             Description: "Draw an ellipse",},
    "line":      { Icon: Spline,              Description: "Draw a line",},
    "polygon":   { Icon: VectorPolygon,       Description: "Draw a polygon",},
    "star":      { Icon: Star,                Description: "Draw a star",},
    "vector":    { Icon: PenTool,             Description: "Draw a vector",},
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