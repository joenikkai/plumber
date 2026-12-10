import { Ellipse, PenTool, RectangleHorizontal, Spline, Star, VectorPolygon } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import {CVGESSO_SHAPES } from "$lib/models/constants.data";
import PlumberTerminatingComponent from "$lib/components/plumber/PlumberTerminatingComponent.svelte";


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
    "rectangle":{Icon: RectangleHorizontal, PlumberComponent:PlumberTerminatingComponent,},
    "ellipse": { Icon: Ellipse, PlumberComponent: PlumberTerminatingComponent,},
    "line": { Icon: Spline, PlumberComponent: PlumberTerminatingComponent,},
    "polygon": { Icon: VectorPolygon, PlumberComponent: PlumberTerminatingComponent,},
    "star": { Icon: Star, PlumberComponent: PlumberTerminatingComponent,},
    "vector": { Icon: PenTool, PlumberComponent: PlumberTerminatingComponent,},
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