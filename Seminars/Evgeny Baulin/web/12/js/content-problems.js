// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Evgeny Baulin
// Seminar 12 content. Strict JSON between the markers.
window.SEM = window.SEM || {};
window.SEM.content = window.SEM.content || {};
Object.assign(window.SEM.content, /*JSON-BEGIN*/{
 "problems": {
  "A1": {
   "who": "board",
   "title": {
    "en": "Dijkstra by hand",
    "ru": "Дейкстра вручную"
   },
   "statement": {
    "en": "Run Dijkstra from $s$ on the directed graph with arc lengths ${{A1.arcs}}$. Keep a table of labels $d(v)$ and predecessors $p(v)$ and note the order in which the vertices are settled. Give the length of the shortest path from $s$ to $t$ and the number of times a finite label goes down.",
    "ru": "Запустите Дейкстру из $s$ на ориентированном графе с длинами дуг ${{A1.arcs}}$. Ведите таблицу меток $d(v)$ и предшественников $p(v)$ и запишите порядок, в котором фиксируются вершины. Укажите длину кратчайшего пути из $s$ в $t$ и число случаев, когда конечная метка уменьшается."
   },
   "answers": [
    {
     "id": "length",
     "ref": "answers.A1.length",
     "label": {
      "en": "Length of the path",
      "ru": "Длина пути"
     }
    },
    {
     "id": "lowered",
     "ref": "answers.A1.lowered",
     "label": {
      "en": "Labels lowered",
      "ru": "Уменьшений метки"
     }
    }
   ],
   "hints": [
    {
     "en": "A label is lowered when a vertex is first reached by a longer path and later by a shorter one.",
     "ru": "Метка уменьшается, когда вершину сначала достигают более длинным путём, а потом более коротким."
    }
   ],
   "steps": [
    {
     "text": {
      "en": "Settle $s$ with $d(s)=0$; its arcs give $d(a)={{A1.first.2}}$ and $d(b)={{A1.first.3}}$.",
      "ru": "Фиксируем $s$ с $d(s)=0$; её дуги дают $d(a)={{A1.first.2}}$ и $d(b)={{A1.first.3}}$."
     }
    },
    {
     "text": {
      "en": "Settle $b$, the smaller label. Its arcs lower $d(a)$ to ${{A1.dist.2}}$, the first decrease, and give $d(c)={{A1.first.4}}$ and $d(d)={{A1.first.5}}$.",
      "ru": "Фиксируем $b$, у неё метка меньше. Её дуги уменьшают $d(a)$ до ${{A1.dist.2}}$, это первое уменьшение, и дают $d(c)={{A1.first.4}}$ и $d(d)={{A1.first.5}}$."
     }
    },
    {
     "text": {
      "en": "Settle $a$: $d(c)$ goes down to ${{A1.dist.4}}$. Settle $c$: $d(d)$ goes down to ${{A1.dist.5}}$ and $d(t)={{A1.first.6}}$. Settle $d$: $d(t)$ goes down to ${{A1.dist.6}}$. Last, $t$ is settled.",
      "ru": "Фиксируем $a$: $d(c)$ уменьшается до ${{A1.dist.4}}$. Фиксируем $c$: $d(d)$ уменьшается до ${{A1.dist.5}}$, а $d(t)={{A1.first.6}}$. Фиксируем $d$: $d(t)$ уменьшается до ${{A1.dist.6}}$. Последней фиксируется $t$."
     }
    },
    {
     "text": {
      "en": "The settling order is ${{A1.order}}$. Following the predecessors back from $t$ gives the path ${{A1.path}}$ of length ${{A1.length}}$ with ${{A1.edges}}$ arcs. Labels went down ${{A1.lowered}}$ times: every vertex except $s$ and $b$ was first reached by a longer path.",
      "ru": "Порядок фиксации: ${{A1.order}}$. Идя по предшественникам назад от $t$, получаем путь ${{A1.path}}$ длины ${{A1.length}}$ из ${{A1.edges}}$ дуг. Метки уменьшались ${{A1.lowered}}$ раза: каждую вершину, кроме $s$ и $b$, сначала достигли более длинным путём."
     }
    },
    {
     "text": {
      "en": "Why a settled label is final: any other path to the settled vertex $u$ leaves the settled set at some vertex $x$ with $d(x)\\ge d(u)$, and with nonnegative lengths the rest of that path cannot make it shorter.",
      "ru": "Почему зафиксированная метка окончательна: любой другой путь в зафиксированную вершину $u$ покидает множество зафиксированных в какой-то вершине $x$ с $d(x)\\ge d(u)$, а при неотрицательных длинах остаток пути не может его укоротить."
     }
    }
   ],
   "answerText": {
    "en": "Length ${{A1.length}}$ along ${{A1.path}}$; labels went down ${{A1.lowered}}$ times.",
    "ru": "Длина ${{A1.length}}$ по пути ${{A1.path}}$; метки уменьшались ${{A1.lowered}}$ раза."
   },
   "review": {
    "en": "The predecessors form a shortest-path tree from $s$, and $d(v)\\le d(u)+w_{uv}$ holds on every arc with equality on the tree. That inequality is the certificate of the answer.",
    "ru": "Предшественники образуют дерево кратчайших путей из $s$, и на каждой дуге выполнено $d(v)\\le d(u)+w_{uv}$, причём на дугах дерева — с равенством. Это неравенство и есть сертификат ответа."
   },
   "mistakes": [],
   "figure": {
    "src": "fig_a1",
    "alt": {
     "en": "The graph of A1 with the final labels; the shortest-path tree is drawn in red.",
     "ru": "Граф A1 с окончательными метками; дерево кратчайших путей выделено красным."
    },
    "caption": {
     "en": "The graph of A1 with the final labels; the shortest-path tree is drawn in red.",
     "ru": "Граф A1 с окончательными метками; дерево кратчайших путей выделено красным."
    }
   }
  },
  "A2": {
   "who": "students",
   "title": {
    "en": "One negative arc",
    "ru": "Одна отрицательная дуга"
   },
   "statement": {
    "en": "A directed graph has arc lengths ${{A2.arcs}}$; one of them is negative. Run Dijkstra from $s$, never changing a label once its vertex is settled, then find the true distances with Bellman–Ford. Give $d(t)$ from Dijkstra and the true distance from $s$ to $t$.",
    "ru": "У ориентированного графа длины дуг ${{A2.arcs}}$; одна из них отрицательна. Запустите Дейкстру из $s$, не меняя метку вершины после её фиксации, затем найдите настоящие расстояния Беллманом–Фордом. Укажите $d(t)$ по Дейкстре и настоящее расстояние от $s$ до $t$."
   },
   "erratum": {
    "en": "Erratum: the arc $(b,a)$ should have length ${{A2.err.w}}$.",
    "ru": "Опечатка: длина дуги $(b,a)$ должна быть ${{A2.err.w}}$."
   },
   "answers": [
    {
     "id": "dijkstra",
     "ref": "answers.A2.dijkstra",
     "label": {
      "en": "Dijkstra's $d(t)$",
      "ru": "$d(t)$ по Дейкстре"
     }
    },
    {
     "id": "true",
     "ref": "answers.A2.true",
     "label": {
      "en": "True distance",
      "ru": "Настоящее расстояние"
     }
    }
   ]
  },
  "A3": {
   "who": "students",
   "title": {
    "en": "The cheapest network of links",
    "ru": "Самая дешёвая сеть связей"
   },
   "statement": {
    "en": "Six depots must be linked by cables; a link between depots $i$ and $j$ costs ${{A3.edges}}$. Find the cheapest set of links that connects all the depots. Then the price of the link $\\{5,6\\}$ starts to fall: what is the largest price at which some cheapest network uses it? Give the cost of the network and that price.",
    "ru": "Шесть складов надо связать кабелями; связь между складами $i$ и $j$ стоит ${{A3.edges}}$. Найдите самый дешёвый набор связей, соединяющий все склады. Затем цена связи $\\{5,6\\}$ начинает падать: при какой наибольшей цене её использует хотя бы одна самая дешёвая сеть? Укажите стоимость сети и эту цену."
   },
   "erratum": {
    "en": "Erratum: the link $\\{2,5\\}$ should cost ${{A3.err.w}}$.",
    "ru": "Опечатка: связь $\\{2,5\\}$ должна стоить ${{A3.err.w}}$."
   },
   "answers": [
    {
     "id": "weight",
     "ref": "answers.A3.weight",
     "label": {
      "en": "Cost of the network",
      "ru": "Стоимость сети"
     }
    },
    {
     "id": "threshold",
     "ref": "answers.A3.threshold",
     "label": {
      "en": "Price of $\\{5,6\\}$",
      "ru": "Цена $\\{5,6\\}$"
     }
    }
   ]
  },
  "B1": {
   "who": "board",
   "title": {
    "en": "Augmenting paths and a cut",
    "ru": "Увеличивающие пути и разрез"
   },
   "statement": {
    "en": "A network has capacities ${{B1.arcs}}$. Find a maximum flow from $s$ to $t$ by Edmonds–Karp, taking each augmenting path by breadth-first search. Then read a minimum cut off the last residual graph. Give the value of the flow and the number of vertices on the source side of the cut.",
    "ru": "У сети пропускные способности ${{B1.arcs}}$. Найдите максимальный поток из $s$ в $t$ методом Эдмондса–Карпа, выбирая каждый увеличивающий путь поиском в ширину. Затем найдите минимальный разрез по последнему остаточному графу. Укажите величину потока и число вершин на стороне истока."
   },
   "answers": [
    {
     "id": "value",
     "ref": "answers.B1.value",
     "label": {
      "en": "Maximum flow",
      "ru": "Максимальный поток"
     }
    },
    {
     "id": "sizeS",
     "ref": "answers.B1.sizeS",
     "label": {
      "en": "Vertices in $S$",
      "ru": "Вершин в $S$"
     }
    }
   ],
   "hints": [
    {
     "en": "There are two augmenting paths with three arcs; after them look for a longer one.",
     "ru": "Есть два увеличивающих пути из трёх дуг; после них ищите путь длиннее."
    }
   ],
   "steps": [
    {
     "text": {
      "en": "Shortest paths first: ${{B1.aug.1.path}}$ carries ${{B1.aug.1.delta}}$ and ${{B1.aug.2.path}}$ carries ${{B1.aug.2.delta}}$.",
      "ru": "Сначала кратчайшие пути: ${{B1.aug.1.path}}$ несёт ${{B1.aug.1.delta}}$, а ${{B1.aug.2.path}}$ несёт ${{B1.aug.2.delta}}$."
     }
    },
    {
     "text": {
      "en": "The residual graph still has the longer path ${{B1.aug.3.path}}$ with bottleneck ${{B1.aug.3.delta}}$. After it the flow is ${{B1.value}}$, and breadth-first search finds no path to $t$.",
      "ru": "В остаточном графе остаётся более длинный путь ${{B1.aug.3.path}}$ с узким местом ${{B1.aug.3.delta}}$. После него поток равен ${{B1.value}}$, и поиск в ширину пути в $t$ не находит."
     }
    },
    {
     "text": {
      "en": "That last search reaches only $S=\\{{{B1.S}}\\}$. The arcs leaving $S$ are ${{B1.cut}}$; both are saturated, and their capacities add up to ${{B1.value}}$.",
      "ru": "Этот последний поиск достигает только $S=\\{{{B1.S}}\\}$. Из $S$ выходят дуги ${{B1.cut}}$; обе насыщены, и их ёмкости в сумме дают ${{B1.value}}$."
     }
    },
    {
     "text": {
      "en": "The arc $(c,b)$ goes into $S$ from outside and carries nothing, as the proof of the theorem requires. No flow exceeds this cut and the flow reaches it, so both are optimal.",
      "ru": "Дуга $(c,b)$ входит в $S$ снаружи и ничего не несёт, как и требует доказательство теоремы. Никакой поток не больше этого разреза, а наш его достигает, поэтому оба оптимальны."
     }
    }
   ],
   "answerText": {
    "en": "Flow ${{B1.value}}$; $S=\\{{{B1.S}}\\}$ with ${{B1.sizeS}}$ vertices and the cut arcs ${{B1.cut}}$.",
    "ru": "Поток ${{B1.value}}$; $S=\\{{{B1.S}}\\}$ из ${{B1.sizeS}}$ вершин, дуги разреза ${{B1.cut}}$."
   },
   "review": {
    "en": "The cut is the certificate. Anyone can add up the capacities of the cut arcs and compare the sum with the flow value without trusting the algorithm.",
    "ru": "Разрез — это сертификат. Любой может сложить ёмкости дуг разреза и сравнить сумму с величиной потока, не доверяя алгоритму."
   },
   "mistakes": [],
   "figure": {
    "src": "fig_b1",
    "alt": {
     "en": "The network of B1 with the maximum flow on each arc and the minimum cut as a dashed line.",
     "ru": "Сеть B1 с максимальным потоком на каждой дуге и минимальным разрезом, показанным штриховой линией."
    },
    "caption": {
     "en": "The network of B1 with the maximum flow on each arc and the minimum cut as a dashed line.",
     "ru": "Сеть B1 с максимальным потоком на каждой дуге и минимальным разрезом, показанным штриховой линией."
    }
   }
  },
  "B2": {
   "who": "students",
   "title": {
    "en": "A path that goes back",
    "ru": "Путь, идущий назад"
   },
   "statement": {
    "en": "Capacities ${{B2.arcs}}$. Someone has sent ${{B2.params.sent}}$ units along $s\\to a\\to b\\to t$ and claims the flow is maximum, since no path from $s$ to $t$ has free capacity on all its arcs. Find an augmenting path in the residual graph and give its bottleneck and the maximum flow value.",
    "ru": "Пропускные способности ${{B2.arcs}}$. Кто-то отправил ${{B2.params.sent}}$ единицы по $s\\to a\\to b\\to t$ и утверждает, что поток максимален, ведь ни у одного пути из $s$ в $t$ нет свободной ёмкости на всех дугах. Найдите увеличивающий путь в остаточном графе и укажите его узкое место и величину максимального потока."
   },
   "erratum": {
    "en": "Erratum: the arc $(s,b)$ should have capacity ${{B2.err.u}}$.",
    "ru": "Опечатка: пропускная способность дуги $(s,b)$ должна быть ${{B2.err.u}}$."
   },
   "answers": [
    {
     "id": "delta",
     "ref": "answers.B2.delta",
     "label": {
      "en": "Bottleneck",
      "ru": "Узкое место"
     }
    },
    {
     "id": "value",
     "ref": "answers.B2.value",
     "label": {
      "en": "Maximum flow",
      "ru": "Максимальный поток"
     }
    }
   ]
  },
  "B3": {
   "who": "students",
   "title": {
    "en": "Couriers and requests",
    "ru": "Курьеры и заказы"
   },
   "statement": {
    "en": "Five couriers and five requests $a,\\dots,e$; courier $i$ can take the requests of the list $N(i)$, where ${{B3.lists}}$. Each courier takes at most one request and each request needs one courier. Model this as a maximum flow with unit capacities and find the largest number of requests that can be served. Then find the smallest group of couriers whose lists together contain fewer requests than there are couriers in the group, and give its size.",
    "ru": "Пять курьеров и пять заказов $a,\\dots,e$; курьер $i$ может взять заказы из списка $N(i)$, где ${{B3.lists}}$. Каждый курьер берёт не больше одного заказа, и каждому заказу нужен один курьер. Запишите это как задачу о максимальном потоке с единичными ёмкостями и найдите наибольшее число заказов, которые можно выполнить. Затем найдите самую маленькую группу курьеров, в списках которой вместе меньше заказов, чем курьеров в группе, и укажите её размер."
   },
   "erratum": {
    "en": "Erratum: courier ${{B3.err.k}}$ can take request $b$ only.",
    "ru": "Опечатка: курьер ${{B3.err.k}}$ может взять только заказ $b$."
   },
   "answers": [
    {
     "id": "matching",
     "ref": "answers.B3.matching",
     "label": {
      "en": "Requests served",
      "ru": "Выполнено заказов"
     }
    },
    {
     "id": "hall",
     "ref": "answers.B3.hall",
     "label": {
      "en": "Size of the group",
      "ru": "Размер группы"
     }
    }
   ]
  },
  "C1": {
   "who": "board",
   "title": {
    "en": "Three depots, three zones",
    "ru": "Три склада, три района"
   },
   "statement": {
    "en": "Three depots hold $s={{C1.params.s}}$ units, three zones need $d={{C1.params.d}}$, and a unit from depot $i$ to zone $j$ costs $c_{ij}$, with $C={{C1.params.C}}$. Build the north-west corner plan, compute potentials, and improve the plan until no reduced cost is negative. Give the cost of the north-west corner plan and the optimal cost.",
    "ru": "На трёх складах лежит $s={{C1.params.s}}$ единиц, трём районам нужно $d={{C1.params.d}}$, а перевозка единицы со склада $i$ в район $j$ стоит $c_{ij}$, где $C={{C1.params.C}}$. Постройте план методом северо-западного угла, найдите потенциалы и улучшайте план, пока есть отрицательные оценки. Укажите стоимость плана северо-западного угла и оптимальную стоимость."
   },
   "answers": [
    {
     "id": "nwCost",
     "ref": "answers.C1.nwCost",
     "label": {
      "en": "North-west corner",
      "ru": "Северо-западный угол"
     }
    },
    {
     "id": "opt",
     "ref": "answers.C1.opt",
     "label": {
      "en": "Optimum",
      "ru": "Оптимум"
     }
    }
   ],
   "hints": [
    {
     "en": "With $u_1=0$, the used cells give the potentials one by one.",
     "ru": "При $u_1=0$ занятые клетки дают потенциалы один за другим."
    }
   ],
   "steps": [
    {
     "text": {
      "en": "North-west corner: fill the cells from the top left, each time as much as the row and the column allow. The plan $X^0={{C1.nw}}$ uses $m+n-1$ cells and costs ${{C1.nwCost}}$.",
      "ru": "Северо-западный угол: заполняем клетки от левого верхнего угла, каждый раз столько, сколько позволяют строка и столбец. План $X^0={{C1.nw}}$ занимает $m+n-1$ клеток и стоит ${{C1.nwCost}}$."
     }
    },
    {
     "text": {
      "en": "With $u_1=0$, the equations $u_i+v_j=c_{ij}$ on the used cells give $u={{C1.u0}}$ and $v={{C1.v0}}$. The reduced costs $c_{ij}-u_i-v_j$ of the empty cells are all nonnegative except at $(1,3)$, where it is ${{C1.red}}$.",
      "ru": "При $u_1=0$ уравнения $u_i+v_j=c_{ij}$ на занятых клетках дают $u={{C1.u0}}$ и $v={{C1.v0}}$. Оценки $c_{ij}-u_i-v_j$ пустых клеток неотрицательны везде, кроме $(1,3)$, где она равна ${{C1.red}}$."
     }
    },
    {
     "text": {
      "en": "Shipping around the cycle $(1,3)^+,(2,3)^-,(2,1)^+,(1,1)^-$ keeps every row and column sum. The amount is limited by the minus cells, $\\theta={{C1.theta}}$, and the cost falls by ${{C1.theta}}\\cdot|{{C1.red}}|$.",
      "ru": "Перевозка по циклу $(1,3)^+,(2,3)^-,(2,1)^+,(1,1)^-$ сохраняет все суммы строк и столбцов. Объём ограничен клетками со знаком минус, $\\theta={{C1.theta}}$, и стоимость падает на ${{C1.theta}}\\cdot|{{C1.red}}|$."
     }
    },
    {
     "text": {
      "en": "The new plan $X={{C1.plan}}$ costs ${{C1.opt}}$. Its potentials $u={{C1.u}}$, $v={{C1.v}}$ leave every empty cell with a positive reduced cost, so the plan is optimal, and it is the only optimum.",
      "ru": "Новый план $X={{C1.plan}}$ стоит ${{C1.opt}}$. Его потенциалы $u={{C1.u}}$, $v={{C1.v}}$ дают всем пустым клеткам положительные оценки, поэтому план оптимален, причём это единственный оптимум."
     }
    }
   ],
   "answerText": {
    "en": "North-west corner ${{C1.nwCost}}$, optimum ${{C1.opt}}$ with $X={{C1.plan}}$.",
    "ru": "Северо-западный угол ${{C1.nwCost}}$, оптимум ${{C1.opt}}$ при $X={{C1.plan}}$."
   },
   "review": {
    "en": "The potentials are a dual solution and the reduced costs are its slacks; the step around a cycle is a simplex pivot written on the table. An integer plan stays integer after every step, which is the integrality theorem at work.",
    "ru": "Потенциалы — двойственное решение, а оценки — его невязки; шаг по циклу — это шаг симплекс-метода, записанный на таблице. Целый план после каждого шага остаётся целым — так работает теорема о целочисленности."
   },
   "mistakes": [],
   "figure": {
    "src": "fig_c1",
    "alt": {
     "en": "The optimal plan of C1 as a flow from the depots to the zones; the line widths follow the amounts shipped.",
     "ru": "Оптимальный план C1 как поток от складов к районам; толщина линий соответствует объёму перевозки."
    },
    "caption": {
     "en": "The optimal plan of C1 as a flow from the depots to the zones; the line widths follow the amounts shipped.",
     "ru": "Оптимальный план C1 как поток от складов к районам; толщина линий соответствует объёму перевозки."
    }
   }
  },
  "C2": {
   "who": "students",
   "title": {
    "en": "The Hungarian method",
    "ru": "Венгерский метод"
   },
   "statement": {
    "en": "Four couriers, four requests, delivery times $C={{C2.params.C}}$ (row: courier, column: request). Apply the Hungarian method: subtract the row minima, then the column minima, cover the zeros with as few lines as possible and adjust. Give the lower bound after the two subtractions and the least total time.",
    "ru": "Четыре курьера, четыре заказа, время доставки $C={{C2.params.C}}$ (строка — курьер, столбец — заказ). Примените венгерский метод: вычтите минимумы строк, затем минимумы столбцов, покройте нули как можно меньшим числом линий и скорректируйте матрицу. Укажите нижнюю оценку после двух вычитаний и наименьшее общее время."
   },
   "erratum": {
    "en": "Erratum: the entry in the last row and the first column should be ${{C2.err.c}}$.",
    "ru": "Опечатка: элемент в последней строке и первом столбце должен быть ${{C2.err.c}}$."
   },
   "answers": [
    {
     "id": "bound",
     "ref": "answers.C2.bound",
     "label": {
      "en": "Lower bound",
      "ru": "Нижняя оценка"
     }
    },
    {
     "id": "opt",
     "ref": "answers.C2.opt",
     "label": {
      "en": "Optimum",
      "ru": "Оптимум"
     }
    }
   ]
  },
  "C3": {
   "who": "students",
   "title": {
    "en": "More supply than demand",
    "ru": "Запасов больше, чем спроса"
   },
   "statement": {
    "en": "Two depots hold $s={{C3.params.s}}$ units, three zones need $d={{C3.params.d}}$, and the unit costs are $C={{C3.params.C}}$. Supply exceeds demand, and whatever is not shipped stays at its depot for free. Make the problem balanced and solve it. Give the least cost and the number of units sent from the first depot to the second zone.",
    "ru": "На двух складах лежит $s={{C3.params.s}}$ единиц, трём районам нужно $d={{C3.params.d}}$, стоимости перевозки единицы $C={{C3.params.C}}$. Запасов больше, чем спроса, и всё, что не вывезено, бесплатно остаётся на своём складе. Сбалансируйте задачу и решите её. Укажите наименьшую стоимость и число единиц, отправленных с первого склада во второй район."
   },
   "erratum": {
    "en": "Erratum: the cost from the first depot to the first zone should be ${{C3.err.c}}$.",
    "ru": "Опечатка: стоимость перевозки с первого склада в первый район должна быть ${{C3.err.c}}$."
   },
   "answers": [
    {
     "id": "opt",
     "ref": "answers.C3.opt",
     "label": {
      "en": "Least cost",
      "ru": "Наименьшая стоимость"
     }
    },
    {
     "id": "x12",
     "ref": "answers.C3.x12",
     "label": {
      "en": "First depot to second zone",
      "ru": "С первого склада во второй район"
     }
    }
   ]
  }
 }
}/*JSON-END*/);
