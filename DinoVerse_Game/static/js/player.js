
class Player {
    constructor() {
        this.x = 125;
        this.y = 0;

        this.w = 54;
        this.h = 58;

        this.vy = 0;
        this.grounded = true;

        this.sliding = false;
        this.slideTimer = 0;

        this.shield = 0;
        this.invuln = 0;

        this.anim = 0;
    }

    // Jump
    jump(boost = false, gravity = 1500) {
        if (this.grounded) {
            this.vy = boost ? -690 : -590;
            this.grounded = false;
            this.sliding = false;
            this.gravity = gravity;
        }
    }

    // Slide
    slide() {
        if (this.grounded) {
            this.sliding = true;
            this.slideTimer = 0.62;
        }
    }

    // Update player movement
    update(dt, ground, gravity = 1500) {
        this.anim += dt * 13;

        // Apply gravity
        if (!this.grounded) {
            this.vy += gravity * dt;
            this.y += this.vy * dt;

            if (this.y >= ground - this.h) {
                this.y = ground - this.h;
                this.vy = 0;
                this.grounded = true;
            }
        }

        // Slide timer
        if (this.slideTimer > 0) {
            this.slideTimer -= dt;

            if (this.slideTimer <= 0) {
                this.sliding = false;
                this.slideTimer = 0;
            }
        }

        // Invulnerability timer
        if (this.invuln > 0) {
            this.invuln -= dt;
        }
    }

    // Collision boundaries
    bounds() {
        return {
            x: this.x + 7,
            y: this.y + (this.sliding ? 30 : 8),
            w: this.w - 13,
            h: this.sliding ? 25 : this.h - 12
        };
    }

    // Draw dinosaur
    draw(ctx) {
        // Blink after collision
        if (
            this.invuln > 0 &&
            Math.floor(this.invuln * 12) % 2 === 0
        ) {
            return;
        }

        ctx.save();

        // Shield effect
        if (this.shield > 0) {
            ctx.strokeStyle = "#70f7ff";
            ctx.lineWidth = 3;
            ctx.shadowColor = "#70f7ff";
            ctx.shadowBlur = 18;

            ctx.beginPath();
            ctx.ellipse(
                this.x + 27,
                this.y + 30,
                40,
                40,
                0,
                0,
                Math.PI * 2
            );

            ctx.stroke();
            ctx.shadowBlur = 0;
        }

        const drawY = this.y + (this.sliding ? 23 : 0);

        ctx.font = this.sliding
            ? "42px serif"
            : "52px serif";

        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";

        // Flip dinosaur horizontally around its center.
        // This makes it face the right direction.
        ctx.save();

        ctx.translate(this.x + 27, 0);
        ctx.scale(-1, 1);

        ctx.fillText(
            "🦖",
            0,
            drawY + 48
        );

        ctx.restore();

        ctx.restore();
    }
}
