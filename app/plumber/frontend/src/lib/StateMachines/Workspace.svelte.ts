import { WORKSPACE_SNAPSHOT } from "$lib/models/constants.data";
import { FileText, GitGraph, Pen, Plus, Settings2, Vault } from "@lucide/svelte";
import { StateNavigator } from "./index.svelte";
import WorkspaceHome from "$lib/components/plumber/WorkspaceHome.svelte";
import WorkspaceArch from "$lib/components/plumber/WorkspaceArch.svelte";
import WorkspaceDocs from "$lib/components/plumber/WorkspaceDocs.svelte";
import WorkspaceVault from "$lib/components/plumber/WorkspaceVault.svelte";
import WorkspaceVersion from "$lib/components/plumber/WorkspaceVersion.svelte";
import WorkspaceSettings from "$lib/components/plumber/WorkspaceSettings.svelte";


type WorkspaceState_t = 
      "home"
    | "arch"
    | "docs"
    | "vault"
    | "version"
    | "settings"
;

const WorkspaceStates:WorkspaceState_t[] = [
    "home",
    "arch",
    "docs",
    "vault",
    "version",
    "settings",
] as const;

const ResourceMap = {
    "home":     { Icon:Plus,      PlumberComponent:WorkspaceHome,},
    "arch":     { Icon:Pen,       PlumberComponent:WorkspaceArch,},
    "docs":     { Icon:FileText,  PlumberComponent:WorkspaceDocs,},
    "vault":    { Icon:Vault,     PlumberComponent:WorkspaceVault,},
    "version":  { Icon:GitGraph,  PlumberComponent:WorkspaceVersion,},
    "settings": { Icon:Settings2, PlumberComponent:WorkspaceSettings,},
};

export class Workspace extends StateNavigator<WorkspaceState_t> {
    constructor() {
        super({
            init:"home",
            objects:[{key:"",value:null}],
            possible_states:WorkspaceStates,
            resource_map:ResourceMap,
            default_state:"home",
            serialize_key:WORKSPACE_SNAPSHOT,
        });
    }
}
