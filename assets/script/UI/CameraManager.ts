import { _decorator, Component, Vec2,Size} from 'cc';
import { CameraSatusEnum } from '../Enum';
import DataManager from '../Global/DataManager';
const { ccclass} = _decorator;

@ccclass('CameraManager')
export class CameraManager extends Component {
    Status:CameraSatusEnum=CameraSatusEnum.follow;
    private CameraSpeed:number=300;
    private TargetPos={x:0,y:0};
    private IsInit=false;
    Init() {
        this.IsInit=true;
    }
    lookAt(RolePos:Vec2){
        this.Status=CameraSatusEnum.pending;
        RolePos.x-=DataManager.Instance.designSize.x/2;
        this.TargetPos=RolePos; 
    }
    update(dt: number) {
        if(!this.IsInit || this.Status!==CameraSatusEnum.pending)return;
        const dist=this.TargetPos.x-this.node.position.x;
        if(Math.abs(dist)<50 || this.node.position.x<0){
            this.Status=CameraSatusEnum.watch;
            return;
        };
        const Step=dt*this.CameraSpeed*Math.sign(dist);
        const newPos=new Vec2(this.node.position.x+Step,this.node.position.y);
        this.node.setPosition(newPos.x,newPos.y);
    }
}


