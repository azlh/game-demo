const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// 设置画布大小
canvas.width = 640;
canvas.height = 480;

function loop(){
    // 清屏
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // 在这里画东西、写游戏逻辑

    requestAnimationFrame(loop);
}
loop();
