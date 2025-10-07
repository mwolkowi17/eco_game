/**
 * @author       cloakedninjas (https://github.com/cloakedninjas)
 * @license      {@link https://opensource.org/licenses/MIT|MIT License}
 */

import { Scene } from "phaser";
import ProgressBar from "../lib/progress-bar";
import * as manifest from "../../assets/manifest.json";

export default class Preload extends Scene {
  private downloadedSize: number;
  private progressBar: ProgressBar;

  constructor() {
    super({
      key: "PreloadScene",
    });
  }

  preload(): void {
    this.downloadedSize = 0;
    this.progressBar = new ProgressBar(this, 0.5, 0.66, manifest.totalSize);

    this.load.on("fileprogress", (file) => {
      const previousLoad = file.previousLoad || 0;

      this.downloadedSize += file.bytesLoaded - previousLoad;
      file.previousLoad = file.bytesLoaded;

      this.progressBar.setProgress(this.downloadedSize / manifest.totalSize);
    });

    const assetList = manifest.assets;

    Object.keys(assetList).forEach((fileType: string) => {
      Object.keys(assetList[fileType]).forEach((key) => {
        const assetVars = assetList[fileType][key];
        const url =
          manifest.assetRoot + "/" + fileType + "/" + assetVars["file"];

        if (fileType === "spritesheet") {
          this.load[fileType](key, url, assetVars.frameConfig);
        } else {
          this.load[fileType](key, url);
        }
      });
    });

    this.load.image("kotlownia", "assets/image/BG-kotlownia-01_alfa.png");

    this.load.image("butelka", "assets/image/PP.png");
    this.load.image("butelka_zgniot", "assets/image/PET.png");
    this.load.image("kubekPS", "assets/image/PS.png");
    this.load.image("plyta", "assets/image/PC.png");
    this.load.image("folia_pe", "assets/image/PE.png");
    this.load.image("folia_pvc", "assets/image/PVC.png");

    this.load.image("drzwi_zamkniete", "assets/image/drzwi_zamkniete.png");
    this.load.image("drzwi_otwarte", "assets/image/drzwi_otwarte.png");

    this.load.image("chmurkaPP", "assets/image/PP-pop.png");
    this.load.image("chmurkaPET", "assets/image/PET-pop.png");
    this.load.image("chmurkaPS", "assets/image/PS-pop.png");
    this.load.image("chmurkaPC", "assets/image/PC-pop.png");
    this.load.image("chmurkaPE", "assets/image/PE-pop.png");
    this.load.image("chmurkaPVC", "assets/image/PVC-pop.png");

    this.load.spritesheet("ogien", "assets/image/ogien.png", {
      frameWidth: 150,
      frameHeight: 120,
    });
    this.load.spritesheet("ogienPP", "assets/image/PPspritesheet.png", {
      frameWidth: 152,
      frameHeight: 122,
    });
    this.load.spritesheet("ogienPET", "assets/image/PETspritesheet.png", {
      frameWidth: 152,
      frameHeight: 122,
    });
    this.load.spritesheet("ogienPS", "assets/image/PSspritesheet.png", {
      frameWidth: 152,
      frameHeight: 122,
    });
    this.load.spritesheet("ogienCD", "assets/image/CDspritesheet.png", {
      frameWidth: 152,
      frameHeight: 122,
    });
    this.load.spritesheet("ogienPE", "assets/image/PEspritesheet.png", {
      frameWidth: 152,
      frameHeight: 122,
    });
    this.load.spritesheet("ogienPVC", "assets/image/PVCspritesheet.png", {
      frameWidth: 152,
      frameHeight: 122,
    });
  }

  create(): void {
    this.scene.start("GameScene");
  }
}
