import { _decorator, Component} from 'cc';
import { EntityStateEnum } from '../Enum';
import { ActorStateMachine } from '../Entity/ActorStateMachine';
const { ccclass } = _decorator;

@ccclass('EntityManager')
export abstract class EntityManager extends Component {
  fsm: ActorStateMachine;
  private _state: EntityStateEnum;

  get state() {
    return this._state;
  }

  set state(newState) {
    if(newState===this._state)return;
    this._state = newState;
    this.fsm.setParams(newState, true);
  }

  abstract init(...args: any[]): void;
}


