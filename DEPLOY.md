# Публикация на GitHub и деплой

Репозиторий: **https://github.com/artrrrddd/wirenBoard.git**

## 1. Закоммитить и отправить на GitHub

В корне проекта (папка `WirenBoard`) выполните в терминале:

```bash
git init
git add .
git commit -m "Модальное окно Заказать звонок, подготовка к деплою"
git remote add origin https://github.com/artrrrddd/wirenBoard.git
git branch -M main
git push -u origin main
```

## 2. Деплой на Vercel

1. Зайдите на [vercel.com](https://vercel.com) и войдите через **GitHub**.
2. **Add New** → **Project** → выберите репозиторий **wirenBoard**.
3. В настройках проекта укажите **Root Directory:** `frontend/WirenBoard`.
4. Нажмите **Deploy**.

После каждого `git push` в `main` будет автоматический деплой.
