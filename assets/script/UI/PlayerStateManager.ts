import { _decorator,Label, ProgressBar } from 'cc';
import EventManager from '../Global/EventManager';
import { EventEnum, IActor } from '../Enum';
import { RenderManager } from '../Base/RenderManager';
import DataManager from '../Global/DataManager';
const { ccclass, property } = _decorator;

@ccclass('PlayerStateManager')
export class PlayerStateManager extends RenderManager {
    @property({type:Label})
    private nickName_Label:Label;
    @property({type:Label})
    private HpLabel:Label;
    @property({type:Label})
    private CareerLabel:Label;
    @property({type:ProgressBar})
    private HpBar:ProgressBar;
    @property({type:ProgressBar})
    private CareerBar:ProgressBar;
    onLoad(): void {
        super.onLoad();
        EventManager.Instance.on(EventEnum.RefreshPlayerStatus,this.RefreshStatus,this);
    }
    onDestroy(): void {
        super.onDestroy();
        EventManager.Instance.off(EventEnum.RefreshPlayerStatus,this.RefreshStatus,this);
    }
    RefreshStatus({nickName,maxHP,hp}:Pick<IActor,"nickName"|"maxHP"|"hp">){
        this.nickName_Label.string=nickName;
        this.HpLabel.string=`${hp}/${maxHP}`;
        this.HpBar.progress=hp/maxHP;
    }
    render(){
        const isOpen=DataManager.Instance.UiPlaneState.PmActiveStatus;
        if(isOpen===this.node.active)return;
        this.node.active=isOpen;
    }
}


