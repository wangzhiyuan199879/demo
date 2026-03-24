import { Asset, AssetManager, assetManager } from "cc";
import Singleton from "../Base/Singleton";
import { BundleEnum, ResType} from "../Enum";
export default class ResourceManager extends Singleton {
    static get Instance(){
        return super.GetInstance<ResourceManager>();
    }
    loadBundle(Bundle:BundleEnum):Promise<AssetManager.Bundle>{
        return new Promise<AssetManager.Bundle>((resolve, reject) => {
            assetManager.loadBundle(Bundle, (err, bundle:AssetManager.Bundle) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(bundle);
            });
        });
    }
    loadResource<T extends Asset>(Bundle:AssetManager.Bundle,Resource:ResType,type:new (...arg:any[])=>T){
        return new Promise<T>((resolve, reject) => {
            Bundle.load(Resource, type, (err,asset) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(asset);
            });
        });
    }
    loadDir<T extends Asset>(Bundle:AssetManager.Bundle,dirPath:string,type?:new (...arg:any[])=>T):Promise<T[]>{
        return new Promise<T[]>((resolve, reject) => {
            Bundle.loadDir(dirPath,type,(err,assets:T[]) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(assets);
            });
        });
    }
    relaseResource(bundle:AssetManager.Bundle,asstPath:string){
        bundle.release(asstPath,Asset);
    }
    relaseBundle(Bundle:BundleEnum){
        const bundle=assetManager.getBundle(Bundle)as AssetManager.Bundle;
        if(!bundle)return;
        bundle.releaseAll();
        assetManager.removeBundle(bundle);
    }
}