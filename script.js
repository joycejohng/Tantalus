document.getElementById('changeBtn').addEventListener('click', function() {
    const greeting = document.getElementById('greeting');
    if (greeting.textContent === "Hello, World!") {
        greeting.textContent = "You clicked the button!";
    } else {
        greeting.textContent = "Hello, World!";
    }
});