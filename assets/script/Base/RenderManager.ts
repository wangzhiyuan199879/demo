import { _decorator, Component, Node } from 'cc';
import EventManager from '../Global/EventManager';
import { EventEnum } from '../Enum';

const { ccclass, property } = _decorator;

@ccclass('RenderManager')
export abstract class RenderManager extends Component {
    onLoad(): void {
        EventManager.Instance.on(EventEnum.Render,this.render,this);  
    }
    onDestroy(): void {
        EventManager.Instance.off(EventEnum.Render,this.render,this);
    }
    start() {
        this.render();
    }

    abstract render():void;
}


