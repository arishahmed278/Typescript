
// Task 1: Create Enum of Categories

enum Categories {
    Food,
    Transport,
    Bills,
    Entertainment
}

// Define Type Alias Expense

type Expense = {
    id: number,
    title: string,
    amount: number,
    category: Categories,
    notes: string
}

// Task 2: Create constant array with 5 sample expenses

const expenses: Expense[] = [
    {
        id: 1,
        title: "Biryani",
        amount: 350,
        category: Categories.Food,
        notes: "Lunch"
    },
    {
        id: 2,
        title: "Bus Fare",
        amount: 100,
        category: Categories.Transport,
        notes: "University travel"
    },
    {
        id: 3,
        title: "Electric Bill",
        amount: 2500,
        category: Categories.Bills,
        notes: "Monthly electricity bill"
    },
    {
        id: 4,
        title: "Movie Ticket",
        amount: 800,
        category: Categories.Entertainment,
        notes: "Weekend movie"
    },
    {
        id: 5,
        title: "Burger",
        amount: 450,
        category: Categories.Food,
        notes: "Dinner"
    }
];

// Create addExpense Function

const addExpense = (
    prevExpense: Expense[],
    newExpense: Expense
): Expense[] => {
    return [...prevExpense, newExpense];
};

// Add New Expense

const updatedExpenses = addExpense(expenses, {
    id: 6,
    title: "Tea",
    amount: 100,
    category: Categories.Food,
    notes: "Evening tea"
});

// Display Expenses

console.log(updatedExpenses);
