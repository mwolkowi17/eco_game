import { Physics, Scene } from "phaser";

export class Game extends Scene {
  constructor() {
    super({
      key: "GameScene",
    });
  }
  butelka: Phaser.GameObjects.Image;
  drzwi_zam: any;
  ogien1: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  ogienPP: any;
  butelka_zgnieciona: any;
  kubek_PS: any;
  plyta_CD: any;
  folia_PE: any;
  folia_PVC: any;
  PP_pop: any;
  PVC_ready: boolean;
  Ready_for_end = [];

  create(): void {
    //dodanie tło
    this.add.image(640, 360, "kotlownia");
    //dodanie podstawowego ognia, drzwi, butelki
    this.ogien1 = this.physics.add.sprite(640, 360, "ogien");
    this.drzwi_zam = this.physics.add.image(636, 354, "drzwi_zamkniete");
    this.butelka = this.physics.add.image(840, 360, "butelka").setInteractive();
    this.butelka_zgnieciona = this.physics.add
      .image(440, 360, "butelka_zgniot")
      .setInteractive();
    this.kubek_PS = this.physics.add
      .image(340, 360, "kubekPS")
      .setInteractive();
    this.plyta_CD = this.physics.add.image(240, 360, "plyta").setInteractive();
    this.folia_PE = this.physics.add
      .image(940, 360, "folia_pe")
      .setInteractive();
    this.folia_PVC = this.physics.add
      .image(1040, 360, "folia_pvc")
      .setInteractive();

    //animacja spritre'a ognia
    this.ogien1.anims.create({
      key: "fire",
      frames: this.anims.generateFrameNumbers("ogien", { start: 0, end: 6 }),
      frameRate: 6,
      repeat: -1,
    });
    this.ogien1.play("fire");

    //dragowanie butelki + szybkość tego dragowania
    this.input.setDraggable([
      this.butelka,
      this.butelka_zgnieciona,
      this.plyta_CD,
      this.kubek_PS,
      this.folia_PE,
      this.folia_PVC,
    ]);
    this.butelka.setScrollFactor(1);
    this.input.on("drag", (pointer, gameObject, dragX, dragY) => {
      gameObject.x = dragX;
      gameObject.y = dragY;
      likw();
    });

    // pointer on butelka

    this.butelka.on("pointerover", function (event) {
      this.setTint(0xff0000);
      show();
      document.body.style.cursor = "pointer";
    });
    this.butelka.on("pointerout", function (event) {
      this.clearTint();
      likw();
      document.body.style.cursor = "initial";
    });

    // to ma leksykalne this
    const show = () => {
      this.PP_pop = this.add.image(710, 210, "chmurkaPP");
    };

    const likw = () => {
      this.PP_pop.destroy();
    };

    // pointer on butelka_zgniec

    this.butelka_zgnieciona.on("pointerover", function (event) {
      this.setTint(0xff0000);
      showPET();
      document.body.style.cursor = "pointer";
    });
    this.butelka_zgnieciona.on("pointerout", function (event) {
      this.clearTint();
      likwPET();
      document.body.style.cursor = "initial";
    });

    // to ma leksykalne this
    const showPET = () => {
      this.PP_pop = this.add.image(610, 210, "chmurkaPET");
    };

    const likwPET = () => {
      this.PP_pop.destroy();
    };

    // pointer on CD

    this.plyta_CD.on("pointerover", function (event) {
      this.setTint(0xff0000);
      showCD();
      document.body.style.cursor = "pointer";
    });
    this.plyta_CD.on("pointerout", function (event) {
      this.clearTint();
      likwCD();
      document.body.style.cursor = "initial";
    });

    // to ma leksykalne this
    const showCD = () => {
      this.PP_pop = this.add.image(160, 210, "chmurkaPC");
    };

    const likwCD = () => {
      this.PP_pop.destroy();
    };

    // pointer on kubekPS

    this.kubek_PS.on("pointerover", function (event) {
      this.setTint(0xff0000);
      showPS();
      document.body.style.cursor = "pointer";
    });
    this.kubek_PS.on("pointerout", function (event) {
      this.clearTint();
      likwPS();
      document.body.style.cursor = "initial";
    });

    // to ma leksykalne this
    const showPS = () => {
      this.PP_pop = this.add.image(310, 210, "chmurkaPS");
    };

    const likwPS = () => {
      this.PP_pop.destroy();
    };

    // pointer on foliaPE

    this.folia_PE.on("pointerover", function (event) {
      this.setTint(0xff0000);
      showPE();
      document.body.style.cursor = "pointer";
    });
    this.folia_PE.on("pointerout", function (event) {
      this.clearTint();
      likwPE();
      document.body.style.cursor = "initial";
    });

    // to ma leksykalne this
    const showPE = () => {
      this.PP_pop = this.add.image(1060, 210, "chmurkaPE");
    };

    const likwPE = () => {
      this.PP_pop.destroy();
    };

    // pointer on foliaPVC

    this.folia_PVC.on("pointerover", function (event) {
      this.setTint(0xff0000);
      showPVC();
      document.body.style.cursor = "pointer";
    });
    this.folia_PVC.on("pointerout", function (event) {
      this.clearTint();
      likwPVC();
      document.body.style.cursor = "initial";
    });

    // to ma leksykalne this
    const showPVC = () => {
      this.PP_pop = this.add.image(1060, 210, "chmurkaPVC");
    };

    const likwPVC = () => {
      this.PP_pop.destroy();
    };

    //co się dzieje kiedy butelka dotknie drzwi pieca i funkcja która wyzwala akcję
    this.physics.add.overlap(
      this.butelka,
      this.drzwi_zam,
      collectStar,
      null,
      this
    );

    //co się dzieje kiedy butelka_zgnieciona dotknie drzwi pieca i funkcja która wyzwala akcję
    this.physics.add.overlap(
      this.butelka_zgnieciona,
      this.drzwi_zam,
      collectStar2,
      null,
      this
    );

    //co się dzieje kiedy kubek_PS dotknie drzwi pieca i funkcja która wyzwala akcję
    this.physics.add.overlap(
      this.kubek_PS,
      this.drzwi_zam,
      collectStar3,
      null,
      this
    );

    //co się dzieje kiedy CD dotknie drzwi pieca i funkcja która wyzwala akcję
    this.physics.add.overlap(
      this.plyta_CD,
      this.drzwi_zam,
      collectStar4,
      null,
      this
    );

    //co się dzieje kiedy CD dotknie drzwi pieca i funkcja która wyzwala akcję
    this.physics.add.overlap(
      this.folia_PE,
      this.drzwi_zam,
      collectStar5,
      null,
      this
    );

    //co się dzieje kiedy PVC dotknie drzwi pieca i funkcja która wyzwala akcję
    this.physics.add.overlap(
      this.folia_PVC,
      this.drzwi_zam,
      collectStar6,
      null,
      this
    );

    //funkcja wyzwalająca akcję po dotknięciu butelki przez piec
    function collectStar(butelka, drzwi_zam) {
      drzwi_zam.disableBody(true, true);
      butelka.disableBody(true, true);
      const drzwi_otw = this.physics.add.image(520, 354, "drzwi_otwarte");

      //dodanie sprite Ogien PP
      this.ogienPP = this.physics.add.sprite(640, 360, "ogienPP");
      //dodanie animacji Ogien PP
      this.ogienPP.anims.create({
        key: "firePP",
        frames: this.anims.generateFrameNumbers("ogienPP", {
          start: 0,
          end: 20,
        }),
        frameRate: 6,
        repeat: 0,
      });
      this.ogienPP.play("firePP");

      //to co po otwarciu drzwi się dzieje
      setTimeout(() => {
        this.ogienPP.disableBody(true, true);
        drzwi_otw.disableBody(true, true);
        this.drzwi_zam.enableBody(true, 636, 354, true, true);
        this.Ready_for_end.push(1);
        if (this.Ready_for_end.length === 6) {
          this.scene.start("GameSceneFinal");
        }
      }, 2000);
    }

    //funkcja wyzwalająca akcję po dotknięciu butelki przez piec
    function collectStar2(butelka_zgnieciona, drzwi_zam) {
      drzwi_zam.disableBody(true, true);
      butelka_zgnieciona.disableBody(true, true);
      const drzwi_otw = this.physics.add.image(520, 354, "drzwi_otwarte");

      //dodanie sprite Ogien PP
      this.ogienPP = this.physics.add.sprite(640, 360, "ogienPET");
      //dodanie animacji Ogien PP
      this.ogienPP.anims.create({
        key: "firePET",
        frames: this.anims.generateFrameNumbers("ogienPET", {
          start: 0,
          end: 20,
        }),
        frameRate: 6,
        repeat: 0,
      });
      this.ogienPP.play("firePET");

      //to co po otwarciu drzwi się dzieje
      setTimeout(() => {
        this.ogienPP.disableBody(true, true);
        drzwi_otw.disableBody(true, true);
        this.drzwi_zam.enableBody(true, 636, 354, true, true);
        this.Ready_for_end.push(1);
        if (this.Ready_for_end.length === 6) {
          this.scene.start("GameSceneFinal");
        }
      }, 2000);
    }

    //funkcja wyzwalająca akcję po dotknięciu kubka przez piec
    function collectStar3(kubek_PS, drzwi_zam) {
      drzwi_zam.disableBody(true, true);
      kubek_PS.disableBody(true, true);
      const drzwi_otw = this.physics.add.image(520, 354, "drzwi_otwarte");

      //dodanie sprite Ogien PP
      this.ogienPP = this.physics.add.sprite(640, 360, "ogienPS");
      //dodanie animacji Ogien PP
      this.ogienPP.anims.create({
        key: "firePS",
        frames: this.anims.generateFrameNumbers("ogienPS", {
          start: 0,
          end: 20,
        }),
        frameRate: 6,
        repeat: 0,
      });
      this.ogienPP.play("firePS");

      //to co po otwarciu drzwi się dzieje
      setTimeout(() => {
        this.ogienPP.disableBody(true, true);
        drzwi_otw.disableBody(true, true);
        this.drzwi_zam.enableBody(true, 636, 354, true, true);
        this.Ready_for_end.push(1);
        if (this.Ready_for_end.length === 6) {
          this.scene.start("GameSceneFinal");
        }
      }, 2000);
    }

    //funkcja wyzwalająca akcję po dotknięciu kubka przez piec
    function collectStar4(plyta_CD, drzwi_zam) {
      drzwi_zam.disableBody(true, true);
      plyta_CD.disableBody(true, true);
      const drzwi_otw = this.physics.add.image(520, 354, "drzwi_otwarte");

      //dodanie sprite Ogien PP
      this.ogienCD = this.physics.add.sprite(640, 360, "ogienCD");
      //dodanie animacji Ogien PP
      this.ogienCD.anims.create({
        key: "fireCD",
        frames: this.anims.generateFrameNumbers("ogienCD", {
          start: 0,
          end: 20,
        }),
        frameRate: 6,
        repeat: 0,
      });
      this.ogienCD.play("fireCD");

      //to co po otwarciu drzwi się dzieje
      setTimeout(() => {
        this.ogienCD.disableBody(true, true);
        drzwi_otw.disableBody(true, true);
        this.drzwi_zam.enableBody(true, 636, 354, true, true);
        this.Ready_for_end.push(1);
        if (this.Ready_for_end.length === 6) {
          this.scene.start("GameSceneFinal");
        }
      }, 2000);
    }

    //funkcja wyzwalająca akcję po dotknięciu kubka przez piec
    function collectStar5(folia_PE, drzwi_zam) {
      drzwi_zam.disableBody(true, true);
      folia_PE.disableBody(true, true);
      const drzwi_otw = this.physics.add.image(520, 354, "drzwi_otwarte");

      //dodanie sprite Ogien PP
      this.ogienPE = this.physics.add.sprite(640, 360, "ogienPE");
      //dodanie animacji Ogien PP
      this.ogienPE.anims.create({
        key: "firePE",
        frames: this.anims.generateFrameNumbers("ogienPE", {
          start: 0,
          end: 20,
        }),
        frameRate: 6,
        repeat: 0,
      });
      this.ogienPE.play("firePE");

      //to co po otwarciu drzwi się dzieje
      setTimeout(() => {
        this.ogienPE.disableBody(true, true);
        drzwi_otw.disableBody(true, true);
        this.drzwi_zam.enableBody(true, 636, 354, true, true);
        this.Ready_for_end.push(1);
        if (this.Ready_for_end.length === 6) {
          this.scene.start("GameSceneFinal");
        }
      }, 2000);
    }

    //funkcja wyzwalająca akcję po dotknięciu kubka przez piec
    function collectStar6(folia_PVC, drzwi_zam) {
      drzwi_zam.disableBody(true, true);
      folia_PVC.disableBody(true, true);
      const drzwi_otw = this.physics.add.image(520, 354, "drzwi_otwarte");

      //dodanie sprite Ogien PP
      this.ogienPVC = this.physics.add.sprite(640, 360, "ogienPVC");
      //dodanie animacji Ogien PP
      this.ogienPVC.anims.create({
        key: "firePVC",
        frames: this.anims.generateFrameNumbers("ogienPVC", {
          start: 0,
          end: 20,
        }),
        frameRate: 6,
        repeat: 0,
      });
      this.ogienPVC.play("firePVC");

      //to co po otwarciu drzwi się dzieje
      setTimeout(() => {
        this.ogienPVC.disableBody(true, true);
        drzwi_otw.disableBody(true, true);
        this.drzwi_zam.enableBody(true, 636, 354, true, true);
        this.Ready_for_end.push(1);
        if (this.Ready_for_end.length === 6) {
          this.scene.start("GameSceneFinal");
        }
      }, 2000);
    }
  }
}
