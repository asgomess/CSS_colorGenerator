window.addEventListener("load", () => {

    function randomColor() {
        return "#" + Math.floor(Math.random() * 16777215).toString(16);
    }

  
    for (let i = 0; i < 5; i++) {

        const color = randomColor();

        const rect = document.createElement("div");
        rect.classList.add("rectangle");
        rect.style.backgroundColor = color;

        
        const codeText = document.createElement("p");
        codeText.textContent = color;
        codeText.classList.add("color-code");

        
        const btn = document.createElement("button");
        btn.textContent = "Change";
        btn.classList.add("change-btn");


        btn.addEventListener("click", () => {
            const newColor = randomColor();
            rect.style.backgroundColor = newColor;
            codeText.textContent = newColor;
        });

        rect.appendChild(codeText);
        rect.appendChild(btn);

        document.body.appendChild(rect);
    }
});

