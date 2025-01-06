document.addEventListener("DOMContentLoaded", function () {
    const addExpenseButton = document.querySelector(".add.expense");

    // Function to display stored expenses
    function displayExpenses() {
        const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
        const displayDiv = document.querySelector("div:nth-of-type(2)");
        const h1Element = displayDiv.querySelector("h1");

        // Clear existing displayed expenses
        const existingExpenses = displayDiv.querySelectorAll("div.expense-item");
        existingExpenses.forEach(expense => expense.remove());

        // Display each expense
        expenses.forEach((expense, index) => {
            const expenseContainer = document.createElement("div");
            expenseContainer.className = "expense-item";
            expenseContainer.style.marginBottom = "10px";

            // Expense details
            const expenseDisplay = document.createElement("p");
            expenseDisplay.textContent = `Expense For: ${expense.expenseFor}, Amount: ${expense.amount}, Category: ${expense.category}`;

            // Update button
            const updateButton = document.createElement("button");
            updateButton.textContent = "Update";
            updateButton.style.marginLeft = "10px";

            // Delete button
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.style.marginLeft = "5px";

            // Append elements to the container
            expenseContainer.appendChild(expenseDisplay);
            expenseContainer.appendChild(updateButton);
            expenseContainer.appendChild(deleteButton);
            h1Element.insertAdjacentElement("afterend", expenseContainer);

            // Add event listeners for Update and Delete buttons
            updateButton.addEventListener("click", () => updateExpense(index));
            deleteButton.addEventListener("click", () => deleteExpense(index));
        });
    }

    // Function to add an expense
    addExpenseButton.addEventListener("click", function () {
        const expenseFor = document.getElementById("expenseFor").value;
        const amount = document.getElementById("amount").value;
        const category = document.getElementById("category").value;

        // Validate input
        if (!expenseFor || !amount || !category) {
            alert("Please fill out all fields.");
            return;
        }

        const newExpense = {
            expenseFor,
            amount: parseFloat(amount),
            category
        };

        const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
        expenses.push(newExpense);
        localStorage.setItem("expenses", JSON.stringify(expenses));

        // Clear input fields
        document.getElementById("expenseFor").value = "";
        document.getElementById("amount").value = "";

        // Update the displayed expenses
        displayExpenses();
    });

    // Function to update an expense
    function updateExpense(index) {
        const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
        const expense = expenses[index];

        // Prompt user for new details
        const updatedExpenseFor = prompt("Update Expense For:", expense.expenseFor);
        const updatedAmount = prompt("Update Amount:", expense.amount);
        const updatedCategory = prompt("Update Category:", expense.category);

        // Update the expense object
        if (updatedExpenseFor !== null && updatedAmount !== null && updatedCategory !== null) {
            expenses[index] = {
                expenseFor: updatedExpenseFor,
                amount: parseFloat(updatedAmount),
                category: updatedCategory,
            };
            localStorage.setItem("expenses", JSON.stringify(expenses));
            displayExpenses(); // Refresh the displayed expenses
        }
    }

    // Function to delete an expense
    function deleteExpense(index) {
        const expenses = JSON.parse(localStorage.getItem("expenses")) || [];
        expenses.splice(index, 1); // Remove the expense at the given index
        localStorage.setItem("expenses", JSON.stringify(expenses));
        displayExpenses(); // Refresh the displayed expenses
    }

    // Call displayExpenses on page load
    displayExpenses();
});
