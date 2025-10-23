// 获取DOM元素
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const celebration = document.getElementById('celebration');

// 当点击"愿意"按钮时
yesBtn.addEventListener('click', function() {
    showCelebration();
    setTimeout(() => {
        alert('谢谢你接受我的心意！我会永远爱你的！❤️');
    }, 500);
});

// 当鼠标悬停在"考虑一下"按钮时，让它随机移动
noBtn.addEventListener('mouseover', function() {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    // 随机生成新位置，但确保按钮不会超出屏幕
    const maxX = windowWidth - btnWidth;
    const maxY = windowHeight - btnHeight;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    // 设置按钮的新位置
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});

// 显示庆祝效果
function showCelebration() {
    celebration.classList.remove('hidden');
    celebration.innerHTML = ''; // 清空之前的庆祝效果
    
    // 创建100个彩屑
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }
    
    // 3秒后隐藏庆祝效果
    setTimeout(() => {
        celebration.classList.add('hidden');
    }, 5000);
}

// 创建彩屑
function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    
    // 随机颜色
    const colors = ['#ff3366', '#ffcc00', '#33cc99', '#3399ff', '#cc33ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.backgroundColor = randomColor;
    
    // 随机大小
    const size = Math.random() * 8 + 5; // 5px到13px之间
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';
    
    // 随机初始位置
    const randomX = Math.random() * 100; // 0%到100%之间
    confetti.style.left = randomX + 'vw';
    
    // 随机旋转
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    // 随机动画延迟和持续时间
    const delay = Math.random() * 2;
    const duration = Math.random() * 2 + 2; // 2秒到4秒之间
    confetti.style.animationDelay = delay + 's';
    confetti.style.animationDuration = duration + 's';
    
    // 随机飘落方向
    const horizontalDrift = (Math.random() - 0.5) * 200; // -100px到100px之间
    confetti.style.animationName = 'confettiFall';
    confetti.style.transform = `translateX(${horizontalDrift}px)`;
    
    // 添加到庆祝容器
    celebration.appendChild(confetti);
}

// 页面加载时添加一些爱心动画
window.addEventListener('load', function() {
    // 添加页面淡入效果
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});