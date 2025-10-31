// 温柔的鼓励语句
const quotes = [
    "今天也在变得更厉害！✨",
    "你写的代码里有光！💫",
    "加油，我在看着你成长～🌟",
    "每一步都是进步，继续加油！🌸",
    "你的努力，时间都记得～⏰",
    "代码的世界因你而温暖～❤️",
    "今天又是充满希望的一天！🌈",
    "你的坚持真的很了不起！👏",
    "慢慢来，比较快～🐢",
    "相信自己，你超棒的！💪"
];

// 心情相关的小词条
const moods = [
    "🌸 今天心情像春天的花朵一样美好～",
    "☀️ 阳光明媚，心情也跟着灿烂起来！",
    "🌙 有点小疲惫，但依然坚持着～",
    "⭐ 像星星一样闪闪发光的今天！",
    "🌈 雨过天晴，心情也变得明朗～",
    "🍀 幸运女神今天一定站在我这边！",
    "🌺 像花儿一样努力绽放的自己！",
    "🎈 轻松愉快，像气球一样飘起来～",
    "🌻 向着阳光，积极向上的一天！",
    "💫 充满希望和梦想的此刻～"
];

// 获取每日一句
function showDailyQuote() {
    const quoteText = document.getElementById('quote-text');
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];
    
    // 添加淡入效果
    quoteText.style.opacity = '0';
    setTimeout(() => {
        quoteText.textContent = selectedQuote;
        quoteText.style.opacity = '1';
    }, 300);
    
    // 添加按钮动画反馈
    const button = document.getElementById('quote-btn');
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

// 显示今日心情
function showMood() {
    const moodText = document.getElementById('mood-text');
    const randomIndex = Math.floor(Math.random() * moods.length);
    const selectedMood = moods[randomIndex];
    
    // 添加淡入效果
    moodText.style.opacity = '0';
    setTimeout(() => {
        moodText.textContent = selectedMood;
        moodText.style.opacity = '1';
    }, 300);
    
    // 添加按钮动画反馈
    const button = document.getElementById('mood-btn');
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

// 页面加载时的欢迎提示
window.addEventListener('load', function() {
    setTimeout(() => {
        const welcomeQuotes = [
            "欢迎来到我们的小站～🌸",
            "今天也要加油学习哦！💪",
            "很高兴见到你！👋",
            "让我们一起成长吧！🌟"
        ];
        const randomWelcome = welcomeQuotes[Math.floor(Math.random() * welcomeQuotes.length)];
        
        // 创建一个临时的欢迎提示
        const welcomeDiv = document.createElement('div');
        welcomeDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            padding: 15px 25px;
            border-radius: 25px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            animation: slideIn 0.5s ease-out;
            font-size: 1.1em;
        `;
        welcomeDiv.textContent = randomWelcome;
        
        // 添加动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(welcomeDiv);
        
        // 3秒后自动消失
        setTimeout(() => {
            welcomeDiv.style.animation = 'slideOut 0.5s ease-out';
            setTimeout(() => {
                document.body.removeChild(welcomeDiv);
            }, 500);
        }, 3000);
    }, 1000);
});

// 添加平滑的过渡效果
document.addEventListener('DOMContentLoaded', function() {
    const quoteText = document.getElementById('quote-text');
    const moodText = document.getElementById('mood-text');
    
    quoteText.style.transition = 'opacity 0.3s ease-in-out';
    moodText.style.transition = 'opacity 0.3s ease-in-out';
});
