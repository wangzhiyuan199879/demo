import { _decorator, Component,JsonAsset , Node, sp, Vec2} from 'cc';
import { CameraSatusEnum, EventEnum, InputTypeEnum, NodeTypeEnum, Process, ProcessType, Storyline } from '../Enum';
import DataManager from '../Global/DataManager';
import EventManager from '../Global/EventManager';
import { BattleManager } from '../scene/BattleManager';
const { ccclass, property } = _decorator;
const UPDATETIME:number=50;
@ccclass('StoryLineManager')
export class StoryLineManager extends Component{
    @property({ type: JsonAsset })
    private Config:JsonAsset;
    private BtScene:BattleManager;
    private StoryLine:Storyline;
    private Process:Process;
    private Actors:Map<string,Node>=new Map();
    private ProcessId:number=0;
    private delayTime:number=0;
    private CompleteAnimationIndex:number;
    private isInit:boolean;

    Init(BattleScene:BattleManager){
        DataManager.Instance.UiPlaneState={...DataManager.Instance.UiPlaneState};
        this.StoryLine=this.Config.json as Storyline;
        this.InitActor();
        this.BtScene=BattleScene;
        this.isInit=true;
        this.NextProcess();
    }

    InitActor(){
        this.StoryLine.Actors.forEach(EntityType=>{
            const Actor=this.node.getChildByName(EntityType);
            this.Actors.set(EntityType,Actor);
        })
    }
    async handleProcess(){
        switch(this.Process.Type){ 
            case ProcessType.Dialogue:
                const {Owner,Content}=this.Process;
                DataManager.Instance.UiPlaneState={...DataManager.Instance.UiPlaneState,
                    DialogPlaneStatus:{
                        isOpen:true,
                        Target:Owner,
                        Text:Content,
                    }
                };
                break;
            case ProcessType.LookAt:
                const Role=this.Actors.get(this.Process.Target);
                DataManager.Instance.Cm.lookAt(new Vec2(Role.position.x,Role.position.y));
                break;
            case ProcessType.Animation:
                this.Process.AnimationList.forEach(({Actor,Animation})=>{
                    const Role=this.Actors.get(Actor);
                    const Skeleton=Role.getChildByName(NodeTypeEnum.Skeleton);
                    const Cpt=Skeleton.getComponent(sp.Skeleton);
                    Cpt.setCompleteListener(()=>{
                        this.CompleteAnimationIndex++;
                        Cpt.setCompleteListener(null);
                    });
                   Cpt.addAnimation(0,Animation,this.Process.loop);
                })
                break;
            case ProcessType.Battle:
                    DataManager.Instance.UiPlaneState={
                        ...DataManager.Instance.UiPlaneState,
                        CbtTransStatus:true,
                    };
                    await new Promise(r=>setTimeout(r,2000));
                    this.StoryLine.Actors.forEach(et=>{
                        this.Actors.get(et).active=false
                    });
                    this.Process.Entitys.forEach(({EntityType,direction,position})=>{
                        EventManager.Instance.emit(EventEnum.ClientSync,{
                            type:InputTypeEnum.ActorJoin,
                            EntityType,
                            direction,
                            position,
                        });
                    });
                    DataManager.Instance.UiPlaneState={
                        JmActiveStatus:true,
                        ImActiveStatus:true,
                        PmActiveStatus:true,
                        DialogPlaneStatus:{
                            ...DataManager.Instance.UiPlaneState.DialogPlaneStatus,
                        },
                        CbtTransStatus:false,
                    };
                    this.BtScene.shouldUpdate=true;
                     console.log(`state:`,DataManager.Instance.State.Actors);
                break;
            default:
                break;   
        }
    }
    NextProcess(){
        this.CompleteAnimationIndex=0;
        const isFinish=this.ProcessId>=this.StoryLine.Story.length;
        this.Process=isFinish?null:this.StoryLine.Story[this.ProcessId++];
        this.Process && this.handleProcess();
    }
    protected update(dt:number): void {
        this.delayTime+=dt*UPDATETIME;
        if(!this.isInit || !this.Process || this.delayTime<UPDATETIME)return;
        this.delayTime=0;
        let Completely=false;
        switch(this.Process.Type){ 
            case ProcessType.Dialogue:
                Completely=!DataManager.Instance.UiPlaneState.DialogPlaneStatus.isOpen;
                Completely && this.NextProcess();
                break;
            case ProcessType.LookAt:
                Completely=DataManager.Instance.Cm.Status===CameraSatusEnum.watch?true:false;
                Completely && this.NextProcess();
                break;
            case ProcessType.Animation:
                Completely=this.CompleteAnimationIndex===this.Process.AnimationList.length?true:false;
                Completely && this.NextProcess();
                break;
            case ProcessType.Battle:
                break;
            default:
                break;
        }
       
    }
}


