import p5 from 'p5';

// スケッチに必要なグローバル変数もこのファイル内で定義
let currentColor: p5.Color;
let hasMouseMoved: boolean = false;

// スケッチインスタンスを作成する関数を export する
export const MouseDrawSketch = (p: p5) => {
    p.setup = () => {
        p.createCanvas(800, 400);
        p.background(220);
        currentColor = p.color(255);
        p.noStroke();
    };

    p.draw = () => {
        if (!hasMouseMoved) {
            return;
        }
        p.fill(currentColor);
        p.ellipse(p.mouseX, p.mouseY, 30, 30);
    };

    p.mouseMoved = () => {
        hasMouseMoved = true;
        currentColor = p.color(p.random(255), p.random(255), p.random(255));
    };
};