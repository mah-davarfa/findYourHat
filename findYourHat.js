import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });


const hat = '^';
const hole = 'O';
const fieldCharacter = '░';
const pathCharacter = '*';

class Field {
  constructor(field, start = { x: 0, y: 0 }) {
    this.field = field;
    this.playerPosition = { ...start };// starting position
    this.field[start.y][start.x] = pathCharacter; // mark starting position
  }

  print() {
    console.clear();
    console.log('///////////////////////////////////////////////////////////');
    this.field.map(row => console.log(row.join('')));
  }

  // Build a random field with exactly `holes` holes
  static generate(rows, cols, holes, start = { x: 0, y: 0 }) {

    //create field with fieldCharacter
    const grid = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => fieldCharacter));
    ///like: [ ['░','░','░'], ['░','░','░'] ] 
    //place hat at random position not equal to start
    let hatRow, hatCol;
    do {
      hatRow = Math.floor(Math.random() * rows);
      hatCol = Math.floor(Math.random() * cols);
    } while (hatRow === start.y && hatCol === start.x);
    grid[hatRow][hatCol] = hat;

    //place holes at random position not equal to start or hat
    const maxHoles = Math.max(0, Math.min(holes, rows * cols - 2));
    let holesPlaced = 0;
    while (holesPlaced < maxHoles) {
      const r = Math.floor(Math.random() * rows);
      const c = Math.floor(Math.random() * cols);
      const isStart = r === start.y && c === start.x;
      const isHat = r === hatRow && c === hatCol;
      if (!isStart && !isHat && grid[r][c] === fieldCharacter) {
        grid[r][c] = hole;
        holesPlaced++;
      }
    }
    return grid;
  }


  // Move player position
  move(direction) {
    const { x, y } = this.playerPosition;
    let newX = x;
    let newY = y;
    if (direction === 'w') newY -= 1;
    else if (direction === 's') newY += 1;
    else if (direction === 'a') newX -= 1;
    else if (direction === 'd') newX += 1;
    else if (direction === 'q') {
      console.log('Quit the Game thanks for playing')
      return true;
    }

    else {
      console.log('Invalid input. Use w/a/s/d to move or q to Quit.');
      return false;
    }
    //check for bundrys

    if (newX < 0 || newX >= this.field[0].length || newY < 0 || newY >= this.field.length) {
      console.log('Out of bounds! Game over.');
      return true;
    }

    //next position
    const nextCall = this.field[newY][newX];
    if (nextCall === hole) {
      console.log('You fell into a hole! Game over.');
      return true;
    } else if (nextCall === hat) {
      console.log('You found the hat! You win!');
      return true;
    } else {
      //this.field[x][y] = fieldCharacter; // clear old position
      this.field[newY][newX] = pathCharacter; // mark new position
      this.playerPosition = { y: newY, x: newX };
      this.print();
      return false;
    }
  }
}
//defining parameters
const rows = 20;
const cols = 30;
const holes = 35;

const start = { 
   x : Math.floor(Math.random() * (cols)),
   y : Math.floor(Math.random() * (rows)) 
};
const testField = Field.generate(rows, cols, holes, start);

const myField = new Field(testField,start);
let gameOver = false;
myField.print();
while (!gameOver) {
  const direction = prompt('q to Quit or Which way? (w/a/s/d):  ');
  gameOver = myField.move(direction);

}
 console.log('Thanks for playing!');
