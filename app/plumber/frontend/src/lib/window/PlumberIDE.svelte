<script lang="ts">
    import Header from "$lib/components/plumber/PlumberHeader.svelte";
    import Content from "$lib/components/plumber/PlumberContent.svelte";
    import Error from "$lib/components/plumber/PlumberError.svelte";
</script>
<section
class="
w-full h-full
bg-neutral-900
relative
">
    <Header/>
    <Content/>
    <Error/>
</section>


