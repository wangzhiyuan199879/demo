import { _decorator, Label, Sprite, SpriteAtlas} from 'cc';
import { RenderManager } from '../Base/RenderManager'; 
import DataManager from '../Global/DataManager';
const { ccclass,property} = _decorator;

@ccclass('DialogManager')
export class DialogManager extends RenderManager {
    @property({type:SpriteAtlas})
    private TargetAtals:SpriteAtlas;
    @property({type:Label})
    private contentText:Label;
    @property({type:Sprite})
    private Target:Sprite;
    start(): void {
        super.start();
    }
    render(): void {
        const {isOpen,Target,Text}=DataManager.Instance.UiPlaneState.DialogPlaneStatus;
        this.node.active=isOpen;
        if(!isOpen)return;
        this.Target.spriteFrame=this.TargetAtals.getSpriteFrame(Target);
        this.contentText.string=Text;
    }
    CloseDialog(){
        DataManager.Instance.UiPlaneState={
            ...DataManager.Instance.UiPlaneState,
            DialogPlaneStatus:{
                ...DataManager.Instance.UiPlaneState.DialogPlaneStatus,
                isOpen:false
            }
        };
    }
}


