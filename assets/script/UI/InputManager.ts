import { _decorator,  game} from 'cc';
import { RenderManager } from '../Base/RenderManager';
import DataManager from '../Global/DataManager';
import EventManager from '../Global/EventManager';
import { EventEnum, InputTypeEnum } from '../Enum';
const { ccclass} = _decorator;

const RELEASE_COOLDOWN:number=300;
@ccclass('InputManager')
export class InputManager extends RenderManager {
    private prevAttackTime:number=0;
    private prevDodgeTime:number=0;
    private prevJumpTime:number=0;
    start(): void {
        this.prevAttackTime=game.totalTime;
        this.prevDodgeTime=game.totalTime;
        this.prevJumpTime=game.totalTime;
    }
    attack():void{
        if(!this.checkCooldown(this.prevAttackTime))return;
        this.prevAttackTime=game.totalTime;
        EventManager.Instance.emit(EventEnum.PlayerControl,{type:InputTypeEnum.ActorAttack});
    }
    dodge():void{
        if(!this.checkCooldown(this.prevDodgeTime))return;
        this.prevDodgeTime=game.totalTime;
        EventManager.Instance.emit(EventEnum.PlayerControl,{type:InputTypeEnum.ActorDodge});
    }
    jump():void{
        if(!this.checkCooldown(this.prevJumpTime))return;
        this.prevJumpTime=game.totalTime;
        EventManager.Instance.emit(EventEnum.PlayerControl,{type:InputTypeEnum.ActorJump});
    }
    private checkCooldown(prevTime: number): boolean {
        const currentTime = game.totalTime;
        const delayTime = currentTime - prevTime;
        return delayTime >= RELEASE_COOLDOWN;
    }
    render():void{
        const isOpen=DataManager.Instance.UiPlaneState.ImActiveStatus;
        if(isOpen===this.node.active)return;
        this.node.active=isOpen;
    }
}


