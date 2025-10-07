import { Scene } from "phaser";

export class Final extends Scene {
  constructor() {
    super({
      key: "GameSceneFinal",
    });
  }

  create(): void {
    const image = this.add.image(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      "phaser_logo"
    );
    image.setOrigin(0.5);
  }
}
