import { Box, Text } from "leafer-ui";
import { backInOut } from "svelte/easing";

export type UINode = string | number  | {
    tag:string;
    id?:string;
    
    x:number;
    y:number;

    width:number;
    height:number;
    background:string;

    borderRaduis?:number;

    children:UINode[];
};



export function BuildUITree(ui_tree: UINode, parent_node?:Box) {
    let node = new Box({x:0,y:0});
    if (typeof ui_tree === 'string' || typeof ui_tree === 'number') {
        let text = new Text({x:0,y:0,text:ui_tree.toString()});
        node.add(text)
    } else {
        node.x = ui_tree.x;
        node.y = ui_tree.y;
        node.width = ui_tree.width;
        node.height = ui_tree.height;
        node.fill = ui_tree.background;
        node.cornerRadius = ui_tree.borderRaduis;
        node.x = ui_tree.x;
        node.x = ui_tree.x;

        for (const ui_node of ui_tree.children) {
            BuildUITree(ui_node,node);
        }
    }
    if (parent_node) {
        parent_node.add(node)
    }
    return parent_node ?? node;
}