import { _decorator, sp} from 'cc';
import StateMachine, { getInitParamsTrigger } from '../Base/StateMachine';
import { ParamsNameEnum } from '../Enum';
const { ccclass} = _decorator;

@ccclass('ActorStateMachine')
export class ActorStateMachine extends StateMachine {
    private skeleton:sp.Skeleton;
    init(type){
        this.type=type;
        this.skeleton=this.node.getComponentInChildren(sp.Skeleton);
        this.initParams()
        this.initAnimationEvent();
    }
    initParams(){      
        for(const p in ParamsNameEnum){
            this.params.set(ParamsNameEnum[p],getInitParamsTrigger());
        }
    }
    initAnimationEvent(){   
        if(!this.skeleton)return;   
        this.skeleton.setEventListener(this.onSpineEvent.bind(this));
    }
    run(){
        if(this.params.get(ParamsNameEnum.Run).value){
            this.skeleton.setAnimation(0,"Runing",true);
            console.log(`Runing`);
        }else if(this.params.get(ParamsNameEnum.Idle).value){ 
            this.skeleton.setAnimation(0,"Idle",true);
            console.log(`Idle`);
        }
    }

    private onSpineEvent(trackEntry:sp.spine.TrackEntry, event:sp.spine.Event){
        const frameType=event.data.name;
        switch(frameType){
            case "hit":{
                this.executeSkillEffect("hit");
                break;
            }
            case "combo":{ 
                break;
            }
            default:
                break;
        }
    }
    private executeSkillEffect(skillName: string) {
        console.log(11111);
    }

}


