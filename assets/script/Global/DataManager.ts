import {clamp, JsonAsset, math, Prefab , sys, view} from 'cc';
import Singleton from '../Base/Singleton'
import { ActorCombatAttribute,ActorTable, ActorTypeEnum, ConfigEnum, doalogistEnum, EventEnum, IActor, InputTypeEnum,PlayerID,SceneEnum, UIManager, UlPrefabEnum } from '../Enum';
import { DataState, IClientInput } from '../Enum';
import EventManager from './EventManager';
import { CameraManager } from '../UI/CameraManager';
import { ActorManager } from '../Entity/ActorManager';
import { JoyStickManager } from '../UI/JoyStickManager';
import { toFixed } from '../Utils';


const STORAGE_KEY="openID";
export default class DataManager extends Singleton{
    static get Instance(){
        return super.GetInstance<DataManager>(); 
    }
    designSize:math.Size;
    PlayerRoles:Map<string,ActorCombatAttribute>=new Map<string,IActor>();
    private _PlayerRoleKey:string;

    private _CurScene:SceneEnum;
    ConfigMap:Map<string,JsonAsset>=new Map<string,JsonAsset>();
    PrefabMap:Map<string,Prefab>=new Map<string,Prefab>();
    private _ActorTable:ActorTable;
    ActorMap:Map<number,ActorManager>=new Map();
    Jm:JoyStickManager=null;
    Cm:CameraManager=null;
    init(){
        this.designSize = view.getDesignResolutionSize();
        this.ActorTable=this.ConfigMap.get(ConfigEnum.ActorConfig).json as ActorTable;
    }
    private _UiPlaneState={
        JmActiveStatus:false,
        ImActiveStatus:false,
        PmActiveStatus:false,
        DialogPlaneStatus:{
            isOpen:false,
            Target:doalogistEnum.Hanli,
            Text:`!----`
        },
        CbtTransStatus:false
    }
    State:DataState={
        Actors:[],
        SkillEffect:[],
        MagicElf:[],
        NextActorID:1,
        NextSkillEffectID:1,
        NextMagicElfID:1,
    };
    applyInput(Input: IClientInput){
        switch(Input.type){
            case InputTypeEnum.ActorJoin:
                const {EntityType,direction,position}=Input;
                const isPyRole=EntityType===ActorTypeEnum.Player?true:false;
                const Role=isPyRole?this.PlayerRoles.get(this.PlayerRoleKey):
                this.ActorTable.ActorComBatPowerList.find(e=>(e.type===EntityType));
                
                this.State.Actors.push({
                    ...Role,
                    id:isPyRole?PlayerID:this.State.NextActorID++,
                    direction,
                    position,
                })
                break;
            case InputTypeEnum.ActorMove:
                const {id,Vector:{x,y},dt}=Input;
                const Actor=this.State.Actors.find(e=>(e.id===id));
                if(!Actor)return;
                Actor.position.x += toFixed(x*Actor.speed*dt);
                Actor.position.y += toFixed(y*Actor.speed*dt);

                Actor.position.x=clamp(Actor.position.x,0,2160);
                Actor.position.y=clamp(Actor.position.y,0,600);
                Actor.direction={x,y}
                break;
            case InputTypeEnum.ActorAttack:
                break;
            case InputTypeEnum.ActorRelaseSkill:

                break;
            case InputTypeEnum.TimePast:

                break;
            default:
                break;
        }
    }

    readStorageData(){
        const _data=sys.localStorage.getItem(STORAGE_KEY);
        if(!_data){
            this.CurScene=SceneEnum.Login;
        }

    }
    get ActorTable(){
        return this._ActorTable;
    }
    set ActorTable(data:ActorTable){
        this._ActorTable=data;
    }
    set PlayerRoleKey(RoleKey:string){
        this._PlayerRoleKey=RoleKey;
    }
    get PlayerRoleKey(): string {
        return this._PlayerRoleKey;
    }
    get CurScene(): SceneEnum {
        return this._CurScene;
    }
    set CurScene(scene: SceneEnum) {
        this._CurScene = scene;
        EventManager.Instance.emit(EventEnum.ChangeScene);
    }
    get UiPlaneState(){
        return this._UiPlaneState;
    }
    set UiPlaneState(Status){
        this._UiPlaneState=Status;
        this.RenderAnSave();
    }
    private RenderAnSave(): void {
        EventManager.Instance.emit(EventEnum.Render);
    }
}

    


