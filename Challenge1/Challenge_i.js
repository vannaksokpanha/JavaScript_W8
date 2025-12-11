function printRectangle(width, height) {
    for (let i = 0; i < height; i++) {  
        let line = "";
        for (let j = 0; j < width; j++) { 
            line += "*";
        }
        console.log(line);  
    }
}

printRectangle(3, 4);
