import { Box, Text } from "leafer-ui";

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


export function BuildTree(ui_tree: UINode,){
    let root_node = new Box({x:0,y:0});
    if (typeof ui_tree === 'string' || typeof ui_tree === 'number') {
        let text = new Text({x:0,y:0,text:ui_tree.toString()});
        root_node.add(text)
    } else {
        root_node.x = ui_tree.x;
        root_node.y = ui_tree.y;
        root_node.width = ui_tree.width;
        root_node.height = ui_tree.height;
        root_node.cornerRadius = ui_tree.borderRaduis;
        root_node.x = ui_tree.x;
        root_node.x = ui_tree.x;
        
    }

    return root_node;
}