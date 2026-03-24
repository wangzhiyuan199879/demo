import {ActorTypeEnum, InputTypeEnum, SceneEnum} from "./";
export interface DataState{
    Actors:IActor[];
    SkillEffect:any[];
    MagicElf:any[];
    NextActorID:number;
    NextSkillEffectID:number;
    NextMagicElfID:number;
}
export type IClientInput = IActorJoin | IActorMove | IActorAttack | IActorRelaseSkill | ITimePast;
interface VEC2{
    x:number;
    y:number;
}
interface IActorJoin{
    type:InputTypeEnum.ActorJoin;
    EntityType:ActorTypeEnum;
    direction:VEC2;
    position:VEC2;
}
interface IActorMove{
    type:InputTypeEnum.ActorMove;
    id:number;
    Vector:VEC2;
    dt:number;
}
interface IActorAttack{
    type:InputTypeEnum.ActorAttack;
    id:number;
}
interface IActorRelaseSkill{
    type:InputTypeEnum.ActorRelaseSkill;
    id:number;
}
interface ITimePast{
    type:InputTypeEnum.TimePast;
    id:number;
}

export interface IplayerData{
    nickName:string;
    Actor:IActor;
    onScene: SceneEnum;
}
export interface IActor{
    type:ActorTypeEnum;
    nickName:string;
    id:number;
    direction:VEC2;
    position:VEC2;
    atk:number;
    def:number;
    critRate:number;
    critDmg:number;
    trueDmg:number;
    vuln:number;
    maxHP:number;
    hp:number;
    speed:number;
}
export interface ActorTable{
    name:string;
    description:string;
    ActorComBatPowerList:ActorCombatAttribute[];
}
export const PlayerID:number=0;
export type ActorCombatAttribute=Omit<IActor,"id"|"direction"|"position">;
