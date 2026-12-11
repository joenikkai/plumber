<script lang="ts">
    import { MAX_NO_PROJECTS, PROJECT_NAME, WORKSPACE } from "$lib/models/constants.data";
    import { DraftingCompass, Folder, GitFork, Plus } from "@lucide/svelte";
    import Button from "$lib/components/ui/button/button.svelte";
    import type { Workspace } from "$lib/StateMachines/Workspace.svelte";
    import { getContext } from "svelte";
    import { GetRecentProjects } from "../../../../bindings/github.com/joenikkai/plumber/app/plumber/projectorganizer/projectorganizer";

    let workspace:Workspace = getContext(WORKSPACE);

</script>
<section
class="w-full h-full flex gap-1">
    <div 
    class="
    w-full h-full 
    px-4 py-6
    
    max-w-200  
    border border-neutral-800 
    rounded-md 

    flex flex-col 

    gap-4
    items-center">
        <div class="w-fit h-fit text-blue-400 bg-linear-to-r from-neutral-900 via-neutral-50 to-neutral-900 bg-clip-text text-center"><DraftingCompass size="200px"/></div>
        <p class="uppercase font-bold font-mono-ligatures">&lt;{PROJECT_NAME}/&gt; --></p>
        {@render CTA()}
    </div>
    <div class="w-full h-full p-6 border border-neutral-800 rounded-md grow shrink flex flex-col justify-end items-end ">
        {@render RecentProject()}
    </div>    
</section>

{#snippet CTA()}
    {@const NewProjectButton = {text:"new project",Icon:Plus}}
    {@const OtherActions = [
        {text:"open project",Icon:Folder},
        {text:"clone project",Icon:GitFork},
    ]}
    <Button 
    class="
    w-full
    max-w-125
    p-4

    bg-neutral-100
    text-neutral-900

    hover:bg-neutral-300
    
    active:bg-neutral-500
    active:text-neutral-900

    rounded-lg
    "
    title={NewProjectButton.text}><NewProjectButton.Icon/> <span>{NewProjectButton.text}</span></Button>
    <div class="w-full max-w-125 h-fit flex gap-1">
        {#each OtherActions as Action}
            <Button 
            class=" 
            bg-neutral-200 
            text-neutral-800

            hover:bg-neutral-100  
            hover:text-neutral-500

            active:text-neutral-100
            active:bg-neutral-500
            grow shrink" title={Action.text}><Action.Icon/><span>{Action.text}</span></Button>
        {/each}
    </div>
{/snippet}

{#snippet RecentProject()}
    {#await GetRecentProjects(MAX_NO_PROJECTS)}
        <p>Please wait as we get projects.</p>
    {:then Projects} 
        {#each Projects as Project}
            <p class="select-none">{Project.name}...{Project.path}..{Project.type}</p>
        {/each}
    {:catch error}
        {JSON.stringify(error)}
    {/await}
{/snippet}