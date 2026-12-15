# TaskFlow

TaskFlow — учебный full-stack веб-сервис для управления персональными задачами.

## Возможности

1. Регистрация и вход пользователя.
2. Серверные сессии и cookie (`connect-pg-simple`).
3. Личный кабинет с подсчётом задач и обновлением данных.
4. Создание, просмотр, изменение и удаление задач.
5. Статусы, приоритеты, описания и сроки.
6. Поиск и фильтрация по статусу и приоритету.
7. Отдельные страницы React Router (`/`, `/tasks`, `/tasks/:id`, `/profile`, `/login`, `/register`).
8. Персональные задачи каждого пользователя (`user_id`).
9. PostgreSQL для постоянного хранения данных.
10. Обработка состояний загрузки и ошибок.
11. Автоматические тесты сервера и React-компонентов.
12. Production-сборка React с раздачей через Express.

## Стек

- React, Vite, React Router
- Node.js, Express
- PostgreSQL, `pg`
- `express-session`, `connect-pg-simple`, `bcrypt`
- Vitest, Supertest, React Testing Library

## Структура

```text
taskflow/
├── client/
├── server/
├── README.md
└── .gitignore
```

## Требования

1. Node.js LTS
2. npm
3. PostgreSQL
4. Git

## Подготовка базы данных

Создайте базу данных `taskflow` в PostgreSQL и выполните SQL для таблиц `users` и `tasks`:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tasks (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  project VARCHAR(120) NOT NULL,
  status VARCHAR(40) NOT NULL,
  priority VARCHAR(40) NOT NULL,
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

Таблица `user_sessions` создаётся автоматически при первом использовании сессий.

## Настройка `server/.env`

Скопируйте `server/.env.example` в `server/.env` и укажите локальные значения:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskflow
DB_USER=postgres
DB_PASSWORD=your_password
SESSION_SECRET=your_long_random_secret
```

## Установка зависимостей

```bash
cd client
npm install

cd ../server
npm install
```

## Запуск в режиме разработки

Терминал 1 (сервер):
```bash
cd server
npm run dev
```

Терминал 2 (клиент):
```bash
cd client
npm run dev
```

- Клиент: `http://localhost:5173`
- API: `http://localhost:3000`

## Тестирование

### Тесты сервера

Создайте отдельную базу `taskflow_test` с теми же таблицами `users` и `tasks`, затем выполните:

```bash
cd server
npm test
```

Проверяются `/api/health`, регистрация, выход и вход, получение и создание задач, валидация `400`, а также дополнительный тест из самостоятельного задания — проверка возврата кода `401` при входе с неправильным паролем.

### Тесты клиента

```bash
cd client
npm test
```

Проверяются компоненты `TaskCard`, `ProtectedRoute` и `ErrorState`.

## Production build

```bash
cd client
npm run build

cd ../server
npm run start:prod
```

После запуска откройте `http://localhost:3000` — Express одновременно обслуживает REST API и собранный React-клиент.

## Демонстрационная учётная запись

Зарегистрируйте нового пользователя через страницу `/register`.
