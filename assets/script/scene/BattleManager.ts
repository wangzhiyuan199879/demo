import { _decorator, instantiate, Node } from 'cc';
import DataManager from '../Global/DataManager';
import { CameraPrefabEnum, EventEnum, IClientInput, NodeTypeEnum, UlPrefabEnum } from '../Enum';
import EventManager from '../Global/EventManager';
import { CameraManager } from '../UI/CameraManager';
import { SceneManager } from '../Base/SceneManager';
import { AudioManager } from '../UI/AudioManager';
import { StoryLineManager } from '../StoryLine/StoryLineManager';
import { ActorManager } from '../Entity/ActorManager';


const { ccclass,property} = _decorator;
@ccclass('BattleManager')
export class BattleManager extends SceneManager {
    private Stage: Node;
    private childrenNodes:Node[]=new Array();
    @property({type:Node})
    private StoryLineNode:Node|null;
    private UI: Node;
    private Watch: Node;
    shouldUpdate:Boolean=false;


    async start() {
        AudioManager.Instance.play(this.Music);
        this.Stage = this.node.getChildByName(NodeTypeEnum.Stage);
        this.UI = this.node.getChildByName(NodeTypeEnum.UI);
        this.Watch = this.node.getChildByName(NodeTypeEnum.Watch);
        this.clearScene();
        this.InitScene();
        const SM=this.StoryLineNode.getComponent(StoryLineManager)||null;
        SM && SM.Init(this);
        this.shouldUpdate=SM?false:true;
    }

    InitScene(){
        this.InitMap();
        this.InitCamera();
        this.InitUi();
    }
    InitMap(){
        // const Config=DataManager.Instance.ConfigMap.get(ConfigEnum.HallConfig);

    }
    clearScene(){
        EventManager.Instance.off(EventEnum.ClientSync,this.handleClientSync,this);
        EventManager.Instance.on(EventEnum.ClientSync,this.handleClientSync,this);
    }
    InitCamera(){
        const prefab = DataManager.Instance.PrefabMap.get(CameraPrefabEnum.Camera);
        const Camera = instantiate(prefab);
        Camera.setParent(this.Watch);
        const cm = (DataManager.Instance.Cm = Camera.addComponent(CameraManager));
        cm.Init();
    }
    InitUi() {
        for(const Type in UlPrefabEnum){
            const UiPrefab=DataManager.Instance.PrefabMap.get(UlPrefabEnum[Type]);
            const Ui=instantiate(UiPrefab);
            Ui.setParent(this.UI);
        }
    }
    Render(): void {
        this.RenderActor();
        this.RenderShowOrder();
    }
    RenderActor(){
        for(const A of DataManager.Instance.State.Actors){
            let actorManager=DataManager.Instance.ActorMap.get(A.id);
            if(!actorManager){
                const ActorPrefab=DataManager.Instance.PrefabMap.get(A.type);
                const Actor = instantiate(ActorPrefab);
                Actor.setParent(this.Stage);
                actorManager = Actor.addComponent(ActorManager);
                DataManager.Instance.ActorMap.set(A.id, actorManager);
                actorManager.init(A);
            } else {
                actorManager.render(A);
            }
        }
    }
    RenderShowOrder(){
        if(this.childrenNodes.length!==this.Stage.children.length){
            this.childrenNodes=this.Stage.children.slice();
        }
        this.childrenNodes.sort((a,b)=>{
            const aY = a.worldPosition.y;
            const bY = b.worldPosition.y;
            return bY-aY;
        });
        this.childrenNodes.forEach((node:Node,index:number)=>{
            node.setSiblingIndex(index);
        });
    }
    tick(dt:number){
        this.tickActor(dt);
    }
    tickActor(dt:number){
        for (const A of DataManager.Instance.State.Actors) {
        const ActorManager = DataManager.Instance.ActorMap.get(A.id);
        if(!ActorManager)return;
            ActorManager.tick(dt);
        }
    }
    handleClientSync(Input:IClientInput){
        DataManager.Instance.applyInput(Input);
    }
    handleChangeScene(){
        
    }

    update(dt: number) {
        if(!this.shouldUpdate)return;
        this.Render();
        this.tick(dt);
    }
}
