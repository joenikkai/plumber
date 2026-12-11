import { CVINSPECTOR } from "$lib/models/constants.data";
import { ChartRadar, ClipboardClock, Database, ImagePlay, Orbit, SprayCan, SquareArrowRightExit } from "@lucide/svelte";
import { StateNavigator } from "../index.svelte";
import CVInspectorStyle from "$lib/components/plumber/IDE/CVInspector/CVInspectorStyle.svelte";
import CVInspectorAttributes from "$lib/components/plumber/IDE/CVInspector/CVInspectorAttributes.svelte";
import CVInspectorData from "$lib/components/plumber/IDE/CVInspector/CVInspectorData.svelte";
import CVInspectorPreview from "$lib/components/plumber/IDE/CVInspector/CVInspectorPreview.svelte";
import CVInspectorBatch from "$lib/components/plumber/IDE/CVInspector/CVInspectorBatch.svelte";
import CVInspectorExport from "$lib/components/plumber/IDE/CVInspector/CVInspectorExport.svelte";
import CVInspectorStates from "$lib/components/plumber/IDE/CVInspector/CVInspectorStates.svelte";
type CVInspectorState_t = "style" // hierachical box model diagram
    | "attributes"
    | "states"
    | "data" // test data and induction
    | "preview" // stress test ui
    | "batch"
    | "export"
;

const CVInspectorStatesArray:CVInspectorState_t[] = [
    "style",
    "attributes",
    "states",
    "data", // according to expectation of an API
    "preview",
    "batch",
    "export",
] as const;

const ResourceMap = {
    "style":{Icon: SprayCan, Description: "Edit CSS",PlumberComponent: CVInspectorStyle,},
    "attributes":{Icon: ChartRadar, Description: "Edit HTML attributes",PlumberComponent: CVInspectorAttributes,},
    "states":{Icon: Orbit, Description: "Define states for the UI",PlumberComponent: CVInspectorStates,},
    "data":{Icon: Database, Description: "Write test data",PlumberComponent: CVInspectorData,},
    "preview":{Icon: ImagePlay, Description: "Preview and Test UI",PlumberComponent: CVInspectorPreview,},
    "batch":{Icon: ClipboardClock, Description: "Batch commands",PlumberComponent: CVInspectorBatch,},
    "export":{Icon: SquareArrowRightExit, Description: "Export Layouts",PlumberComponent: CVInspectorExport,},
};
export class CVInspector extends StateNavigator<CVInspectorState_t> {
    constructor() {
        super({
            init:"style",
            default_state:"style",
            possible_states:CVInspectorStatesArray,
            serialize_key:CVINSPECTOR,
            resource_map:ResourceMap,
            objects:[{key:"",value:null}],
        });
    }
}