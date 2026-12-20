// Python — частина 4 (поглиблено): як Python зберігає дані, розпакування й *args, рекурсія, генератори, декоратори, collections.
// Кожен крок має підказки сходинками (task.hints), розбір прикладів (walk) і пояснення розв’язку (task.explain).
(function () {
  const L = Codry.L;
  const CH8 = L('Глибше: дані та функції', 'Глубже: данные и функции', 'Deeper: data and functions');

  Codry.steps('python', [
    {
      id: 'references', chapter: CH8,
      title: L('Як Python зберігає дані: посилання й копії', 'Как Python хранит данные: ссылки и копии', 'How Python stores data: references and copies'),
      theory: L(
        `<p>Змінна в Python — це не коробка зі значенням, а <b>ярлик</b>, наклеєний на об’єкт у пам’яті. Коли пишеш <code>b = a</code>, ти не копіюєш дані — ти клеїш <b>другий ярлик на той самий об’єкт</b>.</p>
<pre class="inline-code">a = [1, 2, 3]
b = a          # той самий список!
b.append(4)
print(a)       # [1, 2, 3, 4] — змінився й a</pre>
<h4>Змінні й незмінні типи</h4>
<ul><li><b>Незмінні</b> (immutable): <code>int</code>, <code>float</code>, <code>str</code>, <code>tuple</code>, <code>bool</code>. Їх не можна змінити — будь-яка «зміна» створює <b>новий</b> об’єкт: <code>s = s + "!"</code>.</li><li><b>Змінні</b> (mutable): <code>list</code>, <code>dict</code>, <code>set</code>, об’єкти класів. Їх можна змінювати на місці: <code>append</code>, <code>xs[0] = …</code>, <code>d[k] = …</code>.</li></ul>
<h4>Як перевірити й скопіювати</h4>
<ul><li><code>a == b</code> — чи <b>однакові значення</b>; <code>a is b</code> — чи це <b>той самий об’єкт</b>.</li><li><code>id(a)</code> — «адреса» об’єкта.</li><li><code>a.copy()</code>, <code>list(a)</code>, <code>a[:]</code> — <b>поверхнева</b> копія (вкладені списки все ще спільні).</li><li><code>copy.deepcopy(a)</code> — <b>глибока</b> копія: копіює все, включно з вкладеним.</li></ul>
<p><b>Важливо:</b> коли передаєш список у функцію, функція отримує <b>той самий</b> список. Якщо вона його змінить — зміниться і твій.</p>`,
        `<p>Переменная в Python — это не коробка со значением, а <b>ярлык</b>, наклеенный на объект в памяти. Когда пишешь <code>b = a</code>, ты не копируешь данные — ты клеишь <b>второй ярлык на тот же объект</b>.</p>
<pre class="inline-code">a = [1, 2, 3]
b = a          # тот же список!
b.append(4)
print(a)       # [1, 2, 3, 4] — изменился и a</pre>
<h4>Изменяемые и неизменяемые типы</h4>
<ul><li><b>Неизменяемые</b> (immutable): <code>int</code>, <code>float</code>, <code>str</code>, <code>tuple</code>, <code>bool</code>. Их нельзя изменить — любое «изменение» создаёт <b>новый</b> объект: <code>s = s + "!"</code>.</li><li><b>Изменяемые</b> (mutable): <code>list</code>, <code>dict</code>, <code>set</code>, объекты классов. Их можно менять на месте: <code>append</code>, <code>xs[0] = …</code>, <code>d[k] = …</code>.</li></ul>
<h4>Как проверить и скопировать</h4>
<ul><li><code>a == b</code> — <b>одинаковы ли значения</b>; <code>a is b</code> — <b>тот же ли это объект</b>.</li><li><code>id(a)</code> — «адрес» объекта.</li><li><code>a.copy()</code>, <code>list(a)</code>, <code>a[:]</code> — <b>поверхностная</b> копия (вложенные списки всё ещё общие).</li><li><code>copy.deepcopy(a)</code> — <b>глубокая</b> копия: копирует всё, включая вложенное.</li></ul>
<p><b>Важно:</b> когда передаёшь список в функцию, функция получает <b>тот же самый</b> список. Если она его изменит — изменится и твой.</p>`,
        `<p>A Python variable isn’t a box holding a value — it’s a <b>label</b> stuck on an object in memory. <code>b = a</code> doesn’t copy anything: it sticks a <b>second label on the same object</b>.</p>
<pre class="inline-code">a = [1, 2, 3]
b = a          # the same list!
b.append(4)
print(a)       # [1, 2, 3, 4] — a changed too</pre>
<h4>Mutable and immutable types</h4>
<ul><li><b>Immutable</b>: <code>int</code>, <code>float</code>, <code>str</code>, <code>tuple</code>, <code>bool</code>. They can’t change — any “change” makes a <b>new</b> object: <code>s = s + "!"</code>.</li><li><b>Mutable</b>: <code>list</code>, <code>dict</code>, <code>set</code>, class instances. They change in place: <code>append</code>, <code>xs[0] = …</code>, <code>d[k] = …</code>.</li></ul>
<h4>Checking and copying</h4>
<ul><li><code>a == b</code> — are the <b>values equal</b>; <code>a is b</code> — is it the <b>same object</b>.</li><li><code>id(a)</code> — the object’s “address”.</li><li><code>a.copy()</code>, <code>list(a)</code>, <code>a[:]</code> — a <b>shallow</b> copy (nested lists are still shared).</li><li><code>copy.deepcopy(a)</code> — a <b>deep</b> copy of everything, nested parts included.</li></ul>
<p><b>Important:</b> passing a list into a function gives the function <b>the same</b> list. If it changes it, yours changes too.</p>`),
      why: L(`<p>Це джерело найпідступніших багів: «я нічого не чіпав, а список змінився!». Наприклад, у грі копіюєш поле для «скасувати хід», але копія виявляється тим самим полем — і скасування не працює. Розуміючи посилання, ти одразу бачиш, де дані спільні, а де — окремі.</p>`,
        `<p>Это источник самых коварных багов: «я ничего не трогал, а список изменился!». Например, в игре копируешь поле для «отменить ход», но копия оказывается тем же полем — и отмена не работает. Понимая ссылки, ты сразу видишь, где данные общие, а где — отдельные.</p>`,
        `<p>This causes the sneakiest bugs: “I didn’t touch it, but the list changed!”. Say a game copies the board for “undo”, but the copy is the same board — so undo does nothing. Once you understand references, you see at a glance which data is shared and which is separate.</p>`),
      mistakes: L(`<ul><li><code>backup = board</code> замість <code>backup = board.copy()</code> — «копія» змінюється разом з оригіналом.</li><li><code>grid = [[0] * 3] * 3</code> — три посилання на <b>один</b> рядок: зміна <code>grid[0][0]</code> зачепить усі рядки. Правильно: <code>[[0] * 3 for _ in range(3)]</code>.</li><li><code>is</code> замість <code>==</code> для порівняння чисел і рядків — може випадково працювати, а потім ні.</li></ul>`,
        `<ul><li><code>backup = board</code> вместо <code>backup = board.copy()</code> — «копия» меняется вместе с оригиналом.</li><li><code>grid = [[0] * 3] * 3</code> — три ссылки на <b>одну</b> строку: изменение <code>grid[0][0]</code> заденет все строки. Правильно: <code>[[0] * 3 for _ in range(3)]</code>.</li><li><code>is</code> вместо <code>==</code> для сравнения чисел и строк — может случайно работать, а потом нет.</li></ul>`,
        `<ul><li><code>backup = board</code> instead of <code>backup = board.copy()</code> — the “copy” changes with the original.</li><li><code>grid = [[0] * 3] * 3</code> — three references to <b>one</b> row: changing <code>grid[0][0]</code> hits every row. Use <code>[[0] * 3 for _ in range(3)]</code>.</li><li><code>is</code> instead of <code>==</code> for numbers and strings — it may work by accident and then stop.</li></ul>`),
      examples: [
        { title: L('Два ярлики', 'Два ярлыка', 'Two labels'), code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)\nprint(a is b, id(a) == id(b))\n\nc = a.copy()\nc.append(5)\nprint(a, c)\nprint(a == [1, 2, 3, 4], a is c)',
          note: L('<code>b = a</code> не копіює — <code>.copy()</code> копіює.', '<code>b = a</code> не копирует — <code>.copy()</code> копирует.', '<code>b = a</code> doesn’t copy — <code>.copy()</code> does.'),
          walk: [L('<code>a</code> — ярлик на список [1, 2, 3].', '<code>a</code> — ярлык на список [1, 2, 3].', '<code>a</code> labels the list [1, 2, 3].'), L('<code>b = a</code> — другий ярлик на <b>той самий</b> список; тому <code>b.append(4)</code> видно й через <code>a</code>.', '<code>b = a</code> — второй ярлык на <b>тот же</b> список; поэтому <code>b.append(4)</code> видно и через <code>a</code>.', '<code>b = a</code> is a second label on <b>the same</b> list, so <code>b.append(4)</code> shows through <code>a</code>.'), L('<code>a is b</code> → True: один об’єкт, однакові <code>id</code>.', '<code>a is b</code> → True: один объект, одинаковые <code>id</code>.', '<code>a is b</code> → True: one object, same <code>id</code>.'), L('<code>c = a.copy()</code> — новий список з тими самими значеннями; <code>c.append(5)</code> не чіпає <code>a</code>.', '<code>c = a.copy()</code> — новый список с теми же значениями; <code>c.append(5)</code> не трогает <code>a</code>.', '<code>c = a.copy()</code> is a new list with the same values; <code>c.append(5)</code> leaves <code>a</code> alone.')] },
        { title: L('Незмінний рядок', 'Неизменяемая строка', 'Immutable string'), code: 's = "Hi"\nt = s\nt = t + "!"\nprint(s, t)\nprint(s is t)\n\nn = 10\nm = n\nm += 1\nprint(n, m)',
          note: L('Рядки й числа не змінюються — <code>+</code> створює новий об’єкт.', 'Строки и числа не меняются — <code>+</code> создаёт новый объект.', 'Strings and numbers never change — <code>+</code> makes a new object.'),
          walk: [L('<code>t = s</code> — обидва ярлики на "Hi".', '<code>t = s</code> — оба ярлыка на "Hi".', '<code>t = s</code> — both labels on "Hi".'), L('<code>t + "!"</code> створює <b>новий</b> рядок "Hi!", і ярлик <code>t</code> переклеюється на нього. <code>s</code> лишається "Hi".', '<code>t + "!"</code> создаёт <b>новую</b> строку "Hi!", и ярлык <code>t</code> переклеивается на неё. <code>s</code> остаётся "Hi".', '<code>t + "!"</code> makes a <b>new</b> string "Hi!" and moves the label <code>t</code> to it. <code>s</code> stays "Hi".'), L('З числами так само: <code>m += 1</code> не змінює 10, а дає нове число 11.', 'С числами так же: <code>m += 1</code> не меняет 10, а даёт новое число 11.', 'Numbers too: <code>m += 1</code> doesn’t change 10, it makes a new 11.')] },
        { title: L('Функція змінює твій список', 'Функция меняет твой список', 'A function changes your list'), code: 'def add_item(bag, item):\n    bag.append(item)\n\nmy_bag = ["map"]\nadd_item(my_bag, "key")\nprint(my_bag)\n\ndef add_item_safe(bag, item):\n    return bag + [item]\n\nnew_bag = add_item_safe(my_bag, "torch")\nprint(my_bag, new_bag)',
          note: L('Друга версія повертає <b>новий</b> список і не чіпає старий.', 'Вторая версия возвращает <b>новый</b> список и не трогает старый.', 'The second version returns a <b>new</b> list and leaves the old one alone.') },
        { title: L('Поверхнева й глибока копія', 'Поверхностная и глубокая копия', 'Shallow vs deep copy'), code: 'import copy\n\ngrid = [[0, 0], [0, 0]]\nshallow = grid.copy()\ndeep = copy.deepcopy(grid)\n\nshallow[0][0] = 1\ndeep[1][1] = 9\nprint(grid)\nprint(deep)\n\nbad = [[0] * 2] * 2\nbad[0][0] = 7\nprint(bad)',
          note: L('Поверхнева копія ділить вкладені списки з оригіналом.', 'Поверхностная копия делит вложенные списки с оригиналом.', 'A shallow copy shares nested lists with the original.'),
          walk: [L('<code>grid.copy()</code> копіює лише <b>зовнішній</b> список; рядки всередині — ті самі об’єкти.', '<code>grid.copy()</code> копирует только <b>внешний</b> список; строки внутри — те же объекты.', '<code>grid.copy()</code> copies only the <b>outer</b> list; the rows inside are the same objects.'), L('Тому <code>shallow[0][0] = 1</code> змінює і <code>grid</code>.', 'Поэтому <code>shallow[0][0] = 1</code> меняет и <code>grid</code>.', 'So <code>shallow[0][0] = 1</code> changes <code>grid</code> too.'), L('<code>deepcopy</code> скопіював і рядки — <code>deep[1][1] = 9</code> оригінал не чіпає.', '<code>deepcopy</code> скопировал и строки — <code>deep[1][1] = 9</code> оригинал не трогает.', '<code>deepcopy</code> copied the rows too — <code>deep[1][1] = 9</code> leaves the original alone.'), L('<code>[[0] * 2] * 2</code> — два ярлики на <b>один</b> рядок, тому 7 з’явилась двічі.', '<code>[[0] * 2] * 2</code> — два ярлыка на <b>одну</b> строку, поэтому 7 появилась дважды.', '<code>[[0] * 2] * 2</code> is two labels on <b>one</b> row, so 7 shows up twice.')] }
      ],
      task: {
        text: L('<b>Знайди й виправ баг.</b> Функція <code>with_bonus</code> має повертати <b>новий</b> список балів з бонусом, а оригінальний список <code>marks</code> лишати без змін. Зараз вона псує <code>marks</code>. Виправ функцію, не змінюючи код під нею.', '<b>Найди и исправь баг.</b> Функция <code>with_bonus</code> должна возвращать <b>новый</b> список баллов с бонусом, а исходный список <code>marks</code> оставлять без изменений. Сейчас она портит <code>marks</code>. Исправь функцию, не меняя код под ней.', '<b>Find and fix the bug.</b> <code>with_bonus</code> should return a <b>new</b> list of scores with the bonus and leave <code>marks</code> untouched. Right now it ruins <code>marks</code>. Fix the function without changing the code below it.'),
        how: [L('Запусти код як є й подивись: перший рядок виводу вже не <code>[10, 12, 9]</code>.', 'Запусти код как есть и посмотри: первая строка вывода уже не <code>[10, 12, 9]</code>.', 'Run it as is: the first output line is no longer <code>[10, 12, 9]</code>.'), L('Усередині функції створи новий список і додавай у нього <code>s + bonus</code>.', 'Внутри функции создай новый список и добавляй в него <code>s + bonus</code>.', 'Inside the function build a new list and append <code>s + bonus</code> to it.'), L('Поверни новий список.', 'Верни новый список.', 'Return the new list.')],
        hints: [L('Чому <code>marks</code> змінюється? Бо <code>scores</code> у функції — це <b>той самий</b> список, а рядок <code>scores[i] += bonus</code> змінює його на місці.', 'Почему <code>marks</code> меняется? Потому что <code>scores</code> в функции — это <b>тот же</b> список, а строка <code>scores[i] += bonus</code> меняет его на месте.', 'Why does <code>marks</code> change? Because <code>scores</code> inside the function is <b>the same</b> list, and <code>scores[i] += bonus</code> changes it in place.'), L('Не чіпай <code>scores</code>: створи <code>result = []</code> і в циклі <code>result.append(s + bonus)</code>.', 'Не трогай <code>scores</code>: создай <code>result = []</code> и в цикле <code>result.append(s + bonus)</code>.', 'Leave <code>scores</code> alone: make <code>result = []</code> and in the loop <code>result.append(s + bonus)</code>.')],
        hint: L('Найкоротше: <code>return [s + bonus for s in scores]</code>. Останній рядок виводу має бути <code>False</code> — це різні об’єкти.', 'Короче всего: <code>return [s + bonus for s in scores]</code>. Последняя строка вывода должна быть <code>False</code> — это разные объекты.', 'Shortest: <code>return [s + bonus for s in scores]</code>. The last line must be <code>False</code> — they’re different objects.'),
        starter: 'def with_bonus(scores, bonus):\n    for i in range(len(scores)):\n        scores[i] += bonus\n    return scores\n\nmarks = [10, 12, 9]\nnew = with_bonus(marks, 5)\nprint(marks)\nprint(new)\nprint(marks is new)\n',
        solution: 'def with_bonus(scores, bonus):\n    return [s + bonus for s in scores]\n\nmarks = [10, 12, 9]\nnew = with_bonus(marks, 5)\nprint(marks)\nprint(new)\nprint(marks is new)\n',
        explain: L('<p>Генератор списку <code>[s + bonus for s in scores]</code> будує <b>новий</b> список, а <code>scores</code> лише читає. Тому <code>marks</code> лишається <code>[10, 12, 9]</code>, а <code>marks is new</code> — <code>False</code>: це два різні об’єкти.</p>', '<p>Генератор списка <code>[s + bonus for s in scores]</code> строит <b>новый</b> список, а <code>scores</code> только читает. Поэтому <code>marks</code> остаётся <code>[10, 12, 9]</code>, а <code>marks is new</code> — <code>False</code>: это два разных объекта.</p>', '<p>The comprehension <code>[s + bonus for s in scores]</code> builds a <b>new</b> list and only reads <code>scores</code>. So <code>marks</code> stays <code>[10, 12, 9]</code> and <code>marks is new</code> is <code>False</code>: two different objects.</p>'),
        expected: '[10, 12, 9]\n[15, 17, 14]\nFalse'
      },
      quiz: { q: L('Що виведе код: <code>a = [1]; b = a; b += [2]; print(a)</code>?', 'Что выведет код: <code>a = [1]; b = a; b += [2]; print(a)</code>?', 'What does <code>a = [1]; b = a; b += [2]; print(a)</code> print?'), options: ['[1]', '[1, 2]', '[2]'], answer: 1, explain: L('Для списку <code>+=</code> змінює його на місці, а <code>a</code> і <code>b</code> — той самий список.', 'Для списка <code>+=</code> меняет его на месте, а <code>a</code> и <code>b</code> — один и тот же список.', 'For a list <code>+=</code> changes it in place, and <code>a</code> and <code>b</code> are the same list.') },
      ref: [{ code: 'a is b  /  a == b', d: L('той самий об’єкт / рівні значення', 'тот же объект / равные значения', 'same object / equal values') }, { code: 'xs.copy()  xs[:]  list(xs)', d: L('поверхнева копія', 'поверхностная копия', 'shallow copy') }, { code: 'copy.deepcopy(xs)', d: L('глибока копія', 'глубокая копия', 'deep copy') }]
    },
    {
      id: 'unpacking', chapter: CH8,
      title: L('Розпакування, *args, **kwargs, enumerate і zip', 'Распаковка, *args, **kwargs, enumerate и zip', 'Unpacking, *args, **kwargs, enumerate and zip'),
      theory: L(
        `<p><b>Розпакування</b> — розкласти колекцію по змінних одним рядком:</p>
<pre class="inline-code">x, y = (3, 4)
first, *rest = [1, 2, 3, 4]   # first = 1, rest = [2, 3, 4]
a, b = b, a                   # обмін значеннями</pre>
<h4>Функції з будь-якою кількістю аргументів</h4>
<ul><li><code>*args</code> збирає зайві <b>позиційні</b> аргументи в кортеж.</li><li><code>**kwargs</code> збирає <b>іменовані</b> аргументи (<code>name=…</code>) у словник.</li></ul>
<pre class="inline-code">def show(title, *items, **options):
    print(title, items, options)

show("Bag", "map", "key", color="red")
# Bag ('map', 'key') {'color': 'red'}</pre>
<p>Зірочки працюють і навпаки — <b>розгортають</b> колекцію в аргументи: <code>print(*[1, 2, 3])</code> = <code>print(1, 2, 3)</code>.</p>
<h4>Зручні помічники для циклів</h4>
<ul><li><code>enumerate(xs, start=1)</code> — дає пари <b>(номер, елемент)</b>.</li><li><code>zip(a, b)</code> — йде по двох (і більше) списках <b>паралельно</b>, видаючи пари.</li></ul>`,
        `<p><b>Распаковка</b> — разложить коллекцию по переменным одной строкой:</p>
<pre class="inline-code">x, y = (3, 4)
first, *rest = [1, 2, 3, 4]   # first = 1, rest = [2, 3, 4]
a, b = b, a                   # обмен значениями</pre>
<h4>Функции с любым количеством аргументов</h4>
<ul><li><code>*args</code> собирает лишние <b>позиционные</b> аргументы в кортеж.</li><li><code>**kwargs</code> собирает <b>именованные</b> аргументы (<code>name=…</code>) в словарь.</li></ul>
<pre class="inline-code">def show(title, *items, **options):
    print(title, items, options)

show("Bag", "map", "key", color="red")
# Bag ('map', 'key') {'color': 'red'}</pre>
<p>Звёздочки работают и наоборот — <b>разворачивают</b> коллекцию в аргументы: <code>print(*[1, 2, 3])</code> = <code>print(1, 2, 3)</code>.</p>
<h4>Удобные помощники для циклов</h4>
<ul><li><code>enumerate(xs, start=1)</code> — даёт пары <b>(номер, элемент)</b>.</li><li><code>zip(a, b)</code> — идёт по двум (и более) спискам <b>параллельно</b>, выдавая пары.</li></ul>`,
        `<p><b>Unpacking</b> spreads a collection into variables in one line:</p>
<pre class="inline-code">x, y = (3, 4)
first, *rest = [1, 2, 3, 4]   # first = 1, rest = [2, 3, 4]
a, b = b, a                   # swap values</pre>
<h4>Functions with any number of arguments</h4>
<ul><li><code>*args</code> collects extra <b>positional</b> arguments into a tuple.</li><li><code>**kwargs</code> collects <b>keyword</b> arguments (<code>name=…</code>) into a dict.</li></ul>
<pre class="inline-code">def show(title, *items, **options):
    print(title, items, options)

show("Bag", "map", "key", color="red")
# Bag ('map', 'key') {'color': 'red'}</pre>
<p>Stars also work the other way and <b>spread</b> a collection into arguments: <code>print(*[1, 2, 3])</code> = <code>print(1, 2, 3)</code>.</p>
<h4>Handy loop helpers</h4>
<ul><li><code>enumerate(xs, start=1)</code> yields <b>(number, item)</b> pairs.</li><li><code>zip(a, b)</code> walks two (or more) lists <b>side by side</b>, yielding pairs.</li></ul>`),
      why: L(`<p>Так пишуть справжні Python-програмісти: замість <code>for i in range(len(names)): print(i, names[i])</code> — <code>for i, name in enumerate(names)</code>. Код коротший, читається як речення, і в ньому неможливо помилитися з індексом. А <code>*args</code> і <code>**kwargs</code> — це те, як влаштовані <code>print()</code>, <code>max()</code> і тисячі бібліотечних функцій.</p>`,
        `<p>Так пишут настоящие Python-программисты: вместо <code>for i in range(len(names)): print(i, names[i])</code> — <code>for i, name in enumerate(names)</code>. Код короче, читается как предложение, и в нём невозможно ошибиться с индексом. А <code>*args</code> и <code>**kwargs</code> — это то, как устроены <code>print()</code>, <code>max()</code> и тысячи библиотечных функций.</p>`,
        `<p>This is how real Python programmers write: instead of <code>for i in range(len(names)): print(i, names[i])</code> they write <code>for i, name in enumerate(names)</code>. It’s shorter, reads like a sentence and can’t get the index wrong. And <code>*args</code> / <code>**kwargs</code> are how <code>print()</code>, <code>max()</code> and thousands of library functions work.</p>`),
      mistakes: L(`<ul><li>Кількість змінних не збігається: <code>a, b = [1, 2, 3]</code> → <code>ValueError: too many values to unpack</code>. Допоможе <code>a, *b = …</code>.</li><li><code>zip</code> зупиняється на <b>найкоротшому</b> списку — зайві елементи довшого мовчки зникають.</li><li><code>*args</code> після <code>**kwargs</code> у <code>def</code> — синтаксична помилка: порядок завжди <code>звичайні, *args, **kwargs</code>.</li></ul>`,
        `<ul><li>Количество переменных не совпадает: <code>a, b = [1, 2, 3]</code> → <code>ValueError: too many values to unpack</code>. Поможет <code>a, *b = …</code>.</li><li><code>zip</code> останавливается на <b>самом коротком</b> списке — лишние элементы длинного молча пропадают.</li><li><code>*args</code> после <code>**kwargs</code> в <code>def</code> — синтаксическая ошибка: порядок всегда <code>обычные, *args, **kwargs</code>.</li></ul>`,
        `<ul><li>Counts don’t match: <code>a, b = [1, 2, 3]</code> → <code>ValueError: too many values to unpack</code>. Use <code>a, *b = …</code>.</li><li><code>zip</code> stops at the <b>shortest</b> list — the longer one’s extras silently vanish.</li><li><code>*args</code> after <code>**kwargs</code> in <code>def</code> is a syntax error: the order is always <code>normal, *args, **kwargs</code>.</li></ul>`),
      examples: [
        { title: L('Розпакування', 'Распаковка', 'Unpacking'), code: 'point = (3, 4)\nx, y = point\nprint(x, y)\n\nfirst, *middle, last = [10, 20, 30, 40, 50]\nprint(first, middle, last)\n\na, b = 1, 2\na, b = b, a\nprint(a, b)',
          note: L('Обмін <code>a, b = b, a</code> — без тимчасової змінної.', 'Обмен <code>a, b = b, a</code> — без временной переменной.', 'Swap <code>a, b = b, a</code> — no temp variable.'),
          walk: [L('<code>x, y = point</code> — перший елемент кортежу в <code>x</code>, другий — в <code>y</code>.', '<code>x, y = point</code> — первый элемент кортежа в <code>x</code>, второй — в <code>y</code>.', '<code>x, y = point</code> — first item into <code>x</code>, second into <code>y</code>.'), L('<code>*middle</code> забирає «все, що лишилось посередині» — у список.', '<code>*middle</code> забирает «всё, что осталось посередине» — в список.', '<code>*middle</code> grabs “everything left in the middle” into a list.'), L('<code>a, b = b, a</code>: спершу праворуч збирається кортеж (2, 1), потім розпаковується ліворуч.', '<code>a, b = b, a</code>: сначала справа собирается кортеж (2, 1), потом распаковывается слева.', '<code>a, b = b, a</code>: the right side builds the tuple (2, 1) first, then it unpacks on the left.')] },
        { title: 'enumerate / zip', code: 'players = ["Ann", "Bob", "Kate"]\nscores = [120, 95, 140]\n\nfor place, name in enumerate(players, start=1):\n    print(place, name)\n\nfor name, score in zip(players, scores):\n    print(f"{name}: {score}")\n\nprint(dict(zip(players, scores)))',
          note: L('<code>dict(zip(keys, values))</code> — швидко зібрати словник.', '<code>dict(zip(keys, values))</code> — быстро собрать словарь.', '<code>dict(zip(keys, values))</code> — a quick way to build a dict.') },
        { title: '*args', code: 'def average(*nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(average(10, 12, 9))\nprint(average(5))\nprint(average())\n\nmarks = [7, 8, 9, 10]\nprint(average(*marks))',
          note: L('<code>*marks</code> розгортає список в окремі аргументи.', '<code>*marks</code> разворачивает список в отдельные аргументы.', '<code>*marks</code> spreads the list into separate arguments.') },
        { title: '**kwargs', code: 'def profile(name, **info):\n    print(f"Name: {name}")\n    for key, value in info.items():\n        print(f"  {key}: {value}")\n\nprofile("Ira", age=13, city="Lviv", pet="cat")\nprofile("Max")\n\nsettings = {"age": 14, "city": "Kyiv"}\nprofile("Ann", **settings)',
          note: L('<code>**settings</code> розгортає словник в іменовані аргументи.', '<code>**settings</code> разворачивает словарь в именованные аргументы.', '<code>**settings</code> spreads a dict into keyword arguments.') }
      ],
      task: {
        text: L('Напиши функцію <code>report(title, *scores, **info)</code>. Вона друкує <code>== title ==</code>, потім кожен бал з номером (<code>1. 10</code>…, через <code>enumerate</code>), потім <code>avg: …</code> з одним знаком після коми, а наприкінці кожну пару з <code>info</code> як <code>key: value</code>. Виклик уже є внизу.', 'Напиши функцию <code>report(title, *scores, **info)</code>. Она печатает <code>== title ==</code>, затем каждый балл с номером (<code>1. 10</code>…, через <code>enumerate</code>), затем <code>avg: …</code> с одним знаком после запятой, а в конце каждую пару из <code>info</code> как <code>key: value</code>. Вызов уже есть внизу.', 'Write <code>report(title, *scores, **info)</code>. It prints <code>== title ==</code>, then each score numbered (<code>1. 10</code>…, using <code>enumerate</code>), then <code>avg: …</code> with one decimal, and finally every <code>info</code> pair as <code>key: value</code>. The call is already at the bottom.'),
        how: [L('Заголовок: <code>print(f"== {title} ==")</code>.', 'Заголовок: <code>print(f"== {title} ==")</code>.', 'Header: <code>print(f"== {title} ==")</code>.'), L('Бали: <code>for i, s in enumerate(scores, start=1):</code>', 'Баллы: <code>for i, s in enumerate(scores, start=1):</code>', 'Scores: <code>for i, s in enumerate(scores, start=1):</code>'), L('Середнє: <code>f"avg: {sum(scores) / len(scores):.1f}"</code>.', 'Среднее: <code>f"avg: {sum(scores) / len(scores):.1f}"</code>.', 'Average: <code>f"avg: {sum(scores) / len(scores):.1f}"</code>.'), L('Інфо: <code>for key, value in info.items():</code>', 'Инфо: <code>for key, value in info.items():</code>', 'Info: <code>for key, value in info.items():</code>')],
        hints: [L('<code>scores</code> усередині функції — це кортеж <code>(10, 12, 9)</code>, а <code>info</code> — словник <code>{"teacher": "Olena", "room": 12}</code>.', '<code>scores</code> внутри функции — это кортеж <code>(10, 12, 9)</code>, а <code>info</code> — словарь <code>{"teacher": "Olena", "room": 12}</code>.', 'Inside the function <code>scores</code> is the tuple <code>(10, 12, 9)</code> and <code>info</code> is the dict <code>{"teacher": "Olena", "room": 12}</code>.'), L('У функції чотири частини по черзі: заголовок, цикл з enumerate, середнє, цикл по <code>info.items()</code>.', 'В функции четыре части по очереди: заголовок, цикл с enumerate, среднее, цикл по <code>info.items()</code>.', 'Four parts in order: header, enumerate loop, average, loop over <code>info.items()</code>.')],
        hint: L('Очікуваний вивід: <code>== Math ==</code>, <code>1. 10</code>, <code>2. 12</code>, <code>3. 9</code>, <code>avg: 10.3</code>, <code>teacher: Olena</code>, <code>room: 12</code>.', 'Ожидаемый вывод: <code>== Math ==</code>, <code>1. 10</code>, <code>2. 12</code>, <code>3. 9</code>, <code>avg: 10.3</code>, <code>teacher: Olena</code>, <code>room: 12</code>.', 'Expected output: <code>== Math ==</code>, <code>1. 10</code>, <code>2. 12</code>, <code>3. 9</code>, <code>avg: 10.3</code>, <code>teacher: Olena</code>, <code>room: 12</code>.'),
        starter: 'def report(title, *scores, **info):\n    pass\n\nreport("Math", 10, 12, 9, teacher="Olena", room=12)\n',
        solution: 'def report(title, *scores, **info):\n    print(f"== {title} ==")\n    for i, s in enumerate(scores, start=1):\n        print(f"{i}. {s}")\n    print(f"avg: {sum(scores) / len(scores):.1f}")\n    for key, value in info.items():\n        print(f"{key}: {value}")\n\nreport("Math", 10, 12, 9, teacher="Olena", room=12)\n',
        explain: L('<p>При виклику <code>report("Math", 10, 12, 9, teacher="Olena", room=12)</code> Python розкладає аргументи так: <code>"Math"</code> → <code>title</code>; усі інші позиційні → кортеж <code>scores</code>; усі іменовані → словник <code>info</code>. <code>enumerate(..., start=1)</code> нумерує з одиниці, а <code>:.1f</code> округлює 10.333… до 10.3.</p>', '<p>При вызове <code>report("Math", 10, 12, 9, teacher="Olena", room=12)</code> Python раскладывает аргументы так: <code>"Math"</code> → <code>title</code>; все остальные позиционные → кортеж <code>scores</code>; все именованные → словарь <code>info</code>. <code>enumerate(..., start=1)</code> нумерует с единицы, а <code>:.1f</code> округляет 10.333… до 10.3.</p>', '<p>For <code>report("Math", 10, 12, 9, teacher="Olena", room=12)</code> Python sorts the arguments: <code>"Math"</code> → <code>title</code>; the remaining positional ones → the tuple <code>scores</code>; every keyword one → the dict <code>info</code>. <code>enumerate(..., start=1)</code> counts from one and <code>:.1f</code> rounds 10.333… to 10.3.</p>'),
        expected: '== Math ==\n1. 10\n2. 12\n3. 9\navg: 10.3\nteacher: Olena\nroom: 12',
        must: /\*\w+[\s\S]*\*\*\w+[\s\S]*enumerate/
      },
      quiz: { q: L('Чим буде <code>rest</code> після <code>first, *rest = "abc"</code>?', 'Чем будет <code>rest</code> после <code>first, *rest = "abc"</code>?', 'What is <code>rest</code> after <code>first, *rest = "abc"</code>?'), options: ['"bc"', "['b', 'c']", "('b', 'c')"], answer: 1, explain: L('Змінна із зірочкою при розпакуванні завжди стає <b>списком</b>.', 'Переменная со звёздочкой при распаковке всегда становится <b>списком</b>.', 'A starred variable in unpacking is always a <b>list</b>.') },
      ref: [{ code: 'a, *rest = xs', d: L('розпакування', 'распаковка', 'unpacking') }, { code: 'def f(*args, **kwargs):', d: L('будь-які аргументи', 'любые аргументы', 'any arguments') }, { code: 'for i, x in enumerate(xs, 1):', d: L('з номером', 'с номером', 'with an index') }, { code: 'for a, b in zip(xs, ys):', d: L('паралельно', 'параллельно', 'side by side') }]
    },
    {
      id: 'recursion', chapter: CH8,
      title: L('Рекурсія', 'Рекурсия', 'Recursion'),
      theory: L(
        `<p><b>Рекурсія</b> — коли функція викликає <b>саму себе</b> для меншої версії тієї ж задачі. Як матрьошка: відкрив — а всередині така сама, тільки менша.</p>
<pre class="inline-code">def countdown(n):
    if n == 0:              # 1) базовий випадок — коли зупинитись
        print("Go!")
        return
    print(n)
    countdown(n - 1)        # 2) рекурсивний крок — менша задача

countdown(3)   # 3, 2, 1, Go!</pre>
<p>У кожної рекурсії <b>обов’язково</b> дві частини:</p>
<ol><li><b>Базовий випадок</b> — найпростіша ситуація, де відповідь відома одразу (n == 0, порожній список, лист дерева).</li><li><b>Рекурсивний крок</b> — зведення задачі до меншої і виклик себе.</li></ol>
<p>Python пам’ятає кожен незавершений виклик у <b>стеку викликів</b>. Його розмір обмежений (~1000), тож без базового випадку отримаєш <code>RecursionError</code>.</p>
<p>Рекурсія особливо зручна для <b>вкладених структур</b>: папки в папках, коментарі з відповідями, дерева рішень.</p>`,
        `<p><b>Рекурсия</b> — когда функция вызывает <b>саму себя</b> для меньшей версии той же задачи. Как матрёшка: открыл — а внутри такая же, только меньше.</p>
<pre class="inline-code">def countdown(n):
    if n == 0:              # 1) базовый случай — когда остановиться
        print("Go!")
        return
    print(n)
    countdown(n - 1)        # 2) рекурсивный шаг — меньшая задача

countdown(3)   # 3, 2, 1, Go!</pre>
<p>У каждой рекурсии <b>обязательно</b> две части:</p>
<ol><li><b>Базовый случай</b> — простейшая ситуация, где ответ известен сразу (n == 0, пустой список, лист дерева).</li><li><b>Рекурсивный шаг</b> — сведение задачи к меньшей и вызов себя.</li></ol>
<p>Python помнит каждый незавершённый вызов в <b>стеке вызовов</b>. Его размер ограничен (~1000), так что без базового случая получишь <code>RecursionError</code>.</p>
<p>Рекурсия особенно удобна для <b>вложенных структур</b>: папки в папках, комментарии с ответами, деревья решений.</p>`,
        `<p><b>Recursion</b> is when a function calls <b>itself</b> on a smaller version of the same problem — like nesting dolls: open one and there’s a smaller copy inside.</p>
<pre class="inline-code">def countdown(n):
    if n == 0:              # 1) base case — when to stop
        print("Go!")
        return
    print(n)
    countdown(n - 1)        # 2) recursive step — a smaller problem

countdown(3)   # 3, 2, 1, Go!</pre>
<p>Every recursion <b>must</b> have two parts:</p>
<ol><li>A <b>base case</b> — the simplest situation where the answer is known right away (n == 0, an empty list, a tree leaf).</li><li>A <b>recursive step</b> — shrink the problem and call yourself.</li></ol>
<p>Python keeps every unfinished call on the <b>call stack</b>. It’s limited (~1000 deep), so with no base case you get <code>RecursionError</code>.</p>
<p>Recursion shines on <b>nested structures</b>: folders in folders, comments with replies, decision trees.</p>`),
      why: L(`<p>Спробуй циклом порахувати розмір усіх файлів у папці, де є папки, у яких є папки… Ти не знаєш, скільки рівнів вкладення — цикл тут незручний. Рекурсія ж описує це природно: «розмір папки = сума розмірів її файлів + розміри її підпапок». Так працюють файлові менеджери, пошук у JSON і штучний інтелект у шахах.</p>`,
        `<p>Попробуй циклом посчитать размер всех файлов в папке, где есть папки, в которых есть папки… Ты не знаешь, сколько уровней вложенности — цикл тут неудобен. Рекурсия же описывает это естественно: «размер папки = сумма размеров её файлов + размеры её подпапок». Так работают файловые менеджеры, поиск в JSON и искусственный интеллект в шахматах.</p>`,
        `<p>Try counting the size of every file in a folder that has folders that have folders… You don’t know how deep it goes, so a loop is awkward. Recursion says it naturally: “a folder’s size = its files’ sizes + its subfolders’ sizes”. File managers, JSON search and chess AIs all work this way.</p>`),
      mistakes: L(`<ul><li>Немає базового випадку або він ніколи не досягається (<code>f(n)</code> замість <code>f(n - 1)</code>) → <code>RecursionError</code>.</li><li>Забути <code>return</code> перед рекурсивним викликом: <code>factorial(n - 1) * n</code> обчислиться, але функція поверне <code>None</code>.</li><li>Рекурсивний Фібоначчі «в лоб» для n = 40 рахується хвилини — одні й ті самі значення перераховуються мільйони разів.</li></ul>`,
        `<ul><li>Нет базового случая или он никогда не достигается (<code>f(n)</code> вместо <code>f(n - 1)</code>) → <code>RecursionError</code>.</li><li>Забыть <code>return</code> перед рекурсивным вызовом: <code>factorial(n - 1) * n</code> вычислится, но функция вернёт <code>None</code>.</li><li>Рекурсивный Фибоначчи «в лоб» для n = 40 считается минуты — одни и те же значения пересчитываются миллионы раз.</li></ul>`,
        `<ul><li>No base case, or one that’s never reached (<code>f(n)</code> instead of <code>f(n - 1)</code>) → <code>RecursionError</code>.</li><li>Forgetting <code>return</code> before the recursive call: <code>factorial(n - 1) * n</code> is computed but the function returns <code>None</code>.</li><li>Naive recursive Fibonacci for n = 40 takes minutes — the same values are recomputed millions of times.</li></ul>`),
      examples: [
        { title: L('Факторіал', 'Факториал', 'Factorial'), code: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))\nprint(factorial(10))',
          note: L('5! = 5 · 4 · 3 · 2 · 1 = 120.', '5! = 5 · 4 · 3 · 2 · 1 = 120.', '5! = 5 · 4 · 3 · 2 · 1 = 120.'),
          walk: [L('<code>factorial(5)</code> не знає відповіді й питає <code>factorial(4)</code>, той питає <code>factorial(3)</code>… аж до <code>factorial(1)</code>.', '<code>factorial(5)</code> не знает ответа и спрашивает <code>factorial(4)</code>, тот спрашивает <code>factorial(3)</code>… вплоть до <code>factorial(1)</code>.', '<code>factorial(5)</code> doesn’t know and asks <code>factorial(4)</code>, which asks <code>factorial(3)</code>… down to <code>factorial(1)</code>.'), L('<code>factorial(1)</code> — базовий випадок: одразу повертає 1.', '<code>factorial(1)</code> — базовый случай: сразу возвращает 1.', '<code>factorial(1)</code> is the base case: it returns 1 at once.'), L('Далі відповіді «повертаються вгору»: 2·1 = 2, 3·2 = 6, 4·6 = 24, 5·24 = 120.', 'Дальше ответы «возвращаются наверх»: 2·1 = 2, 3·2 = 6, 4·6 = 24, 5·24 = 120.', 'Then answers come back up: 2·1 = 2, 3·2 = 6, 4·6 = 24, 5·24 = 120.')] },
        { title: L('Сума вкладених списків', 'Сумма вложенных списков', 'Sum of nested lists'), code: 'def deep_sum(items):\n    total = 0\n    for x in items:\n        if isinstance(x, list):\n            total += deep_sum(x)\n        else:\n            total += x\n    return total\n\nprint(deep_sum([1, 2, [3, 4, [5]], 6]))\nprint(deep_sum([[[[10]]]]))',
          note: L('<code>isinstance(x, list)</code> — перевірка, чи це список.', '<code>isinstance(x, list)</code> — проверка, список ли это.', '<code>isinstance(x, list)</code> checks whether x is a list.'),
          walk: [L('Ідемо по елементах. Якщо елемент — число, просто додаємо.', 'Идём по элементам. Если элемент — число, просто прибавляем.', 'Go through the items. A number just gets added.'), L('Якщо елемент — список, викликаємо <code>deep_sum</code> для нього: функція сама розбереться з будь-якою глибиною.', 'Если элемент — список, вызываем <code>deep_sum</code> для него: функция сама разберётся с любой глубиной.', 'A list gets its own <code>deep_sum</code> call, which copes with any depth.'), L('Базовий випадок тут неявний: список без вкладених списків — цикл просто закінчується.', 'Базовый случай тут неявный: список без вложенных списков — цикл просто заканчивается.', 'The base case is implicit: a list without nested lists just ends the loop.')] },
        { title: L('Паліндром', 'Палиндром', 'Palindrome'), code: 'def is_palindrome(s):\n    if len(s) <= 1:\n        return True\n    if s[0] != s[-1]:\n        return False\n    return is_palindrome(s[1:-1])\n\nfor w in ["level", "racecar", "python", "abba"]:\n    print(w, is_palindrome(w))',
          note: L('Порівняли крайні літери — перевіряємо середину.', 'Сравнили крайние буквы — проверяем середину.', 'Compare the ends, then check the middle.') },
        { title: L('Обережно: глибина', 'Осторожно: глубина', 'Careful: depth'), code: 'def forever(n):\n    return forever(n + 1)\n\ntry:\n    forever(0)\nexcept RecursionError as e:\n    print("RecursionError:", e)',
          note: L('Без базового випадку стек переповнюється.', 'Без базового случая стек переполняется.', 'Without a base case the stack overflows.') }
      ],
      task: {
        text: L('Диск зберігається як словник: <b>папка</b> — це словник, <b>файл</b> — це число (розмір у КБ). Напиши дві рекурсивні функції: <code>total_size(folder)</code> — сумарний розмір усіх файлів на будь-якій глибині, і <code>count_files(folder)</code> — кількість файлів. Виклики вже є внизу.', 'Диск хранится как словарь: <b>папка</b> — это словарь, <b>файл</b> — это число (размер в КБ). Напиши две рекурсивные функции: <code>total_size(folder)</code> — суммарный размер всех файлов на любой глубине, и <code>count_files(folder)</code> — количество файлов. Вызовы уже есть внизу.', 'A disk is stored as a dict: a <b>folder</b> is a dict, a <b>file</b> is a number (size in KB). Write two recursive functions: <code>total_size(folder)</code> — the size of every file at any depth, and <code>count_files(folder)</code> — the number of files. The calls are at the bottom.'),
        how: [L('Перебирай значення: <code>for item in folder.values():</code>', 'Перебирай значения: <code>for item in folder.values():</code>', 'Loop over values: <code>for item in folder.values():</code>'), L('Якщо <code>isinstance(item, dict)</code> — це папка: додай результат рекурсивного виклику.', 'Если <code>isinstance(item, dict)</code> — это папка: прибавь результат рекурсивного вызова.', 'If <code>isinstance(item, dict)</code>, it’s a folder: add the recursive result.'), L('Інакше це файл: для розміру додай <code>item</code>, для кількості — 1.', 'Иначе это файл: для размера прибавь <code>item</code>, для количества — 1.', 'Otherwise it’s a file: add <code>item</code> for size, 1 for count.')],
        hints: [L('Почни з функції <code>deep_sum</code> з прикладу 2 — у тебе майже те саме, лише замість списку словник, а замість <code>list</code> перевіряй <code>dict</code>.', 'Начни с функции <code>deep_sum</code> из примера 2 — у тебя почти то же самое, только вместо списка словарь, а вместо <code>list</code> проверяй <code>dict</code>.', 'Start from <code>deep_sum</code> in example 2 — it’s almost the same, just a dict instead of a list, and check <code>dict</code> instead of <code>list</code>.'), L('Каркас: <code>total = 0</code> → цикл з <code>if isinstance(item, dict): total += total_size(item) else: total += item</code> → <code>return total</code>.', 'Каркас: <code>total = 0</code> → цикл с <code>if isinstance(item, dict): total += total_size(item) else: total += item</code> → <code>return total</code>.', 'Skeleton: <code>total = 0</code> → a loop with <code>if isinstance(item, dict): total += total_size(item) else: total += item</code> → <code>return total</code>.')],
        hint: L('Очікувано <code>814</code> і <code>6</code>: 120 + 90 + 300 + 250 + 4 + 50 = 814, файлів шість.', 'Ожидается <code>814</code> и <code>6</code>: 120 + 90 + 300 + 250 + 4 + 50 = 814, файлов шесть.', 'Expected <code>814</code> and <code>6</code>: 120 + 90 + 300 + 250 + 4 + 50 = 814, six files.'),
        starter: 'disk = {\n    "photos": {"cat.jpg": 120, "dog.jpg": 90, "trip": {"a.jpg": 300, "b.jpg": 250}},\n    "notes.txt": 4,\n    "games": {"save1": 50, "empty": {}},\n}\n\ndef total_size(folder):\n    pass\n\ndef count_files(folder):\n    pass\n\nprint(total_size(disk))\nprint(count_files(disk))\n',
        solution: 'disk = {\n    "photos": {"cat.jpg": 120, "dog.jpg": 90, "trip": {"a.jpg": 300, "b.jpg": 250}},\n    "notes.txt": 4,\n    "games": {"save1": 50, "empty": {}},\n}\n\ndef total_size(folder):\n    total = 0\n    for item in folder.values():\n        if isinstance(item, dict):\n            total += total_size(item)\n        else:\n            total += item\n    return total\n\ndef count_files(folder):\n    count = 0\n    for item in folder.values():\n        if isinstance(item, dict):\n            count += count_files(item)\n        else:\n            count += 1\n    return count\n\nprint(total_size(disk))\nprint(count_files(disk))\n',
        explain: L('<p>Кожна функція знає лише одне: «що робити з <b>однією</b> папкою». Файли вона рахує сама, а для кожної підпапки довіряє роботу <b>своїй копії</b>. Порожня папка <code>"empty": {}</code> — це базовий випадок: цикл нічого не робить і повертає 0.</p>', '<p>Каждая функция знает только одно: «что делать с <b>одной</b> папкой». Файлы она считает сама, а для каждой подпапки доверяет работу <b>своей копии</b>. Пустая папка <code>"empty": {}</code> — это базовый случай: цикл ничего не делает и возвращает 0.</p>', '<p>Each function only knows “what to do with <b>one</b> folder”. It counts its own files and trusts <b>a copy of itself</b> with each subfolder. The empty folder <code>"empty": {}</code> is the base case: the loop does nothing and returns 0.</p>'),
        expected: '814\n6',
        must: /isinstance\s*\([\s\S]*dict/
      },
      quiz: { q: L('Що обов’язково має бути в рекурсивній функції?', 'Что обязательно должно быть в рекурсивной функции?', 'What must every recursive function have?'), options: [L('цикл while', 'цикл while', 'a while loop'), L('базовий випадок', 'базовый случай', 'a base case'), L('глобальна змінна', 'глобальная переменная', 'a global variable')], answer: 1, explain: L('Без умови зупинки виклики не закінчаться — <code>RecursionError</code>.', 'Без условия остановки вызовы не закончатся — <code>RecursionError</code>.', 'Without a stop condition calls never end — <code>RecursionError</code>.') },
      ref: [{ code: 'def f(n):\n    if base: return …\n    return … f(smaller)', d: L('шаблон рекурсії', 'шаблон рекурсии', 'recursion pattern') }, { code: 'isinstance(x, dict)', d: L('перевірка типу', 'проверка типа', 'type check') }]
    },
    {
      id: 'generators', chapter: CH8,
      title: L('Ітератори й генератори: yield', 'Итераторы и генераторы: yield', 'Iterators and generators: yield'),
      theory: L(
        `<p>Цикл <code>for</code> працює з будь-яким <b>ітерованим</b> об’єктом — тим, з якого можна брати елементи по одному: список, рядок, словник, файл, <code>range</code>. Під капотом <code>for</code> викликає <code>next()</code>, доки не закінчаться елементи.</p>
<h4>Генератор — функція з yield</h4>
<p>Якщо у функції замість <code>return</code> стоїть <code>yield</code>, вона стає <b>генератором</b>: віддає значення <b>по одному</b> і «засинає» до наступного запиту.</p>
<pre class="inline-code">def count_up(n):
    i = 1
    while i &lt;= n:
        yield i      # віддати i й заснути тут
        i += 1

for x in count_up(3):
    print(x)         # 1, 2, 3</pre>
<ul><li>Генератор <b>лінивий</b>: нічого не рахує заздалегідь і не зберігає весь список у пам’яті.</li><li>Тому він може бути навіть <b>нескінченним</b> — просто зупини цикл через <code>break</code>.</li><li><code>next(gen)</code> бере одне значення вручну; <code>list(gen)</code> — усі одразу.</li><li>Пройти генератор можна <b>лише один раз</b>.</li></ul>
<p><b>Генераторний вираз</b> — як генератор списку, але в круглих дужках: <code>sum(x * x for x in range(10))</code>. Список не створюється — числа рахуються на льоту.</p>`,
        `<p>Цикл <code>for</code> работает с любым <b>итерируемым</b> объектом — тем, из которого можно брать элементы по одному: список, строка, словарь, файл, <code>range</code>. Под капотом <code>for</code> вызывает <code>next()</code>, пока не кончатся элементы.</p>
<h4>Генератор — функция с yield</h4>
<p>Если в функции вместо <code>return</code> стоит <code>yield</code>, она становится <b>генератором</b>: отдаёт значения <b>по одному</b> и «засыпает» до следующего запроса.</p>
<pre class="inline-code">def count_up(n):
    i = 1
    while i &lt;= n:
        yield i      # отдать i и уснуть здесь
        i += 1

for x in count_up(3):
    print(x)         # 1, 2, 3</pre>
<ul><li>Генератор <b>ленивый</b>: ничего не считает заранее и не хранит весь список в памяти.</li><li>Поэтому он может быть даже <b>бесконечным</b> — просто останови цикл через <code>break</code>.</li><li><code>next(gen)</code> берёт одно значение вручную; <code>list(gen)</code> — все сразу.</li><li>Пройти генератор можно <b>только один раз</b>.</li></ul>
<p><b>Генераторное выражение</b> — как генератор списка, но в круглых скобках: <code>sum(x * x for x in range(10))</code>. Список не создаётся — числа считаются на лету.</p>`,
        `<p>A <code>for</code> loop works with any <b>iterable</b> — anything you can take items from one by one: a list, string, dict, file, <code>range</code>. Under the hood <code>for</code> calls <code>next()</code> until the items run out.</p>
<h4>A generator is a function with yield</h4>
<p>If a function uses <code>yield</code> instead of <code>return</code>, it becomes a <b>generator</b>: it hands out values <b>one at a time</b> and “sleeps” until asked for the next.</p>
<pre class="inline-code">def count_up(n):
    i = 1
    while i &lt;= n:
        yield i      # hand out i and sleep here
        i += 1

for x in count_up(3):
    print(x)         # 1, 2, 3</pre>
<ul><li>A generator is <b>lazy</b>: it computes nothing in advance and never stores the whole list.</li><li>So it can even be <b>infinite</b> — just stop the loop with <code>break</code>.</li><li><code>next(gen)</code> takes one value by hand; <code>list(gen)</code> takes them all.</li><li>A generator can be walked <b>only once</b>.</li></ul>
<p>A <b>generator expression</b> is like a list comprehension in round brackets: <code>sum(x * x for x in range(10))</code>. No list is built — numbers are computed on the fly.</p>`),
      why: L(`<p>Уяви файл журналу на 10 ГБ або нескінченний потік подій у грі. Завантажити все в список — не вистачить пам’яті. Генератор бере по одному рядку, обробляє й забуває. Так працюють <code>range</code>, читання файлів, <code>zip</code>, <code>enumerate</code> — усе це ліниві ітератори. Розуміючи генератори, ти пишеш програми, що не «падають» на великих даних.</p>`,
        `<p>Представь файл журнала на 10 ГБ или бесконечный поток событий в игре. Загрузить всё в список — не хватит памяти. Генератор берёт по одной строке, обрабатывает и забывает. Так работают <code>range</code>, чтение файлов, <code>zip</code>, <code>enumerate</code> — всё это ленивые итераторы. Понимая генераторы, ты пишешь программы, которые не «падают» на больших данных.</p>`,
        `<p>Picture a 10 GB log file or an endless stream of game events. Loading everything into a list runs out of memory. A generator takes one line, processes it and forgets it. <code>range</code>, file reading, <code>zip</code> and <code>enumerate</code> are all lazy iterators. Understanding generators lets you write programs that don’t crash on big data.</p>`),
      mistakes: L(`<ul><li>Пройти той самий генератор двічі: другий цикл нічого не виведе — генератор уже «вичерпаний».</li><li><code>print(gen)</code> показує <code>&lt;generator object …&gt;</code>, а не значення: обгорни в <code>list(...)</code>.</li><li><code>list()</code> від нескінченного генератора — програма зависне. Бери частину: <code>itertools.islice(gen, 10)</code>.</li></ul>`,
        `<ul><li>Пройти тот же генератор дважды: второй цикл ничего не выведет — генератор уже «исчерпан».</li><li><code>print(gen)</code> показывает <code>&lt;generator object …&gt;</code>, а не значения: оберни в <code>list(...)</code>.</li><li><code>list()</code> от бесконечного генератора — программа зависнет. Бери часть: <code>itertools.islice(gen, 10)</code>.</li></ul>`,
        `<ul><li>Walking the same generator twice: the second loop prints nothing — it’s already “used up”.</li><li><code>print(gen)</code> shows <code>&lt;generator object …&gt;</code>, not the values: wrap it in <code>list(...)</code>.</li><li><code>list()</code> on an infinite generator hangs the program. Take a slice: <code>itertools.islice(gen, 10)</code>.</li></ul>`),
      examples: [
        { title: L('Як працює yield', 'Как работает yield', 'How yield works'), code: 'def steps():\n    print("  start")\n    yield 1\n    print("  after 1")\n    yield 2\n    print("  after 2")\n\ng = steps()\nprint("created")\nprint(next(g))\nprint(next(g))\nprint(next(g, "done"))',
          note: L('Код генератора виконується шматками — між викликами <code>next</code>.', 'Код генератора выполняется кусками — между вызовами <code>next</code>.', 'Generator code runs in pieces, between <code>next</code> calls.'),
          walk: [L('<code>g = steps()</code> лише <b>створює</b> генератор — «start» ще не надруковано.', '<code>g = steps()</code> только <b>создаёт</b> генератор — «start» ещё не напечатан.', '<code>g = steps()</code> only <b>creates</b> it — “start” isn’t printed yet.'), L('Перший <code>next(g)</code> виконує код до першого <code>yield</code> і повертає 1. Функція «засинає» на цьому рядку.', 'Первый <code>next(g)</code> выполняет код до первого <code>yield</code> и возвращает 1. Функция «засыпает» на этой строке.', 'The first <code>next(g)</code> runs up to the first <code>yield</code> and returns 1. The function sleeps on that line.'), L('Другий <code>next</code> продовжує з того самого місця: друкує «after 1» і віддає 2.', 'Второй <code>next</code> продолжает с того же места: печатает «after 1» и отдаёт 2.', 'The second <code>next</code> resumes there: prints “after 1” and yields 2.'), L('Третій доходить до кінця функції — значень більше немає, тож <code>next(g, "done")</code> повертає запасне "done".', 'Третий доходит до конца функции — значений больше нет, так что <code>next(g, "done")</code> возвращает запасное "done".', 'The third reaches the end — no values left, so <code>next(g, "done")</code> returns the fallback "done".')] },
        { title: L('Нескінченний генератор', 'Бесконечный генератор', 'Infinite generator'), code: 'def evens():\n    n = 0\n    while True:\n        yield n\n        n += 2\n\nfor x in evens():\n    if x > 10:\n        break\n    print(x, end=" ")\nprint()',
          note: L('<code>while True</code> безпечний: значення беруться лише на запит.', '<code>while True</code> безопасен: значения берутся только по запросу.', '<code>while True</code> is safe: values are taken only on request.') },
        { title: L('Читання по шматках', 'Чтение по кусочкам', 'Reading in chunks'), code: 'def chunks(items, size):\n    for i in range(0, len(items), size):\n        yield items[i:i + size]\n\nteam = ["Ann", "Bob", "Kate", "Max", "Ira", "Oleg", "Liza"]\nfor group in chunks(team, 3):\n    print(group)',
          note: L('Розбиваємо список на групи по 3.', 'Разбиваем список на группы по 3.', 'Split a list into groups of 3.') },
        { title: L('Генераторний вираз', 'Генераторное выражение', 'Generator expression'), code: 'nums = range(1, 1_000_001)\nprint(sum(x * x for x in nums if x % 7 == 0))\n\nsquares = (x * x for x in range(5))\nprint(list(squares))\nprint(list(squares))',
          note: L('Другий <code>list(squares)</code> порожній — генератор вичерпано.', 'Второй <code>list(squares)</code> пустой — генератор исчерпан.', 'The second <code>list(squares)</code> is empty — the generator is used up.') }
      ],
      task: {
        text: L('Напиши два генератори: <code>countdown(n)</code> — віддає числа від n до 1, і <code>fib()</code> — <b>нескінченний</b> генератор чисел Фібоначчі (0, 1, 1, 2, 3, 5…). Виведи <code>list(countdown(5))</code>, потім перші 10 чисел Фібоначчі через пробіл (зупини цикл через <code>break</code>), а потім суму квадратів чисел від 1 до 10 <b>генераторним виразом</b>.', 'Напиши два генератора: <code>countdown(n)</code> — отдаёт числа от n до 1, и <code>fib()</code> — <b>бесконечный</b> генератор чисел Фибоначчи (0, 1, 1, 2, 3, 5…). Выведи <code>list(countdown(5))</code>, затем первые 10 чисел Фибоначчи через пробел (останови цикл через <code>break</code>), а потом сумму квадратов чисел от 1 до 10 <b>генераторным выражением</b>.', 'Write two generators: <code>countdown(n)</code> yields n down to 1, and <code>fib()</code> is an <b>infinite</b> Fibonacci generator (0, 1, 1, 2, 3, 5…). Print <code>list(countdown(5))</code>, then the first 10 Fibonacci numbers separated by spaces (stop the loop with <code>break</code>), then the sum of squares of 1–10 using a <b>generator expression</b>.'),
        how: [L('<code>countdown</code>: <code>while n &gt; 0: yield n; n -= 1</code>', '<code>countdown</code>: <code>while n &gt; 0: yield n; n -= 1</code>', '<code>countdown</code>: <code>while n &gt; 0: yield n; n -= 1</code>'), L('<code>fib</code>: <code>a, b = 0, 1</code>, потім у <code>while True</code>: <code>yield a</code> і <code>a, b = b, a + b</code>.', '<code>fib</code>: <code>a, b = 0, 1</code>, затем в <code>while True</code>: <code>yield a</code> и <code>a, b = b, a + b</code>.', '<code>fib</code>: <code>a, b = 0, 1</code>, then in <code>while True</code>: <code>yield a</code> and <code>a, b = b, a + b</code>.'), L('Для 10 чисел: <code>for i, x in enumerate(fib()):</code> — і <code>break</code>, коли <code>i == 10</code>.', 'Для 10 чисел: <code>for i, x in enumerate(fib()):</code> — и <code>break</code>, когда <code>i == 10</code>.', 'For 10 numbers: <code>for i, x in enumerate(fib()):</code> — <code>break</code> when <code>i == 10</code>.'), L('Друк в один рядок: <code>print(x, end=" ")</code>, а після циклу — порожній <code>print()</code>.', 'Печать в одну строку: <code>print(x, end=" ")</code>, а после цикла — пустой <code>print()</code>.', 'One line: <code>print(x, end=" ")</code>, then an empty <code>print()</code> after the loop.')],
        hints: [L('Генератор — це звичайна функція, у якій є <code>yield</code>. Не потрібно створювати список чи писати <code>return</code>.', 'Генератор — это обычная функция, в которой есть <code>yield</code>. Не нужно создавать список или писать <code>return</code>.', 'A generator is a normal function containing <code>yield</code>. No list, no <code>return</code> needed.'), L('Сума квадратів: <code>sum(x * x for x in range(1, 11))</code> — зверни увагу, що квадратних дужок немає.', 'Сумма квадратов: <code>sum(x * x for x in range(1, 11))</code> — обрати внимание, что квадратных скобок нет.', 'Sum of squares: <code>sum(x * x for x in range(1, 11))</code> — note there are no square brackets.')],
        hint: L('Очікувано: <code>[5, 4, 3, 2, 1]</code>, <code>0 1 1 2 3 5 8 13 21 34</code>, <code>385</code>.', 'Ожидается: <code>[5, 4, 3, 2, 1]</code>, <code>0 1 1 2 3 5 8 13 21 34</code>, <code>385</code>.', 'Expected: <code>[5, 4, 3, 2, 1]</code>, <code>0 1 1 2 3 5 8 13 21 34</code>, <code>385</code>.'),
        starter: 'def countdown(n):\n    pass\n\ndef fib():\n    pass\n\n',
        solution: 'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\ndef fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\nprint(list(countdown(5)))\nfor i, x in enumerate(fib()):\n    if i == 10:\n        break\n    print(x, end=" ")\nprint()\nprint(sum(x * x for x in range(1, 11)))\n',
        explain: L('<p><code>fib()</code> ніколи не закінчується сам, але це не проблема: цикл бере значення лише поки <code>i &lt; 10</code>, а потім <code>break</code> зупиняє його. Генератор «спить» на <code>yield</code> і більше не прокидається. <code>sum(...)</code> отримує квадрати по одному й ніде не зберігає список.</p>', '<p><code>fib()</code> никогда не заканчивается сам, но это не проблема: цикл берёт значения только пока <code>i &lt; 10</code>, а потом <code>break</code> его останавливает. Генератор «спит» на <code>yield</code> и больше не просыпается. <code>sum(...)</code> получает квадраты по одному и нигде не хранит список.</p>', '<p><code>fib()</code> never ends on its own, and that’s fine: the loop only takes values while <code>i &lt; 10</code>, then <code>break</code> stops it. The generator sleeps at <code>yield</code> and never wakes up again. <code>sum(...)</code> gets the squares one by one and never stores a list.</p>'),
        expected: '[5, 4, 3, 2, 1]\n0 1 1 2 3 5 8 13 21 34\n385',
        must: /def\s+countdown[\s\S]*yield[\s\S]*def\s+fib[\s\S]*yield/
      },
      quiz: { q: L('Що надрукує <code>g = (x for x in [1, 2]); print(list(g), list(g))</code>?', 'Что напечатает <code>g = (x for x in [1, 2]); print(list(g), list(g))</code>?', 'What does <code>g = (x for x in [1, 2]); print(list(g), list(g))</code> print?'), options: ['[1, 2] [1, 2]', '[1, 2] []', '[] []'], answer: 1, explain: L('Генератор проходиться лише один раз: другий <code>list</code> отримує порожнечу.', 'Генератор проходится только один раз: второй <code>list</code> получает пустоту.', 'A generator is walked only once: the second <code>list</code> gets nothing.') },
      ref: [{ code: 'def gen():\n    yield x', d: L('генератор', 'генератор', 'generator') }, { code: 'next(g, default)', d: L('наступне значення', 'следующее значение', 'next value') }, { code: 'sum(x for x in xs)', d: L('генераторний вираз', 'генераторное выражение', 'generator expression') }]
    },
    {
      id: 'decorators', chapter: CH8,
      title: L('Функції як об’єкти та декоратори', 'Функции как объекты и декораторы', 'Functions as objects and decorators'),
      theory: L(
        `<p>У Python функція — це такий самий <b>об’єкт</b>, як число чи список. Її можна покласти в змінну, передати в іншу функцію або <b>повернути</b> з функції:</p>
<pre class="inline-code">def shout(text):
    return text.upper() + "!"

say = shout            # без дужок — сама функція, не виклик
print(say("hi"))       # HI!</pre>
<h4>Функція всередині функції (замикання)</h4>
<pre class="inline-code">def make_multiplier(k):
    def multiply(x):
        return x * k   # k «запам’ятовується»
    return multiply

double = make_multiplier(2)
print(double(21))      # 42</pre>
<h4>Декоратор</h4>
<p><b>Декоратор</b> — функція, яка приймає функцію і повертає її «покращену» версію-обгортку. Запис <code>@name</code> над <code>def</code> — це скорочення для <code>f = name(f)</code>:</p>
<pre class="inline-code">def loud(func):
    def wrapper(*args):
        print("Calling", func.__name__)
        return func(*args)
    return wrapper

@loud
def add(a, b):
    return a + b

add(2, 3)   # Calling add → 5</pre>
<p>Обгортка зазвичай приймає <code>*args, **kwargs</code>, щоб підійти до будь-якої функції, і обов’язково <b>повертає</b> результат оригіналу.</p>`,
        `<p>В Python функция — это такой же <b>объект</b>, как число или список. Её можно положить в переменную, передать в другую функцию или <b>вернуть</b> из функции:</p>
<pre class="inline-code">def shout(text):
    return text.upper() + "!"

say = shout            # без скобок — сама функция, не вызов
print(say("hi"))       # HI!</pre>
<h4>Функция внутри функции (замыкание)</h4>
<pre class="inline-code">def make_multiplier(k):
    def multiply(x):
        return x * k   # k «запоминается»
    return multiply

double = make_multiplier(2)
print(double(21))      # 42</pre>
<h4>Декоратор</h4>
<p><b>Декоратор</b> — функция, которая принимает функцию и возвращает её «улучшенную» версию-обёртку. Запись <code>@name</code> над <code>def</code> — это сокращение для <code>f = name(f)</code>:</p>
<pre class="inline-code">def loud(func):
    def wrapper(*args):
        print("Calling", func.__name__)
        return func(*args)
    return wrapper

@loud
def add(a, b):
    return a + b

add(2, 3)   # Calling add → 5</pre>
<p>Обёртка обычно принимает <code>*args, **kwargs</code>, чтобы подойти к любой функции, и обязательно <b>возвращает</b> результат оригинала.</p>`,
        `<p>In Python a function is an <b>object</b> just like a number or a list. You can store it in a variable, pass it to another function, or <b>return</b> it from one:</p>
<pre class="inline-code">def shout(text):
    return text.upper() + "!"

say = shout            # no brackets — the function itself, not a call
print(say("hi"))       # HI!</pre>
<h4>A function inside a function (closure)</h4>
<pre class="inline-code">def make_multiplier(k):
    def multiply(x):
        return x * k   # k is “remembered”
    return multiply

double = make_multiplier(2)
print(double(21))      # 42</pre>
<h4>Decorators</h4>
<p>A <b>decorator</b> takes a function and returns an “improved” wrapper around it. Writing <code>@name</code> above <code>def</code> is shorthand for <code>f = name(f)</code>:</p>
<pre class="inline-code">def loud(func):
    def wrapper(*args):
        print("Calling", func.__name__)
        return func(*args)
    return wrapper

@loud
def add(a, b):
    return a + b

add(2, 3)   # Calling add → 5</pre>
<p>The wrapper usually takes <code>*args, **kwargs</code> to fit any function, and must <b>return</b> the original’s result.</p>`),
      why: L(`<p>Декоратори додають поведінку, не чіпаючи код функції: виміряти час, записати в журнал, перевірити, чи гравець увійшов, кешувати відповідь. У веб-фреймворках Flask і FastAPI сторінки сайту описують саме декораторами: <code>@app.get("/")</code>. Побачивши <code>@</code>, ти тепер знаєш, що відбувається всередині.</p>`,
        `<p>Декораторы добавляют поведение, не трогая код функции: замерить время, записать в журнал, проверить, вошёл ли игрок, кешировать ответ. В веб-фреймворках Flask и FastAPI страницы сайта описывают именно декораторами: <code>@app.get("/")</code>. Увидев <code>@</code>, ты теперь знаешь, что происходит внутри.</p>`,
        `<p>Decorators add behaviour without touching the function’s code: timing, logging, checking a player is logged in, caching. Flask and FastAPI define web pages with decorators: <code>@app.get("/")</code>. Now when you see <code>@</code>, you know what happens inside.</p>`),
      mistakes: L(`<ul><li><code>return wrapper()</code> замість <code>return wrapper</code> — повертається результат виклику, а не функція.</li><li>Обгортка не повертає <code>func(*args)</code> — задекорована функція раптом повертає <code>None</code>.</li><li><code>say = shout()</code> замість <code>say = shout</code> — дужки викликають функцію.</li></ul>`,
        `<ul><li><code>return wrapper()</code> вместо <code>return wrapper</code> — возвращается результат вызова, а не функция.</li><li>Обёртка не возвращает <code>func(*args)</code> — задекорированная функция вдруг возвращает <code>None</code>.</li><li><code>say = shout()</code> вместо <code>say = shout</code> — скобки вызывают функцию.</li></ul>`,
        `<ul><li><code>return wrapper()</code> instead of <code>return wrapper</code> returns a call result, not the function.</li><li>The wrapper doesn’t return <code>func(*args)</code> — the decorated function suddenly returns <code>None</code>.</li><li><code>say = shout()</code> instead of <code>say = shout</code> — the brackets call it.</li></ul>`),
      examples: [
        { title: L('Функція у змінній і списку', 'Функция в переменной и списке', 'Functions in variables and lists'), code: 'def hello(name):\n    return f"Hello, {name}"\n\ndef bye(name):\n    return f"Bye, {name}"\n\ngreeting = hello\nprint(greeting("Ann"))\n\nfor f in [hello, bye, str.upper]:\n    print(f.__name__, "->", f("max"))',
          note: L('<code>f.__name__</code> — ім’я функції.', '<code>f.__name__</code> — имя функции.', '<code>f.__name__</code> is the function’s name.') },
        { title: L('Замикання-лічильник', 'Замыкание-счётчик', 'Closure counter'), code: 'def make_counter():\n    count = 0\n    def click():\n        nonlocal count\n        count += 1\n        return count\n    return click\n\nlikes = make_counter()\nviews = make_counter()\nlikes(); likes()\nviews()\nprint("likes:", likes(), "views:", views())',
          note: L('<code>nonlocal</code> дозволяє змінити змінну зовнішньої функції.', '<code>nonlocal</code> позволяет изменить переменную внешней функции.', '<code>nonlocal</code> lets you change the outer function’s variable.'),
          walk: [L('Кожен виклик <code>make_counter()</code> створює <b>свою</b> змінну <code>count</code> і свою функцію <code>click</code>.', 'Каждый вызов <code>make_counter()</code> создаёт <b>свою</b> переменную <code>count</code> и свою функцию <code>click</code>.', 'Each <code>make_counter()</code> call creates <b>its own</b> <code>count</code> and its own <code>click</code>.'), L('<code>click</code> «замикає» в собі <code>count</code> — змінна живе далі, хоча <code>make_counter</code> уже завершилась.', '<code>click</code> «замыкает» в себе <code>count</code> — переменная живёт дальше, хотя <code>make_counter</code> уже завершилась.', '<code>click</code> “closes over” <code>count</code> — it lives on after <code>make_counter</code> finished.'), L('Тому <code>likes</code> дорахував до 3, а <code>views</code> — до 2: лічильники незалежні.', 'Поэтому <code>likes</code> досчитал до 3, а <code>views</code> — до 2: счётчики независимы.', 'So <code>likes</code> reaches 3 and <code>views</code> 2: independent counters.')] },
        { title: L('Декоратор-таймер', 'Декоратор-таймер', 'Timer decorator'), code: 'import time\n\ndef timer(func):\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = func(*args, **kwargs)\n        ms = (time.perf_counter() - start) * 1000\n        print(f"{func.__name__} took {ms:.0f} ms" if ms > 1 else f"{func.__name__} was fast")\n        return result\n    return wrapper\n\n@timer\ndef total(n):\n    return sum(range(n))\n\nprint(total(10))\nprint(total(5_000_000))',
          note: L('Код <code>total</code> не змінився — вимірювання додав декоратор.', 'Код <code>total</code> не изменился — замер добавил декоратор.', '<code>total</code> is unchanged — the decorator added the timing.') },
        { title: L('Перевірка доступу', 'Проверка доступа', 'Access check'), code: 'user = {"name": "Ira", "admin": False}\n\ndef admin_only(func):\n    def wrapper(*args):\n        if not user["admin"]:\n            print("Access denied for", user["name"])\n            return None\n        return func(*args)\n    return wrapper\n\n@admin_only\ndef delete_all():\n    print("Everything deleted!")\n\ndelete_all()\nuser["admin"] = True\ndelete_all()',
          note: L('Декоратор може взагалі не викликати оригінал.', 'Декоратор может вообще не вызывать оригинал.', 'A decorator may skip the original entirely.') }
      ],
      task: {
        text: L('Напиши декоратор <code>log</code>. Перед викликом він друкує <code>call назва(аргументи)</code> (аргументи через кому й пробіл), після — <code>-&gt; результат</code>, і повертає результат. Функції <code>add</code> і <code>square</code> та їхні виклики вже є — лише допиши <code>log</code>.', 'Напиши декоратор <code>log</code>. Перед вызовом он печатает <code>call имя(аргументы)</code> (аргументы через запятую и пробел), после — <code>-&gt; результат</code>, и возвращает результат. Функции <code>add</code> и <code>square</code> и их вызовы уже есть — только допиши <code>log</code>.', 'Write a decorator <code>log</code>. Before the call it prints <code>call name(args)</code> (args separated by comma and space), after it prints <code>-&gt; result</code>, and returns the result. <code>add</code>, <code>square</code> and their calls are already there — just write <code>log</code>.'),
        how: [L('Каркас: <code>def log(func):</code> → усередині <code>def wrapper(*args):</code> → <code>return wrapper</code>.', 'Каркас: <code>def log(func):</code> → внутри <code>def wrapper(*args):</code> → <code>return wrapper</code>.', 'Skeleton: <code>def log(func):</code> → inside <code>def wrapper(*args):</code> → <code>return wrapper</code>.'), L('Аргументи як текст: <code>", ".join(str(a) for a in args)</code>.', 'Аргументы как текст: <code>", ".join(str(a) for a in args)</code>.', 'Args as text: <code>", ".join(str(a) for a in args)</code>.'), L('Ім’я функції — <code>func.__name__</code>.', 'Имя функции — <code>func.__name__</code>.', 'The function name is <code>func.__name__</code>.'), L('Виклич оригінал: <code>result = func(*args)</code>, надрукуй <code>-&gt; result</code> і <code>return result</code>.', 'Вызови оригинал: <code>result = func(*args)</code>, напечатай <code>-&gt; result</code> и <code>return result</code>.', 'Call the original: <code>result = func(*args)</code>, print <code>-&gt; result</code> and <code>return result</code>.')],
        hints: [L('Подивись на приклад «Декоратор-таймер»: у тебе та сама будова, лише замість вимірювання часу — два <code>print</code>.', 'Посмотри на пример «Декоратор-таймер»: у тебя то же устройство, только вместо замера времени — два <code>print</code>.', 'Look at the “Timer decorator” example: same structure, just two <code>print</code>s instead of timing.'), L('Перший друк: <code>print(f"call {func.__name__}({text})")</code>, де <code>text</code> — аргументи, склеєні через <code>", "</code>.', 'Первая печать: <code>print(f"call {func.__name__}({text})")</code>, где <code>text</code> — аргументы, склеенные через <code>", "</code>.', 'First print: <code>print(f"call {func.__name__}({text})")</code>, where <code>text</code> is the args joined with <code>", "</code>.')],
        hint: L('Останній рядок програми друкує <code>total: 21</code> — якщо там <code>None</code>, обгортка забула <code>return result</code>.', 'Последняя строка программы печатает <code>total: 21</code> — если там <code>None</code>, обёртка забыла <code>return result</code>.', 'The last line prints <code>total: 21</code> — if it says <code>None</code>, the wrapper forgot <code>return result</code>.'),
        starter: 'def log(func):\n    pass\n\n@log\ndef add(a, b):\n    return a + b\n\n@log\ndef square(x):\n    return x * x\n\ntotal = add(2, 3) + square(4)\nprint("total:", total)\n',
        solution: 'def log(func):\n    def wrapper(*args):\n        text = ", ".join(str(a) for a in args)\n        print(f"call {func.__name__}({text})")\n        result = func(*args)\n        print(f"-> {result}")\n        return result\n    return wrapper\n\n@log\ndef add(a, b):\n    return a + b\n\n@log\ndef square(x):\n    return x * x\n\ntotal = add(2, 3) + square(4)\nprint("total:", total)\n',
        explain: L('<p><code>@log</code> над <code>add</code> означає <code>add = log(add)</code>: тепер ім’я <code>add</code> вказує на <code>wrapper</code>, а оригінал схований у <code>func</code>. Виклик <code>add(2, 3)</code> потрапляє в <code>wrapper(2, 3)</code>: той друкує, викликає справжню функцію, друкує результат і повертає його — тому <code>total</code> = 5 + 16 = 21.</p>', '<p><code>@log</code> над <code>add</code> означает <code>add = log(add)</code>: теперь имя <code>add</code> указывает на <code>wrapper</code>, а оригинал спрятан в <code>func</code>. Вызов <code>add(2, 3)</code> попадает в <code>wrapper(2, 3)</code>: тот печатает, вызывает настоящую функцию, печатает результат и возвращает его — поэтому <code>total</code> = 5 + 16 = 21.</p>', '<p><code>@log</code> above <code>add</code> means <code>add = log(add)</code>: the name <code>add</code> now points at <code>wrapper</code> and the original hides in <code>func</code>. <code>add(2, 3)</code> runs <code>wrapper(2, 3)</code>, which prints, calls the real function, prints the result and returns it — so <code>total</code> = 5 + 16 = 21.</p>'),
        expected: 'call add(2, 3)\n-> 5\ncall square(4)\n-> 16\ntotal: 21',
        must: /def\s+log\s*\(\s*\w+\s*\)[\s\S]*def\s+\w+\s*\([\s\S]*return\s+\w+/
      },
      quiz: { q: L('Чому дорівнює запис <code>@deco</code> над <code>def f()</code>?', 'Чему равна запись <code>@deco</code> над <code>def f()</code>?', 'What is <code>@deco</code> above <code>def f()</code> equivalent to?'), options: ['f = deco()', 'f = deco(f)', 'deco = f(deco)'], answer: 1, explain: L('Декоратор отримує функцію і повертає нову, яка займає її ім’я.', 'Декоратор получает функцию и возвращает новую, которая занимает её имя.', 'The decorator receives the function and returns a new one that takes its name.') },
      ref: [{ code: 'g = f   # без дужок', d: L('функція як значення', 'функция как значение', 'function as a value') }, { code: 'def deco(func):\n    def wrapper(*a, **kw):\n        return func(*a, **kw)\n    return wrapper', d: L('шаблон декоратора', 'шаблон декоратора', 'decorator template') }, { code: 'nonlocal x', d: L('змінити змінну зовнішньої функції', 'изменить переменную внешней функции', 'change an outer variable') }]
    },
    {
      id: 'collections', chapter: CH8,
      title: L('Модуль collections: Counter, defaultdict, deque', 'Модуль collections: Counter, defaultdict, deque', 'The collections module: Counter, defaultdict, deque'),
      theory: L(
        `<p>Модуль <code>collections</code> — набір «прокачаних» колекцій для типових задач:</p>
<table class="mini"><tr><td><code>Counter(xs)</code></td><td>рахує, скільки разів трапляється кожен елемент. <code>.most_common(n)</code> — топ-n.</td></tr><tr><td><code>defaultdict(list)</code></td><td>словник, у якому відсутній ключ <b>автоматично</b> отримує значення за замовчуванням (<code>[]</code>, <code>0</code>…).</td></tr><tr><td><code>deque</code></td><td>черга, з якої швидко додавати й забирати <b>з обох кінців</b>: <code>append</code>, <code>appendleft</code>, <code>popleft</code>. <code>deque(maxlen=3)</code> пам’ятає лише 3 останні.</td></tr><tr><td><code>namedtuple</code></td><td>кортеж з іменованими полями: <code>p.x</code> замість <code>p[0]</code>.</td></tr></table>
<pre class="inline-code">from collections import Counter, defaultdict

votes = Counter(["cat", "dog", "cat"])
print(votes["cat"])          # 2

groups = defaultdict(list)
groups["7A"].append("Ann")   # без KeyError!</pre>`,
        `<p>Модуль <code>collections</code> — набор «прокачанных» коллекций для типичных задач:</p>
<table class="mini"><tr><td><code>Counter(xs)</code></td><td>считает, сколько раз встречается каждый элемент. <code>.most_common(n)</code> — топ-n.</td></tr><tr><td><code>defaultdict(list)</code></td><td>словарь, в котором отсутствующий ключ <b>автоматически</b> получает значение по умолчанию (<code>[]</code>, <code>0</code>…).</td></tr><tr><td><code>deque</code></td><td>очередь, в которую быстро добавлять и забирать <b>с обоих концов</b>: <code>append</code>, <code>appendleft</code>, <code>popleft</code>. <code>deque(maxlen=3)</code> помнит только 3 последних.</td></tr><tr><td><code>namedtuple</code></td><td>кортеж с именованными полями: <code>p.x</code> вместо <code>p[0]</code>.</td></tr></table>
<pre class="inline-code">from collections import Counter, defaultdict

votes = Counter(["cat", "dog", "cat"])
print(votes["cat"])          # 2

groups = defaultdict(list)
groups["7A"].append("Ann")   # без KeyError!</pre>`,
        `<p>The <code>collections</code> module offers “levelled-up” collections for common jobs:</p>
<table class="mini"><tr><td><code>Counter(xs)</code></td><td>counts how often each item occurs. <code>.most_common(n)</code> gives the top n.</td></tr><tr><td><code>defaultdict(list)</code></td><td>a dict where a missing key <b>automatically</b> gets a default (<code>[]</code>, <code>0</code>…).</td></tr><tr><td><code>deque</code></td><td>a queue that adds and removes quickly <b>at both ends</b>: <code>append</code>, <code>appendleft</code>, <code>popleft</code>. <code>deque(maxlen=3)</code> keeps only the last 3.</td></tr><tr><td><code>namedtuple</code></td><td>a tuple with named fields: <code>p.x</code> instead of <code>p[0]</code>.</td></tr></table>
<pre class="inline-code">from collections import Counter, defaultdict

votes = Counter(["cat", "dog", "cat"])
print(votes["cat"])          # 2

groups = defaultdict(list)
groups["7A"].append("Ann")   # no KeyError!</pre>`),
      why: L(`<p>«Яке слово найчастіше?», «розклади учнів по класах», «останні 5 ходів гравця» — такі задачі трапляються постійно. Звичайним словником кожна займає 5–7 рядків з перевірками <code>if key in d</code>. З <code>Counter</code> і <code>defaultdict</code> — один-два рядки, і помилитися важче. Знати стандартну бібліотеку — половина вміння програмувати на Python.</p>`,
        `<p>«Какое слово чаще всего?», «разложи учеников по классам», «последние 5 ходов игрока» — такие задачи встречаются постоянно. Обычным словарём каждая занимает 5–7 строк с проверками <code>if key in d</code>. С <code>Counter</code> и <code>defaultdict</code> — одна-две строки, и ошибиться труднее. Знать стандартную библиотеку — половина умения программировать на Python.</p>`,
        `<p>“Which word is most common?”, “group students by class”, “the player’s last 5 moves” — these come up all the time. With a plain dict each takes 5–7 lines of <code>if key in d</code> checks. With <code>Counter</code> and <code>defaultdict</code> it’s one or two lines and harder to get wrong. Knowing the standard library is half of being good at Python.</p>`),
      mistakes: L(`<ul><li><code>defaultdict([])</code> замість <code>defaultdict(list)</code> — потрібно передати <b>функцію</b>, що створює значення, а не саме значення.</li><li>Забути <code>from collections import …</code> → <code>NameError</code>.</li><li><code>list.pop(0)</code> у великому циклі повільний — для черги бери <code>deque.popleft()</code>.</li></ul>`,
        `<ul><li><code>defaultdict([])</code> вместо <code>defaultdict(list)</code> — нужно передать <b>функцию</b>, создающую значение, а не само значение.</li><li>Забыть <code>from collections import …</code> → <code>NameError</code>.</li><li><code>list.pop(0)</code> в большом цикле медленный — для очереди бери <code>deque.popleft()</code>.</li></ul>`,
        `<ul><li><code>defaultdict([])</code> instead of <code>defaultdict(list)</code> — pass a <b>function</b> that makes the value, not the value itself.</li><li>Forgetting <code>from collections import …</code> → <code>NameError</code>.</li><li><code>list.pop(0)</code> in a big loop is slow — use <code>deque.popleft()</code> for queues.</li></ul>`),
      examples: [
        { title: 'Counter', code: 'from collections import Counter\n\ntext = "the cat and the dog and the bird"\nwords = Counter(text.split())\nprint(words.most_common(2))\nprint(words["cat"], words["fish"])\n\nletters = Counter("mississippi")\nprint(letters)',
          note: L('Для відсутнього ключа Counter повертає 0, а не помилку.', 'Для отсутствующего ключа Counter возвращает 0, а не ошибку.', 'Counter returns 0 for a missing key instead of an error.') },
        { title: 'defaultdict', code: 'from collections import defaultdict\n\npets = [("Ann", "cat"), ("Bob", "dog"), ("Kate", "cat"), ("Max", "fish")]\n\nby_kind = defaultdict(list)\nfor owner, kind in pets:\n    by_kind[kind].append(owner)\nprint(dict(by_kind))\n\ncount = defaultdict(int)\nfor _, kind in pets:\n    count[kind] += 1\nprint(dict(count))',
          note: L('<code>int()</code> дає 0, <code>list()</code> — порожній список.', '<code>int()</code> даёт 0, <code>list()</code> — пустой список.', '<code>int()</code> gives 0, <code>list()</code> an empty list.'),
          walk: [L('Звичайний словник на <code>by_kind["cat"].append(...)</code> упав би з <code>KeyError</code>: ключа "cat" ще немає.', 'Обычный словарь на <code>by_kind["cat"].append(...)</code> упал бы с <code>KeyError</code>: ключа "cat" ещё нет.', 'A plain dict would crash on <code>by_kind["cat"].append(...)</code> with <code>KeyError</code>: no "cat" yet.'), L('<code>defaultdict(list)</code> бачить, що ключа немає, викликає <code>list()</code> і кладе туди <code>[]</code> — а потім уже <code>append</code>.', '<code>defaultdict(list)</code> видит, что ключа нет, вызывает <code>list()</code> и кладёт туда <code>[]</code> — а потом уже <code>append</code>.', '<code>defaultdict(list)</code> sees the missing key, calls <code>list()</code>, stores <code>[]</code>, then appends.'), L('<code>dict(...)</code> лише для гарного друку.', '<code>dict(...)</code> только для красивой печати.', '<code>dict(...)</code> is just for nicer printing.')] },
        { title: 'deque', code: 'from collections import deque\n\nqueue = deque(["Ann", "Bob"])\nqueue.append("Kate")\nqueue.appendleft("VIP")\nprint(queue.popleft(), "is served")\nprint(list(queue))\n\nlast_moves = deque(maxlen=3)\nfor move in ["up", "up", "left", "down", "right"]:\n    last_moves.append(move)\nprint(list(last_moves))',
          note: L('<code>maxlen=3</code> сам викидає найстаріші.', '<code>maxlen=3</code> сам выкидывает самые старые.', '<code>maxlen=3</code> drops the oldest by itself.') },
        { title: 'namedtuple', code: 'from collections import namedtuple\n\nPoint = namedtuple("Point", ["x", "y"])\np = Point(3, 4)\nprint(p)\nprint(p.x + p.y)\nx, y = p\nprint(x, y)',
          note: L('Читається як об’єкт, працює як кортеж.', 'Читается как объект, работает как кортеж.', 'Reads like an object, works like a tuple.') }
      ],
      task: {
        text: L('1) За допомогою <code>Counter</code> знайди дві найпопулярніші страви зі списку <code>votes</code> і виведи <code>most_common(2)</code>. 2) За допомогою <code>defaultdict(list)</code> розклади учнів зі списку <code>students</code> по класах і виведи <code>dict(groups)</code>. 3) Виведи, скільки голосів отримала <code>"salad"</code> (її немає у списку — має бути 0).', '1) С помощью <code>Counter</code> найди два самых популярных блюда из списка <code>votes</code> и выведи <code>most_common(2)</code>. 2) С помощью <code>defaultdict(list)</code> разложи учеников из списка <code>students</code> по классам и выведи <code>dict(groups)</code>. 3) Выведи, сколько голосов получил <code>"salad"</code> (его нет в списке — должно быть 0).', '1) Use <code>Counter</code> to find the two most popular dishes in <code>votes</code> and print <code>most_common(2)</code>. 2) Use <code>defaultdict(list)</code> to group <code>students</code> by class and print <code>dict(groups)</code>. 3) Print how many votes <code>"salad"</code> got (it’s not in the list — should be 0).'),
        how: [L('Імпорт: <code>from collections import Counter, defaultdict</code>.', 'Импорт: <code>from collections import Counter, defaultdict</code>.', 'Import: <code>from collections import Counter, defaultdict</code>.'), L('<code>c = Counter(votes)</code> → <code>print(c.most_common(2))</code>.', '<code>c = Counter(votes)</code> → <code>print(c.most_common(2))</code>.', '<code>c = Counter(votes)</code> → <code>print(c.most_common(2))</code>.'), L('<code>for name, cls in students: groups[cls].append(name)</code>', '<code>for name, cls in students: groups[cls].append(name)</code>', '<code>for name, cls in students: groups[cls].append(name)</code>'), L('Голоси за салат: <code>c["salad"]</code>.', 'Голоса за салат: <code>c["salad"]</code>.', 'Salad votes: <code>c["salad"]</code>.')],
        hints: [L('<code>Counter</code> сам рахує — тобі не потрібен цикл для підрахунку голосів.', '<code>Counter</code> сам считает — тебе не нужен цикл для подсчёта голосов.', '<code>Counter</code> does the counting — no loop needed for votes.'), L('Кожен елемент <code>students</code> — кортеж <code>(ім’я, клас)</code>, тож розпаковуй його прямо в <code>for</code>.', 'Каждый элемент <code>students</code> — кортеж <code>(имя, класс)</code>, так что распаковывай его прямо в <code>for</code>.', 'Each <code>students</code> item is a <code>(name, class)</code> tuple, so unpack it right in the <code>for</code>.')],
        hint: L("Перший рядок: <code>[('pizza', 3), ('sushi', 2)]</code>, другий: <code>{'7A': ['Ann', 'Kate', 'Ira'], '7B': ['Bob', 'Max']}</code>, третій: <code>0</code>.", "Первая строка: <code>[('pizza', 3), ('sushi', 2)]</code>, вторая: <code>{'7A': ['Ann', 'Kate', 'Ira'], '7B': ['Bob', 'Max']}</code>, третья: <code>0</code>.", "Line 1: <code>[('pizza', 3), ('sushi', 2)]</code>, line 2: <code>{'7A': ['Ann', 'Kate', 'Ira'], '7B': ['Bob', 'Max']}</code>, line 3: <code>0</code>."),
        starter: 'votes = ["pizza", "sushi", "pizza", "burger", "sushi", "pizza", "tacos"]\nstudents = [("Ann", "7A"), ("Bob", "7B"), ("Kate", "7A"), ("Max", "7B"), ("Ira", "7A")]\n\n',
        solution: 'from collections import Counter, defaultdict\n\nvotes = ["pizza", "sushi", "pizza", "burger", "sushi", "pizza", "tacos"]\nstudents = [("Ann", "7A"), ("Bob", "7B"), ("Kate", "7A"), ("Max", "7B"), ("Ira", "7A")]\n\nc = Counter(votes)\nprint(c.most_common(2))\n\ngroups = defaultdict(list)\nfor name, cls in students:\n    groups[cls].append(name)\nprint(dict(groups))\n\nprint(c["salad"])\n',
        explain: L('<p><code>Counter(votes)</code> одним рядком будує словник <code>{"pizza": 3, "sushi": 2, …}</code>, а <code>most_common(2)</code> сортує його за кількістю. <code>defaultdict(list)</code> створює порожній список для кожного нового класу сам — тому ніяких <code>if cls not in groups</code>. Для відсутнього ключа Counter повертає 0 і не падає.</p>', '<p><code>Counter(votes)</code> одной строкой строит словарь <code>{"pizza": 3, "sushi": 2, …}</code>, а <code>most_common(2)</code> сортирует его по количеству. <code>defaultdict(list)</code> создаёт пустой список для каждого нового класса сам — поэтому никаких <code>if cls not in groups</code>. Для отсутствующего ключа Counter возвращает 0 и не падает.</p>', '<p><code>Counter(votes)</code> builds <code>{"pizza": 3, "sushi": 2, …}</code> in one line, and <code>most_common(2)</code> sorts it by count. <code>defaultdict(list)</code> makes an empty list for each new class by itself — no <code>if cls not in groups</code>. For a missing key Counter returns 0 instead of crashing.</p>'),
        expected: "[('pizza', 3), ('sushi', 2)]\n{'7A': ['Ann', 'Kate', 'Ira'], '7B': ['Bob', 'Max']}\n0",
        must: /Counter\s*\([\s\S]*defaultdict\s*\(\s*list\s*\)|defaultdict\s*\(\s*list\s*\)[\s\S]*Counter\s*\(/
      },
      quiz: { q: L('Що поверне <code>Counter("aab")["c"]</code>?', 'Что вернёт <code>Counter("aab")["c"]</code>?', 'What does <code>Counter("aab")["c"]</code> return?'), options: ['KeyError', 'None', '0'], answer: 2, explain: L('Counter для відсутніх елементів повертає 0.', 'Counter для отсутствующих элементов возвращает 0.', 'Counter returns 0 for missing items.') },
      ref: [{ code: 'Counter(xs).most_common(n)', d: L('частоти', 'частоты', 'frequencies') }, { code: 'defaultdict(list) / defaultdict(int)', d: L('словник зі значенням за замовчуванням', 'словарь со значением по умолчанию', 'dict with defaults') }, { code: 'deque(maxlen=n); .appendleft(); .popleft()', d: L('черга', 'очередь', 'queue') }]
    }
  ], 'project-guess');
})();
