interface Container<T> {
  items: T[];
  addItem(item: T): void;
  getItem(index: number): T | undefined;
}

const numberContainer: Container<number> = {
  items: [1, 2, 3],
  addItem(item: number): void {
    this.items.push(item);
  },
  getItem(index: number): number | undefined {
    return this.items[index];
  },
};

numberContainer.addItem(4);

const stringContainer: Container<string> = {
  items: ["a", "b", "c"],
  addItem(item: string): void {
    this.items.push(item);
  },
  getItem(index: number): string | undefined {
    return this.items[index];
  },
};

stringContainer.addItem("d");

function getLastElement<T>(container: Container<T>): T | undefined {
  return container.items[container.items.length - 1];
}

getLastElement(numberContainer); // 4
getLastElement(stringContainer); // "d"
// Завдання:

// 1. Створіть інтерфейс Container, що містить:

// масив items однакового типу для зберігання елементів.
// метод addItem, який додає елемент до контейнера.
// метод getItem, який повертає елемент за індексом.
// 2. Створіть два контейнери:

// numberContainer, який містить числа та використовує відповідну типізацію.
// stringContainer, який містить рядки та також використовує відповідну типізацію.
// 3. Використовуйте методи addItem, getItem для перевірки роботи контейнера.

// 4. Створіть функцію getLastElement, яка приймає масив елементів контейнера Container і повертає останній елемент масиву.

// 5. Переконайтесь, що функція getLastElement працює коректно для різних типів контейнерів (масиви чисел, масиви рядків).

// Примітка:

// Контейнер має підтримувати тільки один тип елементів.
