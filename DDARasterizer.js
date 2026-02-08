class DDARasterizer {
    rasterize(p1, p2) {
        const pixels = [];

        const startX = p1.x;
        const startY = p1.y;
        const endX = p2.x;
        const endY = p2.y;

        const deltaX = endX - startX;
        const deltaY = endY - startY;

        const totalSteps = Math.max(Math.abs(deltaX), Math.abs(deltaY));

        if (totalSteps === 0) {
            pixels.push(new Point(startX, startY));
            return pixels;
        }

        const stepX = deltaX / totalSteps;
        const stepY = deltaY / totalSteps;

        let currentX = startX;
        let currentY = startY;

        for (let step = 0; step <= totalSteps; step++) {
            pixels.push(new Point(Math.round(currentX), Math.round(currentY)));
            currentX += stepX;
            currentY += stepY;
        }

        return pixels;
    }
}
