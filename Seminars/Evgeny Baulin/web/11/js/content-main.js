// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Evgeny Baulin
// Seminar 11 content. Strict JSON between the markers.
window.SEM = window.SEM || {};
window.SEM.content = window.SEM.content || {};
Object.assign(window.SEM.content, /*JSON-BEGIN*/{
 "main": {
  "blocks": {
   "0": {
    "title": {
     "en": "0. Models in binary variables",
     "ru": "0. Модели в двоичных переменных"
    },
    "short": {
     "en": "0. Start",
     "ru": "0. Начало"
    },
    "recap": [
     {
      "en": "Last week the knapsack was solved by bounds, a search tree and a table. Today the method stays in the background and the model comes first: how to turn a problem with rules into equations and inequalities in binaries, so that a solver can do the rest.",
      "ru": "На прошлой неделе рюкзак решали оценками, деревом перебора и таблицей. Сегодня метод уходит на второй план, а на первый выходит модель: как превратить задачу с правилами в уравнения и неравенства по двоичным переменным, чтобы остальное сделал солвер."
     },
     {
      "en": "A binary $x_j\\in\\{0,1\\}$ is a yes or no. «Exactly one of these» is $\\sum_jx_j=1$, «at least one» is $\\sum_jx_j\\ge1$, «not both» is $x_i+x_j\\le1$. Choosing a value from a list is the same: one binary per value and an equation that picks exactly one.",
      "ru": "Двоичная $x_j\\in\\{0,1\\}$ — это «да» или «нет». «Ровно одно из них» — $\\sum_jx_j=1$, «хотя бы одно» — $\\sum_jx_j\\ge1$, «не оба» — $x_i+x_j\\le1$. Выбор значения из списка устроен так же: по двоичной на каждое значение и уравнение, выбирающее ровно одно."
     },
     {
      "en": "The plan: assignment and covering, where the relaxation is integral or not (A), sudoku as a model (B), the cat sudoku (C), what the solver does with such models (D), and the cats to solve by hand (E).",
      "ru": "План: назначения и покрытия, где релаксация целая или нет (A), судоку как модель (B), котосудоку (C), что солвер делает с такими моделями (D), и коты, которых надо рассадить самим (E)."
     }
    ]
   },
   "A": {
    "title": {
     "en": "A. Assignment and covering",
     "ru": "A. Назначения и покрытия"
    },
    "short": {
     "en": "A. Assign",
     "ru": "A. Назначения"
    },
    "recap": [
     {
      "en": "Assignment: $\\min\\sum_{ij}c_{ij}x_{ij}$, every row and every column of $x$ sums to $1$. The constraint matrix is totally unimodular, so every vertex of the relaxation is a permutation matrix and a simplex-type solver returns an integer answer.",
      "ru": "Назначения: $\\min\\sum_{ij}c_{ij}x_{ij}$, сумма каждой строки и каждого столбца $x$ равна $1$. Матрица ограничений вполне унимодулярна, поэтому каждая вершина релаксации — матрица перестановки, и солвер симплексного типа возвращает целый ответ."
     },
     {
      "en": "Covering: every element must be covered by a chosen set, $\\sum_{S\\ni e}x_S\\ge1$. Here the relaxation may stop at halves, as on an odd cycle, and the bound stays strictly below the integer optimum.",
      "ru": "Покрытие: каждый элемент должен быть покрыт выбранным множеством, $\\sum_{S\\ni e}x_S\\ge1$. Здесь релаксация может остановиться на половинах, как на нечётном цикле, и оценка остаётся строго ниже целого оптимума."
     },
     {
      "en": "Greedy rules are natural for both problems and are not exact for either. A dual solution, such as potentials $u_i+v_j\\le c_{ij}$, is what proves that a candidate is optimal.",
      "ru": "Жадные правила естественны для обеих задач и ни для одной не точны. Доказывает оптимальность кандидата двойственное решение, например потенциалы $u_i+v_j\\le c_{ij}$."
     }
    ],
    "live": {
     "title": {
      "en": "Live code: integral by structure",
      "ru": "Живой код: целое по устройству"
     },
     "text": {
      "en": "The simplex solves the relaxation of a matching in a bipartite graph and returns zeros and ones. On a triangle, which is not bipartite, the same relaxation stops at halves.",
      "ru": "Симплекс-метод решает релаксацию паросочетания в двудольном графе и возвращает нули и единицы. На треугольнике, который не двудольный, та же релаксация останавливается на половинах."
     }
    }
   },
   "B": {
    "title": {
     "en": "B. Sudoku as an integer program",
     "ru": "B. Судоку как целочисленная задача"
    },
    "short": {
     "en": "B. Sudoku",
     "ru": "B. Судоку"
    },
    "recap": [
     {
      "en": "Variables $x_{rck}\\in\\{0,1\\}$: cell $(r,c)$ holds the digit $k$. Four families of equations: one digit per cell, each digit once per row, once per column and once per box. A given digit fixes one variable; the objective is a constant.",
      "ru": "Переменные $x_{rck}\\in\\{0,1\\}$: в клетке $(r,c)$ стоит цифра $k$. Четыре семейства уравнений: одна цифра в клетке, каждая цифра по разу в строке, в столбце и в квадрате. Данная цифра фиксирует одну переменную; цель постоянна."
     },
     {
      "en": "A solver first propagates: an equation with one free variable left fixes it, and a variable set to one forces its neighbours to zero. Easy puzzles end there. Otherwise it branches on a variable, preferably one in a short equation.",
      "ru": "Солвер сначала распространяет: уравнение, в котором осталась одна свободная переменная, фиксирует её, а переменная, равная единице, обнуляет соседей. Лёгкие головоломки на этом кончаются. Иначе солвер ветвится по переменной, лучше — из короткого уравнения."
     },
     {
      "en": "Uniqueness is checked with one more row. If $x^*$ is a solution, $\\sum_{x^*_{rck}=1}x_{rck}\\le n^2-1$ cuts it off and nothing else; the puzzle is unique exactly when the new problem is infeasible.",
      "ru": "Единственность проверяют ещё одной строкой. Если $x^*$ — решение, то $\\sum_{x^*_{rck}=1}x_{rck}\\le n^2-1$ отрезает его и ничего больше; головоломка единственна ровно тогда, когда новая задача недопустима."
     }
    ],
    "live": {
     "title": {
      "en": "Live code: the model, the search and the check",
      "ru": "Живой код: модель, перебор и проверка"
     },
     "text": {
      "en": "The code builds the matrix of the four families of equations with NumPy, solves the puzzle by a depth-first search over the shortest equation, checks $Ax=\\mathbf 1$ for the answer and counts the solutions up to two.",
      "ru": "Код строит на NumPy матрицу четырёх семейств уравнений, решает головоломку поиском в глубину по самому короткому уравнению, проверяет $Ax=\\mathbf 1$ для ответа и считает решения до двух."
     }
    }
   },
   "C": {
    "title": {
     "en": "C. The cat sudoku",
     "ru": "C. Котосудоку"
    },
    "short": {
     "en": "C. Cats",
     "ru": "C. Коты"
    },
    "recap": [
     {
      "en": "One binary per cell: $x_{rc}=1$ when a cat sits in $(r,c)$. One cat per row, per column and per coloured region are equations, $\\sum x=1$. Unlike sudoku there is no digit to choose, only where the cats are.",
      "ru": "Одна двоичная переменная на клетку: $x_{rc}=1$, если в $(r,c)$ сидит кот. По коту на строку, столбец и цветную область — уравнения $\\sum x=1$. В отличие от судоку, цифру выбирать не нужно, только место котов."
     },
     {
      "en": "«Cats do not touch» is a conflict between neighbours. The rows and columns already separate cats in the same line, so only diagonal neighbours are left, and one inequality $x_{rc}+x_{r+1,c}+x_{r,c+1}+x_{r+1,c+1}\\le1$ per $2\\times2$ square covers them.",
      "ru": "«Коты не касаются» — конфликт соседей. Строки и столбцы уже разводят котов одной линии, остаются соседи по диагонали, и их покрывает одно неравенство $x_{rc}+x_{r+1,c}+x_{r,c+1}+x_{r+1,c+1}\\le1$ на квадрат $2\\times2$."
     },
     {
      "en": "The regions make the solution unique. Without them, or without the touching rule, the same equations have many solutions, and only a solver with cut-off rows can count them.",
      "ru": "Решение единственным делают области. Без них или без правила касания у тех же уравнений много решений, и сосчитать их может только солвер с отрезающими строками."
     }
    ],
    "live": {
     "title": {
      "en": "Live code: cats with and without the rules",
      "ru": "Живой код: коты с правилами и без"
     },
     "text": {
      "en": "The code writes the cat model as a matrix, solves a small board by search and counts its solutions: with all the rules, without the touching rule and without the regions.",
      "ru": "Код записывает модель котов матрицей, решает маленькое поле перебором и считает его решения: со всеми правилами, без правила касания и без областей."
     }
    }
   },
   "D": {
    "title": {
     "en": "D. What the solver does",
     "ru": "D. Что делает солвер"
    },
    "short": {
     "en": "D. Solver",
     "ru": "D. Солвер"
    },
    "intro": {
     "en": "Three things a solver does with a puzzle model that are worth seeing once.",
     "ru": "Три вещи, которые солвер делает с моделью головоломки и которые стоит увидеть один раз."
    },
    "demos": [
     {
      "title": {
       "en": "One more row proves uniqueness",
       "ru": "Ещё одна строка доказывает единственность"
      },
      "text": {
       "en": "A sudoku with ${{demo.cut.givens}}$ givens: the solver finds a solution $x^*$, and with the extra row $\\sum_{x^*_{rck}=1}x_{rck}\\le{{demo.cut.rhs}}$ it reports that the problem is infeasible, so the solution is unique. Remove any one of the givens and it has between ${{demo.cut.min}}$ and ${{demo.cut.max}}$ solutions.",
       "ru": "Судоку с ${{demo.cut.givens}}$ данными цифрами: солвер находит решение $x^*$, а с дополнительной строкой $\\sum_{x^*_{rck}=1}x_{rck}\\le{{demo.cut.rhs}}$ сообщает, что задача недопустима: решение единственно. Уберите любую одну данную цифру, и решений станет от ${{demo.cut.min}}$ до ${{demo.cut.max}}$."
      },
      "takeaway": {
       "en": "Feasibility models answer «is there a solution». To ask «is there another one», cut off the one you have and solve again.",
       "ru": "Модели допустимости отвечают на вопрос «есть ли решение». Чтобы спросить «есть ли другое», отрежьте найденное и решите снова."
      }
     },
     {
      "title": {
       "en": "The order of the search",
       "ru": "Порядок перебора"
      },
      "text": {
       "en": "Two puzzles with ${{demo.order.givens}}$ givens, solved by the same depth-first search. Taking the first empty cell needs ${{demo.order.first}}$ placements, taking the cell with the fewest candidates only ${{demo.order.fewest}}$.",
       "ru": "Две головоломки с ${{demo.order.givens}}$ данными цифрами, один и тот же поиск в глубину. Если брать первую пустую клетку, нужно ${{demo.order.first}}$ постановок цифры, если клетку с наименьшим числом вариантов — всего ${{demo.order.fewest}}$."
      },
      "figure": {
       "src": "fig_d2",
       "alt": {
        "en": "Placements of the search for the two puzzles on a log scale, first empty cell against fewest candidates.",
        "ru": "Число постановок цифры для двух головоломок в логарифмической шкале: первая пустая клетка против клетки с наименьшим числом вариантов."
       },
       "caption": {
        "en": "Placements of the search for the two puzzles on a log scale, first empty cell against fewest candidates.",
        "ru": "Число постановок цифры для двух головоломок в логарифмической шкале: первая пустая клетка против клетки с наименьшим числом вариантов."
       }
      },
      "takeaway": {
       "en": "Branch where the choice is smallest. In the model this is the equation with the fewest free variables, and solvers choose by similar rules.",
       "ru": "Ветвитесь там, где выбор меньше всего. В модели это уравнение с наименьшим числом свободных переменных, и солверы выбирают по похожим правилам."
      }
     },
     {
      "title": {
       "en": "The touching rule",
       "ru": "Правило касания"
      },
      "text": {
       "en": "With all the rules the board of C1 has a single solution. Drop the rule that cats do not touch, keep rows, columns and regions, and it has ${{demo.touch.without}}$.",
       "ru": "Со всеми правилами у поля C1 одно решение. Уберите правило касания, оставив строки, столбцы и области, и решений станет ${{demo.touch.without}}$."
      },
      "takeaway": {
       "en": "Every family of rows does work. Before calling a model complete, check what each family removes.",
       "ru": "Каждое семейство строк делает свою работу. Прежде чем считать модель полной, проверьте, что убирает каждое семейство."
      }
     }
    ]
   },
   "E": {
    "title": {
     "en": "E. Cat sudoku",
     "ru": "E. Котосудоку"
    },
    "short": {
     "en": "E. Play",
     "ru": "E. Игра"
    },
    "intro": {
     "en": "Put one cat in every row, every column and every coloured region. Two cats must not touch, not even at a corner. Click a cell once for a cat, twice for a cross, a third time to clear it.",
     "ru": "Посадите по одному коту в каждую строку, каждый столбец и каждую цветную область. Два кота не должны касаться, даже углами. Первый щелчок по клетке сажает кота, второй ставит крестик, третий очищает клетку."
    },
    "solver": {
     "en": "The solver goes row by row. A cat rules out its column, its region and the cells around it; when a row or a region has no cell left, it steps back. This is branch and bound with a constant objective: a node is closed when it is infeasible.",
     "ru": "Решатель идёт строка за строкой. Кот исключает свой столбец, свою область и клетки вокруг; когда в строке или области не осталось клеток, решатель возвращается назад. Это ветви и границы с постоянной целью: узел закрывается, когда он недопустим."
    },
    "model": {
     "en": "As an integer program: $x_{rc}\\in\\{0,1\\}$, $\\sum_cx_{rc}=1$ for each row, $\\sum_rx_{rc}=1$ for each column, $\\sum_{(r,c)\\in R}x_{rc}=1$ for each region $R$, and $x_{rc}+x_{r+1,c}+x_{r,c+1}+x_{r+1,c+1}\\le1$ for each $2\\times2$ square.",
     "ru": "Как целочисленная задача: $x_{rc}\\in\\{0,1\\}$, $\\sum_cx_{rc}=1$ для каждой строки, $\\sum_rx_{rc}=1$ для каждого столбца, $\\sum_{(r,c)\\in R}x_{rc}=1$ для каждой области $R$ и $x_{rc}+x_{r+1,c}+x_{r,c+1}+x_{r+1,c+1}\\le1$ для каждого квадрата $2\\times2$."
    }
   },
   "F": {
    "title": {
     "en": "F. Takeaways and practice",
     "ru": "F. Итоги и практика"
    },
    "short": {
     "en": "F. Wrap-up",
     "ru": "F. Итоги"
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
        "en": "A sudoku uses the digits $1,\\dots,{{exit.n}}$ with boxes of ${{exit.br}}\\times{{exit.bc}}$. How many binaries and how many equations has its model?",
        "ru": "В судоку цифры $1,\\dots,{{exit.n}}$ и квадраты ${{exit.br}}\\times{{exit.bc}}$. Сколько двоичных переменных и сколько уравнений в его модели?"
       }
      },
      {
       "question": {
        "en": "An LP solver returns a fractional point for the relaxation of a sudoku. Does this mean that the puzzle has no solution?",
        "ru": "Солвер ЛП вернул дробную точку для релаксации судоку. Значит ли это, что у головоломки нет решения?"
       }
      },
      {
       "question": {
        "en": "Why does the relaxation of an assignment problem give an integer answer, while the relaxation of a covering problem may not?",
        "ru": "Почему релаксация задачи о назначениях даёт целый ответ, а релаксация задачи о покрытии может и не дать?"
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
      "en": "Use `scipy.optimize.milp` as the solver and NumPy to build the matrices, so that the numbers can be compared with the hand solutions.",
      "ru": "Используйте `scipy.optimize.milp` как солвер и NumPy для построения матриц, чтобы числа можно было сравнить с ручными решениями."
     },
     "items": [
      {
       "id": "H1",
       "kind": "code",
       "title": {
        "en": "Sudoku with a solver",
        "ru": "Судоку с солвером"
       },
       "statement": {
        "en": "Build the model of B1 for any $n=b^2$ and solve a puzzle from a newspaper or a website with `milp`. Check the answer against all equations, then add the row that cuts it off and confirm that the puzzle is unique. Count the variables that the givens fix before the solver starts.",
        "ru": "Постройте модель из B1 для любого $n=b^2$ и решите через `milp` головоломку из газеты или с сайта. Проверьте ответ по всем уравнениям, затем добавьте строку, отрезающую его, и убедитесь, что головоломка единственна. Посчитайте переменные, которые данные цифры фиксируют до запуска солвера."
       }
      },
      {
       "id": "H2",
       "kind": "code",
       "title": {
        "en": "The cats with a solver",
        "ru": "Коты с солвером"
       },
       "statement": {
        "en": "Write the cat model of C1 for `milp`, with the square inequalities and, separately, with the pairwise ones. Solve the puzzles of block E, check uniqueness with a cut-off row, and compare the two versions by `mip_node_count` and time.",
        "ru": "Запишите модель котов из C1 для `milp` с неравенствами по квадратам и отдельно с парными. Решите головоломки блока E, проверьте единственность отрезающей строкой и сравните две версии по `mip_node_count` и времени."
       }
      },
      {
       "id": "H3",
       "kind": "code",
       "title": {
        "en": "Assignment and covering",
        "ru": "Назначения и покрытия"
       },
       "statement": {
        "en": "Solve A1 and random assignment problems of growing size with `linprog` and check that every answer is a permutation matrix. Then solve A2 and A3 and random covering problems the same way and count how often the relaxation is fractional.",
        "ru": "Решите A1 и случайные задачи о назначениях растущего размера через `linprog` и проверьте, что каждый ответ — матрица перестановки. Затем так же решите A2, A3 и случайные задачи о покрытии и посчитайте, как часто релаксация оказывается дробной."
       }
      }
     ]
    }
   }
  }
 }
}/*JSON-END*/);
