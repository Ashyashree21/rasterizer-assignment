// Point class for grid coordinates
class Point {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
}

// Bresenham's line drawing algorithm implementation
class BresenhamRasterizer {
    rasterize(p1, p2) {
        const pixels = [];

        let startX = p1.x;
        let startY = p1.y;
        let endX = p2.x;
        let endY = p2.y;

        let deltaX = Math.abs(endX - startX);
        let deltaY = Math.abs(endY - startY);

        let stepX = (startX < endX) ? 1 : -1;
        let stepY = (startY < endY) ? 1 : -1;

        let error = deltaX - deltaY;

        while (true) {
            pixels.push(new Point(startX, startY));

            if (startX === endX && startY === endY) {
                break;
            }

            let doubleError = 2 * error;

            if (doubleError > -deltaY) {
                error -= deltaY;
                startX += stepX;
            }

            if (doubleError < deltaX) {
                error += deltaX;
                startY += stepY;
            }
        }

        return pixels;
    }
}
