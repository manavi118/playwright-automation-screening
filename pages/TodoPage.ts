
import { Page, Locator } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly todoInput: Locator;
  readonly todoItems: Locator;
  readonly clearCompletedButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.todoInput = page.getByPlaceholder(
      'What needs to be done?'
    );

    this.todoItems = page.getByRole('listitem').filter({
      has: page.getByRole('checkbox')
    });

    this.clearCompletedButton = page.getByRole('button', {
      name: 'Clear completed'
    });
  }

  // Navigate to the TodoMVC application
  async goto() {
    await this.page.goto('/todomvc/', {
      waitUntil: 'domcontentloaded'
    });

    await this.todoInput.waitFor({
      state: 'visible'
    });
  }

  // Add a single todo
  async addTodo(title: string) {
    await this.todoInput.fill(title);
    await this.todoInput.press('Enter');
  }

  // Add multiple todos
  async addTodos(titles: string[]) {
    for (const title of titles) {
      await this.addTodo(title);
    }
  }

  // Find a todo by its title
  getTodo(title: string): Locator {
    return this.todoItems.filter({
      has: this.page.getByText(title, { exact: true })
    });
  }

  // Mark a todo as completed
  async completeTodo(title: string) {
    await this.getTodo(title)
      .getByRole('checkbox')
      .check();
  }

  // Select a todo filter
  async selectFilter(filter: 'All' | 'Active' | 'Completed') {
    await this.page.getByRole('link', {
      name: filter,
      exact: true
    }).click();
  }

  // Edit an existing todo
  async editTodo(oldTitle: string, newTitle: string) {
    const todo = this.getTodo(oldTitle);

    await todo.getByText(oldTitle, {
      exact: true
    }).dblclick();

    const editInput = this.page.getByRole('textbox', {
      name: 'Edit'
    });

    await editInput.fill(newTitle);
    await editInput.press('Enter');
  }

  // Delete a todo
  async deleteTodo(title: string) {
    const todo = this.getTodo(title);

    await todo.hover();
    await todo.getByRole('button').click();
  }

  // Remove completed todos
  async clearCompleted() {
    await this.clearCompletedButton.click();
  }
}
