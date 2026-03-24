export enum UlPrefabEnum{
    JoyStick="JoyStick",
    InputBut="InputBut",
    PlayerStateBar="PlayerStateBar",
    DialogBox="DialogBox",
    CombatTransition="CombatTransition"
}

export const ConfigEnum={
    HallConfig:"HallConfig", 
    StorylineConfig:"StorylineConfig",
    ActorConfig:"ActorConfig",
    SkillConfig:"SkillConfig",
}as const;

export const CameraPrefabEnum={
    Camera:"Camera",
}as const;

export enum CameraSatusEnum{
    pending="pending",
    follow="follow",
    watch="watch",
}

export enum NodeTypeEnum{
    Stage="Stage",
    UI="UI",
    Watch="Watch",

    NameFrame="NameFrame",
    nickName="nickName",
    Select="Select",
    RoleFrame1="RoleFrame1",
    Skeleton="Skeleton",
    Tips="Tips",

    contentText="contentText",
    RoleBox="RoleBox",
    Role="Role",

    HpBar="HpBar",
    Label="Label",
}
export enum InputTypeEnum{
    ActorJoin="ActorJoin",
    ActorMove="ActorMove",
    ActorAttack="ActorAttack",
    ActorDodge="ActorDodge",
    ActorJump="ActorJump",
    ActorRelaseSkill="ActorRelaseSkill",
    TimePast="TimePast",
}

export enum EventEnum{
    NextStory="NextStory",
    Render="Render",
    ClientSync = "ClientSync",
    ChangeScene="ChangeScene",
    RefreshPlayerStatus="RefreshPlayerStatus",

    PlayerControl="PlayerControl",
}
export enum SceneEnum{
    Loading="Loading",
    BeginnersTeach="BeginnersTeach",
    GameHall="GameHall",
    RelaxArea="RelaxArea",
    Login="Login",
}
export enum TipsEnum{
    NickNameEmpty="*!输入昵称不能为空且不少于3个字符",
    RoleNotSelect="*!请选择角色",
}
export enum RoleTypeEnum{
    Role_Swordman="Role_Swordman",
}
export enum ActorTypeEnum{
    Player="Player",
    Swordman="Role_Swordman",
    GoblinLancer="Goblin_Lancer",
    GoblinArcher="Goblin_Archer",
    Goblinguard="Goblin_guard",
}
export enum FsmParamTypeEnum {
  Number = "Number",
  Trigger = "Trigger",
}
export enum EntityStateEnum{
    Idle="Idle", //待机
    Run="Run", //跑
    Walk="Walk",//走
    Attack="Attack", //攻击
    Dodge="Dodge", //躲闪
    Jump="Jump",  //跳跃
    Stiff="Stiff", //僵硬
    Die="Die", //死亡
    RelaseSkill="RelaseSkill",//释放技能
}
export const ParamsNameEnum=EntityStateEnum;
