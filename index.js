const express = require('express');
const sequelize = require('./database');
const { Category, Product, Review } = require('./models');

const app = express();
app.use(express.json());

// 1. Главная страница (чтобы не было "Cannot Get /")
app.get('/', (req, res) => {
    res.send('<h1>Сервер запущен!</h1><p>Используйте /products или /categories для просмотра данных.</p>');
});

// 2. Тестовый маршрут для создания данных (открой его ОДИН раз в браузере)
app.get('/setup', async (req, res) => {
    try {
        await sequelize.sync({ force: true }); // Очистит базу и создаст заново
        const cat = await Category.create({ name: 'Вязаные игрушки' });
        const prod = await Product.create({ title: 'Крипи-зайка', price: 5000, CategoryId: cat.id });
        await Review.create({ content: 'Очень мило и странно!', rating: 5, ProductId: prod.id });
        
        res.send('База данных успешно наполнена тестовыми данными! Теперь иди на /products');
    } catch (e) {
        res.status(500).send(e.message);
    }
});

// 3. Получение всех товаров
app.get('/products', async (req, res) => {
    try {
        const data = await Product.findAll({ include: [Category, Review] });
        res.json(data);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Остальные маршруты (категории)
app.get('/categories', async (req, res) => {
    try { res.json(await Category.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

// Получение всех отзывов (GET)
app.get('/reviews', async (req, res) => {
    try {
        const reviews = await Review.findAll({ include: Product });
        res.json(reviews);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.listen(3000, () => console.log('Сервер: http://localhost:3000'));