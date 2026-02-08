class WuRasterizer {
    rasterize(p1, p2) {
        const pixels = [];

        let startX = p1.x;
        let startY = p1.y;
        let endX = p2.x;
        let endY = p2.y;

        const isSteep = Math.abs(endY - startY) > Math.abs(endX - startX);

        if (isSteep) {
            [startX, startY] = [startY, startX];
            [endX, endY] = [endY, endX];
        }

        if (startX > endX) {
            [startX, endX] = [endX, startX];
            [startY, endY] = [endY, startY];
        }

        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const slope = (deltaX === 0) ? 1.0 : deltaY / deltaX;

        // First endpoint
        let xEnd = startX;
        let yEnd = startY + slope * (xEnd - startX);
        let gapStart = this.inverseFraction(startX + 0.5);

        let firstPixelX = xEnd;
        let firstPixelY = Math.floor(yEnd);

        if (isSteep) {
            this.drawPixel(pixels, firstPixelY, firstPixelX, this.inverseFraction(yEnd) * gapStart);
            this.drawPixel(pixels, firstPixelY + 1, firstPixelX, this.fraction(yEnd) * gapStart);
        } else {
            this.drawPixel(pixels, firstPixelX, firstPixelY, this.inverseFraction(yEnd) * gapStart);
            this.drawPixel(pixels, firstPixelX, firstPixelY + 1, this.fraction(yEnd) * gapStart);
        }

        let interY = yEnd + slope;

        // Second endpoint
        xEnd = endX;
        yEnd = endY + slope * (xEnd - endX);
        let gapEnd = this.fraction(endX + 0.5);

        let lastPixelX = xEnd;
        let lastPixelY = Math.floor(yEnd);

        if (isSteep) {
            this.drawPixel(pixels, lastPixelY, lastPixelX, this.inverseFraction(yEnd) * gapEnd);
            this.drawPixel(pixels, lastPixelY + 1, lastPixelX, this.fraction(yEnd) * gapEnd);
        } else {
            this.drawPixel(pixels, lastPixelX, lastPixelY, this.inverseFraction(yEnd) * gapEnd);
            this.drawPixel(pixels, lastPixelX, lastPixelY + 1, this.fraction(yEnd) * gapEnd);
        }

        // Main loop
        if (isSteep) {
            for (let x = firstPixelX + 1; x < lastPixelX; x++) {
                this.drawPixel(pixels, Math.floor(interY), x, this.inverseFraction(interY));
                this.drawPixel(pixels, Math.floor(interY) + 1, x, this.fraction(interY));
                interY += slope;
            }
        } else {
            for (let x = firstPixelX + 1; x < lastPixelX; x++) {
                this.drawPixel(pixels, x, Math.floor(interY), this.inverseFraction(interY));
                this.drawPixel(pixels, x, Math.floor(interY) + 1, this.fraction(interY));
                interY += slope;
            }
        }

        return pixels;
    }

    drawPixel(buffer, x, y, intensity) {
        buffer.push(new Point(x, y, intensity));
    }

    fraction(value) {
        return value - Math.floor(value);
    }

    inverseFraction(value) {
        return 1 - this.fraction(value);
    }
}
