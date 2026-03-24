export enum BundleEnum{
    Config="Configs", 
    Scene="Scenes",
    Prefab="Prefabs",
}
export enum ConfigPathEnum{//loading
    HallConfig = "Scenes/HallConfig",
    Teach_Battle="Levels/Levels1",
    ActorConfig="Combat/ActorConfig",
    SkillConfig="Combat/SkillConfig",
}

export enum PrefabPathEnum{//loading
    JoyStick="UI/InputUI/JoyStick",
    InputBut="UI/InputUI/InputBut",
    PlayerStateBar="UI/Panel/PlayerStateBar",
    DialogBox="UI/Panel/DialogBox",
    CombatTransition="UI/Panel/CombatTransition",
    Camera="UI/Camera/Camera",
    StoryLine="StoryLine/BeginnersTeach",

    Role_Swordman="Actors/Role_Swordman",
    Goblin_Lancer="Actors/Goblin_Lancer",
    Goblin_Archer="Actors/Goblin_Archer",
    Goblin_Guard="Actors/Goblin_guard",
}
export type ResType=ConfigPathEnum|PrefabPathEnum;