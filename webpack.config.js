// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // 開発モードに設定
  mode: 'development',
  
  // エントリーポイント（あなたのTypeScriptファイル）
  entry: './src/index.ts',
  
  // 出力設定
  output: {
    // 出力ファイル名を'bundle.js'にする (sketch.jsでも可)
    filename: 'bundle.js', 
    // 出力先ディレクトリを'dist'に設定
    path: path.resolve(__dirname, 'dist'),
    // 以前のファイルと競合しないようにクリーンアップ
    clean: true, 
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html', // プロジェクトルートにある index.html をテンプレートとして指定
      filename: 'index.html',   // dist ディレクトリ内に index.html として出力
    }),
  ],
  
  // モジュール解決（TypeScriptとローダーの設定）
  module: {
    rules: [
      {
        // .ts または .tsx ファイルを対象とする
        test: /\.tsx?$/,
        // ts-loaderを使用してTypeScriptを処理
        use: 'ts-loader',
        // node_modulesを除外
        exclude: /node_modules/,
      },
    ],
  },
  
  // 拡張子の解決
  resolve: {
    // .ts, .js ファイルを解決できるように設定
    extensions: ['.tsx', '.ts', '.js'],
  },
};