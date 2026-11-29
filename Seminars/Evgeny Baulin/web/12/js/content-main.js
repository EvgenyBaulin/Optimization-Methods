// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Evgeny Baulin
// Seminar 12 content. Strict JSON between the markers.
window.SEM = window.SEM || {};
window.SEM.content = window.SEM.content || {};
Object.assign(window.SEM.content, /*JSON-BEGIN*/{
 "main": {
  "blocks": {
   "0": {
    "title": {
     "en": "0. One graph, several questions",
     "ru": "0. Один граф, несколько вопросов"
    },
    "short": {
     "en": "0. Start",
     "ru": "0. Начало"
    },
    "recap": [
     {
      "en": "Last week assignment and covering were written as integer programs, and the assignment relaxation came out integral for free. Today we look at the graphs behind such problems and at algorithms that use the graph directly instead of a general solver.",
      "ru": "На прошлой неделе назначения и покрытия записывали как целочисленные задачи, и релаксация назначений сама оказалась целой. Сегодня смотрим на графы, которые стоят за такими задачами, и на алгоритмы, которые работают прямо с графом, а не через общий солвер."
     },
     {
      "en": "A network $G=(V,E)$ has arcs $e=(u,v)$ that may carry a length $w_e$, a capacity $u_e$ and a cost per unit $c_e$. One route is a shortest path, connecting all sites is a spanning tree, moving goods is a flow, pairing drivers with requests is a matching.",
      "ru": "В сети $G=(V,E)$ у дуги $e=(u,v)$ может быть длина $w_e$, пропускная способность $u_e$ и стоимость единицы $c_e$. Один маршрут — кратчайший путь, связать все точки — остовное дерево, перевезти грузы — поток, распределить водителей по заказам — паросочетание."
     },
     {
      "en": "The plan: shortest paths and spanning trees (A), maximum flow and the minimum cut (B), transportation and assignment as cheapest flows (C), and three ways these methods break (D).",
      "ru": "План: кратчайшие пути и остовные деревья (A), максимальный поток и минимальный разрез (B), транспортная задача и назначения как самые дешёвые потоки (C) и три способа сломать эти методы (D)."
     }
    ]
   },
   "A": {
    "title": {
     "en": "A. Shortest paths and spanning trees",
     "ru": "A. Кратчайшие пути и остовные деревья"
    },
    "short": {
     "en": "A. Paths",
     "ru": "A. Пути"
    },
    "recap": [
     {
      "en": "Relaxation of an arc $(u,v)$: $d(v)\\leftarrow\\min\\{d(v),\\,d(u)+w_{uv}\\}$, and if $d(v)$ goes down, $p(v)\\leftarrow u$. Every shortest-path algorithm is a choice of the order of relaxations.",
      "ru": "Релаксация дуги $(u,v)$: $d(v)\\leftarrow\\min\\{d(v),\\,d(u)+w_{uv}\\}$, и если $d(v)$ уменьшилась, то $p(v)\\leftarrow u$. Любой алгоритм кратчайших путей — это выбор порядка релаксаций."
     },
     {
      "en": "Dijkstra settles the unsettled vertex with the smallest label and relaxes its arcs; with $w\\ge0$ a settled label is final. Bellman–Ford relaxes every arc $|V|-1$ times, allows negative arcs, and one more pass reveals a negative cycle.",
      "ru": "Дейкстра фиксирует нефиксированную вершину с наименьшей меткой и релаксирует её дуги; при $w\\ge0$ зафиксированная метка окончательна. Беллман–Форд релаксирует все дуги $|V|-1$ раз, допускает отрицательные дуги, а ещё один проход выявляет отрицательный цикл."
     },
     {
      "en": "A minimum spanning tree connects all vertices at the least total weight. Cut property: the lightest edge across any cut is safe. Kruskal adds the lightest edge that joins two components, Prim grows one tree by its lightest outgoing edge.",
      "ru": "Минимальное остовное дерево связывает все вершины с наименьшим суммарным весом. Свойство разреза: самое лёгкое ребро через любой разрез безопасно. Краскал добавляет самое лёгкое ребро между двумя компонентами, Прим растит одно дерево по самому лёгкому исходящему ребру."
     }
    ],
    "live": {
     "title": {
      "en": "Live code: Dijkstra and Bellman–Ford",
      "ru": "Живой код: Дейкстра и Беллман–Форд"
     },
     "text": {
      "en": "Dijkstra on a small graph with nonnegative lengths, then the same graph with one negative arc into a vertex that Dijkstra has already settled. Bellman–Ford finds the shorter route and checks for a negative cycle.",
      "ru": "Дейкстра на маленьком графе с неотрицательными длинами, затем тот же граф с одной отрицательной дугой в вершину, которую Дейкстра уже зафиксировал. Беллман–Форд находит более короткий маршрут и проверяет, нет ли отрицательного цикла."
     }
    }
   },
   "B": {
    "title": {
     "en": "B. Maximum flow and the minimum cut",
     "ru": "B. Максимальный поток и минимальный разрез"
    },
    "short": {
     "en": "B. Flows",
     "ru": "B. Потоки"
    },
    "recap": [
     {
      "en": "A flow satisfies $0\\le f_{ij}\\le u_{ij}$ and conservation at every vertex other than $s$ and $t$. The residual graph has $u_{ij}-f_{ij}$ forward and $f_{ij}$ backward; an augmenting path in it raises the flow by its smallest residual capacity.",
      "ru": "Поток удовлетворяет $0\\le f_{ij}\\le u_{ij}$ и сохранению во всех вершинах, кроме $s$ и $t$. В остаточном графе вперёд остаётся $u_{ij}-f_{ij}$, назад — $f_{ij}$; увеличивающий путь в нём поднимает поток на свою наименьшую остаточную ёмкость."
     },
     {
      "en": "Every flow is at most the capacity of every cut. When no augmenting path is left, the vertices reachable from $s$ in the residual graph form a cut whose capacity equals the flow: both are optimal. Edmonds–Karp takes shortest augmenting paths by breadth-first search.",
      "ru": "Любой поток не больше ёмкости любого разреза. Когда увеличивающих путей не осталось, вершины, достижимые из $s$ в остаточном графе, образуют разрез, ёмкость которого равна потоку: оба оптимальны. Эдмондс–Карп берёт кратчайшие увеличивающие пути поиском в ширину."
     },
     {
      "en": "With integer capacities every augmentation is an integer, so an integral maximum flow exists. A matching in a bipartite graph is such a flow with all capacities one.",
      "ru": "При целых ёмкостях каждое увеличение целое, поэтому существует целый максимальный поток. Паросочетание в двудольном графе — такой поток со всеми ёмкостями, равными единице."
     }
    ],
    "live": {
     "title": {
      "en": "Live code: Edmonds–Karp and the cut",
      "ru": "Живой код: Эдмондс–Карп и разрез"
     },
     "text": {
      "en": "Breadth-first augmenting paths on a residual dictionary, one line per augmentation, then the set $S$ reachable from $s$ and the arcs that leave it. Their capacities add up to the flow value.",
      "ru": "Увеличивающие пути поиском в ширину по словарю остаточных ёмкостей, по строке на каждое увеличение, затем множество $S$, достижимое из $s$, и дуги, выходящие из него. Их ёмкости в сумме дают величину потока."
     }
    }
   },
   "C": {
    "title": {
     "en": "C. Transportation and assignment",
     "ru": "C. Транспортная задача и назначения"
    },
    "short": {
     "en": "C. Costs",
     "ru": "C. Стоимости"
    },
    "recap": [
     {
      "en": "Transportation: $\\min\\sum_{ij}c_{ij}x_{ij}$ with $\\sum_jx_{ij}=s_i$, $\\sum_ix_{ij}=d_j$, $x\\ge0$. It is a cheapest flow from supply nodes to demand nodes, and its constraint matrix is the incidence matrix of a bipartite graph, so with integer data it has an integer optimum.",
      "ru": "Транспортная задача: $\\min\\sum_{ij}c_{ij}x_{ij}$ при $\\sum_jx_{ij}=s_i$, $\\sum_ix_{ij}=d_j$, $x\\ge0$. Это самый дешёвый поток от поставщиков к потребителям, а её матрица ограничений — матрица инцидентности двудольного графа, поэтому при целых данных у неё есть целый оптимум."
     },
     {
      "en": "Potentials prove optimality: $u_i+v_j=c_{ij}$ on the cells used, and the plan is optimal when every reduced cost $c_{ij}-u_i-v_j$ is nonnegative. A negative one shows where to send flow around a cycle.",
      "ru": "Оптимальность доказывают потенциалы: $u_i+v_j=c_{ij}$ на занятых клетках, и план оптимален, когда все оценки $c_{ij}-u_i-v_j$ неотрицательны. Отрицательная оценка показывает, где пустить поток по циклу."
     },
     {
      "en": "Assignment is transportation with all supplies and demands one. The Hungarian method subtracts row and column minima and adjusts by the smallest uncovered entry until the zeros hold a perfect matching; the subtracted amounts are a dual solution.",
      "ru": "Назначения — транспортная задача, где все запасы и потребности равны единице. Венгерский метод вычитает минимумы строк и столбцов и корректирует матрицу наименьшим непокрытым элементом, пока нули не дадут совершенное паросочетание; вычтенные величины — двойственное решение."
     }
    ],
    "live": {
     "title": {
      "en": "Live code: the Hungarian method",
      "ru": "Живой код: венгерский метод"
     },
     "text": {
      "en": "The Hungarian method with potentials on a five by five cost matrix, compared with all permutations. The potentials satisfy $u_i+v_j\\le C_{ij}$, and their sum equals the cost of the assignment.",
      "ru": "Венгерский метод с потенциалами на матрице стоимостей пять на пять в сравнении со всеми перестановками. Потенциалы удовлетворяют $u_i+v_j\\le C_{ij}$, а их сумма равна стоимости назначения."
     }
    }
   },
   "D": {
    "title": {
     "en": "D. How it breaks",
     "ru": "D. Как это ломается"
    },
    "short": {
     "en": "D. Breaks",
     "ru": "D. Поломки"
    },
    "intro": {
     "en": "Three situations in which a method from today gives a wrong answer, no answer, or takes far too long.",
     "ru": "Три ситуации, в которых сегодняшний метод даёт неверный ответ, не даёт никакого или работает слишком долго."
    },
    "demos": [
     {
      "title": {
       "en": "A negative cycle",
       "ru": "Отрицательный цикл"
      },
      "text": {
       "en": "Arcs ${{demo.cycle.arcs}}$. The cycle $a\\to b\\to c\\to a$ has length ${{demo.cycle.weight}}$. After $|V|-1={{demo.cycle.passes}}$ passes Bellman–Ford has $d(t)={{demo.cycle.t.4}}$, but the next pass still lowers it, to ${{demo.cycle.t.5}}$, and every later pass does the same: ${{demo.cycle.t}}$.",
       "ru": "Дуги ${{demo.cycle.arcs}}$. Цикл $a\\to b\\to c\\to a$ имеет длину ${{demo.cycle.weight}}$. После $|V|-1={{demo.cycle.passes}}$ проходов у Беллмана–Форда $d(t)={{demo.cycle.t.4}}$, но следующий проход снова её уменьшает, до ${{demo.cycle.t.5}}$, и так каждый следующий: ${{demo.cycle.t}}$."
      },
      "takeaway": {
       "en": "With a reachable negative cycle there is no shortest walk, only ever cheaper ones. The extra pass is the check, and it is cheap.",
       "ru": "При достижимом отрицательном цикле кратчайшего маршрута нет, есть только всё более дешёвые. Дополнительный проход и есть проверка, и стоит он недорого."
      }
     },
     {
      "title": {
       "en": "One side row breaks integrality",
       "ru": "Одна лишняя строка ломает целочисленность"
      },
      "text": {
       "en": "The transportation problem of C1 has an integer optimum ${{demo.side.opt}}$, and the LP solver returns it without being asked. Add one row ${{demo.side.row}}$ that is not a flow constraint: the LP optimum becomes ${{demo.side.lpFrac}}\\approx{{demo.side.lp}}$ with ${{demo.side.frac}}$ fractional shipments, and the best integer plan costs ${{demo.side.ip}}$.",
       "ru": "У транспортной задачи C1 целый оптимум ${{demo.side.opt}}$, и солвер ЛП возвращает его сам, без всякой просьбы. Добавьте одну строку ${{demo.side.row}}$, которая не является ограничением потока: оптимум ЛП станет ${{demo.side.lpFrac}}\\approx{{demo.side.lp}}$ с ${{demo.side.frac}}$ дробными перевозками, а лучший целый план будет стоить ${{demo.side.ip}}$."
      },
      "takeaway": {
       "en": "Integrality comes from the matrix, not from the problem's story. Any side constraint, a budget or a fixed charge, has to be checked before the integer constraints are dropped.",
       "ru": "Целочисленность даёт матрица, а не смысл задачи. Любое дополнительное ограничение, бюджет или фиксированный платёж, нужно проверить, прежде чем отбрасывать требование целочисленности."
      }
     },
     {
      "title": {
       "en": "The order of augmenting paths",
       "ru": "Порядок увеличивающих путей"
      },
      "text": {
       "en": "Four arcs of capacity $M$, $s\\to a$, $s\\to b$, $a\\to t$, $b\\to t$, and one arc $a\\to b$ of capacity $1$. Augmenting paths that always go through the middle arc, forward and then back, raise the flow by one at a time: for $M={{demo.paths.Mshow}}$ that is ${{demo.paths.badShow}}$ augmentations. Breadth-first paths need ${{demo.paths.bfs.1}}$, whatever $M$ is.",
       "ru": "Четыре дуги ёмкости $M$, $s\\to a$, $s\\to b$, $a\\to t$, $b\\to t$, и одна дуга $a\\to b$ ёмкости $1$. Увеличивающие пути, которые всякий раз идут через среднюю дугу, то вперёд, то назад, поднимают поток по единице: при $M={{demo.paths.Mshow}}$ это ${{demo.paths.badShow}}$ увеличений. Путям поиска в ширину нужно ${{demo.paths.bfs.1}}$, каким бы ни было $M$."
      },
      "figure": {
       "src": "fig_d3",
       "alt": {
        "en": "Number of augmentations against M on log scales: unlucky paths grow like 2M, breadth-first paths stay at two.",
        "ru": "Число увеличений в зависимости от M в логарифмических шкалах: у неудачных путей растёт как 2M, у путей поиска в ширину остаётся равным двум."
       },
       "caption": {
        "en": "Augmentations against $M$ on log scales: unlucky paths (red) and breadth-first paths (blue).",
        "ru": "Число увеличений в зависимости от $M$ в логарифмических шкалах: неудачные пути (красные) и пути поиска в ширину (синие)."
       }
      },
      "takeaway": {
       "en": "Ford–Fulkerson is correct with any augmenting paths but can be slow; the shortest ones bound the work by $O(|V||E|^2)$ independently of the capacities.",
       "ru": "Форд–Фалкерсон верен с любыми увеличивающими путями, но может работать долго; кратчайшие пути ограничивают работу величиной $O(|V||E|^2)$ независимо от ёмкостей."
      }
     }
    ]
   },
   "E": {
    "title": {
     "en": "E. Takeaways and practice",
     "ru": "E. Итоги и практика"
    },
    "short": {
     "en": "E. Wrap-up",
     "ru": "E. Итоги"
    },
    "exit": {
     "title": {
      "en": "Exit ticket",
      "ru": "Короткая проверка"
     },
     "text": {
      "en": "Answer without running code.",
      "ru": "Ответьте без запуска кода."
     },
     "items": [
      {
       "question": {
        "en": "A graph has ${{exit.n}}$ vertices and ${{exit.m}}$ arcs. How many relaxations does Bellman–Ford make before its negative-cycle check?",
        "ru": "В графе ${{exit.n}}$ вершин и ${{exit.m}}$ дуг. Сколько релаксаций делает Беллман–Форд до проверки на отрицательный цикл?"
       }
      },
      {
       "question": {
        "en": "Your code reports a maximum flow. What do you print alongside it so that anyone can check that it is maximum without rerunning the algorithm?",
        "ru": "Ваш код сообщает величину максимального потока. Что напечатать рядом с ней, чтобы любой мог проверить максимальность, не запуская алгоритм заново?"
       }
      },
      {
       "question": {
        "en": "Which changes to a transportation problem can make its LP optimum fractional?",
        "ru": "Какие изменения транспортной задачи могут сделать её оптимум ЛП дробным?"
       }
      }
     ]
    },
    "home": {
     "title": {
      "en": "Computer practice",
      "ru": "Практика за компьютером"
     },
     "text": {
      "en": "Write the algorithms yourself with plain Python and NumPy, then compare with `scipy.sparse.csgraph`, `scipy.optimize.linprog` and `linear_sum_assignment`, as in the computer seminar.",
      "ru": "Напишите алгоритмы сами на чистом Python и NumPy, затем сравните с `scipy.sparse.csgraph`, `scipy.optimize.linprog` и `linear_sum_assignment`, как на компьютерном семинаре."
     },
     "items": [
      {
       "id": "H1",
       "kind": "code",
       "title": {
        "en": "Paths with a certificate",
        "ru": "Пути с сертификатом"
       },
       "statement": {
        "en": "Implement Dijkstra with a binary heap and Bellman–Ford with the negative-cycle check. Run both on A1 and A2, print each path with its length, and check the result: $d(v)\\le d(u)+w_{uv}$ on every arc, with equality on the arcs of the tree.",
        "ru": "Реализуйте Дейкстру с двоичной кучей и Беллмана–Форда с проверкой на отрицательный цикл. Запустите оба на A1 и A2, напечатайте каждый путь с его длиной и проверьте результат: $d(v)\\le d(u)+w_{uv}$ на всех дугах и равенство на дугах дерева."
       }
      },
      {
       "id": "H2",
       "kind": "code",
       "title": {
        "en": "Flow and cut",
        "ru": "Поток и разрез"
       },
       "statement": {
        "en": "Implement Edmonds–Karp with forward and backward residual capacities. On B1 and on the bipartite network of B3, print every augmenting path with its bottleneck, then the set $S$ and the cut arcs, and assert that the cut capacity equals the flow value.",
        "ru": "Реализуйте Эдмондса–Карпа с прямыми и обратными остаточными ёмкостями. На B1 и на двудольной сети из B3 напечатайте каждый увеличивающий путь с узким местом, затем множество $S$ и дуги разреза и проверьте через assert, что ёмкость разреза равна величине потока."
       }
      },
      {
       "id": "H3",
       "kind": "code",
       "title": {
        "en": "One problem, two solvers",
        "ru": "Одна задача, два солвера"
       },
       "statement": {
        "en": "Solve C1 and C3 with `linprog` and as a min-cost flow with `networkx.network_simplex`, compare the costs and check that every shipment is an integer. Then change one supply and one demand by one half and solve again: show the new plan rather than guessing.",
        "ru": "Решите C1 и C3 через `linprog` и как поток минимальной стоимости через `networkx.network_simplex`, сравните стоимости и проверьте, что все перевозки целые. Затем измените один запас и одну потребность на половину и решите снова: покажите новый план, а не угадывайте."
       }
      }
     ]
    }
   }
  }
 }
}/*JSON-END*/);
