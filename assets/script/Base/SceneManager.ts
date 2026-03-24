import { _decorator, assetManager, AudioClip, director, Scene,} from 'cc';
import { RenderManager } from './RenderManager';
import DataManager from '../Global/DataManager';
import { BundleEnum, EventEnum, SceneEnum } from '../Enum';
import EventManager from '../Global/EventManager';
const { ccclass, property } = _decorator;

@ccclass('SceneManager')
export class SceneManager extends RenderManager {
    @property({ type: AudioClip })
    protected Music: AudioClip;
    protected type:SceneEnum;
    onLoad(): void {
        super.onLoad();
        EventManager.Instance.on(EventEnum.ChangeScene, this.handleChangeScene, this);
    }
    start() {
        super.start();
    }
    onDestroy(): void {
        super.onDestroy();
        EventManager.Instance.off(EventEnum.ChangeScene, this.handleChangeScene, this);
    }
    changeScene(scene:SceneEnum){
        DataManager.Instance.CurScene=scene;
    }
    handleChangeScene(): void {
        const CurScene=DataManager.Instance.CurScene;
        if(CurScene===this.type)return;
        const SceneBundle=assetManager.getBundle(BundleEnum.Scene);
        SceneBundle.loadScene(CurScene,(err:Error,scene:Scene)=>{
            if(err){
                console.error(`Load Scene ${CurScene} Failed:${err}`);
                return;
            }
            director.runScene(scene);
        });
    }
    render(...args: any[]): void{
    };
}


