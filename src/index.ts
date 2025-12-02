import p5 from 'p5';
import { MouseDrawSketch } from './sketches/MouseDraw';
//import { FireworkSimSketch } from './sketches/FireworkSim';
//import { GenerativeGridSketch } from './sketches/GenerativeGrid';
//import { KochFractalSketch } from './sketches/KochFractal'
//import { GameOfLifeSketch } from './sketches/GameOfLifeSketch';
//import { LorenzAttractorSketch } from './sketches/LorenzAttracterSketch';

// 実行可能なスケッチのマップ
const SKETCH_MAP: { [key: string]: (p: p5) => void } = {
    MouseDraw: MouseDrawSketch,
    //FireworkSim: FireworkSimSketch,
    //GenerativeGrid: GenerativeGridSketch,
    //KochFractal: KochFractalSketch,
    //GameOfLifeSketch: GameOfLifeSketch,
    //LorenzAttractorSketch: LorenzAttractorSketch,
};

// 実行するデフォルトのスケッチ名を設定
const DEFAULT_SKETCH_NAME = 'MouseDraw';

// src/index.ts (続き)

// URLのクエリパラメータを解析
const params = new URLSearchParams(window.location.search);
const sketchName = params.get('sketch') || DEFAULT_SKETCH_NAME;

// マップから実行するスケッチ関数を取得
const activeSketchFunction = SKETCH_MAP[sketchName];

if (activeSketchFunction) {
    // 該当するスケッチがあれば実行
    new p5(activeSketchFunction);
    console.log(`P5 Sketch '${sketchName}' is running.`);
} else {
    // 該当するスケッチがなければエラーを表示するか、デフォルトを実行
    console.error(`Sketch not found: ${sketchName}. Running default sketch.`);
    new p5(SKETCH_MAP[DEFAULT_SKETCH_NAME]);
}

// src/index.ts (一覧表示の追加)
const sketchListHtml = Object.keys(SKETCH_MAP)
    .map(name => `<li><a href="?sketch=${name}">${name}</a></li>`)
    .join('');

document.body.insertAdjacentHTML('afterbegin', `
    <nav>
        <h2>Available Sketches:</h2>
        <ul>${sketchListHtml}</ul>
    </nav>
`);