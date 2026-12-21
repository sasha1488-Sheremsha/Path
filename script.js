let grid = document.querySelector("div");
let color = "red";
let SIZE = 10;
let START = { row: 0, col: 0 };
let STOP = { row: 9, col: 9 };
let queue; //очередь, хранит клетки для посещения
let head; // голова, обозначает где начало
let visited; // посещено
let previous; // предыдущий
let current; // текущий
let path; // путь
let finished; // закончен ли поиск
function createGrid(w, h) {
    grid.style.gridTemplateColumns = `repeat(${w}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${h}, 1fr)`;

    for (let row = 0; row < h; row++) {
        for (let col = 0; col < w; col++) {
            let pixel = document.createElement("button");
            pixel.className="kletka";
            pixel.id = `${row}-${col}`;

            pixel.addEventListener("click", function () {
                const position = { row, col };
                if (sameCell(position, START) || sameCell(position, STOP)) {
                }else{
                    if (matrix[row][col] == 1) {
                        // pixel.style.backgroundColor = "rgb(240, 240, 240)";
                        matrix[row][col] = 0;
                        resetSearch()    
                    } else {
                        // pixel.style.backgroundColor = color;
                        matrix[row][col] = 1;
                    }
                    resetSearch()                    
                }


                //  console.log(matrix)
            });
            gridList[row][col] = pixel
            grid.appendChild(pixel);
        }
    }
}
function createMatrix(value) {
    return Array.from({ length: SIZE }, () => Array(SIZE).fill(value));
}
function sameCell(a, b) {
    //он проверяет не пустая ли переменная и что координаты a и b совпадают
    return a !== null && b !== null && a.row === b.row && a.col === b.col;
}
function resetSearch() {
    queue = [START];
    head = 0;
    visited = createMatrix(false);
    previous = createMatrix(null);
    visited[START.row][START.col] = true;
    current = null;
    path = [];
    finished = false
    render()
}
function getNeighbours(row, col) {
    // узнает соседей для клетки с координатами(ряд,колонка)
    const directions = [
        [-1, 0], // вверх
        [1, 0], // вниз
        [0, -1], // влево
        [0, 1], // вправо
    ];
    const neighbors = [];
    for (let [r, c] of directions) {
        let nextRow = row + r;
        let nextCol = col + c;
        //   Проверяем что клетка не выходит за границы
        const inside =
            nextRow >= 0 && nextRow < SIZE && nextCol >= 0 && nextCol < SIZE;
        if (!inside){
            continue
        
        }
        if (matrix[nextRow][nextCol]==1){
            continue
        }
        neighbors.push({ row: nextRow, col: nextCol })
    }
    return neighbors
}

function findStep(){
    if (finished){
        return 
    }
    if (head >= queue.length){
        finished=true
        current=null
        alert('ЛЭЭЭ стенки убери по братски!!!')
        return
    }
    current = queue[head]
    // console.log(current)
    head+=1
    if (sameCell(current,STOP)){
        path = restore()
        finished=true
        return
    }
    let neighbors=getNeighbours(current.row,current.col)
    for (let neighbor of neighbors){
        let {row,col}=neighbor
        if (visited[row][col]){
            continue
        }
        visited[row][col]=true
        previous[row][col]=current
        queue.push(neighbor)
    
    }
    if (head >= queue.length){
        finished=true
        current=null
        alert('ЛЭЭЭ стенки убери по братски!!!')
    }
}
function render(){
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            let kletka=gridList[row][col]
            let position={row,col}
            //console.log(position)
            let type =""
            let label = 'free'
            let text = ""
            if (matrix[row][col]==1){
                // Уточняем что это стена
                type='wall'
                label = 'wall'
            }
            else if (visited[row][col]){
                // отметить посещённой
                type= 'visited'
                label= 'visited'
            }            
            if (sameCell(position,current)){
                // отметить текущую
                type= 'current'
                label= 'current'


            }
            if (path.some(function(cell) {return sameCell(cell, position)})) {
                //отмечает то что клетка в пути
                type = "path";
                label = "path";
            }
            if (sameCell(position,START)){
                // отметить старт
                type= 'start'
                label= 'start'
            }
            if (sameCell(position,STOP)){
                // отметить конец
                type= 'stop'
                label= 'stop'
                

            }
            //kletka.classList.add(type)
            kletka.className=`kletka ${type}`
        }
    }
}
function searchPath(){
    resetSearch()
    while (!finished){
        findStep()
      
    }
    render()
}
function restore(){
    let result = []
    let kletka = STOP

    while (kletka!=null){
        result.push(kletka)
        console.log(previous[kletka.row][kletka.col])
        kletka = previous[kletka.row][kletka.col]
        console.log(kletka)
    }
    return result.reverse()
}
function clearWalls(){
    for (let row of matrix) {
        row.fill(0);
    }
    resetSearch()
}
const matrix = createMatrix(0);
let gridList=createMatrix(null)
createGrid(SIZE, SIZE);
let step = document.querySelector('#step')
let find = document.querySelector('#find')
let reset = document.querySelector('#reset')
let clear = document.querySelector('#clear')
resetSearch()
step.addEventListener('click',function(){
    findStep()
    render()
})
find.addEventListener('click',searchPath)
clear.addEventListener('click',clearWalls)
reset.addEventListener('click',resetSearch)
