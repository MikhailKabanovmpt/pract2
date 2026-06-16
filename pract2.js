const expenseTracker = {
  expenses: [],
  currentId: 1,

  addExpense(title, amount, category) {
    amount = Number(amount);

    if (!title || title.trim() === "") {
      alert("Некорректное название");
      return;
    }

    if (isNaN(amount) || amount <= 0) {
      alert("Сумма должна быть положительным числом");
      return;
    }

    if (!category || category.trim() === "") {
      alert("Некорректная категория");
      return;
    }

    const expense = {
      id: this.currentId++,
      title: title.trim(),
      amount,
      category: category.trim()
    };

    this.expenses.push(expense);
    alert("Расход добавлен");
    console.log(expense);
  },

  add() {
    const title = prompt("Введите название расхода:");
    const amount = prompt("Введите сумму:");
    const category = prompt("Введите категорию:");

    this.addExpense(title, amount, category);
  },

  printAllExpenses() {
    if (this.expenses.length === 0) {
      alert("Список расходов пуст");
      return;
    }

    console.log("Все расходы:");
    console.table(this.expenses);
  },

  getTotalAmount() {
    const total = this.expenses.reduce((sum, expense) => {
      return sum + expense.amount;
    }, 0);

    console.log("===== ЧЕК =====");

    this.expenses.forEach(expense => {
      console.log(`${expense.title} - ${expense.amount} руб.`);
    });

    console.log(`ИТОГО: ${total} руб.`);
    alert(`Общая сумма расходов: ${total} руб.`);

    return total;
  },

  getExpensesByCategory(category) {
    if (!category || category.trim() === "") {
      alert("Некорректная категория");
      return [];
    }

    const filtered = this.expenses.filter(expense => {
      return expense.category.toLowerCase() === category.toLowerCase();
    });

    const total = filtered.reduce((sum, expense) => {
      return sum + expense.amount;
    }, 0);

    if (filtered.length === 0) {
      alert("В этой категории расходов нет");
      return [];
    }

    console.table(filtered);
    alert(`В категории "${category}" потрачено: ${total} руб.`);

    return filtered;
  },

  findExpenseByTitle(searchText, extraText = "") {
    if (!searchText || searchText.trim() === "") {
      alert("Некорректный текст для поиска");
      return null;
    }

    const found = this.expenses.find(expense => {
      return expense.title.toLowerCase().includes(searchText.toLowerCase());
    });

    if (!found) {
      alert("Расход не найден");
      return null;
    }

    if (extraText && extraText.trim() !== "") {
      found.title += " " + extraText.trim();
    }

    console.log("Найден расход:");
    console.table([found]);

    alert(`Найден расход: ${found.title}, сумма: ${found.amount} руб.`);

    return found;
  },

  deleteExpenseById(id) {
    id = Number(id);

    if (isNaN(id) || id <= 0) {
      alert("Некорректный ID");
      return;
    }

    const index = this.expenses.findIndex(expense => expense.id === id);

    if (index === -1) {
      alert("Расход с таким ID не найден");
      return;
    }

    const deleted = this.expenses.splice(index, 1)[0];

    alert(`Удалён расход: ${deleted.title}`);
    console.log("Удалён расход:", deleted);
  },

  printCategoryStatistics() {
    if (this.expenses.length === 0) {
      alert("Нет данных для статистики");
      return;
    }

    const stats = {};

    this.expenses.forEach(expense => {
      stats[expense.category] =
        (stats[expense.category] || 0) + expense.amount;
    });

    console.log("Статистика по категориям:");
    console.table(stats);
  }
};

function start() {
  let action;

  do {
    action = prompt(
      "Выберите действие:\n" +
      "1 - Добавить расход\n" +
      "2 - Показать все расходы\n" +
      "3 - Показать общую сумму\n" +
      "4 - Показать по категории\n" +
      "5 - Найти по названию\n" +
      "6 - Удалить по ID\n" +
      "7 - Статистика по категориям\n" +
      "0 - Выход"
    );

    if (action === null) {
      break;
    }

    switch (action) {
      case "1":
        expenseTracker.add();
        break;

      case "2":
        expenseTracker.printAllExpenses();
        break;

      case "3":
        expenseTracker.getTotalAmount();
        break;

      case "4": {
        const category = prompt("Введите категорию:");
        expenseTracker.getExpensesByCategory(category);
        break;
      }

      case "5": {
        const search = prompt("Введите текст для поиска:");
        const extra = prompt("Введите текст для добавления или оставьте пустым:");
        expenseTracker.findExpenseByTitle(search, extra);
        break;
      }

      case "6": {
        const id = prompt("Введите ID для удаления:");
        expenseTracker.deleteExpenseById(id);
        break;
      }

      case "7":
        expenseTracker.printCategoryStatistics();
        break;

      case "0":
        alert("Выход из программы");
        break;

      default:
        alert("Неверный ввод");
    }
  } while (action !== "0");
}

start();