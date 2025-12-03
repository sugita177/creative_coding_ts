import p5 from 'p5';

//==============================================
// 1. Particle クラスの定義
//==============================================

class Particle {
    pos: p5.Vector;
    vel: p5.Vector;
    acc: p5.Vector;
    lifespan: number;
    p: p5; // p5インスタンスへの参照を保持
    particleHue: number;

    constructor(p: p5, x: number, y: number, hue: number) {
        this.p = p;
        this.pos = p.createVector(x, y);
        // ランダムな初期速度を設定 (上向きに速く)
        this.vel = p.createVector(p.random(-1, 1), p.random(-8, -12)); 
        this.acc = p.createVector(0, 0); // 初期加速度
        this.lifespan = 255; // 寿命（透明度として使用）
        this.particleHue = hue; // コンストラクタで渡された Hue を保持
        
        // 色相 (Hue) を設定 (p5.jsのHSBモードを使用)
        p.colorMode(p.HSB, 360, 100, 100, 255); 
        p.fill(hue, 80, 80, this.lifespan);
        p.noStroke();
    }

    // 力を適用 (重力など)
    applyForce(force: p5.Vector) {
        this.acc.add(force);
    }

    // 位置と速度を更新
    update() {
        this.vel.add(this.acc);
        this.pos.add(this.vel);
        this.acc.mult(0); // 加速度をリセット
        this.lifespan -= 4; // 寿命を減らす
    }

    // 描画
    display() {
        this.p.colorMode(this.p.HSB, 360, 100, 100, 255);
        // 保持している色相 (this.particleHue) を使用し、lifespanを透明度として使う
        this.p.fill(this.particleHue, 80, 80, this.lifespan);
        this.p.ellipse(this.pos.x, this.pos.y, 5, 5);
    }

    // 寿命が尽きたかどうか
    isFinished() {
        return this.lifespan < 0;
    }
}

//==============================================
// 2. FireworkSimSketch 関数の定義
//==============================================

let particles: Particle[] = [];
let fireworkHue: number;

export const FireworkSimSketch = (p: p5) => {
    p.setup = () => {
        p.createCanvas(600, 600);
        p.colorMode(p.HSB, 360, 100, 100); // HSBモードで色を設定
        p.background(0); // 背景は黒
        p.frameRate(60);
    };

    p.draw = () => {
        // 残像を残しつつ、暗くなる効果を出すため、半透明の黒で上書き
        p.background(0, 0, 0, 25); 

        // 重力を定義
        const gravity = p.createVector(0, 0.2); 

        // パーティクルの更新と描画
        for (let i = particles.length - 1; i >= 0; i--) {
            const particle = particles[i];
            
            // 重力を適用
            particle.applyForce(gravity);
            
            particle.update();
            particle.display();

            // 寿命が尽きたら配列から削除
            if (particle.isFinished()) {
                particles.splice(i, 1);
            }
        }
    };

    // マウスをクリックした場所に花火を爆発させる
    p.mousePressed = () => {
        // 新しいランダムな色相を決定
        fireworkHue = p.random(360); 

        // 爆発場所の座標
        const x = p.mouseX;
        const y = p.mouseY;

        // 多数のパーティクルを生成
        for (let i = 0; i < 100; i++) {
            const particle = new Particle(p, x, y, fireworkHue);
            
            // ランダムな方向へ速度を変更 (爆発効果)
            const angle = p.random(p.TWO_PI);
            const speed = p.random(2, 8); 
            particle.vel = p.createVector(p.cos(angle) * speed, p.sin(angle) * speed);
            
            particles.push(particle);
        }
    };
};