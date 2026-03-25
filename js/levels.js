const LEVELS = [
    {
        id: 1,
        expr: [3, '+', 4, '*', 2], // 11
        help: "Remember BODMAS! Multiplication (*) comes before Addition (+)."
    },
    {
        id: 2,
        expr: [10, '-', 6, '/', 2], // 7
        help: "Division (/) comes before Subtraction (-)."
    },
    {
        id: 3,
        expr: [2, '+', 3, '*', 4, '-', 5], // 9
        help: "Multiplication first, then Addition and Subtraction from left to right."
    },
    {
        id: 4,
        expr: ['(', 2, '+', 3, ')', '*', 4], // 20
        help: "Brackets ALWAYS come first!"
    },
    {
        id: 5,
        expr: [12, '/', '(', 4, '-', 2, ')', '+', 5], // 11
        help: "Brackets first, then Division, then Addition."
    },
    {
        id: 6,
        expr: [2, '^', 3, '+', 4, '*', 5], // 8 + 20 = 28
        help: "Orders (powers ^) come right after Brackets!"
    },
    {
        id: 7,
        expr: ['(', 10, '+', 2, ')', '/', '(', 6, '-', 2, ')'], // 12 / 4 = 3
        help: "Solve all Brackets before moving on."
    },
    {
        id: 8,
        expr: [5, '*', '(', 3, '^', 2, '+', 1, ')', '-', 10], // 5 * (9 + 1) - 10 = 40
        help: "Even inside Brackets, BODMAS applies! Do the power ^ first."
    },
    {
        id: 9,
        expr: [100, '-', 20, '*', 4, '+', 15, '/', 3], // 100 - 80 + 5 = 25
        help: "Long equations require patience. Take the correct buses!"
    },
    {
        id: 10,
        expr: [2, '*', '(', 3, '+', '(', 4, '*', 2, ')', ')'], // 2 * (3 + 8) = 22
        help: "Nested brackets? Do the innermost ones first! (Though our buses treat all brackets fairly)"
    }
];
