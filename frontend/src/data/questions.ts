import type { Question, Role } from '../types';

export const developerQuestions: Question[] = [
  // HTML/CSS
  { id: 'dev-html-1', category: 'HTML / CSS', type: 'single', text: 'Какой HTML-тег семантически правильнее использовать для основной навигации по сайту?', options: ['<div id="nav">', '<nav>', '<menu>', '<section role="nav">'] },
  { id: 'dev-html-2', category: 'HTML / CSS', type: 'single', text: 'Какой атрибут обязателен у тега <img> для доступности и корректной семантики?', options: ['title', 'alt', 'loading', 'decoding'] },
  { id: 'dev-html-3', category: 'HTML / CSS', type: 'multi', text: 'Какие способы центрирования блока по горизонтали и вертикали являются корректными в современном CSS?', options: ['Flexbox (display: flex; justify-content/align-items)', 'Grid (place-items: center)', 'Только margin: 0 auto для вертикали', 'position: absolute + transform: translate(-50%, -50%)'] },
  { id: 'dev-html-4', category: 'HTML / CSS', type: 'single', text: 'Что делает свойство box-sizing: border-box?', options: ['Исключает padding из размеров элемента', 'Включает padding и border в заданные width/height', 'Добавляет внешнюю рамку к блоку', 'Фиксирует размер шрифта внутри блока'] },
  { id: 'dev-html-5', category: 'HTML / CSS', type: 'single', text: 'Какой подход предпочтителен для адаптивной верстки интерфейса?', options: ['Фиксированные px-размеры для всех экранов', 'Mobile-first с media queries', 'Только использование table-верстки', 'Отдельная десктопная версия без адаптации'] },

  // JavaScript / TypeScript
  { id: 'dev-js-1', category: 'JAVASCRIPT', type: 'single', text: 'Что вернет выражение typeof null в JavaScript?', options: ['"null"', '"object"', '"undefined"', '"number"'] },
  { id: 'dev-js-2', category: 'JAVASCRIPT', type: 'single', text: 'Чем отличается === от == в JavaScript?', options: ['Ничем, это синонимы', '=== сравнивает без приведения типов', '== сравнивает только объекты', '=== работает только со строками'] },
  { id: 'dev-js-3', category: 'JAVASCRIPT', type: 'multi', text: 'Какие значения являются falsy в JavaScript?', options: ['0', '"" (пустая строка)', '[]', 'null', 'undefined', 'NaN'] },
  { id: 'dev-js-4', category: 'JAVASCRIPT', type: 'single', text: 'Что делает метод Array.prototype.map()?', options: ['Изменяет исходный массив', 'Возвращает новый массив с результатами callback', 'Фильтрует элементы по условию', 'Сортирует массив на месте'] },
  { id: 'dev-js-5', category: 'JAVASCRIPT', type: 'single', text: 'Как правильно обработать ошибку в async/await функции?', options: ['Использовать только .catch() вне функции', 'Обернуть await-вызовы в try/catch', 'Ошибки в async функциях игнорируются', 'Использовать window.onerror внутри функции'] },
  { id: 'dev-ts-1', category: 'TYPESCRIPT', type: 'single', text: 'Для чего в TypeScript используется тип unknown?', options: ['Это то же самое, что any', 'Для значений неизвестного типа, требующих проверки перед использованием', 'Только для ошибок', 'Для отключения типизации'] },
  { id: 'dev-ts-2', category: 'TYPESCRIPT', type: 'single', text: 'Какой вариант корректно описывает тип пропсов React-компонента?', options: ['Использовать interface/type и передать в generic компонента', 'Хранить типы только в комментариях', 'Использовать var вместо типов', 'Типизировать только состояние, но не пропсы'] },
  { id: 'dev-ts-3', category: 'TYPESCRIPT', type: 'multi', text: 'Какие преимущества дает TypeScript в командной разработке?', options: ['Раннее обнаружение ошибок на этапе компиляции', 'Улучшение автодополнения и рефакторинга', 'Автоматическое ускорение runtime в браузере', 'Более явные контракты данных между модулями'] },

  // React
  { id: 'dev-react-1', category: 'REACT', type: 'single', text: 'Зачем в списках React нужен проп key?', options: ['Для стилизации элементов', 'Чтобы React корректно отслеживал элементы при ререндере', 'Для передачи данных в Redux', 'Это требование только ESLint без практического смысла'] },
  { id: 'dev-react-2', category: 'REACT', type: 'single', text: 'Когда стоит использовать useEffect?', options: ['Для синхронного вычисления JSX', 'Для побочных эффектов: подписки, запросы, синхронизация с внешним API', 'Для объявления типов', 'Для замены useState во всех случаях'] },
  { id: 'dev-react-3', category: 'REACT', type: 'single', text: 'Что произойдет, если вызвать setState/useState setter с тем же значением (по Object.is) ?', options: ['Компонент всегда перерендерится', 'React может пропустить ререндер', 'Приложение упадет с ошибкой', 'Состояние сбросится в undefined'] },
  { id: 'dev-react-4', category: 'REACT', type: 'multi', text: 'Какие правила хуков React нужно соблюдать?', options: ['Вызывать хуки только на верхнем уровне компонента/хука', 'Не вызывать хуки внутри условий и циклов', 'Можно вызывать хуки в обычных JS-функциях вне React', 'Вызывать хуки только из React-компонентов или кастомных хуков'] },
  { id: 'dev-react-5', category: 'REACT', type: 'single', text: 'Какой способ передачи данных подходит для глубоко вложенных компонентов без prop drilling?', options: ['Только глобальные переменные window', 'Context API или state-менеджер', 'Передавать пропсы через 10 уровней всегда', 'Использовать только localStorage'] },

  // Node.js
  { id: 'dev-node-1', category: 'NODE.JS', type: 'single', text: 'За что отвечает package.json в Node.js проекте?', options: ['Хранит только стили приложения', 'Описывает зависимости, скрипты и метаданные проекта', 'Содержит скомпилированный бинарник', 'Используется только браузером'] },
  { id: 'dev-node-2', category: 'NODE.JS', type: 'single', text: 'Как безопасно хранить секреты (токены, ключи) в backend-проекте?', options: ['Хардкодить в исходниках', 'Хранить в переменных окружения (.env) и не коммитить секреты', 'Публиковать в README', 'Передавать в query-параметрах на фронтенд'] },
  { id: 'dev-node-3', category: 'NODE.JS', type: 'single', text: 'Что делает middleware в Express?', options: ['Это только шаблонизатор HTML', 'Функция, которая обрабатывает запрос/ответ и может передать управление дальше', 'Это отдельный сервер базы данных', 'Используется только для логирования ошибок 404'] },
  { id: 'dev-node-4', category: 'NODE.JS', type: 'multi', text: 'Какие практики важны при создании API на Express?', options: ['Валидация входных данных', 'Обработка ошибок и корректные HTTP-коды', 'Хранение токенов в клиентском коде', 'CORS-настройка и ограничение доступа'] },

  // PHP
  { id: 'dev-php-1', category: 'PHP', type: 'single', text: 'Какой способ работы с БД предпочтителен в современном PHP?', options: ['mysql_* функции', 'PDO или mysqli с подготовленными выражениями', 'Конкатенация SQL строк с пользовательским вводом', 'Запись данных в txt-файл вместо БД'] },
  { id: 'dev-php-2', category: 'PHP', type: 'single', text: 'Что защищает подготовленные выражения (prepared statements)?', options: ['От XSS', 'От SQL-инъекций', 'От DDoS', 'От ошибок верстки'] },
  { id: 'dev-php-3', category: 'PHP', type: 'single', text: 'Где в PHP обычно настраивается подключение к базе и основные параметры приложения?', options: ['В .env/конфиге приложения вне публичной директории', 'В комментариях к index.php', 'В CSS-файле', 'В браузерном localStorage'] },

  // XenForo
  { id: 'dev-xf-1', category: 'XENFORO', type: 'single', text: 'Какой принцип важен при разработке дополнений для XenForo 2?', options: ['Править ядро напрямую для быстроты', 'Использовать аддоны, хуки/расширения классов и шаблоны', 'Хранить логику только в БД', 'Отключать кеширование навсегда'] },
  { id: 'dev-xf-2', category: 'XENFORO', type: 'single', text: 'Как правильно вносить изменения в шаблон XenForo, чтобы они сохранялись при обновлениях?', options: ['Редактировать master-шаблон движка', 'Создавать модификации шаблонов/стиль через админку или аддон', 'Менять файлы vendor напрямую', 'Удалять кеш после каждого обновления и править core'] },
  { id: 'dev-xf-3', category: 'XENFORO', type: 'multi', text: 'Что стоит проверить перед выпуском XenForo-аддона в продакшн?', options: ['Совместимость с версией XF/PHP', 'Права доступа и безопасность действий', 'Логи ошибок и откат миграций', 'Что аддон работает только на localhost'] },

  // VK API / Bots
  { id: 'dev-vk-1', category: 'VK API', type: 'single', text: 'Какой параметр обязателен для большинства запросов к VK API?', options: ['access_token', 'theme_color', 'vibrate', 'app_background'] },
  { id: 'dev-vk-2', category: 'VK API', type: 'single', text: 'Зачем при запросах к VK API указывать параметр v (версию)?', options: ['Для выбора цвета кнопки', 'Для фиксации версии API и стабильности поведения методов', 'Это параметр только для Mini Apps', 'Он нужен только в браузере'] },
  { id: 'dev-vk-3', category: 'VK API', type: 'single', text: 'Как безопасно вызывать методы VK API, требующие секретный токен сообщества?', options: ['Напрямую из фронтенда Mini App', 'Через backend-сервер', 'Через localStorage пользователя', 'Встраивать токен в URL картинки'] },
  { id: 'dev-vk-4', category: 'VK API / БОТЫ', type: 'multi', text: 'Какие практики важны при разработке VK-бота?', options: ['Проверка входящих данных и id отправителя', 'Обработка лимитов/ошибок VK API', 'Хранение токена на клиенте', 'Логирование и идемпотентность обработки событий'] },

  // Git
  { id: 'dev-git-1', category: 'GIT', type: 'single', text: 'Какая команда создает новую ветку и переключает на нее (классический вариант)?', options: ['git merge feature', 'git checkout -b feature/name', 'git clone feature/name', 'git push origin --delete feature/name'] },
  { id: 'dev-git-2', category: 'GIT', type: 'single', text: 'Зачем нужен Pull Request / Merge Request?', options: ['Для удаления репозитория', 'Для code review и контролируемого слияния изменений', 'Для запуска CSS-анимаций', 'Для шифрования коммитов'] },
  { id: 'dev-git-3', category: 'GIT', type: 'multi', text: 'Что считается хорошей практикой в Git?', options: ['Осмысленные сообщения коммитов', 'Коммитить секреты и .env', 'Небольшие атомарные изменения', 'Проверка сборки/тестов перед merge'] },

  // SQL
  { id: 'dev-sql-1', category: 'SQL', type: 'single', text: 'Какой запрос выберет все активные записи из таблицы users?', options: ['GET users WHERE active = 1', 'SELECT * FROM users WHERE active = 1;', 'FETCH users ACTIVE;', 'UPDATE users SET active = 1;'] },
  { id: 'dev-sql-2', category: 'SQL', type: 'single', text: 'Зачем нужны индексы в базе данных?', options: ['Для хранения CSS', 'Для ускорения поиска/фильтрации по полям', 'Для автоматического бэкапа', 'Для замены первичного ключа'] },
  { id: 'dev-sql-3', category: 'SQL', type: 'single', text: 'Что делает оператор JOIN?', options: ['Удаляет таблицу', 'Объединяет строки из нескольких таблиц по условию', 'Шифрует данные', 'Создает пользователя БД'] },

  // General / process
  { id: 'dev-gen-1', category: 'ПРОЦЕССЫ', type: 'single', text: 'Что стоит сделать первым при баге в продакшене?', options: ['Сразу переписать проект', 'Воспроизвести проблему, оценить влияние и собрать логи/контекст', 'Удалить кеш у всех пользователей без анализа', 'Скрыть ошибку без фикса'] },
  { id: 'dev-gen-2', category: 'ПРОЦЕССЫ', type: 'multi', text: 'Какие шаги входят в качественную подготовку фичи к релизу?', options: ['Проверка edge-cases', 'Code review', 'Тестирование на целевых устройствах/браузерах', 'Публикация без проверки, если "на локали работало"'] },
  { id: 'dev-gen-3', category: 'БЕЗОПАСНОСТЬ', type: 'single', text: 'Какую меру важно применять для пользовательского ввода перед выводом в HTML?', options: ['Экранирование/санитизация вывода', 'Отключение HTTPS', 'Хранение паролей в открытом виде', 'Доверять любому HTML от пользователя'] },
  { id: 'dev-gen-4', category: 'АРХИТЕКТУРА', type: 'single', text: 'Зачем разделять frontend и backend по ответственности?', options: ['Чтобы усложнить проект', 'Для ясной архитектуры, безопасности и независимого развития частей', 'Чтобы нельзя было тестировать API', 'Это требование только для мобильных приложений'] },
  { id: 'dev-gen-5', category: 'КАЧЕСТВО КОДА', type: 'single', text: 'Что лучше делать при повторяющейся логике в нескольких местах?', options: ['Копировать код вручную', 'Вынести в переиспользуемую функцию/модуль', 'Оставить дублирование ради скорости', 'Закомментировать все варианты'] },

  // Extra questions to ensure 35-60 unique selection range
  { id: 'dev-html-6', category: 'HTML / CSS', type: 'single', text: 'Какой meta-тег нужен для корректного отображения страницы на мобильных устройствах?', options: ['meta charset="UTF-8"', 'meta name="viewport" content="width=device-width, initial-scale=1"', 'meta name="robots" content="index"', 'meta http-equiv="refresh"'] },
  { id: 'dev-js-6', category: 'JAVASCRIPT', type: 'single', text: 'Что делает оператор optional chaining (?.)?', options: ['Принудительно приводит значение к boolean', 'Безопасно обращается к вложенному свойству, не выбрасывая ошибку при null/undefined', 'Создает новую цепочку промисов', 'Останавливает выполнение функции'] },
  { id: 'dev-js-7', category: 'JAVASCRIPT', type: 'single', text: 'Какой метод преобразует JSON-строку в объект JavaScript?', options: ['JSON.parse()', 'JSON.stringify()', 'Object.fromJSON()', 'JSON.toObject()'] },
  { id: 'dev-react-6', category: 'REACT', type: 'single', text: 'Для чего используется useMemo?', options: ['Для выполнения побочных эффектов', 'Для мемоизации вычисляемого значения между рендерами', 'Для хранения ссылки на DOM-элемент', 'Для глобального состояния приложения'] },
  { id: 'dev-react-7', category: 'REACT', type: 'single', text: 'Что такое контролируемый input в React?', options: ['Input, который нельзя изменить', 'Input, значение которого хранится в state и обновляется через onChange', 'Input с атрибутом disabled', 'Input только для чисел'] },
  { id: 'dev-node-5', category: 'NODE.JS', type: 'single', text: 'Какой HTTP-статус код обычно возвращают при успешном создании ресурса?', options: ['200', '201', '301', '500'] },
  { id: 'dev-node-6', category: 'NODE.JS', type: 'single', text: 'Зачем нужен CORS на backend?', options: ['Для ускорения базы данных', 'Для контроля, какие источники могут обращаться к API из браузера', 'Для сжатия изображений', 'Для генерации JWT'] },
  { id: 'dev-php-4', category: 'PHP', type: 'single', text: 'Какая функция в PHP используется для безопасного хэширования паролей?', options: ['md5()', 'sha1()', 'password_hash()', 'base64_encode()'] },
  { id: 'dev-xf-4', category: 'XENFORO', type: 'single', text: 'Где обычно размещается серверная логика аддона XenForo 2?', options: ['В папке src/addons/<Vendor>/<AddonId>/', 'В корневом index.html', 'Только в базе данных', 'В browser localStorage'] },
  { id: 'dev-vk-5', category: 'VK API', type: 'single', text: 'Что нужно сделать, если VK API вернул ошибку лимита запросов?', options: ['Игнорировать и спамить запросами', 'Реализовать повтор с задержкой/очередь и учитывать лимиты', 'Удалить токен', 'Перейти на HTTP без HTTPS'] },
  { id: 'dev-git-4', category: 'GIT', type: 'single', text: 'Какая команда показывает текущее состояние рабочей директории и индекса?', options: ['git status', 'git log --graph', 'git remote -v', 'git branch -a'] },
  { id: 'dev-sql-4', category: 'SQL', type: 'single', text: 'Какой оператор используется для сортировки результата выборки?', options: ['GROUP BY', 'ORDER BY', 'SORT WITH', 'ALIGN BY'] },
  { id: 'dev-sql-5', category: 'SQL', type: 'multi', text: 'Какие меры помогают защищать базу данных и приложение?', options: ['Подготовленные выражения/параметризация', 'Ограничение прав DB-пользователя', 'Хранение паролей в открытом виде', 'Резервное копирование'] },
  { id: 'dev-gen-6', category: 'БЕЗОПАСНОСТЬ', type: 'single', text: 'Что такое XSS-уязвимость?', options: ['Атака через внедрение вредоносного скрипта в страницу', 'Перегрузка сервера трафиком', 'Ошибка в SQL-синтаксисе', 'Проблема с DNS'] },
  { id: 'dev-gen-7', category: 'КАЧЕСТВО КОДА', type: 'single', text: 'Почему важно писать понятные имена переменных и функций?', options: ['Это влияет только на размер бандла', 'Упрощает поддержку, ревью и командную работу', 'Чтобы код компилировался быстрее', 'Это требование только для PHP'] },
  { id: 'dev-gen-8', category: 'АРХИТЕКТУРА', type: 'single', text: 'Что такое REST API в общем понимании?', options: ['Протокол только для чатов', 'Подход к построению API на HTTP с ресурсами и методами', 'Формат базы данных', 'Библиотека для React'] },
  { id: 'dev-gen-9', category: 'ПРОЦЕССЫ', type: 'single', text: 'Что полезно указать в описании Pull Request?', options: ['Только emoji', 'Что изменено, зачем, как проверить и риски', 'Пароли от сервисов', 'Ничего, код говорит сам за себя всегда'] },
  { id: 'dev-gen-10', category: 'КАЧЕСТВО КОДА', type: 'single', text: 'Какой подход помогает избежать регрессий при доработках?', options: ['Не тестировать старый функционал', 'Проверять сценарии вручную/автотестами и делать code review', 'Удалять старые проверки', 'Вносить изменения сразу в продакшн без ревью'] },
  { id: 'dev-react-8', category: 'REACT', type: 'single', text: 'Когда стоит выносить логику в кастомный хук?', options: ['Когда нужно переиспользовать stateful-логику между компонентами', 'Когда нужно просто добавить CSS', 'Только для классовых компонентов', 'Когда компонент не рендерится'] },
  { id: 'dev-node-7', category: 'NODE.JS', type: 'single', text: 'Что нужно сделать перед использованием данных из req.body?', options: ['Сразу записать в БД без проверки', 'Провалидировать типы/формат и обязательные поля', 'Преобразовать в HTML', 'Отправить на фронтенд обратно'] }
];

export const developerPortfolioQuestion: Question = {
  id: 'dev-portfolio',
  category: 'ПОРТФОЛИО',
  type: 'text',
  required: true,
  text: 'Прикрепите ссылку на портфолио, GitHub, примеры работ или опишите ваш опыт. Это обязательный вопрос.',
  placeholder: 'Например: https://github.com/username, ссылка на проект, стек и ваш вклад'
};

export const mediaQuestions: Question[] = [
  { id: 'media-1', category: 'ПЛОЩАДКА', type: 'single', text: 'Какой тип площадки вы представляете?', options: ['Сообщество ВКонтакте', 'Telegram-канал/чат', 'YouTube/Twitch', 'Discord-сервер', 'Сайт/форум', 'Другое'] },
  { id: 'media-2', category: 'ПЛОЩАДКА', type: 'text', required: true, text: 'Укажите ссылку(и) на вашу площадку/площадки.', placeholder: 'https://vk.com/..., https://t.me/..., https://...' },
  { id: 'media-3', category: 'АУДИТОРИЯ', type: 'single', text: 'Какой примерный размер аудитории/подписчиков вашей площадки?', options: ['До 1 000', '1 000 – 5 000', '5 000 – 20 000', '20 000 – 100 000', 'Более 100 000'] },
  { id: 'media-4', category: 'ОХВАТЫ', type: 'single', text: 'Какой средний охват/просмотры у публикаций (или онлайна, если это сервер)?', options: ['До 500', '500 – 2 000', '2 000 – 10 000', '10 000 – 50 000', 'Более 50 000'] },
  { id: 'media-5', category: 'ТЕМАТИКА', type: 'multi', text: 'Какая тематика у вашей площадки?', options: ['SA-MP', 'CRMP', 'Minecraft', 'IT / разработка', 'Игровые проекты', 'Другое'] },
  { id: 'media-6', category: 'ОПЫТ', type: 'single', text: 'Был ли у вас опыт сотрудничества со студиями/проектами ранее?', options: ['Да, регулярно', 'Да, несколько раз', 'Пока нет, но готовы начать', 'Нет'] },
  { id: 'media-7', category: 'ФОРМАТ', type: 'multi', text: 'Какие форматы сотрудничества вам интересны?', options: ['Рекламные публикации', 'Взаимный пиар', 'Информационная поддержка проектов', 'Эксклюзивные материалы/ранний доступ', 'Партнерские активности для аудитории'] },
  { id: 'media-8', category: 'УСЛОВИЯ', type: 'text', required: true, text: 'Опишите ваши условия сотрудничества (формат, стоимость/бартер, частота размещений).', placeholder: 'Коротко опишите условия и удобный формат работы' },
  { id: 'media-9', category: 'КОНТЕНТ', type: 'single', text: 'Как быстро вы обычно готовы разместить рекламный/информационный материал после согласования?', options: ['В течение нескольких часов', 'В течение дня', '1–3 дня', 'По индивидуальной договоренности'] },
  { id: 'media-10', category: 'О СЕБЕ', type: 'text', required: false, text: 'Дополнительная информация о площадке или контакты для связи (если нужно).', placeholder: 'Любая полезная информация, ссылки на статистику, контакт' }
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function buildQuestionSet(role: Role): Question[] {
  if (role === 'developer') {
    const count = randomInt(35, 60);
    // We have 40 base questions; to support up to 60 while keeping uniqueness,
    // we reuse by shuffling and appending variant-marked clones if needed.
    const base = shuffle(developerQuestions);
    let selected: Question[] = [];
    while (selected.length < count) {
      const batch = shuffle(base).map((q, idx) => ({
        ...q,
        id: selected.length >= base.length ? `${q.id}__extra__${selected.length + idx}` : q.id
      }));
      selected = selected.concat(batch);
    }
    selected = selected.slice(0, count);
    return [...selected, developerPortfolioQuestion];
  }

  const mediaCount = randomInt(5, 15);
  const mediaBase = shuffle(mediaQuestions);
  let selected: Question[] = [];
  while (selected.length < mediaCount) {
    const batch = shuffle(mediaBase).map((q, idx) => ({
      ...q,
      id: selected.length >= mediaBase.length ? `${q.id}__extra__${selected.length + idx}` : q.id
    }));
    selected = selected.concat(batch);
  }
  return selected.slice(0, mediaCount);
}

export const roleLabels: Record<Role, string> = {
  developer: 'Разработчик',
  media: 'Медиа-партнер'
};
