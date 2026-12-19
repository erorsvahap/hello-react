# TodoApp — React Temelleri

Udemy React eğitimindeki **TodoApp** projesine uygun, sade bir örnek.

Temel React mantığı ve **state yönetimi** (`useState`) ile:

- Görev ekleme
- Görev tamamlandı işaretleme
- Görev silme
- Toplam / tamamlanan sayacı

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır.

## Proje Yapısı

```
todo-app/
├── public/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx    # Form + input state
│   │   ├── TodoList.jsx    # Liste
│   │   └── TodoItem.jsx    # Tek görev (checkbox + sil)
│   ├── App.jsx             # Ana state (todos)
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Öğrenilen Kavramlar

| Kavram | Nerede |
|--------|--------|
| `useState` | `App.jsx`, `TodoForm.jsx` |
| Props (veri + fonksiyon geçirme) | Form → App → List → Item |
| Liste render (`map`) | `TodoList.jsx` |
| Event handling | onSubmit, onChange, onClick |
| Koşullu class / stil | tamamlanan görev |

## GitHub'a Yükleme

```bash
git init
git add .
git commit -m "TodoApp - React state yönetimi"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/todo-app.git
git push -u origin main
```

> `KULLANICI_ADI` kısmını kendi GitHub kullanıcı adınla değiştir.
