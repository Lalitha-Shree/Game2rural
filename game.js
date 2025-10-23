// Game Constants
const BOARD_SIZE = 100;
const GRID_SIZE = 10;

// Snakes and Ladders positions
const SNAKES = {
    16: 6, 47: 26, 49: 11, 56: 53, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 98: 78
};

const LADDERS = {
    1: 38, 4: 14, 9: 21, 21: 42, 28: 84, 36: 44, 51: 67, 71: 91, 80: 100
};

// Dice faces
const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

// C Programming Concepts
const C_CONCEPTS = {
    1: {
        title: "Introduction to C",
        description: "C is a general-purpose programming language created by Dennis Ritchie at Bell Labs in 1972. It's one of the most widely used programming languages and serves as the foundation for many other languages.",
        example: `#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}`
    },
    2: {
        title: "C Syntax",
        description: "C syntax follows a structured format. Every C program starts with preprocessor directives, followed by the main function. Statements end with semicolons, and code blocks are enclosed in curly braces.",
        example: `#include <stdio.h>  // Preprocessor directive

int main() {         // Main function
    // Your code here
    return 0;        // Return statement
}`
    },
    3: {
        title: "C Variables",
        description: "Variables are containers for storing data values. In C, you must declare variables before using them, specifying their data type.",
        example: `int age = 25;        // Integer variable
float height = 5.9;  // Float variable
char grade = 'A';    // Character variable`
    },
    4: {
        title: "C Data Types",
        description: "C has several basic data types: int (integers), float (floating-point numbers), double (double precision), char (characters), and void (no value).",
        example: `int number = 10;       // 4 bytes
float price = 99.99;   // 4 bytes
double pi = 3.14159;   // 8 bytes
char letter = 'C';     // 1 byte`
    },
    5: {
        title: "C Constants",
        description: "Constants are fixed values that cannot be altered during program execution. They can be defined using #define or const keyword.",
        example: `#define PI 3.14159
const int MAX_SIZE = 100;

int main() {
    printf("PI = %f", PI);
    return 0;
}`
    },
    10: {
        title: "C Operators",
        description: "C provides various operators for performing operations on variables and values: arithmetic (+, -, *, /, %), comparison (==, !=, <, >), logical (&&, ||, !), and assignment (=, +=, -=).",
        example: `int a = 10, b = 5;
int sum = a + b;      // Arithmetic
int isEqual = (a == b); // Comparison
int result = (a > 5) && (b < 10); // Logical`
    },
    15: {
        title: "C If...Else",
        description: "Conditional statements allow you to execute different code blocks based on certain conditions. The if statement evaluates a condition and executes code if true.",
        example: `int age = 18;

if (age >= 18) {
    printf("You are an adult");
} else {
    printf("You are a minor");
}`
    },
    25: {
        title: "C Switch",
        description: "The switch statement allows you to test a variable against multiple values. It's an alternative to multiple if-else statements when checking for exact matches.",
        example: `int day = 3;

switch(day) {
    case 1: printf("Monday"); break;
    case 2: printf("Tuesday"); break;
    case 3: printf("Wednesday"); break;
    default: printf("Invalid day");
}`
    },
    35: {
        title: "C While Loop",
        description: "While loops execute a block of code repeatedly as long as a specified condition is true. The condition is checked before each iteration.",
        example: `int i = 0;

while (i < 5) {
    printf("%d ", i);
    i++;
}
// Output: 0 1 2 3 4`
    },
    45: {
        title: "C For Loop",
        description: "For loops are used when you know exactly how many times you want to execute a statement or block of statements. It combines initialization, condition, and increment in one line.",
        example: `for (int i = 0; i < 5; i++) {
    printf("%d ", i);
}
// Output: 0 1 2 3 4`
    },
    50: {
        title: "C Arrays",
        description: "Arrays are used to store multiple values of the same data type in a single variable. Elements are accessed using index numbers starting from 0.",
        example: `int numbers[5] = {10, 20, 30, 40, 50};

printf("%d", numbers[0]); // Output: 10
printf("%d", numbers[4]); // Output: 50`
    },
    60: {
        title: "C Strings",
        description: "Strings in C are arrays of characters terminated by a null character (\\). C provides various string functions in the string.h library.",
        example: `#include <string.h>

char name[20] = "John";
char greeting[50];

strcpy(greeting, "Hello ");
strcat(greeting, name);
printf("%s", greeting); // Output: Hello John`
    },
    70: {
        title: "C Functions",
        description: "Functions are blocks of code that perform specific tasks. They help organize code, make it reusable, and easier to debug. Functions can take parameters and return values.",
        example: `int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(5, 3);
    printf("Sum: %d", result); // Output: Sum: 8
    return 0;
}`
    },
    80: {
        title: "C Pointers",
        description: "Pointers are variables that store memory addresses of other variables. They provide powerful ways to manipulate data and memory directly.",
        example: `int age = 25;
int *ptr = &age;  // Pointer to age

printf("Value: %d", age);    // Output: 25
printf("Address: %p", ptr);  // Output: memory address
printf("Value via pointer: %d", *ptr); // Output: 25`
    },
    90: {
        title: "C Structures",
        description: "Structures allow you to group variables of different data types under a single name. They're useful for organizing related data.",
        example: `struct Person {
    char name[50];
    int age;
    float height;
};

struct Person person1;
strcpy(person1.name, "Alice");
person1.age = 30;
person1.height = 5.6;`
    },
    100: {
        title: "C File Handling",
        description: "File handling in C allows you to create, read, write, and manipulate files. The stdio.h library provides functions like fopen, fread, fwrite, and fclose.",
        example: `#include <stdio.h>

int main() {
    FILE *file = fopen("data.txt", "w");
    
    if (file != NULL) {
        fprintf(file, "Hello, File!");
        fclose(file);
        printf("File written successfully");
    }
    
    return 0;
}`
    }
};

// Game State
class Game {
    constructor() {
        this.playerPosition = 0;
        this.maxReachedPosition = 0;
        this.diceValue = 1;
        this.isRolling = false;
        this.gameWon = false;
        
        this.initializeGame();
        this.bindEvents();
    }
    
    initializeGame() {
        this.createBoard();
        this.updateUI();
    }
    
    createBoard() {
        const boardElement = document.getElementById('game-board');
        boardElement.innerHTML = '';
        
        for (let i = 0; i < BOARD_SIZE; i++) {
            // Calculate position for proper board layout (snake pattern)
            const row = Math.floor(i / GRID_SIZE);
            const col = i % GRID_SIZE;
            const isEvenRow = row % 2 === 0;
            const position = isEvenRow 
                ? BOARD_SIZE - (row * GRID_SIZE + col)
                : BOARD_SIZE - (row * GRID_SIZE + (GRID_SIZE - 1 - col));
            
            const square = this.createSquare(position);
            boardElement.appendChild(square);
        }
    }
    
    createSquare(number) {
        const square = document.createElement('div');
        square.className = 'game-square';
        square.dataset.number = number;
        square.textContent = number;
        
        const isPlayerHere = this.playerPosition === number;
        const isAccessible = number <= this.maxReachedPosition;
        const hasSnake = SNAKES[number];
        const hasLadder = LADDERS[number];
        
        // Apply classes based on state
        if (isPlayerHere) {
            square.classList.add('current');
        } else if (isAccessible) {
            square.classList.add('accessible');
        } else {
            square.classList.add('locked');
        }
        
        if (hasSnake) {
            square.classList.add('snake');
        }
        
        if (hasLadder) {
            square.classList.add('ladder');
        }
        
        // Add snake/ladder indicators
        if (hasSnake) {
            const indicator = document.createElement('div');
            indicator.className = 'snake-indicator';
            indicator.innerHTML = `🐍 ↓ ${SNAKES[number]}`;
            square.appendChild(indicator);
        }
        
        if (hasLadder) {
            const indicator = document.createElement('div');
            indicator.className = 'ladder-indicator';
            indicator.innerHTML = `🪜 ↑ ${LADDERS[number]}`;
            square.appendChild(indicator);
        }
        
        // Add player token
        if (isPlayerHere) {
            const token = document.createElement('div');
            token.className = 'player-token';
            square.appendChild(token);
        }
        
        // Add click event for accessible squares
        if (isAccessible) {
            square.addEventListener('click', () => this.showConcept(number));
        }
        
        return square;
    }
    
    bindEvents() {
        // Roll dice button
        document.getElementById('roll-dice-btn').addEventListener('click', () => this.rollDice());
        
        // Play again button
        document.getElementById('play-again-btn').addEventListener('click', () => this.resetGame());
        
        // Modal close events
        document.getElementById('close-modal').addEventListener('click', () => this.closeModal());
        document.getElementById('modal-close-btn').addEventListener('click', () => this.closeModal());
        document.getElementById('modal-continue-btn').addEventListener('click', () => this.closeModal());
        
        // Close modal when clicking outside
        document.getElementById('concept-modal').addEventListener('click', (e) => {
            if (e.target.id === 'concept-modal') {
                this.closeModal();
            }
        });
    }
    
    rollDice() {
        if (this.isRolling || this.gameWon) return;
        
        this.isRolling = true;
        const rollButton = document.getElementById('roll-dice-btn');
        const diceDisplay = document.getElementById('dice-display');
        
        rollButton.disabled = true;
        rollButton.textContent = 'Rolling...';
        diceDisplay.classList.add('rolling');
        
        // Animate dice roll
        setTimeout(() => {
            const value = Math.floor(Math.random() * 6) + 1;
            this.diceValue = value;
            
            // Update dice display
            document.querySelector('.dice-face').textContent = DICE_FACES[value - 1];
            diceDisplay.classList.remove('rolling');
            
            this.movePlayer(value);
            
            this.isRolling = false;
            rollButton.disabled = false;
            rollButton.textContent = 'Roll Dice';
        }, 1000);
    }
    
    movePlayer(steps) {
        const newPosition = Math.min(this.playerPosition + steps, BOARD_SIZE);
        
        // Check for snakes and ladders
        let finalPosition = newPosition;
        if (SNAKES[newPosition]) {
            finalPosition = SNAKES[newPosition];
        } else if (LADDERS[newPosition]) {
            finalPosition = LADDERS[newPosition];
        }
        
        this.playerPosition = finalPosition;
        this.maxReachedPosition = Math.max(this.maxReachedPosition, finalPosition);
        
        if (finalPosition === BOARD_SIZE) {
            this.gameWon = true;
        }
        
        this.updateUI();
        this.createBoard(); // Recreate board to update positions
    }
    
    updateUI() {
        // Update position display
        document.getElementById('current-position').textContent = this.playerPosition;
        document.getElementById('accessible-count').textContent = this.maxReachedPosition + 1;
        
        // Update progress
        const progressPercent = ((this.maxReachedPosition + 1) / 100) * 100;
        document.getElementById('progress-fill').style.width = `${progressPercent}%`;
        document.getElementById('progress-text').textContent = `${this.maxReachedPosition + 1}/100`;
        
        // Show/hide win message
        const winMessage = document.getElementById('win-message');
        if (this.gameWon) {
            winMessage.classList.remove('hidden');
            document.getElementById('roll-dice-btn').disabled = true;
        } else {
            winMessage.classList.add('hidden');
        }
    }
    
    showConcept(squareNumber) {
        const concept = C_CONCEPTS[squareNumber];
        if (!concept) {
            // Generate default concept for squares without specific content
            const defaultConcept = {
                title: `C Programming Concept ${squareNumber}`,
                description: `This is square ${squareNumber} in your C programming journey. Keep learning and advancing through the concepts!`,
                example: null
            };
            this.displayModal(squareNumber, defaultConcept);
        } else {
            this.displayModal(squareNumber, concept);
        }
    }
    
    displayModal(squareNumber, concept) {
        // Update modal content
        document.getElementById('modal-title').innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 32px; height: 32px; background: linear-gradient(135deg, #dbeafe, #bfdbfe); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #1d4ed8; font-weight: 800; font-size: 14px;">
                    ${squareNumber}
                </div>
                <span>${concept.title}</span>
            </div>
        `;
        
        document.getElementById('modal-description').textContent = concept.description;
        
        const exampleElement = document.getElementById('modal-example');
        if (concept.example) {
            document.getElementById('example-code').textContent = concept.example;
            exampleElement.classList.remove('hidden');
        } else {
            exampleElement.classList.add('hidden');
        }
        
        // Show modal
        document.getElementById('concept-modal').classList.remove('hidden');
    }
    
    closeModal() {
        document.getElementById('concept-modal').classList.add('hidden');
    }
    
    resetGame() {
        this.playerPosition = 0;
        this.maxReachedPosition = 0;
        this.diceValue = 1;
        this.isRolling = false;
        this.gameWon = false;
        
        // Reset dice display
        document.querySelector('.dice-face').textContent = DICE_FACES[0];
        
        this.updateUI();
        this.createBoard();
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Game();
});