const canvas = document.getElementById('logoCanvas');
const ctx = canvas.getContext('2d');
const textInput = document.getElementById('textInput');
const downloadBtn = document.getElementById('downloadBtn');

// 背景画像の読み込み
const bgImage = new Image();
bgImage.src = 'wa_base.svg'; // 画像ファイル名

// 画像が読み込まれたら描画を開始
bgImage.onload = () => {
    // キャンバスのサイズを画像サイズに合わせる
    canvas.width = bgImage.width;
    canvas.height = bgImage.height;
    draw();
};

function draw() {
    // 1. 背景を描画
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bgImage, 0, 0);

    // 2. 文字の設定
    const text = textInput.value;

    // フォント指定にWebフォントを追加
    ctx.font = '328px "HGSoeiKakupoptai", sans-serif';
    ctx.fillStyle = '#b63631'; 
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 3. 文字を描画 (10度回転させる処理)
    const textX = canvas.width * 8 /15; // 配置したいX座標
    const textY = canvas.height * 11 / 16; // 配置したいY座標

    ctx.save(); // 現在の状態（回転していない状態）を保存
    
    // キャンバスの原点を文字を描きたい位置に移動
    ctx.translate(textX, textY); 
    
    // 原点を中心に10度回転 (角度はラジアンで指定するため変換)
    ctx.rotate(-10 * Math.PI / 180); 
    
    // 移動した原点(0, 0)に文字を描画
    ctx.fillText(text, 0, 0); 
    
    ctx.restore(); // 保存しておいた状態（回転前の状態）に戻す
}

// 文字入力が変わるたびに再描画
textInput.addEventListener('input', draw);

// ダウンロード機能
downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'wa_generator.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});