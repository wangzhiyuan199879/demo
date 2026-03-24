import { Vec2 } from "cc";

export interface Storyline {
    name: string;
    description: string;
    Actors:string[];
    Story:Process[];
}
export interface Process{
    Type:ProcessType;
    Owner?:doalogistEnum;
    Content?:string;
    Target?: string;
    Entitys?:Entity[];
    AnimationList?:Animation[];
    loop?:boolean;
}
interface Entity{
    EntityType:string;
    direction:Vec2;
    position:Vec2;
}
interface Animation{
    Actor:string;
    Animation:string;
}
export enum ProcessType{
    Dialogue="Dialogue",
    LookAt="LookAt",
    Animation="Animation",
    Battle="Battle"
}
export enum doalogistEnum{
    Swordman="Role_SwordMan",
    Goblin="Role_Goblin",
    Hanli="Role_Hanli",
    Ming="Role_Ming",
}