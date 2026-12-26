import { STAGE_FLOOR } from '../../constants/stage.js';

export class Shadow {
    constructor(fighter) {
        this.image = document.querySelector('img[alt="shadow"]');   // get the shadow image
        this.fighter = fighter;     // reference to the fighter the shadow belongs to
        this.frame = [[0, 0, 68, 11], [30, 5]];     // define the shadow's dimensions and origin point
    }

    update() { }

    draw(context) {
        // get character's coordinates, dimensions, and origin point
        const [
            [x, y, width, height], 
            [originX, originY],
        ] = this.frame;

        // calculate the shadow's scale based on the height of the character
        // as the the character goes higher, shadow gets smaller
        const scale = 1 - (STAGE_FLOOR - this.fighter.position.y) / 250;

        context.globalAlpha = 0.5   // make the shadow transparent (50%)
        // draw the shadow on the canvas
        context.drawImage(
            this.image,
            x, y,
            width, height,
            Math.floor(this.fighter.position.x - originX * scale),
            Math.floor(STAGE_FLOOR - originY * scale),
            Math.floor(width * scale), Math.floor(height * scale),
        );
        context.globalAlpha = 1;    // reset transparency so other entities are not affected
    }
}