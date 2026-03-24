import { _decorator, Asset, assetManager, AssetManager, JsonAsset, Prefab,} from 'cc';
import ResourceManager from '../Global/ResourceManager';
import { BundleEnum, ConfigPathEnum, PrefabPathEnum, SceneEnum} from '../Enum';
import DataManager from '../Global/DataManager';
import { SceneManager } from '../Base/SceneManager';
const { ccclass } = _decorator;

@ccclass('Loading')
export class Loading extends SceneManager {
    type: SceneEnum = SceneEnum.Loading;
    async start(){
        await this.loadBundle();
        await this.loadResource();
        DataManager.Instance.init();
        DataManager.Instance.readStorageData();
    }
    async loadBundle(){
        const BundleList=[];
        for (const path in BundleEnum) {
            const Bundle=BundleEnum[path];
            const b=ResourceManager.Instance.loadBundle(Bundle).then((_:AssetManager.Bundle)=>{
                console.log(`Load Bundle ${Bundle} Success`);
            });
            BundleList.push(b);
        }
        await Promise.all(BundleList);
    }
    async loadResource(){
        const ResourceList=[];
        const ConfigBundle=assetManager.getBundle(BundleEnum.Config)as AssetManager.Bundle;
        const PrefabBundle=assetManager.getBundle(BundleEnum.Prefab)as AssetManager.Bundle;

        for(const type in ConfigPathEnum){
            const c=ResourceManager.Instance.loadResource(ConfigBundle,ConfigPathEnum[type],JsonAsset).then((config:Asset)=>{
                DataManager.Instance.ConfigMap.set(type,config as JsonAsset);
                console.log(`Load Config ${type} Success`);
            });
            ResourceList.push(c);
        }
        for(const type in PrefabPathEnum){
            const p=ResourceManager.Instance.loadResource(PrefabBundle,PrefabPathEnum[type],Prefab).then((prefab:Prefab)=>{
                DataManager.Instance.PrefabMap.set(type,prefab);
                console.log(`Load Prefab ${type} Success`);
            });
            ResourceList.push(p);
        }
        await Promise.all(ResourceList);
    }
}

