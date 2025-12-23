// Данные фильмов
    const movies = [
        {
            id: 1,
            title: "Начало",
            poster: "fonds/nachalo.webp",
            description: "Кобб – талантливый вор, лучший из лучших в опасном искусстве извлечения: он крадет ценные секреты из глубин подсознания во время сна, когда человеческий разум наиболее уязвим. Редкие способности Кобба сделали его ценным игроком в привычном к предательству мире промышленного шпионажа, но они же превратили его в извечного беглеца и лишили всего, что он когда-либо любил. И вот у Кобба появляется шанс исправить ошибки. Его последнее дело может вернуть все назад, но для этого ему нужно совершить невозможное – инициацию. Вместо идеальной кражи Кобб и его команда спецов должны будут провернуть обратное. Теперь их задача – не украсть идею, а внедрить ее. Если у них получится, это и станет идеальным преступлением. Но никакое планирование или мастерство не могут подготовить команду к встрече с опасным противником, который, кажется, предугадывает каждый их ход. Врагом, увидеть которого мог бы лишь Кобб.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-118518096&id=456239334&hd=2"
            },
            genres: ["Фантастика", "Триллер", "Драма"],
            cast: [
                { name: "Леонардо Ди Каприо — Кобб", photo: "https://avatars.mds.yandex.net/get-entity_search/10702890/1219714372/SUx182" },
                { name: "Джозеф Гордон-Левитт — Артур", photo:"https://avatars.mds.yandex.net/get-entity_search/2079849/1202989694/SUx182_2x"} ,
                { name: "Эллен Пейдж (Эллиот Пейдж) — Ариадна", photo:"https://avatars.mds.yandex.net/get-entity_search/1989973/1219249220/SUx182"},
                { name: "Том Харди — Эймс", photo: "https://avatars.mds.yandex.net/get-entity_search/5126074/1219658198/SUx182_2x" },
                { name: "Кен Ватанабэ — Саито", photo: "https://avatars.mds.yandex.net/i?id=b29db0c55e37739048d17a6cefc6fa05bcae32bf-7716570-images-thumbs&n=13" }
            ]
        },
        {
            id: 2,
            title: "Офис",
            poster: "fonds/ofis.webp",
            description: "Сериал о трудовых буднях небольшого регионального офиса крупной компании, обитатели которого целыми днями должны терпеть закидоны своего непутевого босса.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-24984199&id=456240749&hd=2"
            },
            genres: ["Комедия", "Ситком"],
            cast: [
                { name: "Стив Карелл — Майкл Скотт", photo: "https://avatars.mds.yandex.net/get-entity_search/901699/1219801762/SUx182_2x" },
                { name: "Рейн Уилсон — Дуайт Шрут", photo:"https://avatars.mds.yandex.net/get-entity_search/5098099/1222875683/SUx182"} ,
                { name: "Джон Красински — Джим Хэлперт", photo:"https://avatars.mds.yandex.net/get-entity_search/4789399/851650899/SUx182_2x"},
                { name: "Дженна Фишер — Пэм Бисли", photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPAy8-Sz6DLLfWH9qwKW39ojSdDFAFA1ZSfVF2lZK1PSb3n189" },
                { name: "Минди Кейлинг — Келли Капур", photo: "https://wallpapers.com/images/hd/mindy-kaling-indian-american-actress-xiusk51euicdk1lg.jpg" }
            ]
        },
        {
            id: 3,
            title: "Сорвиголова",
            poster: "fonds/sorvi.webp",
            description: "В результате несчастного случая юный Мэтт Мердок теряет зрение, но зато все остальные его чувства усиливаются в десятки раз. Повзрослев, Мердок понимает, что хочет посвятить свою жизнь защите людей и борьбе с преступностью. Днем он — успешный адвокат, а ночью — мститель в маске по прозвищу Сорвиголова.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=161967959&id=456241999&hd=2"
            },
            genres: ["Экшен", "Фантастика", "Криминал", "Драма"],
            cast: [ 
                { name:"Чарли Кокс — Мэтт Мёрдок", photo:"https://avatars.mds.yandex.net/i?id=224299173bab3a819be740f04094a03029ff717b-4374572-images-thumbs&n=13" },
                { name: "Дебора Энн Уолл — Карен Пейдж", photo:"https://is1-ssl.mzstatic.com/image/thumb/F7n6nXwxqcvqHlw2LFPcjw/1200x675mf.jpg"},
                { name: "Элден Хенсон — Фогги Нельсон", photo:"https://avatars.mds.yandex.net/i?id=9049a450110fad113b89728634cf62d62cfc89cda742feea-5569949-images-thumbs&n=13"},
                { name: "Винсент Д’Онофрио — Кингпин", photo: "https://avatars.mds.yandex.net/get-entity_search/2057673/1219741292/SUx182_2x" },
                { name: "Джон Бернтал — Каратель", photo: "https://avatars.mds.yandex.net/get-entity_search/118114/1065572932/SUx182_2x" }
            ]
        },
        {
            id: 4,
            title: "Очень странные дела",
            poster: "fonds/osd.webp",
            description: "1980-е годы, тихий провинциальный американский городок. Благоприятное течение местной жизни нарушает загадочное исчезновение подростка по имени Уилл. Выяснить обстоятельства дела полны решимости родные мальчика и местный шериф, также события затрагивают лучшего друга Уилла – Майка. Он начинает собственное расследование. Майк уверен, что близок к разгадке, и теперь ему предстоит оказаться в эпицентре ожесточенной битвы потусторонних сил.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-100883738&id=456239028&hd=2"
            },
            genres: ["Экшен", "Фантастика", "Ужасы", "Детектив"],
            cast: [
                { name:"Милли Бобби Браун — Одиннадцать", photo:"https://avatars.mds.yandex.net/i?id=7cc15e30b6b63214907e9a380f8a37cee4255c3b-5295804-images-thumbs&n=13" },
                { name: "Финн Вулфхард — Майк", photo:"https://avatars.mds.yandex.net/get-entity_search/2338423/1191609466/SUx182_2x"},
                { name: "Гейтен Матараццо — Дастин", photo:"https://avatars.mds.yandex.net/i?id=f610ad45864e6387b7b46fd08207e3536dc4deeb-17020949-images-thumbs&n=13"},
                { name: "Кэлеб Маклафлин — Лукас", photo: "https://avatars.mds.yandex.net/get-entity_search/5098055/1219584173/S600xU_2x" },
                { name: "Вайнона Райдер — Джойс Байерс", photo: "https://58v76y8z87lo.hellomagazine.com/horizon/square/20064b2e1584-winona-ryder-was-rejected-by-hollywood-icon-she-was-in-love-with.jpg" }
            ]
        },
        {
            id: 5,
            title: "Однажды в Голливуде",
            poster: "fonds/golivud.webp",
            description: "1969 год, золотой век Голливуда уже закончился. Известный актёр Рик Далтон и его дублер Клифф Бут пытаются найти свое место в стремительно меняющемся мире киноиндустрии.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-36516005&id=456241487&hd=2"
            },
            genres: ["Комедия", "Драма"],
            cast: [
                { name:"Леонардо Ди Каприо — Рик Далтон", photo:"https://avatars.mds.yandex.net/get-entity_search/10702890/1219714372/SUx182" },
                { name: "Брэд Питт — Клифф Бут", photo:"https://avatars.mds.yandex.net/get-entity_search/4964907/1220003563/SUx182_2x"},
                { name: "Марго Робби — Шэрон Тейт", photo:"https://avatars.mds.yandex.net/get-entity_search/4740766/1218546587/S88x116Face_2x"},
                { name: "Эмиль Хирш — Джей Себринг", photo: "https://avatars.mds.yandex.net/get-entity_search/5508932/931001890/SUx182_2x" },
                { name: "Аль Пачино — Марвин Шварц", photo: "https://avatars.mds.yandex.net/i?id=6b1b9da9edae6f8a86486f117c7a1bb702e363c6-12421984-images-thumbs&n=13" }
            ]
        },
        {
            id: 6,
            title: "Назад в будущее",
            poster: "fonds/nazad.webp",
            description: "Подросток Марти с помощью машины времени, сооружённой его другом-профессором доком Брауном, попадает из 80-х в далекие 50-е. Там он встречается со своими будущими родителями, ещё подростками, и другом-профессором, совсем молодым.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-80518333&id=456239403&hd=2"
            },
            genres: ["Фантастика", "Комедия", "Приключения"],
            cast: [
                { name:"Майкл Дж. Фокс — Марти МакФлай", photo:"https://avatars.mds.yandex.net/i?id=4e65004a560abb15437a19bb6cf88c9398744951-16349001-images-thumbs&n=13" },
                { name: "Кристофер Ллойд — Док Браун", photo:"https://avatars.mds.yandex.net/i?id=df3f1f47527ed1f16fab7ff4669d63e3fd00d5900221f66e-5252083-images-thumbs&n=13"},
                { name: "Лиа Томпсон — Лорейн", photo:"https://avatars.mds.yandex.net/get-entity_search/1978677/1219896672/SUx182"},
                { name: "Криспин Гловер — Джордж МакФлай", photo: "https://avatars.mds.yandex.net/get-entity_search/4740766/1220683321/SUx182_2x" },
                { name: "Том Уилсон — Бифф Таннен", photo: "https://avatars.mds.yandex.net/i?id=9aec615a5064c88e94ad315d68b2232b_l-3833406-images-thumbs&n=13&n=13&w=230&h=230" }
            ]
        },
        {
            id: 7,
            title: "Во все тяжкие",
            poster: "fonds/vovse.webp",
            description: "Школьный учитель химии Уолтер Уайт узнаёт, что болен раком лёгких. Учитывая сложное финансовое состояние дел семьи, а также перспективы, Уолтер решает заняться изготовлением метамфетамина. Для этого он привлекает своего бывшего ученика Джесси Пинкмана, когда-то исключённого из школы при активном содействии Уайта. Пинкман сам занимался варкой мета, но накануне, в ходе рейда УБН, он лишился подельника и лаборатории.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-141730536&id=456239080&hd=2"
            },
            genres: ["Криминал", "Драма", "Триллер"],
            cast: [
                { name:"Брайан Крэнстон — Уолтер Уайт", photo:"https://avatars.mds.yandex.net/get-entity_search/4741242/1220637666/SUx182_2x" },
                { name: "Аарон Пол — Джесси Пинкман", photo:"https://avatars.mds.yandex.net/get-entity_search/2331707/1195107934/SUx182_2x"},
                { name: "Анна Ганн — Скайлер Уайт", photo:"https://avatars.mds.yandex.net/get-entity_search/114969/1057851920/SUx182_2x"},
                { name: "Дин Норрис — Хэнк Шрейдер", photo: "https://avatars.mds.yandex.net/i?id=75ad3bb2d7ad3111335ce0a454896ef1a1f20596-6948195-images-thumbs&n=13" },
                { name: "Джонатан Бэнкс — Майк Эрмантраут", photo: "https://avatars.mds.yandex.net/i?id=8dbe925916ae58490f72201a214f88247c0b6b4e-4502683-images-thumbs&n=13" }
            ]
        },
        {
            id: 8,
            title: "Шоу Трумана",
            poster: "fonds/shou.webp",
            description: "Представьте себе, что вы вдруг начинаете понимать, что все вокруг вас — декорации, а люди — актеры, притворяющиеся теми, кем они вам кажутся. Весь ваш мир оказывается большим телесериалом, где вы исполняете главную роль, даже не подозревая об этом. Вся ваша жизнь — результат работы автора телешоу, которое вот уже тридцать лет смотрит вся планета, начиная с момента вашего рождения.В такой ситуации оказался Труман, главный герой картины. Будет ли он продолжать жить в безопасном мире, где, как он теперь знает, у него практически нет свободы выбора, или все-таки выйдет из «игры» и станет сам хозяином своей судьбы, в которой его ждет не запланированная сценарием девушка?",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-106842449&id=456240270&hd=2"
            },
            genres: ["Драма", "Комедия"],
            cast: [
                { name:"Джим Керри — Труман Бёрбанк", photo:"https://avatars.mds.yandex.net/i?id=35792fede483d7f5c15a7c140b63f7fcdf7648cf-11953055-images-thumbs&n=13" },
                { name: "Лора Линни — Мерил", photo:"https://images.iptv.rt.ru/images/cpt90j3ir4sqiatbdok0.jpg"},
                { name: "Ной Эммерих — Марлон", photo:"https://avatars.mds.yandex.net/i?id=1bc3f453ee85708ab4535a9d92b1c3b62448f796-9865886-images-thumbs&n=13"},
                { name: "Эд Харрис — Кристоф", photo: "https://avatars.mds.yandex.net/i?id=2735f7a443b6b89945225a1a917a9e3005ee8b65-6974903-images-thumbs&n=13" },
                { name: "Холланд Тейлор — Анджела", photo: "https://avatars.mds.yandex.net/i?id=3b1fb54d3f0dd2b9e23ffcc4a86937a5a7086017-4033208-images-thumbs&n=13" }
            ]
        },
        {
            id: 9,
            title: "Один дома",
            poster: "fonds/odin.webp",
            description: "Американское семейство отправляется из Чикаго в Европу, но в спешке сборов бестолковые родители забывают дома... одного из своих детей. Юное создание, однако, не теряется и демонстрирует чудеса изобретательности. И когда в дом залезают грабители, им приходится не раз пожалеть о встрече с милым крошкой.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-45052261&id=456239631&hd=2"
            },
            genres: ["Комедия", "Семейный", "Приключения"],
            cast: [
                { name: "Маколей Калкин — Кевин МакКалистер", photo:"https://avatars.mds.yandex.net/get-entity_search/5542822/1219660875/SUx182_2x"},
                { name: "Джо Пеши — Гарри", photo:"https://avatars.mds.yandex.net/get-entity_search/1734588/1220184540/SUx182_2x"},
                { name: "Дэниел Стерн — Марв", photo: "https://avatars.mds.yandex.net/i?id=f4fbb1561c83bcdbd7b8843d0b4c1569_sr-5647863-images-thumbs&n=13" },
                { name: "Кэтрин О’Хара — Кейт МакКалистер", photo: "https://avatars.mds.yandex.net/i?id=640bbd40a31cc40670f7855a89eec2eecea8917b-8230897-images-thumbs&n=13" },
                { name: "Джон Хёрд — Питер МакКалистер", photo: "https://avatars.mds.yandex.net/i?id=ce882190418fb7416e952a516d5dae4de42f5538-16118181-images-thumbs&n=13" }
            ]
        },  
        {
            id: 10,
            title: "Уэнсдей",
            poster: "fonds/ueu.webp",
            description: "Уэнздей, дочь Гомеса и Мортиши Аддамс, учится в академии Nevermore. Ей предстоит освоить экстрасенсорные способности, чтобы остановить местного серийного убийцу и раскрыть тайну родителей.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-36017401&id=456240528&hd=2"
            },
            genres: ["Фэнтези", "Детектив", "Комедия", "Драма"],
            cast: [
                { name: "Дженна Ортега — Уэнсдэй Аддамс", photo: "https://avatars.mds.yandex.net/i?id=5a95a413d98da0083f702c64dcf672b17987233b-4274999-images-thumbs&n=13" },
                { name: "Эмма Майерс — Инид Синклер", photo: "https://avatars.mds.yandex.net/i?id=f735932f8abce7bd06c32259a9995272e190117f-17508860-images-thumbs&n=13" },
                { name: "Хантер Дуэн — Тайлер Гэлпин", photo:"https://avatars.mds.yandex.net/i?id=9259741a5c8bdc76cba6b97a2a3ed958e60cbcad-5906571-images-thumbs&n=13"},
                { name: "Перси Хайнс Уайт — Ксавьер Торп", photo: "https://avatars.mds.yandex.net/get-entity_search/1020180/953059881/SUx182_2x" },
                { name: "Гвендолин Кристи — Ларисса Уимз", photo: "https://avatars.mds.yandex.net/i?id=b31340980796fe04cb027b876f434c77aeec25ec-5568023-images-thumbs&n=13" }
            ]
        },
        {
            id: 11,
            title: "The Fallout",
            poster: "fonds/fall.webp",
            description: "Старшеклассница Вада идет в туалет посреди урока, когда в школе начинается стрельба. Девушка прячется в кабинке со своими одноклассниками. Хотя Вада и не пострадала физически, у нее развивается ПТСР, и теперь ей надо учиться жить дальше.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-145958185&id=456243409&hd=2"
            },
            genres: ["Драма", "Подростковый"],
            cast: [
                { name: "Дженна Ортега — Вада", photo: "https://avatars.mds.yandex.net/i?id=5a95a413d98da0083f702c64dcf672b17987233b-4274999-images-thumbs&n=13" },
                { name: "Мэдди Зиглер — Миа", photo: "https://avatars.mds.yandex.net/i?id=d32b0685307c771b637995d632c9a1c88162c30c-16346982-images-thumbs&n=13" },
                { name: "Найлс Фитч — Куентин", photo:"https://avatars.mds.yandex.net/i?id=3a8a9c22d651380ee4d6c4090409586f93c4c6dc-16559529-images-thumbs&n=13"},
                { name: "Шейлин Вудли — Анна (психолог)", photo: "https://avatars.mds.yandex.net/i?id=b8a3124d6d12330f87bfae26db1f4bc8271a0f45-4426074-images-thumbs&n=13" },
                { name: "Джули Боуэн — Мать Вады", photo:"https://avatars.mds.yandex.net/get-entity_search/5513020/1212543185/SUx182_2x"},
            ]
        },
        {
            id: 12,
            title: "Я видел дьявола",
            poster: "fonds/ya.webp",
            description: "Преступник жестоко расправился с дочерью бывшего высокопоставленного полицейского. Девушка была невестой специального агента Ким Су-хёна, и он не может оставить произошедшее без ответа. Су-хён начинает проверять всех подозрительных лиц из соответствующих списков, быстро находит нужного, но не торопится передавать его полиции. У спецагента свой собственный план возмездия.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-143900753&id=456239048&hd=2"
            },
            genres: ["Триллер", "Криминал", "Ужасы"],
            cast: [
                { name: "Ли Бён-хон — Ким Су Хен", photo: "https://www.kino-teatr.ru/acter/foto/asia/74216.jpg" },
                { name: "Чхве Мин Сик — Кен Чхул", photo: "https://www.kino-teatr.ru/acter/foto/asia/52664.jpg" },
                { name: "Сон Ён Сун — мать Гейонг-чхоль", photo: "https://www.kino-teatr.ru/acter/foto/asia/576101.jpg" },
                { name: "Ом Тхэ Гу — детектив", photo: "https://www.kino-teatr.ru/acter/foto/asia/614032.jpg" },
                { name: "О Сан-ха — Джу-ён", photo: "https://images-s.kinorium.com/persona/150/2375936.jpg?20201106090036" }
            ]
        },
        {
            id: 13,
            title: "Алиса в Пограничье",
            poster: "fonds/alisa.webp",
            description: "Молодой безработный игроман Рёхэй Арису в очередной раз поссорился с отцом и старшим братом и ушёл из дома. Он встречается с двумя закадычными друзьями — один прогуливает работу, а другого уволили — в районе Сибуя, где ребята видят в небе странный салют, а после троицу накрывает новая реальность. Друзья оказываются в пустынной версии Токио и выясняют, что теперь им предстоит участвовать в жестоких играх на выживание, после успешного прохождения которых им будут выдаваться визы на несколько дней. Проигравших ждёт смерть, вышедших из игры ждёт смерть, и тех, кто отказывается продлевать визы, тоже ждёт мгновенная смерть от небесного лазера.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-21257898&id=456246595&hd=2"
            },
            genres: ["Фантастика", "Триллер", "Экшен"],
            cast: [
                { name: "Кэнто Ямадзаки — Рёхэй Арису", photo: "https://avatars.mds.yandex.net/get-entity_search/510165/921803156/S122x162Face_2x" },
                { name: "Тао Цутия — Юдзуха Усаги", photo: "https://avatars.mds.yandex.net/get-entity_search/5504037/1211016334/S122x162Face_2x" },
                { name: "Нидзиро Мураками — Сюнтаро Чишия", photo: "https://avatars.mds.yandex.net/get-entity_search/2114485/1204718040/S122x162Face_2x" },
                { name: "Юки Моринага — Тёта Сэгава", photo: "https://avatars.mds.yandex.net/get-entity_search/2320096/1213099847/S122x162Face_2x" },
                { name: "Кэйта Матида — Дайкити Карубэ", photo: "https://avatars.mds.yandex.net/get-entity_search/2005770/1227240849/S122x162Face_2x" }
            ]
        },
        {
            id: 14,
            title: "Игра смерти",
            poster: "fonds/igrasm.webp",
            description: "Чхве И-джэ вырос в бедной семье и не получил в жизни хороший старт, поэтому, провалив собеседование в престижную фирму, семь лет был вынужден перебиваться подработками. Когда парень снова не проходит собеседование, то впадает в отчаяние и, оставив предсмертную записку, что не боится смерти, прыгает с крыши. Он думал, что на этом его мучения закончатся, но не тут-то было. И-джэ оказывается перед вратами ада, где его встречает сама смерть, и узнаёт, что теперь в качестве наказания будет умирать 12 раз в разных телах. А если он не хочет попасть в ад, то должен постараться выжить.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-81032294&id=456247103&hd=2"
            },
            genres: ["Триллер", "Фэнтези", "Драма"],
            cast: [
                { name: "Со Ин Гук — Чхве Иджэ", photo: "https://avatars.mds.yandex.net/get-entity_search/2310591/852792433/S122x162Face_2x" },
                { name: "Пак Со-дам — Образ смерти", photo: "https://avatars.mds.yandex.net/get-entity_search/1956054/1226977353/S122x162Face_2x" },
                { name: "Ким Джи-хун — Пак Тхэу", photo: "https://avatars.mds.yandex.net/get-entity_search/5395055/1223210264/S122x162Face_2x" },
                { name: "Ко Юнджон — Ли Джису", photo: "https://avatars.mds.yandex.net/get-entity_search/10920629/1190393310/S122x162Face_2x" },
                { name: "Ким Ми-гён — Ли Джэмо", photo: "https://avatars.mds.yandex.net/get-entity_search/2360676/1013199110/S122x162Face_2x" }
            ]
        },
        {
            id: 15,
            title: "Локи",
            poster: "fonds/loki.webp",
            description: "Локи попадает в таинственную организацию «Управление временными изменениями» после того, как он украл Тессеракт, и путешествует во времени, меняя историю.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-223664954&id=456239294&hd=2"
            },
            genres: ["Фантастика", "Фэнтези", "Приключения", "Экшен"],
            cast: [
                { name: "Том Хиддлстон — Локи", photo: "https://avatars.mds.yandex.net/get-entity_search/1671503/1227419107/S122x162Face_2x" },
                { name: "Гугу Эмбата-Ро — Равонна Ренслейер", photo: "https://avatars.mds.yandex.net/get-entity_search/10919903/1227726034/S122x162Face_2x" },
                { name: "Вунми Мосаку — Охотник B-15", photo: "https://avatars.mds.yandex.net/get-entity_search/2383021/1226984432/S122x162Face_2x" },
                { name: "Юджин Кордеро — Кейси: Секретарь УВИ", photo: "https://avatars.mds.yandex.net/get-entity_search/1595090/1217992110/S122x162Face_2x" },
                { name: "Тара Стронг — Мисс Минуты", photo: "https://avatars.mds.yandex.net/get-entity_search/5622257/1170006566/S122x162Face_2x" }
            ]
        },
        {
            id: 16,
            title: "Мышь",
            poster: "fonds/mish.webp",
            description: "Серийный убийца по прозвищу «Охотник за головами» держал в страхе всю страну. Паника и недовольство силами полиции достигли такого уровня, что правительство всерьёз обсуждало законопроект о генетическом тесте, позволяющем с точностью до 99% определить ген психопатии у эмбриона. Прошло 10 лет, но столь жуткие события не могут исчезнуть без следа и уже тесно переплели судьбы опытного детектива, талантливой женщины-продюсера, рядового полицейского и проблемной старшеклассницы. Но они об этом ещё не догадываются.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-92434108&id=456248362&hd=2"
            },
            genres: ["Триллер", "Криминал", "Детектив"],
            cast: [
                { name: "Ли Сын Ги — полицейский", photo: "https://avatars.mds.yandex.net/get-entity_search/517208/870411016/S122x162Face_2x" },
                { name: "Ли Хи-джун — детектив", photo: "https://avatars.mds.yandex.net/get-entity_search/2300207/1009670146/S122x162Face_2x" },
                { name: "Пак Чу-хён — Oh Bong-yi", photo: "https://avatars.mds.yandex.net/get-entity_search/2300207/1001050527/S122x162Face_2x" },
                { name: "Кён Су-джин — Шерлок Хон Чжу", photo: "https://avatars.mds.yandex.net/i?id=918df66166f22732ac0da8686601a4de_sr-9029247-images-thumbs&n=13&n=13&w=230&h=290" },
                { name: "У Джихён — тюремный охранник", photo: "https://avatars.mds.yandex.net/get-entity_search/1729550/801082834/S122x162Face_2x" }
            ]
        },
        {
            id: 17,
            title: "Перелеска",
            poster: "fonds/pereleska.webp",
            description: "Переехав из Токио в маленький город, в новой школе старшеклассница Харука сталкивается с буллингом. Как хорошая дочь, не желающая создавать проблемы родителям, девушка пытается не реагировать, а после и вовсе перестаёт ходить в школу. Но однажды одноклассники преступают черту и поджигают дом Харуки: её родители гибнут, а младшая сестра получает сильные ожоги. Вот теперь-то и пришло время обратить на задир внимание и расквитаться со всеми виновными.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-220787057&id=456240490&hd=2"
            },
            genres: ["Триллер", "Драма"],
            cast: [
                { name: "Анна Ямада — Харука Нозаки", photo: "https://avatars.mds.yandex.net/get-entity_search/7564214/1209890504/S122x162Face_2x" },
                { name: "Хироя Симидзу — Митсуру Аиба", photo: "https://avatars.mds.yandex.net/get-entity_search/5485905/1153328791/S122x162Face_2x" },
                { name: "Ринка Отани — Таэко Огуро", photo: "https://avatars.mds.yandex.net/get-entity_search/1974363/473963168/S122x162Face_2x" },
                { name: "Аяка Конно — Рисако  Като", photo: "https://avatars.mds.yandex.net/get-entity_search/2347736/478723094/S122x162Face_2x" },
                { name: "Минори Тэрада — Мичио Нозаки", photo: "https://avatars.mds.yandex.net/get-entity_search/2115661/473731246/S122x162Face_2x" }
            ]
        },
        {
            id: 18,
            title: "Игра в кальмара",
            poster: "fonds/kalmar.webp",
            description: "Сон Ги-хун уже немолод, разведён, по уши погряз в долгах и сидит на шее у старенькой матери. Даже выигранные на скачках деньги в его руках долго не задерживаются, и однажды он встречает в метро загадочного незнакомца, который сначала предлагает сыграть в детскую игру, а затем вручает Ги-хуну немалую сумму и визитку. Но радость мужчины сменяется отчаянием, когда он узнаёт, что бывшая жена с новым мужем собираются увезти его дочь в Америку. Он звонит по номеру с визитки и становится последним участником тайных игр на выживание с призом в 40 миллионов долларов. Среди товарищей по несчастью оказываются его друг детства — прогоревший финансист, бандит, смертельно больной старик, северокорейская перебежчица, иммигрант из Пакистана и многие другие отчаянно нуждающиеся в деньгах.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-21257898&id=456247836&hd=2"
            },
            genres: ["Триллер", "Драма", "Выживание"],
            cast: [
                { name: "Ли Джон-джэ — Сонг Ги-хун", photo: "https://avatars.mds.yandex.net/get-entity_search/2057179/1190353487/S122x162Face_2x" },
                { name: "Пак Хэ-су — Джо Санг-ву", photo: "https://avatars.mds.yandex.net/get-entity_search/1671503/1189810335/S122x162Face_2x" },
                { name: "О Ён Су — О Иль Нам / Игрок № 001", photo: "https://avatars.mds.yandex.net/get-entity_search/95107/861708822/S122x162Face_2x" },
                { name: "Чон Хоён — Канг Сэ-бёк", photo: "https://avatars.mds.yandex.net/get-entity_search/5504037/1203026334/S122x162Face_2x" },
                { name: "Хо Сон-тхэ — Чан Док Су / Игрок № 101", photo: "https://avatars.mds.yandex.net/get-entity_search/5574318/1227252959/S122x162Face_2x" }
            ]
        },
        {
            id: 19,
            title: "Паразиты",
            poster: "fonds/parazit.webp",
            description: "Обычное корейское семейство Кимов жизнь не балует. Приходится жить в сыром грязном полуподвале, воровать интернет у соседей и перебиваться случайными подработками. Однажды друг сына семейства, уезжая на стажировку за границу, предлагает тому заменить его и поработать репетитором у старшеклассницы в богатой семье Пак. Подделав диплом о высшем образовании, парень отправляется в шикарный дизайнерский особняк и производит на хозяйку дома хорошее впечатление. Тут же ему в голову приходит необычный план по трудоустройству сестры.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-10352098&id=456240074&hd=2"
            },
            genres: ["Драма", "Триллер", "Черная комедия"],
            cast: [
                { name: "Сон Кан Хо — Сон Кан Хо", photo: "https://avatars.mds.yandex.net/get-entity_search/5581799/540136172/S122x162Face_2x" },
                { name: "Ли Сон Гюн — Пак Тон Ик", photo: "https://avatars.mds.yandex.net/get-entity_search/5579913/1227185586/S122x162Face_2x" },
                { name: "Чо Ё-джон — Ён Гё", photo: "https://avatars.mds.yandex.net/get-entity_search/1948726/1001127453/S122x162Face_2x" },
                { name: "Чхве У-щик — Ки У", photo: "https://avatars.mds.yandex.net/get-entity_search/2477767/990657158/S122x162Face_2x" },
                { name: "Пак Со-дам — Ки Чон", photo: "https://avatars.mds.yandex.net/get-entity_search/1956054/1226977353/S122x162Face_2x" }
            ]
        },
        {
            id: 20,
            title: "Зима, весна, лето и осень",
            poster: "fonds/zima.webp",
            description: "Будущая выпускница Реми уже определилась со своим будущим. Девушка собирается поступить осенью в Гарвард, отучиться и стать адвокатом. Весной она встречает Барнса. Парень обожает музыку, живёт сегодняшним днем, и он заставляет Реми задуматься о планах на жизнь.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-114734479&id=456245543&hd=2"
            },
            genres: ["Драма", "Философия", "Артхаус"],
           cast: [
                { name: "Дженна Ортега", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/10835644/808f7fb2-0933-4890-9cc6-b17a12b07d58/1920x" },
                { name: "Перси Хайнс Уайт", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/4fa4fc80-3075-4f93-9637-fcfef9b15933/1920x" },
                { name: "Адам Родригес", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1777765/8b754c1e-a733-4cb1-a5d4-bd6fa8db0cb9/1920x" },
                { name: "Марисоль Николс", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/b2456616-8306-4ee6-a857-be0152eaefe8/1920x" },
                { name: "Элиас Касавас", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/6acd7fa3-7b53-451a-a9fb-728b377f9488/1920x" }
            ]
        },
        {
            id: 21,
            title: "Сид и Нэнси",
            poster: "fonds/sid.webp",
            description: "Эпическая драма о жизни и смерти Сида Вишеса, фильм о сумасшедшем времени — 70-х, о рок музыке, о становлении и распаде легендарной группы Sex Pistols, о любви, о поисках свободы и разочарованиях…",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-152603936&id=456239085&hd=2"
            },
            genres: ["Драма", "Мелодрама","Музыка"],
           cast: [
                { name: "Гарри Олдман", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/454161e6-6a1b-4266-806f-de00f6e44d19/1920x" },
                { name: "Хлоя Уэбб", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/602de446-820c-4c0c-b569-2e291c69ee53/1920x" },
                { name: "Дэвид Хэйман", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/335c8a5e-315a-4f68-964c-1a9f96a2e445/280x420" },
                { name: "Эндрю Скофилд", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1946459/76667b03-de24-4c22-9f83-7850a3905c36/280x420" },
                { name: "Ксандер Беркли", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/9784475/2fd07d24-f507-4e6e-bbc3-644cfe7303ea/280x420" }
            ]
        },
        {
            id: 22,
            title: "Пять ночей с Фредди",
            poster: "fonds/fnaf.webp",
            description: "Пытаясь сохранить опекунство над сестрёнкой, Майк Шмидт устраивается работать ночным охранником в «Freddy Fazbear’s» — некогда популярный, но ныне закрытый семейный развлекательный центр. Несколько лет назад, когда Майк был ещё ребёнком, его младшего брата похитил неизвестный, и к этому событию парень снова и снова возвращается во сне, пытаясь вспомнить лицо похитителя. На новой работе в его снах появляются новые подробности — кажется, это место хранит зловещие тайны.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-133909446&id=456244733&hd=2"
            },
            genres: ["Ужасы", "Драма"],
           cast: [
                { name: "Мэттью Лиллард", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/316afc8c-0e79-4e52-8fac-3acf71be1f00/280x420" },
                { name: "Джош Хатчерсон", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/10893610/89b289f1-90cc-42d3-baae-45a8cb5ba07c/280x420" },
                { name: "Мэттью Патрик", photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6tDqc3dd56j3g7OMZHB3SCeXQTcXrPcCLIs2GL474lxCFgvbCkIj6E0Zuj__HtTBD-ln1RAOoz0Ztikm52LTybf-_exd8YLIm7hWneQ&s=10" },
                { name: "Элизабет Леил", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1777765/4bccc1e6-1ed8-4185-b4aa-5a573541bd6b/280x420" },
                { name: "Пайпер Рубио", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/10900341/1ce8eed1-f0e8-4f2d-99dd-96c9d423713d/280x420" }
            ]
        },
        {
            id: 23,
            title: "Тяжёлая поездка",
            poster: "fonds/tyazh.webp",
            description: "В небольшом финском городке четыре патлатых друга играют тяжелую музыку в подвале дома и по совместительству оленьей фермы одного из них, да так, что олени готовы покончить с собой. Когда проезжавший мимо иностранец оказывается промоутером крупного норвежского метал-фестиваля, и ребята дают ему свою демо-запись, то вся деревня решает, что они — настоящие рок-звёзды. Теперь и гопники, дразнившие наших героев, предлагают вместе выпить.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-226665390&id=456241042&hd=2"
            },
            genres: ["Комедия", "Музыка", "Пародия"],
            cast: [
                { name: "Йоханнес Холопайнен", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/f3923282-c830-4b50-8719-a1817df0080e/280x420" },
                { name: "Самули Яскио", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/9784475/84301649-3beb-41c4-96f8-63280789ebf8/280x420" },
                { name: "Антти Хейкиннен", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1946459/7789fb61-26a2-428e-ac48-b707e48dae1e/280x420" },
                { name: "Макс Оваска", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/033fb231-88fd-40d4-9314-f4e5ea3da309/280x420" },
                { name: "Минка Куустонен", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4486454/e72b9ed5-f7ac-4e40-841e-458ddf085e12/280x420" }
            ]
        },
        {
            id: 24,
            title: "Властелин колец",
            poster: "fonds/vlast.webp",
            description: "Сказания о Средиземье — это хроника Великой войны за Кольцо, длившейся не одну тысячу лет. Тот, кто владел Кольцом, получал неограниченную власть, но был обязан служить злу. Тихая деревня, где живут хоббиты. Придя на 111-й день рождения к своему старому другу Бильбо Бэггинсу, волшебник Гэндальф начинает вести разговор о кольце, которое Бильбо нашел много лет назад. Это кольцо принадлежало когда-то темному властителю Средиземья Саурону, и оно дает большую власть своему обладателю. Теперь Саурон хочет вернуть себе власть над Средиземьем. Бильбо отдает Кольцо племяннику Фродо, чтобы тот отнёс его к Роковой Горе и уничтожил.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-64434842&id=456240261&hd=2"
            },
            genres: ["Фентези", "Приключения", "Драма", "Боевик"],
            cast: [
                { name: "Элайджа Вуд", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4486454/5de2bdc6-b1fc-4c7a-8e91-71b869c4936d/280x420" },
                { name: "Иэн Маккеллен", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/2ecde1e6-1e3b-4bc5-b921-5187699ae278/280x420" },
                { name: "Шон Эстин", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/e01cb5f8-92cb-4513-9f4e-6db6db37ca02/280x420" },
                { name: "Вигго Мортенсен", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/15c35a0b-0208-4e70-8ca1-a27b16582657/280x420" },
                { name: "Билли Бойд", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1777765/bb627402-4fc8-4cf5-a8f1-90d6a4d428db/280x420" }
            ]
        },
        {
            id: 25,
            title: "Игра престолов",
            poster: "fonds/prestol.webp",
            description: "К концу подходит время благоденствия, и лето, длившееся почти десятилетие, угасает. Вокруг средоточия власти Семи королевств, Железного трона, зреет заговор, и в это непростое время король решает искать поддержки у друга юности Эддарда Старка. В мире, где все — от короля до наемника — рвутся к власти, плетут интриги и готовы вонзить нож в спину, есть место и благородству, состраданию и любви. Между тем никто не замечает пробуждение тьмы из легенд далеко на Севере — и лишь Стена защищает живых к югу от нее.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-53921002&id=456240013&hd=2"
            },
            genres: ["Фентези", "Драма", "Боевик", "Мелодрама", "Приключения"],
           cast: [
                { name: "Питер Динклейдж", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4483445/e5c28ceb-a020-4474-8c91-5e2e3cb4cd44/280x420" },
                { name: "Лина Хиди", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/6201401/3add35a8-0241-4278-96db-4670d5ff059b/280x420" },
                { name: "Эмилия Кларк", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/110232d3-67e0-4e67-8717-3683aece430a/280x420" },
                { name: "Кит Харингтон", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/10768063/159f49e8-c9bf-4c56-a819-99bc6ec84d03/280x420" },
                { name: "Софи Тёрнер", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1946459/ed64d003-5ee2-4a95-8e67-e8ecaa95ad48/280x420" }
            ]
        },
        {
            id: 26,
            title: "Харли Квин",
            poster: "fonds/harli.webp",
            description: "Харли Квинн разорвала отношения с Джокером и теперь пытается самостоятельно стать королевой преступного мира Готэма.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-105813732&id=456246556&hd=2"
            },
            genres: ["Мультфильм", "Фантастика", "Боевик", "Комедия", "Криминал"],
            cast: [
                { name: "Кейли Куоко", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/6201401/95eae690-895a-4e4e-b226-76d11c9f48d7/280x420" },
                { name: "Лейк Белл", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/5fd0f8e4-ae72-4694-be64-70b4579606ad/280x420" },
                { name: "Алан Тьюдик", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1629390/0fc9ace2-46bc-4e01-bddf-9085881ffff4/280x420" },
                { name: "Рон Фанчес", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/864d8d74-4458-4b30-94aa-6ab7b6b43a8b/280x420" },
                { name: "Тони Хейл", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/10893610/fd489bbe-938d-48f5-a841-30e6e3416141/280x420" }
            ]
        },
        {
            id: 27,
            title: "Аркейн",
            poster: "fonds/arcane.webp",
            description: "История разворачивается в утопическом краю Пилтовер и жестоком подземном мире Заун и рассказывает о становлении двух легендарных чемпионов Лиги и о той силе, что разведёт их по разные стороны баррикад.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-49423435&id=456245920&hd=2"
            },
            genres: ["Мультфильм", "Фантастика", "Боевик", "Комедия", "Драма"],
           cast: [
                { name: "Элла Пернел", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/c6a00d17-6d8b-4c3c-b854-a02ecc07f5a5/280x420" },
                { name: "Хэйли Стэнфилд", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4716873/9c8ba185-246f-4e33-a558-bed1ae1694d5/280x420" },
                { name: "Кевин Алехандро", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1629390/eaa364bb-7cab-4e6c-9276-876064c66420/280x420" },
                { name: "Джейсон Спайсэк", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/0da5b797-9c1e-4dd0-97c7-66fa7f02682d/280x420" },
                { name: "Токс Олагундойе", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1777765/edc77914-ddaf-461f-8943-e6eeffdba34b/280x420" }
            ]
        },
        {
            id: 28,
            title: "Первый мститель: другая война (Зимний солдат)",
            poster: "fonds/zimsol.webp",
            description: "После беспрецедентных событий, впервые собравших вместе команду Мстителей, Стив Роджерс, известный также как Капитан Америка, оседает в Вашингтоне и пытается приспособиться к жизни в современном мире. Но покой этому герою только снится – пытаясь помочь коллеге из агентства Щ.И.Т., Стив оказывается в центре событий, грозящих катастрофой мирового масштаба. Для того, чтобы разоблачить злодейский заговор, Капитан Америка объединяется с Черной вдовой. К ним также присоединяется новый соратник, известный как Сокол, однако никто из них даже не подозревает, на что способен новый враг.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=-20342578&id=168735175&hd=2"
            },
            genres: ["Фантастика", "Триллер", "Боевик"],
           cast: [
                { name: "Крис Эванс", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/0357ad10-8f5a-463e-86a6-42f5f6c4928c/280x420" },
                { name: "Скарлетт Йоханссон", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/a2d7d36f-2be8-4c5d-9892-0adc2437da5d/280x420" },
                { name: "Сэмюэл Л Джексон", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1777765/2c4a3629-917c-431e-864e-c6e03b1b8b3a/280x420" },
                { name: "Фрэнк Грилло", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/c4af536a-6ad0-4bf6-a2b1-659a5d7a762c/280x420" },
                { name: "Себастьян Стэн", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/10671298/fa6bb2e7-175b-41ec-9daf-e02f042ac31f/280x420" }
           ]
        },
        {
            id: 29,
            title: "Первый мститель: противостояние (гражданская война)",
            poster: "fonds/grazh.webp",
            description: "Мстители под руководством Капитана Америки оказываются участниками разрушительного инцидента, имеющего международный масштаб. Эти события заставляют правительство задуматься над тем, чтобы начать регулировать действия всех людей с особыми способностями, введя «Акт о регистрации супергероев», вынуждая их подчиняться ООН. Видя в этом договоре нарушение гражданских прав и плевок на всё, во что он верит, Стив Роджерс открыто восстаёт против нового режима, ведя за собой группу героев, поддерживающих его мнение. В свою очередь, Тони Старк видит смысл в новом договоре и становится во главе героев, поддерживающих его. Всё это приводит к неизбежному расколу Мстителей и войне между сторонами. Сражаясь друг с другом, Старк и Роджерс не знают о том, что таинственный Барон Земо уже строит свои собственные планы, воспользовавшись расколом величайших героев Земли.",
            trailers: {
                vk: "https://vk.com/video_ext.php?oid=180225465&id=171797838&hd=2"
            },
            genres: ["Фантастика", "Боевик"],
            cast: [
                { name: "Роберт Дауни младший", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4483445/47d2cb7a-6bc7-44bc-ba55-16b9d4855acd/280x420" },
                { name: "Крис Эванс", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/0357ad10-8f5a-463e-86a6-42f5f6c4928c/280x420" },
                { name: "Скарлетт Йоханссон", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/a2d7d36f-2be8-4c5d-9892-0adc2437da5d/280x420" },
                { name: "Себастьян Стэн", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/10671298/fa6bb2e7-175b-41ec-9daf-e02f042ac31f/280x420" },
                { name: "Том Холланд", photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/778944ff-b0e3-4069-836e-b90bea844521/1920x" }
            ]
        },
    ];

     // DOM элементы
let carousel, prevBtn, nextBtn, movieDetail, backBtn;
let currentPosition = 0;
let displayedMovies = movies; // фильмы, которые сейчас показываются в карусели
// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // базовые элементы
    carousel    = document.querySelector('.movie-carousel');
    prevBtn     = document.querySelector('.prev-btn');
    nextBtn     = document.querySelector('.next-btn');
    movieDetail = document.querySelector('.movie-detail');
    backBtn     = document.querySelector('.back-btn');

    if (!carousel || !prevBtn || !nextBtn || !movieDetail || !backBtn) {
        console.error('Не все необходимые DOM элементы найдены');
        return;
    }

    // по умолчанию показываем все фильмы
    displayedMovies = movies;

    // создаём карточки
    createMovieCards(displayedMovies);

    updateCarouselButtons();

    // рисуем кнопки жанров в выпадающем меню
    renderGenreButtons();

    // обработчики карусели, back-кнопки и кликов по жанрам
    setupEventListeners();

    // логика выпадающего меню "Жанры"
    const dropdown = document.querySelector('.genre-dropdown');
    const toggle   = document.querySelector('.genre-toggle');

    if (dropdown && toggle) {
        // открыть / закрыть меню
        toggle.addEventListener('click', () => {
            dropdown.classList.toggle('open');
        });

        // закрывать по клику вне блока
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.genre-filter')) {
                dropdown.classList.remove('open');
            }
        });
    }
});

// Создание карточек фильмов
function createMovieCards(list = displayedMovies) {
    // Очищаем карусель
    carousel.innerHTML = "";
    
    list.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
            <div class="movie-title">${movie.title}</div>
        `;
        card.addEventListener('click', () => showMovieDetail(movie));
        carousel.appendChild(card);
    });
}

// Собираем уникальные жанры из всех фильмов
function getAllGenres() {
    const set = new Set();

    movies.forEach(movie => {
        if (Array.isArray(movie.genres)) {
            movie.genres.forEach(g => set.add(g));
        }
    });

    return Array.from(set).sort();
}

function renderGenreButtons() {
    const dropdown = document.querySelector('.genre-dropdown');
    if (!dropdown) return;

    dropdown.innerHTML = ""; // очищаем меню

    // Кнопка "Все"
    const btnAll = document.createElement('button');
    btnAll.className = 'genre-btn active';
    btnAll.dataset.genre = 'all';
    btnAll.textContent = 'Все';
    dropdown.appendChild(btnAll);

    // Получаем уникальные жанры
    const genres = getAllGenres();

    genres.forEach(genre => {
        const btn = document.createElement('button');
        btn.className = 'genre-btn';
        btn.dataset.genre = genre;
        btn.textContent = genre;
        dropdown.appendChild(btn);
    });
}


function applyGenreFilter(genre) {
    if (genre === 'all') {
        displayedMovies = movies;
    } else {
        displayedMovies = movies.filter(movie =>
            Array.isArray(movie.genres) && movie.genres.includes(genre)
        );
    }

    // Закрыть дропдаун после выбора
    const dropdown = document.querySelector('.genre-dropdown');
    if (dropdown) dropdown.classList.remove('open');

    currentPosition = 0;
    carousel.style.transform = 'translateX(0px)';

    createMovieCards(displayedMovies);
}


// Настройка обработчиков событий
function setupEventListeners() {
    // ====== КНОПКИ КАРУСЕЛИ ======
    prevBtn.addEventListener('click', () => moveCarousel('prev'));
    nextBtn.addEventListener('click', () => moveCarousel('next'));

    backBtn.addEventListener('click', hideMovieDetail);
    document.addEventListener('keydown', handleKeydown);

    // ====== КОЛЕСО МЫШИ ======
    const strip = document.querySelector('.movie-strip');
    if (strip) {
        strip.addEventListener('wheel', (e) => {
            e.preventDefault();
            if (e.deltaY > 0) {
                moveCarousel('next');
            } else {
                moveCarousel('prev');
            }
        }, { passive: false });
    }

    // ====== ЖАНРЫ ======
    const filterContainer = document.querySelector('.genre-filter');
    if (filterContainer) {
        filterContainer.addEventListener('click', (event) => {
            const btn = event.target.closest('.genre-btn');
            if (!btn) return;

            document.querySelectorAll('.genre-btn')
                .forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const genre = btn.dataset.genre;
            applyGenreFilter(genre);
        });
    }

    // ====== TOOLTIP АКТЁРОВ ======
    const tooltip = document.getElementById('actor-tooltip');
    if (!tooltip) return;

    document.addEventListener('mouseover', (e) => {
        const img = e.target.closest('.cast-photo');
        if (!img) return;

        const actorName = img.dataset.actor;
        const info = actorsInfo[actorName];

        tooltip.innerHTML = info ? `
            <strong>${actorName}</strong><br>
            🎂 ${info.born}<br>
            📍 ${info.place}<br><br>
            ${info.bio}<br>
            <a href="${info.link}" target="_blank">Подробнее</a>
        ` : `
            <strong>${actorName}</strong><br>
            Информация пока не добавлена
        `;

        tooltip.style.display = 'block';
    });

    document.addEventListener('mousemove', (e) => {
        if (tooltip.style.display === 'block') {
            tooltip.style.left = e.pageX + 15 + 'px';
            tooltip.style.top  = e.pageY + 15 + 'px';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('.cast-photo')) {
            tooltip.style.display = 'none';
        }
    });
}


function updateCarouselButtons() {
    const strip = document.querySelector('.movie-strip');
    const visibleWidth = strip.offsetWidth;

    const fullCardWidth = 280 + 30; // карточка + gap
    const visibleCards = Math.floor(visibleWidth / fullCardWidth);
    const maxPosition = -(fullCardWidth * (displayedMovies.length - visibleCards));

    // Левая кнопка
    if (currentPosition >= 0) {
        prevBtn.style.opacity = '0';
        prevBtn.style.pointerEvents = 'none';
    } else {
        prevBtn.style.opacity = '1';
        prevBtn.style.pointerEvents = 'auto';
    }

    // Правая кнопка
    if (currentPosition <= maxPosition) {
        nextBtn.style.opacity = '0';
        nextBtn.style.pointerEvents = 'none';
    } else {
        nextBtn.style.opacity = '1';
        nextBtn.style.pointerEvents = 'auto';
    }
}


// Функции для карусели
function moveCarousel(direction) {
    const strip = document.querySelector('.movie-strip');
    const visibleWidth = strip.offsetWidth;

    const fullCardWidth = 280 + 30; // карточка + gap
    const visibleCards = Math.floor(visibleWidth / fullCardWidth);

    const maxPosition = -(fullCardWidth * (displayedMovies.length - visibleCards));

    if (direction === 'next' && currentPosition > maxPosition) {
        currentPosition -= fullCardWidth;
    } 
    else if (direction === 'prev' && currentPosition < 0) {
        currentPosition += fullCardWidth;
    }

    carousel.style.transform = `translateX(${currentPosition}px)`;
    updateCarouselButtons();

}


// Функция показа деталей фильма
function showMovieDetail(movie) {
    if (!movie) {
        console.error('Фильм не передан в функцию showMovieDetail');
        return;
    }

    try {
        // Обновляем данные фильма
        document.querySelector('.movie-detail-poster').src = movie.poster;
        document.querySelector('.movie-detail-poster').alt = movie.title;
        document.querySelector('.movie-detail-title').textContent = movie.title;
        document.querySelector('.movie-description').textContent = movie.description;

        // Обновляем актёров
        updateCastList(movie.cast);

        // Обновляем жанры
        updateGenres(movie.genres);

        // === ВОТ ЭТОГО СЕЙЧАС НЕ ХВАТАЕТ ===
        showTrailer(movie.trailers?.vk);

        // Показываем детальную страницу, скрываем каталог
        movieDetail.style.display = 'block';
        document.querySelector('.movie-strip').style.display = 'none';
        document.querySelector('.social-links').style.display = 'none';

        // Прокрутка вверх
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Запись в историю браузера
        history.pushState({ movieId: movie.id }, "", `#movie-${movie.id}`);

    } catch (error) {
        console.error('Ошибка при отображении деталей фильма:', error);
    }
}


// Функция показа трейлера
// Функция показа трейлера (mp4 ИЛИ VK iframe)
function showTrailer(trailerUrl) {
    const trailerContainer = document.querySelector('.trailer-container');

    if (!trailerContainer) {
        console.error('Элемент .trailer-container не найден');
        return;
    }

    // очищаем контейнер
    trailerContainer.innerHTML = '';

    if (!trailerUrl) {
        const message = document.createElement('p');
        message.textContent = 'Трейлер для этого фильма пока не доступен';
        message.style.color = '#ccc';
        message.style.textAlign = 'center';
        message.style.padding = '20px';
        message.style.fontStyle = 'italic';
        trailerContainer.appendChild(message);
        return;
    }

    // === VK / Rutube / OK iframe ===
    if (trailerUrl.includes('video_ext.php') || trailerUrl.includes('rutube.ru')) {
        const iframe = document.createElement('iframe');
        iframe.src = trailerUrl;
        iframe.className = 'trailer-iframe';
        iframe.frameBorder = '0';

        iframe.allow =
            'autoplay; fullscreen; picture-in-picture';

        iframe.allowFullscreen = true;

        trailerContainer.appendChild(iframe);
        return;
    }

    // === Обычное видео (.mp4) ===
    const video = document.createElement('video');
    video.className = 'trailer-video';
    video.src = trailerUrl;
    video.controls = true;
    video.setAttribute('controlsList', 'nodownload');
    video.preload = 'metadata';

    trailerContainer.appendChild(video);
}

const actorsInfo = {
    "Леонардо Ди Каприо — Рик Далтон": {
        born: "11 ноября 1974",
        place: "Лос-Анджелес, США",
        bio: "Американский актёр и продюсер, лауреат премии «Оскар».",
        link: "https://ru.wikipedia.org/wiki/ДиКаприо,_Леонардо"
    },
    "Брэд Питт — Клифф Бут": {
        born: "18 декабря 1963",
        place: "Оклахома, США",
        bio: "Один из самых узнаваемых актёров Голливуда.",
        link: "https://ru.wikipedia.org/wiki/Питт,_Брэд"
    }
};

// Обновление списка актеров
function updateCastList(cast) {
    const castList = document.querySelector('.cast-list');
    if (!castList) return;

    castList.innerHTML = '';

    cast.forEach(actor => {
        const castMember = document.createElement('div');
        castMember.className = 'cast-member';

        castMember.innerHTML = `
            <img src="${actor.photo}"
                 alt="${actor.name}"
                 class="cast-photo"
                 data-actor="${actor.name}">
            <div class="cast-name">${actor.name}</div>
        `;

        castList.appendChild(castMember);
    });
}


// Функция вывода жанров
function updateGenres(genres) {
    const genresList = document.querySelector('.genres-list');

    if (!genresList) {
        console.error("Блок .genres-list не найден");
        return;
    }

    // Очищаем список жанров
    genresList.innerHTML = "";

    // Если жанров нет
    if (!genres || genres.length === 0) {
        genresList.textContent = "Жанры не указаны";
        return;
    }

    // Добавляем каждый жанр как элемент
    genres.forEach(genre => {
        const item = document.createElement('span');
        item.className = "genre-item";
        item.textContent = genre;
        genresList.appendChild(item);
    });
}

// Функция скрытия деталей фильма
function hideMovieDetail() {
    movieDetail.style.display = 'none';
    document.querySelector('.movie-strip').style.display = 'block';
    document.querySelector('.social-links').style.display = 'flex';

    // Добавляем запись "мы вернулись к каталогу"
    history.pushState(null, "", "#catalog");
}


// Обработка нажатий клавиш
function handleKeydown(e) {
    if (e.key === 'ArrowLeft') {
        moveCarousel('prev');
    } else if (e.key === 'ArrowRight') {
        moveCarousel('next');
    } else if (e.key === 'Escape' && movieDetail.style.display === 'block') {
        hideMovieDetail();
    }
}

// Реакция на кнопку браузера "Назад"
window.onpopstate = function(event) {
    if (event.state && event.state.movieId) {
        const movie = movies.find(m => m.id === event.state.movieId);
        if (movie) {
            showMovieDetail(movie);
        }
    } else {
        hideMovieDetail();
    }
};
