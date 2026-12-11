import { Cable, Library, ListTree, Variable } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
import { CVTOOLS } from "$lib/models/constants.data";
import CVToolsInterface from "$lib/components/plumber/IDE/CVTools/CVToolsInterface.svelte";
import CVToolsVariables from "$lib/components/plumber/IDE/CVTools/CVToolsVariables.svelte";
import CVToolsLibrary from "$lib/components/plumber/IDE/CVTools/CVToolsLibrary.svelte";
import CVToolsConnectors from "$lib/components/plumber/IDE/CVTools/CVToolsConnectors.svelte";


type ArchCanvasState_t = "interface"
    | "variables" // color palates, length scales, ...
    | "library"
    | "connectors"
;

const ArchCanvasStates:ArchCanvasState_t[] = [
    "interface",
    "variables",
    "library",
    "connectors",
] as const;

const ResourceMap = {
    "interface":  { Icon:ListTree, Description: "Interface",  PlumberComponent:CVToolsInterface,},
    "variables":  { Icon:Variable, Description: "Variables",  PlumberComponent:CVToolsVariables,},
    "library":    { Icon:Library,  Description: "Library",    PlumberComponent:CVToolsLibrary,},
    "connectors": { Icon:Cable,    Description: "Connectors", PlumberComponent:CVToolsConnectors,},

};

export class CVTools extends StateNavigator<ArchCanvasState_t> {
    constructor() {
        super({
            init:"interface",
            default_state:"interface",
            objects:[{key:"",value:null}],
            possible_states:ArchCanvasStates,
            resource_map:ResourceMap,
            serialize_key:CVTOOLS,
        });
    }
}