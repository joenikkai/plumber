import { Box, Text } from "leafer-ui";


/**
 *  User interface
 *  Intermediate Representation
 */
export type UI_IR = string | number | {
    tag: string;
    id: string;

    x: number;
    y: number;

    width: number;
    height: number;
    background: string;

    borderRadius?: number;

    color?:string;

    children: UI_IR[];
};


export class HandleUserInterface {
    #tree = $state<UI_IR>();
    constructor(tree:UI_IR) {
        this.#tree = tree
    }

    BuildUITree(node: UI_IR) {
        if (typeof node === 'string' || typeof node === 'number' ) {
            return new Text({text:node});
        }
        let box = new Box({
            x: node.x,
            y: node.y,
            width: node.width,
            height:node.height,
            fill: node.background,
            cornerRadius: node.borderRadius,
        });
        if (node.children.length > 0) {
            for (const child of node.children) {
                box.add(this.BuildUITree(child));
            }
        }
        return box;
    }
}