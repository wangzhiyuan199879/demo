import { _decorator,Sprite} from 'cc';
import { RenderManager } from '../Base/RenderManager';
import DataManager from '../Global/DataManager';
const { ccclass, property } = _decorator;

@ccclass('CbtTransManager')
export class CbtTransManager extends RenderManager{
    @property({type:Sprite})
    private BlackCurtain:Sprite;
    previousStatus:boolean=false;
    private Trigger:boolean=false;
    private AlphaValue:number;
    start(): void {
        this.AlphaValue=this.BlackCurtain.color.a;
        super.start();
    }
    render(): void {
        const CurrentStatus=DataManager.Instance.UiPlaneState.CbtTransStatus;
        if(CurrentStatus===this.previousStatus || this.Trigger)return;
        this.previousStatus=CurrentStatus;
        this.Trigger=true;
    }
    protected update(dt: number): void {
        if(!this.Trigger || !this.BlackCurtain)return;
        const sign=this.previousStatus?1:-1;
        this.AlphaValue+=dt*200*sign;
        if(Math.abs(this.AlphaValue)>255){
            this.AlphaValue=255;
            this.Trigger=false;
        }else if(this.AlphaValue <= 0){
                this.AlphaValue = 0;
                this.Trigger = false;
        }
        const currentColor = this.BlackCurtain.color.clone();
        currentColor.a = this.AlphaValue;
        this.BlackCurtain.color = currentColor;
    }
}


