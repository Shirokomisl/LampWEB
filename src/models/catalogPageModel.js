const CATALOG_TYPES = [
  { slug: "all", label: "ВСЕ ИЗДЕЛИЯ" },
  { slug: "hanging", label: "ПОДВЕСНЫЕ" },
  { slug: "wall", label: "НАСТЕННЫЕ" },
  { slug: "table", label: "НАСТОЛЬНЫЕ" },
  { slug: "floor", label: "ТОРШЕР" }
];

const PRICE_RANGES = [
  { slug: "any", label: "ЛЮБАЯ СТОИМОСТЬ", min: 0, max: Number.POSITIVE_INFINITY },
  { slug: "up-to-70k", label: "ДО 70 000", min: 0, max: 70000 },
  { slug: "70k-120k", label: "70 000 - 120 000", min: 70000, max: 120000 },
  { slug: "120k-200k", label: "120 000 - 200 000", min: 120000, max: 200000 },
  { slug: "200k-plus", label: "ОТ 200 000", min: 200000, max: Number.POSITIVE_INFINITY }
];

const SIZE_DIMENSIONS = {
  S: 350,
  M: 450,
  L: 550,
  XS: 250,
  XL: 600
};

const AZURE_STYLE_MODELS = [
  { slug: "azure", label: "AZURE", price: 7900 },
  { slug: "azure-linear", label: "AZURE Linear", price: 8900 },
  { slug: "azure-crystal", label: "AZURE Crystal", price: 9900 },
  { slug: "azure-dune", label: "AZURE Dune", price: 8900 }
];

const getAzureStyleOptions = (activeSlug) =>
  AZURE_STYLE_MODELS.map((styleModel) => ({
    label: styleModel.label,
    price: styleModel.price,
    href: `/catalog/product/${styleModel.slug}`,
    isDefault: styleModel.slug === activeSlug
  }));

const CATALOG_PRODUCTS = [
  {
    slug: "ufo-glass-hanging",
    name: "СТЕКЛО",
    "ru-name": "UFO Glass",
    typeSlug: "hanging",
    price: 11900,
    sizeOptions: [
      { label: "S", price: 8900 },
      { label: "M", price: 11900, isDefault: true },
      { label: "L", price: 14900 }
    ],
    image: "/images/webp/glass_hanging-catalog.webp",
    gallery: [
      { image: "/images/webp/glass_hanging-gallery2.webp", title: "Одиночный ВКЛ, вид сверху" },
      { image: "/images/webp/glass_hanging-gallery3.webp", title: "Одиночный ВКЛ, вид снизу" },
      { image: "/images/webp/glass_hanging-gallery4.webp", title: "Одиночный ВЫКЛ, вид сверху" },
      { image: "/images/webp/glass_hanging-gallery5.webp", title: "Одиночный ВЫКЛ, вид снизу" },
      { image: "/images/webp/glass_hanging-gallery6.webp", title: "Парные ВЫКЛ, вид снизу" },
      { image: "/images/webp/glass_hanging-gallery7.webp", title: "Парные ВКЛ, вид снизу" },
      { image: "/images/webp/glass_hanging-gallery8.webp", title: "Парные ВЫКЛ, вид сверху" },
      { image: "/images/webp/glass_hanging-gallery1.webp", title: "Парные в интерьере" }
    ],
    description: "UFO Glass(Стекло) (премиальное матированное стекло) – наиболее универсальная модель подходящая под большинство интерьеров за счет нейтральности.",
    paragraph1: "Особенно выигрышно смотрится при разноуровневой композиции из разных размеров, где рассеянный матовым стеклом теплый свет перетекает от диска на диск – невероятная магия уюта.",
    paragraph2: "Материалы: алюминий, бельгийское стекло, латунь.",
  },
  {
    slug: "ufo-myst-hanging",
    name: "ТУМАН",
    "ru-name": "UFO Myst",
    typeSlug: "hanging",
    price: 11900,
    sizeOptions: [
      { label: "S", price: 8900 },
      { label: "M", price: 11900, isDefault: true },
      { label: "L", price: 14900 }
    ],
    image: "/images/webp/myst_hanging-catalog.webp",
    gallery: [
      { image: "/images/webp/myst_hanging-gallery2.webp", title: "Одиночный ВКЛ, вид сверху" },
      { image: "/images/webp/myst_hanging-gallery3.webp", title: "Одиночный ВКЛ, вид снизу" },
      { image: "/images/webp/myst_hanging-gallery4.webp", title: "Одиночный ВЫКЛ, вид сверху" },
      { image: "/images/webp/myst_hanging-gallery5.webp", title: "Одиночный ВЫКЛ, вид снизу" },
      { image: "/images/webp/myst_hanging-gallery6.webp", title: "Парные ВКЛ, вид сверху" },
      { image: "/images/webp/myst_hanging-gallery7.webp", title: "Парные ВЫКЛ, вид сверху" },
      { image: "/images/webp/myst_hanging-gallery8.webp", title: "Парные ВЫКЛ, вид снизу" },
      { image: "/images/webp/myst_hanging-gallery9.webp", title: "UFO Myst в интерьере" },
    ],
    description: "UFO Myst(Туман) (премиальное матированное стекло дымчатого оттенка) – мастер-спальни частных интерьеров, номерной фонд стильных отелей, ночной проходной свет, когда нужно максимально бережно сохранить сон или подготовиться к нему.",
    paragraph1: "Отличное решение по размещению над прикроватными тумбами в спальне - свисающий разноуровневый монтаж, особенно для высоких потолков (3+ метра).",
    paragraph2: "Материалы: алюминий, бельгийское стекло, латунь."
  },
  {
    slug: "ufo-potrofino",
    name: "ПОРТОФИНО",
    "ru-name": "UFO Potrofino",
    typeSlug: "hanging",
    price: 11900,
    sizeOptions: [
      { label: "S", price: 8900 },
      { label: "M", price: 11900, isDefault: true },
      { label: "L", price: 14900 }
    ],
    image: "/images/webp/potrofino-catalog.webp",
    gallery: [
    { image: "/images/webp/portofio-gallery1.webp", title: "Одиночный ВЫКЛ, крупный план" },
    { image: "/images/webp/portofio-gallery2.webp", title: "Одиночный ВЫКЛ, вид снизу" },
    { image: "/images/webp/portofio-gallery3.webp", title: "Парные ВЫКЛ, вид снизу" }
    ],
    description: "Покрашенный в невероятно красивый бело-серый цвет легкий алюминиевый диск с торцом терракотового цвета мысленно переносит ваш интерьер на побережье Портофино, где вам просто нужно отодвинуть рукой белый развивающийся на ветру тюль, чтобы насладиться видом на Средиземное море.",
    paragraph1: "За счет полностью отраженного от диска света можно использовать в качестве основного освещения небольшой зоны.",
    paragraph2: "Материалы: алюминий, латунь"
  },
  {
    slug: "ufo-prive",
    name: "ПРАЙВ",
    "ru-name": "UFO Prive",
    typeSlug: "hanging",
    price: 18900,
    sizeOptions: [{ label: "XL", price: 18900, isDefault: true }],
    image: "/images/webp/prive-catalog-cube.webp",
    gallery: [
      {image: "/images/webp/prive-gallery1.webp", title: "Одиночный ВЫКЛ, вид сверху"},
      {image: "/images/webp/prive-gallery2.webp", title: "Одиночный ВЫКЛ, вид снизу"},
      {image: "/images/webp/prive-gallery3.webp", title: "Одиночный ВЫКЛ, вид спереди"},
      {image: "/images/webp/prive-gallery4.webp", title: "Одиночный ВЫКЛ, вид снизу вблизи"},
      {image: "/images/webp/prive-gallery5.webp", title: "Одиночный ВЫКЛ, вид под углом"},
      {image: "/images/webp/prive-vibe.webp", title: "UFO Prive в интерьере"}
    ],
    description: "Очень часто, простые формы несут в себе более сложные идеи, заложенные в их создание и светильник UFO Prive(Прайв) является этим ярким примером. 100% премиальность в простых и лаконичных формах, прецизионное качество обработки массива латуни.",
    paragraph1: "Тончайший подвес фокусирует внимание на безупречных деталях UFO Prive, а свободная геометрия провода добавляет логичной и управляемой сложности в общую композицию.",
    paragraph2: "Материалы: бельгийское стекло, латунь."
  },
  {
    slug: "ufo-glass-wall",
    name: "СТЕКЛО(СТЕНА)",
    "ru-name": "UFO Glass Wall",
    typeSlug: "wall",
    price: 10900,
    sizeOptions: [
      { label: "S", price: 7900 },
      { label: "M", price: 10900, isDefault: true },
      { label: "L", price: 13900 }
    ],
    image: "/images/webp/glass_wall-catalog.webp",
    gallery: [
      { image: "/images/webp/glass_wall-gallery2.webp", title: "UFO Glass в интерьере"},
      { image: "/images/webp/glass_wall-catalog.webp", title: "UFO Glass Wall" }
    ],
    description: "UFO Glass Wall(Стекло) (премиальное матированное стекло) - представляет из себя настенную версию светильника UFO Glass(Стекло)",
    paragraph1: "Может быть использован в сателлитном использовании с подвесной версией для формирования композитного восприятия в освещении интерьера.",
    paragraph2: "Материалы: бельгийское стекло, латунь, алюминий."
  },
  {
    slug: "ufo-pandora",
    name: "ПАНДОРА",
    "ru-name": "UFO Pandora",
    typeSlug: "wall",
    price: 14900,
    sizeOptions: [
      { label: "S", price: 10900 },
      { label: "M", price: 14900, isDefault: true },
      { label: "L", price: 19900 }
    ],
    image: "/images/webp/pandora-catalog-cube.webp",
    gallery: [
      { image: "/images/webp/pandora-gallery2.webp", title: "Одиночный ВЫКЛ, вид спереди"},
      { image: "/images/webp/pandora-gallery1.webp", title: "Одиночный ВКЛ, вид спереди"},
      { image: "/images/webp/pandora-gallery_texture.webp", title: "текстура UFO Pandora"},
      { image: "/images/webp/pandora-gallery3.webp", title: "UFO Pandora в итерьере 2"},
      { image: "/images/webp/pandora-gallery4.webp", title: "UFO Pandora в итерьере 3"},
      { image: "/images/webp/pandora-gallery5.webp", title: "UFO Pandora в итерьере 4"},
    ],
    description: "UFO Pandora(Пандора) – представьте себе поверхность неизведанной вам планеты, по которой текут реки, раскинуты океаны и песчаные дюны – невероятный космос прямо на ваших стенах.",
    paragraph1: "Нет двух абсолютно одинаковых листов каменного шпона, поэтому, как и модель Terra – каждый светильник — это абсолютный эксклюзив. Создавайте световые композиции тремя доступными размерами, разбивая все законы симметрии.",
    paragraph2: "Материалы: натуральный каменный шпон, латунь, алюминий."
  },
  {
    slug: "ufo-myst-wall",
    name: "ТУМАН(СТЕНА)",
    "ru-name": "UFO Myst Wall",
    typeSlug: "wall",
    price: 10900,
    sizeOptions: [
      { label: "S", price: 7900 },
      { label: "M", price: 10900, isDefault: true },
      { label: "L", price: 13900 }
    ],
    image: "/images/webp/myst_wall-catalog.webp",
    gallery: [
      { image: "/images/webp/myst_wall-catalog.webp", title: "UFO Myst Wall"},
      { image: "/images/webp/myst_wall-gallery1.webp", title: "UFO Myst Wall в интерьере" }
    ],
    description: "UFO Myst Wall(Туман) (премиальное матированное стекло дымчатого оттенка) - за счет дымчатого стекла наиболее подходит в качестве сдержанного атмосферного света и идеальны для формирования световых композиций за счет применения разных размеров.",
    paragraph1: "Идеальное решение для мастер-спален, прихожих, идеальное решение в качестве проходного ночного света и пр.",
    paragraph2: "Материалы: бельгийское стекло, латунь, алюминий."
  },
  {
    slug: "ufo-antique",
    name: "АНТИЧНОСТЬ",
    "ru-name": "UFO Antique",
    typeSlug: "wall",
    price: 12900,
    sizeOptions: [
      { label: "S", price: 9900 },
      { label: "M", price: 12900, isDefault: true },
      { label: "L", price: 15900 }
    ],
    image: "/images/webp/antique-catalog.webp",
    gallery: [
      { image: "/images/webp/antique-gallery2.webp", title: "ВЫКЛ, крупным планом спереди 1"},
      { image: "/images/webp/antique-gallery3.webp", title: "ВЫКЛ, крупным планом спереди 2"},
      { image: "/images/webp/antique-gallery1.webp", title: "UFO Antique в интерьере 1"},
      { image: "/images/webp/antique-gallery4.webp", title: "UFO Antique в интерьере 2"}
    ],
    description: "UFO Antique(Античность) - матированное стекло в сочетании с центральным диском из итальянского травертина пористой текстуры и латунью.",
    paragraph1: "Формируют изысканный стиль, твердо декларируя, что премиальный стиль — это не всегда сложные формы и молча подчеркивают изысканный стиль своего владельца.",
    paragraph2: "Материалы: бельгийское стекло, латунь, турецкий травертин."
  },
  {
    slug: "ufo-terra",
    name: "ЗЕМЛЯ",
    "ru-name": "UFO Terra",
    typeSlug: "wall",
    price: 14900,
    sizeOptions: [
      { label: "S", price: 10900 },
      { label: "M", price: 14900, isDefault: true },
      { label: "L", price: 19900 }
    ],
    image: "/images/webp/terra-catalog.webp",
    gallery: [
      { image: "/images/webp/terra-gallery1.webp", title: "L ВЫКЛ, вид спереди"},
      { image: "/images/webp/terra-gallery3.webp", title: "S ВЫКЛ, вид спереди"},
      { image: "/images/webp/terra-gallery4.webp", title: "S ВКЛ, вид спереди"},
      { image: "/images/webp/terra-gallery5.webp", title: "UFO Terra в интерьере"}
    ],
    description: "UFO Terra(Земля) – невероятная магия натурального каменного шпона с выраженной сланцевой текстурой, которая очень красиво подчеркивается теплым растекающимся по камню светом.",
    paragraph1: "Центральный диск из массива латуни подчеркивает премиальный уровень светильника UFO Terra(Земля) и еще больше добавляет теплоты в общую композицию.",
    paragraph2: "Материалы: натуральный каменный шпон, латунь, алюминий."
  },
  {
    slug: "ufo-hugo",
    name: "ХЬЮГО",
    "ru-name": "UFO Hugo",
    typeSlug: "wall",
    price: 13500,
    sizeOptions: [{ label: "XS", price: 13500, isDefault: true }],
    image: "/images/webp/hugo-catalog2.webp",
    gallery: [
      { image: "/images/webp/hugo-gallery1.webp", title: "UFO Hugo в интерьере 1"},
      { image: "/images/webp/hugo-gallery2.webp", title: "UFO Hugo в интерьере 2"},
      { image: "/images/webp/hugo-gallery4.webp", title: "ВКЛ, вид спереди"},
      { image: "/images/webp/hugo-gallery3.webp", title: "UFO Hugo в интерьере 3"}
    ],
    description: "Серия UFO Hugo(Хьюго) - оптимальное решение, как для частных интерьеров, так и для канала HoReCa, для которого он проектировался.",
    paragraph1: "Сочетание премиального дымчатого стекла и массива бронзы дарит невероятно теплую магию уюта и комфорта, подчеркивая при этом изысканность и премиальность окружающего интерьера.",
    paragraph2: "Материалы: премиальное дымчатое стекло, массив бронзы."
  },
  {
    slug: "azure",
    name: "AZURE",
    "ru-name": "AZURE",
    typeSlug: "table",
    price: 7900,
    optionLabel: "Стиль",
    styleOptions: getAzureStyleOptions("azure"),
    image: "/images/AZURE/azure/main-azure.webp",
    gallery: [
      { image: "/images/AZURE/azure/azure-gallery0.webp", title: "Настольный светильник AZURE" },
      { image: "/images/AZURE/azure/azure-gallery1.webp", title: "AZURE Crystal с прозрачным плафоном" },
      { image: "/images/AZURE/azure/azure-gallery2.webp", title: "Коллекция настольных светильников AZURE" },
      { image: "/images/AZURE/azure/azure-gallery3.webp", title: "Исполнения коллекции AZURE" },
      { image: "/images/AZURE/azure/azure-gallery4.webp", title: "Светильник коллекции AZURE" },
      { image: "/images/AZURE/azure/azure-gallery5.webp", title: "Светильник коллекции AZURE" }
    ],
    description: "AZURE — настольный светильник с основанием из кремового травертина, деталями из бронзы и лаконичным плафоном. Мягкий свет создаёт уютную атмосферу для чтения и спокойного отдыха.",
    paragraph1: "AZURE сочетает матовый белый плафон, детали из бронзы и основание из натурального травертина кремового цвета.",
    paragraph2: "Материалы: натуральный травертин, массив бронзы."
  },
  {
    slug: "azure-linear",
    name: "AZURE LINEAR",
    "ru-name": "AZURE Linear",
    typeSlug: "table",
    price: 8900,
    optionLabel: "Стиль",
    styleOptions: getAzureStyleOptions("azure-linear"),
    image: "/images/AZURE/linear/main-linear.webp",
    gallery: [
      { image: "/images/AZURE/linear/linear-gallery1.webp", title: "Исполнения коллекции AZURE" },
      { image: "/images/AZURE/linear/linear-gallery2.webp", title: "Коллекция настольных светильников AZURE" },
      { image: "/images/AZURE/linear/linear-gallery3.webp", title: "Светильник коллекции AZURE" },
      { image: "/images/AZURE/linear/linear-gallery4.webp", title: "Светильник коллекции AZURE" },
      { image: "/images/AZURE/linear/linear-gallery5.webp", title: "Коллекция настольных светильников AZURE" }
    ],
    description: "AZURE Linear — настольный светильник с матовым плафоном, бронзовыми деталями и выразительными травертиновыми нитями.",
    paragraph1: "Линейная фактура натурального камня подчёркивает вертикальную форму плафона и делает светильник выразительным интерьерным акцентом.",
    paragraph2: "Материалы: нити травертина, массив бронзы, матовый плафон."
  },
  {
    slug: "azure-crystal",
    name: "AZURE CRYSTAL",
    "ru-name": "AZURE Crystal",
    typeSlug: "table",
    price: 9900,
    optionLabel: "Стиль",
    styleOptions: getAzureStyleOptions("azure-crystal"),
    image: "/images/AZURE/crystal/main-crystal.webp",
    gallery: [
      { image: "/images/AZURE/crystal/crystal-gallery1.webp", title: "Исполнения коллекции AZURE" },
      { image: "/images/AZURE/crystal/crystal-gallery2.webp", title: "Коллекция настольных светильников AZURE" },
      { image: "/images/AZURE/crystal/crystal-gallery3.webp", title: "Светильник коллекции AZURE" },
      { image: "/images/AZURE/crystal/crystal-gallery4.webp", title: "Светильник коллекции AZURE" },
      { image: "/images/AZURE/crystal/crystal-gallery5.webp", title: "Коллекция настольных светильников AZURE" },
      { image: "/images/AZURE/crystal/crystal-gallery6.webp", title: "Светильник коллекции AZURE" },
      { image: "/images/AZURE/crystal/crystal-gallery7.webp", title: "Светильник коллекции AZURE" }
    ],
    description: "AZURE Crystal — настольный светильник с прозрачным рифлёным плафоном и двунаправленным свечением.",
    paragraph1: "Прозрачный плафон раскрывает фактуру стекла и создаёт выразительную игру света, сохраняя характерные для коллекции бронзовые детали и основание из травертина.",
    paragraph2: "Материалы: прозрачное стекло, натуральный травертин, массив бронзы."
  },
  {
    slug: "azure-dune",
    name: "AZURE DUNE",
    "ru-name": "AZURE Dune",
    typeSlug: "table",
    price: 8900,
    optionLabel: "Стиль",
    styleOptions: getAzureStyleOptions("azure-dune"),
    image: "/images/AZURE/dune/main-dune.webp",
    gallery: [
      { image: "/images/AZURE/dune/main-dune.webp", title: "ВЫКЛ, вид спереди" },
      { image: "/images/AZURE/dune/dune-gallery1.webp", title: "ВЫКЛ, вид сверху" },
      { image: "/images/AZURE/dune/dune-gallery2.webp", title: "ВКЛ, основание и нити крупным планом" },
      { image: "/images/AZURE/dune/dune-gallery3.webp", title: "ВКЛ, вид сверху" },
      { image: "/images/AZURE/dune/dune-gallery4.webp", title: "ВКЛ, вид спереди" },
      { image: "/images/AZURE/dune/dune-gallery5.webp", title: "AZURE Dune в интерьере" }
    ],
    description: "AZURE Dune — еще одна жемчужина в коллекции AZURE. Аккуратное сегментирование плафона за счет ручной укладки 33-х тонких бежевых нитей придает светильнику дополнительного стиля и грации.",
    paragraph1: "Сенсорная регулировка яркости позволит установить тот уровень температуры свечения, который максимально близко подходит к вашему настроению.",
    paragraph2: "Материалы: натуральный травертин, массив бронзы, плафон с ручной укладкой нитей."
  },
  {
    slug: "dea",
    name: "ДЕА",
    "ru-name": "Dea",
    typeSlug: "floor",
    price: 49900,
    sizeOptions: [{ label: "XL", price: 49900, isDefault: true }],
    image: "/images/webp/dea_ON-catalog.webp",
    gallery: [
      { image: "/images/webp/dea-gallery1.webp", title: "ВКЛ, вид спереди"},
      { image: "/images/webp/dea-gallery4.webp", title: "Подставка вблизи"},
      { image: "/images/webp/dea-gallery2.webp", title: "ВКЛ, в интерьере 1"},
      { image: "/images/webp/dea-gallery3.webp", title: "ВКЛ, в интерьере 2"}
    ],
    description: "Что вы видите, глядя на этот торшер? Какие образы рождаются в ваших ассоциациях? Мы видим идеальное Создание, материализованное из мира, где правит гармония линий и идеальных пропорций.",
    paragraph1: "Комбинация точно выверенного баланса, равновесия и изгиба от естественного сопротивления материалов, придает торшеру Dea(Деа) неповторимо стильные формы, делая его однозначным High-Endoм на рынке дизайнерских торшеров.",
    paragraph2: "Материалы: металл, латунь, алюминий."
  }
];

const buildTypeHref = (typeSlug) =>
  typeSlug === "all" ? "/catalog" : `/catalog/type/${typeSlug}`;

const formatPrice = (priceValue) =>
  `${new Intl.NumberFormat("ru-RU").format(priceValue)} ₽`;

const getProductImage = (productItem) => productItem.image || "/images/hanging.jpg";

const PRODUCT_TYPE_LABELS = {
  hanging: "подвесной светильник",
  wall: "настенный светильник",
  floor: "торшер",
  table: "настольная лампа"
};

const getProductFacts = (productItem) => {
  const productOptions = getProductOptions(productItem);
  const materialLabel = (productItem.paragraph2 || "")
    .replace(/^Материалы:\s*/i, "")
    .replace(/[.]$/, "");
  const productTypeLabel = PRODUCT_TYPE_LABELS[productItem.typeSlug] || "дизайнерский светильник";
  const displayName = productItem["ru-name"] || productItem.name;
  const hasMultipleSizes = Array.isArray(productItem.sizeOptions) && productItem.sizeOptions.length > 1;

  return {
    displayName,
    productTypeLabel,
    materialLabel,
    optionLabel: productItem.optionLabel || "Размеры",
    optionLabels: productOptions.map((optionItem) => optionItem.label),
    optionSummary: productOptions
      .map((optionItem) => {
        const dimension = SIZE_DIMENSIONS[optionItem.label];
        return dimension ? `${optionItem.label} - ${dimension} мм` : optionItem.label;
      })
      .join(", "),
    hasMultipleSizes,
    catalogPrice: hasMultipleSizes
      ? Math.min(...productItem.sizeOptions.map((optionItem) => optionItem.price))
      : productItem.price,
    cardDescription: productItem.description,
    productionText: "Изделие изготавливается вручную в мастерской GÉOMETRIA."
  };
};

// Нормализует запись галереи из модели:
// - строка: "/images/file.jpg"
// - объект: { image: "/images/file.jpg", title: "Подпись" }
const normalizeGalleryEntry = (entry, fallbackTitle) => {
  if (typeof entry === "string") {
    return {
      image: entry,
      title: fallbackTitle
    };
  }

  if (!entry || typeof entry !== "object" || !entry.image) {
    return null;
  }

  return {
    image: entry.image,
    title: entry.title || fallbackTitle
  };
};

const getProductGallery = (productItem, similarItems) => {
  const configuredGallery = Array.isArray(productItem.gallery) ? productItem.gallery : [];
  const normalizedGallery = configuredGallery
    .map((galleryEntry) => normalizeGalleryEntry(galleryEntry, productItem.name))
    .filter(Boolean);

  if (normalizedGallery.length > 0) {
    return normalizedGallery;
  }

  const galleryFallbackItems = [productItem, ...similarItems].slice(0, 3);

  return galleryFallbackItems.map((item) => ({
    image: getProductImage(item),
    title: item.name
  }));
};

const getProductOptions = (productItem) => {
  const configuredOptions = Array.isArray(productItem.styleOptions)
    ? productItem.styleOptions
    : Array.isArray(productItem.sizeOptions)
      ? productItem.sizeOptions
      : [];

  const normalizedOptions = configuredOptions
    .filter(
      (optionItem) =>
        optionItem &&
        typeof optionItem.label === "string" &&
        optionItem.label.trim() &&
        Number.isFinite(optionItem.price) &&
        optionItem.price > 0
    )
    .map((optionItem) => ({
      label: optionItem.label.trim(),
      price: optionItem.price,
      href: typeof optionItem.href === "string" ? optionItem.href : "",
      isDefault: Boolean(optionItem.isDefault)
    }));

  if (normalizedOptions.length > 0) {
    return normalizedOptions;
  }

  return [
    {
      label: "M",
      price: productItem.price,
      isDefault: true
    }
  ];
};

const normalizePriceSlug = (priceSlug) =>
  PRICE_RANGES.some((range) => range.slug === priceSlug) ? priceSlug : "any";

const buildTypeAndPriceHref = (typeSlug, priceSlug) => {
  const baseHref = buildTypeHref(typeSlug);
  return priceSlug === "any" ? baseHref : `${baseHref}?price=${priceSlug}`;
};

const getCatalogTypesWithState = (selectedTypeSlug, selectedPriceSlug) =>
  CATALOG_TYPES.map((typeItem) => ({
    ...typeItem,
    href: buildTypeAndPriceHref(typeItem.slug, selectedPriceSlug),
    isActive: typeItem.slug === selectedTypeSlug
  }));

const getPriceRangesWithState = (selectedTypeSlug, selectedPriceSlug) =>
  PRICE_RANGES.map((rangeItem) => ({
    ...rangeItem,
    href: buildTypeAndPriceHref(selectedTypeSlug, rangeItem.slug),
    isActive: rangeItem.slug === selectedPriceSlug
  }));

const isCatalogType = (typeSlug) =>
  CATALOG_TYPES.some((typeItem) => typeItem.slug === typeSlug && typeSlug !== "all");

const isProductInRange = (productItem, rangeItem) =>
  productItem.price >= rangeItem.min && productItem.price <= rangeItem.max;

const getProductCardModel = (productItem) => ({
  ...productItem,
  ...getProductFacts(productItem),
  href: `/catalog/product/${productItem.slug}`
});

const getCatalogPageData = (selectedTypeSlug = "all", selectedPriceSlug = "any") => {
  const selectedType = CATALOG_TYPES.find((typeItem) => typeItem.slug === selectedTypeSlug);

  if (!selectedType) {
    return null;
  }

  const normalizedPriceSlug = normalizePriceSlug(selectedPriceSlug);
  const selectedPriceRange = PRICE_RANGES.find(
    (rangeItem) => rangeItem.slug === normalizedPriceSlug
  );

  const typedProducts =
    selectedTypeSlug === "all"
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((productItem) => productItem.typeSlug === selectedTypeSlug);

  const filteredProducts =
    normalizedPriceSlug === "any"
      ? typedProducts
      : typedProducts.filter((productItem) => isProductInRange(productItem, selectedPriceRange));

  return {
    pageTitle: `ГÉОМЕТРИЯ | ${selectedType.label}`,
    headerLogo: "/images/logo-ru.png",
    footerBrandName: "ГÉОМЕТРИЯ",
    // footerNote:
    //   "[Юридическая заглушка] ООО «Название компании». ИНН/ОГРН и документы добавляются на этапе запуска.",
    hero: {
      eyebrow: "КОЛЛЕКЦИЯ",
      // Текст под "КОЛЛЕКЦИЯ" всегда равен текущему выбранному типу фильтра.
      title: selectedType.label,
      image: "/images/header-background.png"
    },
    filterLabel: selectedType.label,
    selectedPriceLabel: selectedPriceRange.label,
    selectedPriceSlug: normalizedPriceSlug,
    catalogTypes: getCatalogTypesWithState(selectedTypeSlug, normalizedPriceSlug),
    priceRanges: getPriceRangesWithState(selectedTypeSlug, normalizedPriceSlug),
    products: filteredProducts.map(getProductCardModel)
  };
};

const getCatalogProductData = (productSlug) => {
  const productItem = CATALOG_PRODUCTS.find((item) => item.slug === productSlug);

  if (!productItem) {
    return null;
  }

  const productImage = getProductImage(productItem);
  const similarItems = CATALOG_PRODUCTS.filter(
    (item) => item.typeSlug === productItem.typeSlug && item.slug !== productItem.slug
  ).slice(0, 3);

  const galleryItems = getProductGallery(productItem, similarItems);
  const configuredOptions = getProductOptions(productItem);
  const defaultOption =
    configuredOptions.find((optionItem) => optionItem.isDefault) ||
    configuredOptions[0];
  const activeSizeLabel = defaultOption.label;
  const activeSizePrice = defaultOption.price;

  const productOptions = configuredOptions.map((optionItem) => ({
    label: optionItem.label,
    price: optionItem.price,
    formattedPrice: formatPrice(optionItem.price),
    href: optionItem.href,
    isActive: optionItem.href
      ? optionItem.href === `/catalog/product/${productItem.slug}`
      : optionItem.label === activeSizeLabel
  }));

  return {
    pageTitle: `ГÉОМЕТРИЯ | ${productItem.name}`,
    headerLogo: "/images/logo-ru.png",
    footerBrandName: "ГÉОМЕТРИЯ",
    // footerNote:
    //   "[Юридическая заглушка] ООО «Название компании». ИНН/ОГРН и документы добавляются на этапе запуска.",
    tabs: [
      { id: "about-product", label: "ОБ ИЗДЕЛИИ" },
      { id: "product-price", label: "СТОИМОСТЬ" },
      { id: "product-gallery", label: "ФОТОГРАФИИ" },
      { id: "similar-models", label: "ПОХОЖИЕ МОДЕЛИ" }
    ],
    product: {
      ...productItem,
      ...getProductFacts(productItem),
      yearLabel: "2026",
      heroBackdropImage: "/images/header-background.png",
      image: productImage,
      stickyImage: productImage
    },
    productAbout: {
      lead: productItem.description,
      paragraphs: [
        productItem.paragraph1
      ].filter(Boolean)
    },
    productPrice: {
      previewPriceLabel: "ИТОГОВАЯ СТОИМОСТЬ",
      previewPriceValue: formatPrice(activeSizePrice),
      previewPriceRaw: activeSizePrice,
      configuratorTitle: "КОНФИГУРАТОР",
      configuratorDescription: productItem.optionLabel
        ? `Выберите исполнение коллекции ${productItem["ru-name"]}, чтобы увидеть его стоимость.`
        : "Выберите размер, чтобы узнать итоговую стоимость.",
      sizeLabel: productItem.optionLabel
        ? `ВЫБЕРИТЕ ${productItem.optionLabel.toUpperCase()}`
        : "ВЫБЕРИТЕ РАЗМЕР",
      optionLabel: productItem.optionLabel || "размер",
      options: productOptions,
      isStylePicker: Boolean(productItem.optionLabel),
      requestLabel: "ОСТАВИТЬ ЗАЯВКУ",
      modelLabel: "ИНСТРУКЦИЯ ПО МОНТАЖУ И ЭКСПЛУАТАЦИИ"
    },
    productGallery: galleryItems,
    similarProducts: similarItems.map((item) => ({
      name: item.name,
      description: item.description,
      image: getProductImage(item),
      href: `/catalog/product/${item.slug}`
    })),
    productContact: {
      title: "ОСТАЛИСЬ ВОПРОСЫ?",
      description:
        "Пожалуйста, направьте ваш запрос по форме, представленной ниже. Мы свяжемся с вами в ближайшее время.",
      nameLabel: "ИМЯ *",
      phoneLabel: "ТЕЛЕФОН *",
      messageLabel: "ОПИШИТЕ СВОЙ ВОПРОС *",
      submitLabel: "ОТПРАВИТЬ",
      policyText:
        "Нажимая кнопку «Отправить», вы соглашаетесь с <a href=\"/files/user-agreement.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">пользовательским соглашением</a>",
      image: productImage
    }
  };
};

module.exports = {
  getCatalogPageData,
  getCatalogProductData,
  isCatalogType
};
