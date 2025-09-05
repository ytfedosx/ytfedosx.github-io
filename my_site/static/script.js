function changeText() {
    const messages = [
        "Привет от Python!",
        "Ты нажал кнопку!",
        "JavaScript тоже работает!",
        "Как тебе мой первый сайт?",
        "Python + HTML + CSS + JS = 💪"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("demo").textContent = randomMessage;
}