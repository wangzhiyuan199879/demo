import { _decorator, clamp, Label, ProgressBar, Vec3 } from 'cc';
import { ActorTypeEnum, EntityStateEnum, EventEnum, IActor, InputTypeEnum, PlayerID } from '../Enum';
import DataManager from '../Global/DataManager';
import EventManager from '../Global/EventManager';
import { toFixed } from '../Utils';
import { ActorStateMachine } from './ActorStateMachine';
import { EntityManager } from '../Base/EntityManager';
const { ccclass} = _decorator;

@ccclass('ActorManager')
export class ActorManager extends EntityManager {
    type:ActorTypeEnum;
    nickName:string;
    id:number;
    hp:number;
    private hpBar:ProgressBar;
    private label:Label=null;
    private isDead:Boolean=false;
    private TargetPos:Vec3;
    init(data:IActor) {
        const {type,nickName,id}=data;
        this.id=id;
        this.nickName=nickName;
        this.type=type;
        this.hpBar=this.node.getComponentInChildren(ProgressBar);
        this.label = this.node.getComponentInChildren(Label);
        this.label.string=this.nickName;
        this.fsm=this.addComponent(ActorStateMachine);
        this.fsm.init(type); 
        this.node.setRotationFromEuler(45,0,0);
        this.node.active=false;
        EventManager.Instance.on(EventEnum.PlayerControl,this.handleControl,this);
    }
    protected onDestroy(): void {
        EventManager.Instance.off(EventEnum.PlayerControl,this.handleControl,this);
    }
    async tick(dt:number){
        if(PlayerID!==this.id || this.isDead)return;
        if(DataManager.Instance.Jm.input.length()){
            const { x, y } = DataManager.Instance.Jm.input;
            EventManager.Instance.emit(EventEnum.ClientSync, {
                type:InputTypeEnum.ActorMove,
                id: this.id,
                Vector: {
                x: toFixed(x),
                y: toFixed(y),
                },
                dt: toFixed(dt),
            });
        }
    }

    render(data:IActor){
        this.renderHP(data);
        this.renderPostion(data);
        this.renderDirection(data);
        if(this.id!==PlayerID)return;
        const {maxHP,hp,nickName}=data;
        EventManager.Instance.emit(EventEnum.RefreshPlayerStatus,{
            maxHP,hp,nickName,
        });
    }
    renderHP(data: IActor) {
        this.hp = data.hp;
        this.hpBar.progress = data.hp / data.maxHP;
    }
    renderPostion(data:IActor){
        const newPos = new Vec3(data.position.x, data.position.y);
        if(!this.TargetPos){
            this.node.active=true;
            this.node.setPosition(newPos);
            this.TargetPos=newPos.clone();
        }else if(!this.TargetPos.equals(newPos)){
            this.state=EntityStateEnum.Run;
            this.node.setPosition(this.TargetPos);
            this.TargetPos.set(newPos);
        }else{
            this.state=EntityStateEnum.Idle;
        }

        if(PlayerID!==this.id || this.isDead)return;
        const CamPos=new Vec3(newPos.x-DataManager.Instance.designSize.x/2);
        CamPos.x=clamp(CamPos.x,0,755);
        DataManager.Instance.Cm.node.setPosition(CamPos);
    }
    renderDirection(data:IActor){
        const {x} = data.direction;
        if (x !== 0) {
        this.node.setScale(x > 0 ? 1 : -1, 1);
        this.label.node.setScale(x > 0 ? 1 : -1, 1);
        this.hpBar.node.setScale(x > 0 ? 1 : -1, 1);
        }
    }

    handleControl({type}:{type:InputTypeEnum}){
        if(this.id!==PlayerID)return;
        EventManager.Instance.emit(EventEnum.ClientSync,{
            type,
            id:this.id,
        })
    }
}


