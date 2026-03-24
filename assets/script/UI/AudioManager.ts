import { _decorator, AudioClip, AudioSource, director, Node } from 'cc';
import Singleton from '../Base/Singleton';
const { ccclass } = _decorator;

@ccclass('AudioManager')
export class AudioManager extends Singleton {
    static get Instance(){
        return super.GetInstance<AudioManager>();
    }
    private _audioSource: AudioSource;
    public get audioSource() {
        return this._audioSource;
    }
    constructor() {
        super();
        this.Init();
    }
    Init() {
        let audioMgr = new Node();
        audioMgr.name = '__audioMgr__';
        director.getScene().addChild(audioMgr);
        //@zh 标记为常驻节点，这样场景切换的时候就不会被销毁了
        director.addPersistRootNode(audioMgr);
        //@zh 添加 AudioSource 组件，用于播放音频。
        this._audioSource = audioMgr.addComponent(AudioSource)
        this._audioSource.loop = true;
    }
    playOneShot(sound: AudioClip | string, volume: number = 1.0) {
        if (sound instanceof AudioClip) {
            this._audioSource.playOneShot(sound, volume);
        }
    }
    play(sound: AudioClip | string, volume: number = 1.0) {
        if (sound instanceof AudioClip) {
            this._audioSource.stop();
            this._audioSource.clip = sound;
            this._audioSource.play();
            this.audioSource.volume = volume;
        }
    }
    stop() {
        this._audioSource.stop();
    }
    pause() {
        this._audioSource.pause();
    }
    resume(){
        this._audioSource.play();
    }
}


