import { _decorator, EditBox, Event, instantiate, Label, Node, ProgressBar, sp } from 'cc';
import { SceneManager } from '../Base/SceneManager';
import { ActorTypeEnum, NodeTypeEnum, RoleTypeEnum, SceneEnum, TipsEnum } from '../Enum';
import { AudioManager } from '../UI/AudioManager';
import DataManager from '../Global/DataManager';
const { ccclass} = _decorator;

@ccclass('Login')
export class Login extends SceneManager {
    type: SceneEnum = SceneEnum.Login;
    private Stage: Node;
    private UI: Node;
    private NameEditBox: EditBox;
    private TipsLabel: Label;
    private RoleFrame:Node[]=new Array();
    private SelectedRole:ActorTypeEnum=null;
    private RoleMap: Map<string, Node> = new Map();
    start() {
        AudioManager.Instance.play(this.Music);
        this.InitScene();
        this.initRoleNodes();
    }
    InitScene(){
        this.Stage = this.node.getChildByName(NodeTypeEnum.Stage);
        this.UI = this.node.getChildByName(NodeTypeEnum.UI);
        const NameFrame = this.UI.getChildByName(NodeTypeEnum.NameFrame);
        this.NameEditBox = NameFrame.getComponentInChildren(EditBox);
        this.TipsLabel = NameFrame.getComponentInChildren(Label);
    }
    Login(){
        const nickName=this.NameEditBox.string;
        if(!this.SelectedRole){
            this.TipsLabel.string=TipsEnum.RoleNotSelect;
            return;
        }
        if(!nickName || nickName.length<3){
            this.TipsLabel.string=TipsEnum.NickNameEmpty;
            return;
        }
        const Role=DataManager.Instance.ActorTable.ActorComBatPowerList.find(e=>(e.type===this.SelectedRole));
        const PlayerRole=`py:${Role.nickName}`;
        DataManager.Instance.PlayerRoles.set(PlayerRole,{...Role,nickName});
        DataManager.Instance.PlayerRoleKey=PlayerRole;
        this.changeScene(SceneEnum.BeginnersTeach);
    }
    initRoleNodes() {
        this.RoleFrame.push(this.Stage.getChildByName(NodeTypeEnum.RoleFrame1));
        for (const type in RoleTypeEnum) {
            const prefab=DataManager.Instance.PrefabMap.get(type);
            const Role=instantiate(prefab);
            Role.getChildByName(NodeTypeEnum.Label).active=false;
            Role.getChildByName(NodeTypeEnum.HpBar).active=false;
            Role.setParent(this.RoleFrame[0]);
            this.RoleMap.set(type,Role);
        }
    }
    ClickRole(_:Event,Type:ActorTypeEnum){
        this.SelectedRole=Type;
        const Role=this.RoleMap.get(Type);
        const SelectNode=this.RoleFrame[0].getChildByName(NodeTypeEnum.Select);
        const Skeleton=Role.getComponentInChildren(sp.Skeleton);

        SelectNode.active = true;
        Skeleton.setAnimation(0, "LookSword", false);
        Skeleton.addAnimation(0, "Idle", true);
    }
}


