import p5 from 'p5';

//==============================================
// 1. 設定変数
//==============================================

// グリッドの設定
const GRID_SIZE = 20; // グリッドのセル間隔 (ピクセル)
const TILE_WIDTH = 20;
const TILE_HEIGHT = 20;

// ノイズの設定
const NOISE_SCALE = 0.008; // ノイズの変化の滑らかさ (小さいほど滑らか)
let Z_OFFSET = 0;          // ノイズの3次元目のオフセット (アニメーション用)
const Z_SPEED = 0.01;      // Zオフセットの増加速度

//==============================================
// 2. GenerativeGridSketch 関数の定義
//==============================================

export const GenerativeGridSketch = (p: p5) => {
    p.setup = () => {
        p.createCanvas(800, 400);
        p.background(20); // 暗い背景
        p.noStroke();     // 線の描画なし
        p.frameRate(30);  // 処理負荷を考慮してフレームレートを下げる
    };

    p.draw = () => {
        // 残像を残さないため、毎フレーム背景をクリア
        p.background(20); 

        // X軸とY軸に沿ってグリッドをループ処理
        for (let x = 0; x < p.width; x += GRID_SIZE) {
            for (let y = 0; y < p.height; y += GRID_SIZE) {

                // ------------------------------------
                // ノイズ値の計算
                // ------------------------------------
                
                // 座標をノイズスケールに合わせて調整
                const xScaled = x * NOISE_SCALE;
                const yScaled = y * NOISE_SCALE;
                
                // Perlinノイズを計算 (Z_OFFSETで時間的に変化させる)
                // p.noise() は 0.0 から 1.0 の間の滑らかな値を返す
                const noiseValue = p.noise(xScaled, yScaled, Z_OFFSET); 

                // ------------------------------------
                // ノイズ値を使った描画の制御
                // ------------------------------------

                // ノイズ値を0から255の明るさにマッピング
                const brightness = p.map(noiseValue, 0, 1, 50, 255);
                p.fill(brightness);

                // ノイズ値を使って円のサイズを変化させる
                const diameter = p.map(noiseValue, 0, 1, 5, GRID_SIZE * 1.5);

                // 各グリッドセルに円を描画
                p.ellipse(x + TILE_WIDTH / 2, y + TILE_HEIGHT / 2, diameter, diameter);
            }
        }

        // ------------------------------------
        // アニメーションの更新
        // ------------------------------------
        // Zオフセットを更新し、ノイズパターン全体を動かし続ける
        Z_OFFSET += Z_SPEED;
    };

    // マウス移動などのイベントは、このスケッチでは特に使用しない
};