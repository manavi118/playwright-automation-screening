
import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.use({
  baseURL: 'https://demo.playwright.dev'
});

test.describe('TodoMVC Tests', () => {

  let todoPage: TodoPage;

  const todos = [
    'Buy groceries',
    'Pay electricity bill',
    'Book a doctor appointment'
  ];

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);

    await todoPage.goto();
    await todoPage.addTodos(todos);
  });

  // TC05 - Add three todos
  test('TC05 - Add three todos', async () => {
    await expect(todoPage.todoItems).toHaveCount(3);

    await expect(todoPage.todoItems).toHaveText(todos);
  });

  // TC06 - Complete a todo and verify counter
  test('TC06 - Complete a todo and verify counter', async ({ page }) => {
    await todoPage.completeTodo(todos[0]);

    await expect(
      todoPage.getTodo(todos[0]).getByRole('checkbox')
    ).toBeChecked();

    await expect(
      page.getByText('2 items left', { exact: true })
    ).toBeVisible();
  });

  // TC07 - Verify Active and Completed filters
  test('TC07 - Verify Active and Completed filters', async () => {
    await todoPage.completeTodo(todos[0]);

    await todoPage.selectFilter('Active');

    await expect(todoPage.todoItems).toHaveCount(2);

    await expect(todoPage.todoItems).toHaveText([
      todos[1],
      todos[2]
    ]);

    await todoPage.selectFilter('Completed');

    await expect(todoPage.todoItems).toHaveCount(1);

    await expect(todoPage.todoItems).toHaveText([
      todos[0]
    ]);
  });

  // TC08 - Edit a todo
  test('TC08 - Edit a todo', async () => {
    const updatedTitle = 'Buy groceries and fruits';

    await todoPage.editTodo(todos[0], updatedTitle);

    await expect(
      todoPage.getTodo(updatedTitle)
    ).toBeVisible();

    await expect(
      todoPage.getTodo(todos[0])
    ).toHaveCount(0);

    await expect(todoPage.todoItems).toHaveCount(3);
  });

  // TC09 - Delete a todo
  test('TC09 - Delete a todo', async () => {
    await todoPage.deleteTodo(todos[0]);

    await expect(
      todoPage.getTodo(todos[0])
    ).toHaveCount(0);

    await expect(todoPage.todoItems).toHaveText([
      todos[1],
      todos[2]
    ]);
  });

  // TC10 - Clear completed todos
  test('TC10 - Clear completed todos', async () => {
    await todoPage.completeTodo(todos[0]);

    await todoPage.clearCompleted();

    await expect(
      todoPage.getTodo(todos[0])
    ).toHaveCount(0);

    await expect(todoPage.todoItems).toHaveCount(2);

    await expect(todoPage.todoItems).toHaveText([
      todos[1],
      todos[2]
    ]);
  });

});
