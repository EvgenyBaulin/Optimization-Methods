// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Evgeny Baulin
// Seminar 11 content. Strict JSON between the markers.
window.SEM = window.SEM || {};
window.SEM.content = window.SEM.content || {};
Object.assign(window.SEM.content, /*JSON-BEGIN*/{
 "problems": {
  "A1": {
   "who": "board",
   "title": {
    "en": "Four workers, four jobs",
    "ru": "Четыре работника, четыре работы"
   },
   "statement": {
    "en": "Assign four workers to four jobs, one each, with costs $C={{A1.params.C}}$ (row: worker, column: job). First let each worker in turn take the cheapest free job, then find the cheapest assignment and prove it optimal. Give both costs.",
    "ru": "Распределите четырёх работников по четырём работам, по одной на каждого, со стоимостями $C={{A1.params.C}}$ (строка — работник, столбец — работа). Сначала пусть каждый работник по очереди берёт самую дешёвую свободную работу, затем найдите самое дешёвое распределение и докажите его оптимальность. Укажите обе стоимости."
   },
   "answers": [
    {
     "id": "opt",
     "ref": "answers.A1.opt",
     "label": {
      "en": "Optimum",
      "ru": "Оптимум"
     }
    },
    {
     "id": "greedy",
     "ref": "answers.A1.greedy",
     "label": {
      "en": "Greedy",
      "ru": "Жадное правило"
     }
    }
   ],
   "hints": [
    {
     "en": "For the proof look for numbers $u_i$, $v_j$ with $u_i+v_j\\le c_{ij}$ everywhere and equality on the chosen cells.",
     "ru": "Для доказательства ищите числа $u_i$, $v_j$ с $u_i+v_j\\le c_{ij}$ везде и равенством в выбранных клетках."
    }
   ],
   "steps": [
    {
     "text": {
      "en": "Greedy by rows: the workers take jobs ${{A1.greedyPerm}}$ and the cost is ${{A1.greedy}}$. The last worker gets what is left, and here that is the most expensive cell of the row.",
      "ru": "Жадно по строкам: работники берут работы ${{A1.greedyPerm}}$, стоимость ${{A1.greedy}}$. Последнему достаётся то, что осталось, и здесь это самая дорогая клетка его строки."
     }
    },
    {
     "text": {
      "en": "Trying the cheap cells of each column, the assignment ${{A1.perm}}$ costs ${{A1.opt}}$.",
      "ru": "Перебирая дешёвые клетки каждого столбца, находим распределение ${{A1.perm}}$ стоимостью ${{A1.opt}}$."
     }
    },
    {
     "text": {
      "en": "Take $u={{A1.u}}$ and $v={{A1.v}}$. Then $u_i+v_j\\le c_{ij}$ in every cell, with equality on the chosen ones. Any assignment costs at least $\\sum_iu_i+\\sum_jv_j={{A1.opt}}$, by LP duality, so this one is optimal.",
      "ru": "Возьмём $u={{A1.u}}$ и $v={{A1.v}}$. Тогда $u_i+v_j\\le c_{ij}$ во всех клетках с равенством в выбранных. Любое распределение стоит не меньше $\\sum_iu_i+\\sum_jv_j={{A1.opt}}$ по двойственности ЛП, значит, это оптимально."
     }
    },
    {
     "text": {
      "en": "The relaxation has {{A1.nVars}} variables in $[0,1]$ and eight equations; its vertices are the {{A1.nPerm}} permutation matrices. An LP solver therefore returns this assignment without any branching.",
      "ru": "У релаксации {{A1.nVars}} переменных в $[0,1]$ и восемь уравнений; её вершины — это {{A1.nPerm}} матрицы перестановок. Поэтому решатель ЛП вернёт это распределение без всякого ветвления."
     }
    }
   ],
   "answerText": {
    "en": "Greedy ${{A1.greedy}}$, optimum ${{A1.opt}}$ with jobs ${{A1.perm}}$.",
    "ru": "Жадное правило ${{A1.greedy}}$, оптимум ${{A1.opt}}$ с работами ${{A1.perm}}$."
   },
   "review": {
    "en": "The potentials $u,v$ are a dual solution, and the equality cells are complementary slackness. This is the idea of the Hungarian method.",
    "ru": "Потенциалы $u,v$ — двойственное решение, а клетки с равенством — дополняющая нежёсткость. На этой идее построен венгерский метод."
   },
   "mistakes": []
  },
  "A2": {
   "who": "students",
   "title": {
    "en": "Cameras in a ring corridor",
    "ru": "Камеры в кольцевом коридоре"
   },
   "statement": {
    "en": "A ring corridor has five corners; a camera at corner $i$ costs ${{A2.params.w}}$. The stretch between neighbouring corners, the fifth and the first included, is watched if a camera stands at either end. Write the covering model, solve its relaxation and the integer problem. Give both values.",
    "ru": "В кольцевом коридоре пять углов; камера в углу $i$ стоит ${{A2.params.w}}$. Участок между соседними углами, включая пятый и первый, просматривается, если камера стоит хотя бы на одном его конце. Запишите модель покрытия, решите её релаксацию и целочисленную задачу. Укажите оба значения."
   },
   "erratum": {
    "en": "Erratum: the camera at the fifth corner should cost ${{A2.err.w}}$.",
    "ru": "Опечатка: камера в пятом углу должна стоить ${{A2.err.w}}$."
   },
   "answers": [
    {
     "id": "lp",
     "ref": "answers.A2.lp",
     "label": {
      "en": "LP value",
      "ru": "Значение ЛП"
     }
    },
    {
     "id": "ip",
     "ref": "answers.A2.ip",
     "label": {
      "en": "Optimum",
      "ru": "Оптимум"
     }
    }
   ]
  },
  "A3": {
   "who": "students",
   "title": {
    "en": "Fire stations",
    "ru": "Пожарные части"
   },
   "statement": {
    "en": "Six districts must each be covered by at least one fire station. A station at site $j$ costs $c_j$, with $c={{A3.params.c}}$, and covers the districts ${{A3.sets}}$. First build stations greedily, each time the one with the lowest cost per newly covered district, then find the cheapest cover. Give both costs.",
    "ru": "Каждый из шести районов должна прикрывать хотя бы одна пожарная часть. Часть на площадке $j$ стоит $c_j$, где $c={{A3.params.c}}$, и прикрывает районы ${{A3.sets}}$. Сначала стройте части жадно, каждый раз ту, у которой меньше всего стоимость на один новый прикрытый район, затем найдите самое дешёвое покрытие. Укажите обе стоимости."
   },
   "erratum": {
    "en": "Erratum: the station at the first site should cost ${{A3.err.c}}$.",
    "ru": "Опечатка: часть на первой площадке должна стоить ${{A3.err.c}}$."
   },
   "answers": [
    {
     "id": "greedy",
     "ref": "answers.A3.greedy",
     "label": {
      "en": "Greedy",
      "ru": "Жадное правило"
     }
    },
    {
     "id": "ip",
     "ref": "answers.A3.ip",
     "label": {
      "en": "Optimum",
      "ru": "Оптимум"
     }
    }
   ]
  },
  "B1": {
   "who": "board",
   "title": {
    "en": "A small sudoku as a model",
    "ru": "Маленькое судоку как модель"
   },
   "statement": {
    "en": "Fill the grid $${{B1.grid}}$$ so that every row, every column and every $2\\times2$ box holds each of the digits $1,\\dots,{{B1.params.n}}$ once. First write the model: $x_{rck}\\in\\{0,1\\}$ equals one when cell $(r,c)$ holds the digit $k$. Give the number of variables, the number of equations, and the digit in the top left corner.",
    "ru": "Заполните сетку $${{B1.grid}}$$ так, чтобы в каждой строке, каждом столбце и каждом квадрате $2\\times2$ каждая из цифр $1,\\dots,{{B1.params.n}}$ стояла один раз. Сначала запишите модель: $x_{rck}\\in\\{0,1\\}$ равна единице, когда в клетке $(r,c)$ стоит цифра $k$. Укажите число переменных, число уравнений и цифру в левом верхнем углу."
   },
   "answers": [
    {
     "id": "vars",
     "ref": "answers.B1.vars",
     "label": {
      "en": "Variables",
      "ru": "Переменных"
     }
    },
    {
     "id": "eqs",
     "ref": "answers.B1.eqs",
     "label": {
      "en": "Equations",
      "ru": "Уравнений"
     }
    },
    {
     "id": "corner",
     "ref": "answers.B1.corner",
     "label": {
      "en": "Top left digit",
      "ru": "Цифра в левом верхнем углу"
     }
    }
   ],
   "hints": [
    {
     "en": "Start with the last column: two of its digits are given, and the second row already has one of the other two.",
     "ru": "Начните с последнего столбца: две его цифры даны, а одна из двух оставшихся уже стоит во второй строке."
    }
   ],
   "steps": [
    {
     "text": {
      "en": "Four families of equations: one digit per cell, $\\sum_kx_{rck}=1$; each digit once per row, $\\sum_cx_{rck}=1$; once per column, $\\sum_rx_{rck}=1$; once per box, $\\sum_{(r,c)\\in B}x_{rck}=1$. That is $n^3={{B1.vars}}$ variables and $4n^2={{B1.eqs}}$ equations; a given sets one variable to one. The objective is a constant: any feasible point is a solution.",
      "ru": "Четыре семейства уравнений: одна цифра в клетке, $\\sum_kx_{rck}=1$; каждая цифра один раз в строке, $\\sum_cx_{rck}=1$; один раз в столбце, $\\sum_rx_{rck}=1$; один раз в квадрате, $\\sum_{(r,c)\\in B}x_{rck}=1$. Итого $n^3={{B1.vars}}$ переменных и $4n^2={{B1.eqs}}$ уравнений; данная цифра фиксирует одну переменную равной единице. Цель постоянна: любая допустимая точка — решение."
     }
    },
    {
     "text": {
      "en": "The last column misses the two digits that are given below; the second row already has ${{B1.rows.2.2}}$, so the last column reads ${{B1.rows.1.4}}$ on top and ${{B1.rows.2.4}}$ under it. The top right box now lacks two digits, and the first row already has ${{B1.rows.1.2}}$: the box gets ${{B1.rows.1.3}}$ in the first row and ${{B1.rows.2.3}}$ in the second.",
      "ru": "В последнем столбце не хватает двух цифр, которых нет внизу; во второй строке уже стоит ${{B1.rows.2.2}}$, поэтому в последнем столбце сверху ${{B1.rows.1.4}}$, а под ней ${{B1.rows.2.4}}$. В правом верхнем квадрате теперь не хватает двух цифр, а в первой строке уже есть ${{B1.rows.1.2}}$: в квадрат идут ${{B1.rows.1.3}}$ в первой строке и ${{B1.rows.2.3}}$ во второй."
     }
    },
    {
     "text": {
      "en": "Each of the first two rows now misses one digit: ${{B1.rows.1.1}}$ and ${{B1.rows.2.1}}$ in the first column. The rest follows the same way, one forced cell at a time, and gives ${{B1.solution}}$.",
      "ru": "В каждой из первых двух строк теперь не хватает одной цифры: ${{B1.rows.1.1}}$ и ${{B1.rows.2.1}}$ в первом столбце. Остальное получается так же, по одной вынужденной клетке, и даёт ${{B1.solution}}$."
     }
    },
    {
     "text": {
      "en": "Every step used an equation with a single free variable left, so the solution is unique. A solver does the same in presolve; on a hard puzzle the propagation stalls and the search has to branch.",
      "ru": "На каждом шаге в уравнении оставалась одна свободная переменная, поэтому решение единственно. Солвер делает то же на предобработке; на трудной головоломке такое распространение застревает, и приходится ветвиться."
     }
    }
   ],
   "answerText": {
    "en": "${{B1.vars}}$ variables, ${{B1.eqs}}$ equations, ${{B1.corner}}$ in the top left corner.",
    "ru": "Переменных ${{B1.vars}}$, уравнений ${{B1.eqs}}$, в левом верхнем углу ${{B1.corner}}$."
   },
   "review": {
    "en": "Binary variables per value turn «all different» into plain equations. The model is large but every row is a short sum equal to one, which is exactly what propagation and the relaxation like.",
    "ru": "Двоичные переменные на каждое значение превращают «все разные» в простые уравнения. Модель большая, но каждая её строка — короткая сумма, равная единице, а это именно то, что любят распространение и релаксация."
   },
   "mistakes": [],
   "figure": {
    "src": "fig_b1",
    "alt": {
     "en": "The small sudoku solved: the given digits on a shaded background, the forced ones in red.",
     "ru": "Решённое маленькое судоку: данные цифры на закрашенном фоне, вынужденные — красным."
    },
    "caption": {
     "en": "The small sudoku solved: the given digits on a shaded background, the forced ones in red.",
     "ru": "Решённое маленькое судоку: данные цифры на закрашенном фоне, вынужденные — красным."
    }
   }
  },
  "B2": {
   "who": "students",
   "title": {
    "en": "The size of a sudoku model",
    "ru": "Размер модели судоку"
   },
   "statement": {
    "en": "A classic sudoku has $n={{B2.params.n}}$ rows, columns and digits and boxes of ${{B2.params.b}}\\times{{B2.params.b}}$. Count the variables and the equations of the binary model of B1. A given digit $k$ in cell $(r,c)$ sets $x_{rck}=1$; how many other variables does it force to zero through the equations?",
    "ru": "В классическом судоку $n={{B2.params.n}}$ строк, столбцов и цифр и квадраты ${{B2.params.b}}\\times{{B2.params.b}}$. Посчитайте переменные и уравнения двоичной модели из B1. Данная цифра $k$ в клетке $(r,c)$ фиксирует $x_{rck}=1$; сколько других переменных она обнуляет через уравнения?"
   },
   "erratum": {
    "en": "Erratum: the grid should have $n={{B2.err.n}}$ with boxes ${{B2.err.b}}\\times{{B2.err.b}}$.",
    "ru": "Опечатка: должно быть $n={{B2.err.n}}$ с квадратами ${{B2.err.b}}\\times{{B2.err.b}}$."
   },
   "answers": [
    {
     "id": "vars",
     "ref": "answers.B2.vars",
     "label": {
      "en": "Variables",
      "ru": "Переменных"
     }
    },
    {
     "id": "eqs",
     "ref": "answers.B2.eqs",
     "label": {
      "en": "Equations",
      "ru": "Уравнений"
     }
    },
    {
     "id": "zeros",
     "ref": "answers.B2.zeros",
     "label": {
      "en": "Forced zeros",
      "ru": "Обнулённых переменных"
     }
    }
   ]
  },
  "B3": {
   "who": "students",
   "title": {
    "en": "One integer per cell",
    "ru": "Одно целое число на клетку"
   },
   "statement": {
    "en": "Instead of binaries, give each cell one integer $y_{rc}\\in\\{1,\\dots,n\\}$, with $n={{B3.params.n}}$ and boxes ${{B3.params.b}}\\times{{B3.params.b}}$. Two cells in one row, column or box must differ; $y_a\\ne y_b$ is written as $y_a-y_b\\ge1-Mz_{ab}$ and $y_b-y_a\\ge1-M(1-z_{ab})$ with a binary $z_{ab}$. Give the smallest valid $M$, the number of pairs of cells that need these rows, and the number of inequalities.",
    "ru": "Вместо двоичных переменных дайте каждой клетке одно целое число $y_{rc}\\in\\{1,\\dots,n\\}$, где $n={{B3.params.n}}$, а квадраты ${{B3.params.b}}\\times{{B3.params.b}}$. Две клетки одной строки, столбца или квадрата должны различаться; $y_a\\ne y_b$ записывается как $y_a-y_b\\ge1-Mz_{ab}$ и $y_b-y_a\\ge1-M(1-z_{ab})$ с двоичной $z_{ab}$. Укажите наименьшее подходящее $M$, число пар клеток, которым нужны эти строки, и число неравенств."
   },
   "erratum": {
    "en": "Erratum: the grid should have $n={{B3.err.n}}$ with boxes ${{B3.err.b}}\\times{{B3.err.b}}$.",
    "ru": "Опечатка: должно быть $n={{B3.err.n}}$ с квадратами ${{B3.err.b}}\\times{{B3.err.b}}$."
   },
   "answers": [
    {
     "id": "M",
     "ref": "answers.B3.M",
     "label": {
      "en": "Smallest $M$",
      "ru": "Наименьшее $M$"
     }
    },
    {
     "id": "pairs",
     "ref": "answers.B3.pairs",
     "label": {
      "en": "Pairs of cells",
      "ru": "Пар клеток"
     }
    },
    {
     "id": "rows",
     "ref": "answers.B3.rows",
     "label": {
      "en": "Inequalities",
      "ru": "Неравенств"
     }
    }
   ]
  },
  "C1": {
   "who": "board",
   "title": {
    "en": "Six cats",
    "ru": "Шесть котов"
   },
   "statement": {
    "en": "A board of six rows and six columns is split into six regions $\\mathrm{a},\\dots,\\mathrm{f}$: $${{C1.board}}$$ Put one cat in every row, every column and every region so that no two cats touch, not even at a corner. Write the model in $x_{rc}\\in\\{0,1\\}$ and solve the puzzle. Give the column of the cat in the first row and in the last row.",
    "ru": "Поле из шести строк и шести столбцов разбито на шесть областей $\\mathrm{a},\\dots,\\mathrm{f}$: $${{C1.board}}$$ Посадите по коту в каждую строку, каждый столбец и каждую область так, чтобы никакие два кота не касались, даже углами. Запишите модель в $x_{rc}\\in\\{0,1\\}$ и решите головоломку. Укажите столбец кота в первой строке и в последней."
   },
   "answers": [
    {
     "id": "first",
     "ref": "answers.C1.first",
     "label": {
      "en": "Column in the first row",
      "ru": "Столбец в первой строке"
     }
    },
    {
     "id": "last",
     "ref": "answers.C1.last",
     "label": {
      "en": "Column in the last row",
      "ru": "Столбец в последней строке"
     }
    }
   ],
   "hints": [
    {
     "en": "Start with the regions that lie in one or two rows: region $\\mathrm{f}$ holds the cat of the last row.",
     "ru": "Начните с областей, лежащих в одной-двух строках: в области $\\mathrm{f}$ сидит кот последней строки."
    }
   ],
   "steps": [
    {
     "text": {
      "en": "The model: $\\sum_cx_{rc}=1$ for each row, $\\sum_rx_{rc}=1$ for each column, $\\sum_{(r,c)\\in R}x_{rc}=1$ for each region, and $x_{rc}+x_{r+1,c}+x_{r,c+1}+x_{r+1,c+1}\\le1$ for each $2\\times2$ square. That is ${{C1.vars}}$ binaries and ${{C1.eqs}}$ equations.",
      "ru": "Модель: $\\sum_cx_{rc}=1$ для каждой строки, $\\sum_rx_{rc}=1$ для каждого столбца, $\\sum_{(r,c)\\in R}x_{rc}=1$ для каждой области и $x_{rc}+x_{r+1,c}+x_{r,c+1}+x_{r+1,c+1}\\le1$ для каждого квадрата $2\\times2$. Итого ${{C1.vars}}$ двоичных переменных и ${{C1.eqs}}$ уравнений."
     }
    },
    {
     "text": {
      "en": "Region $\\mathrm{f}$ lies in the last row, so the last row's cat is there and region $\\mathrm{e}$ has its cat in the fifth row. Region $\\mathrm{d}$ then cannot use the fifth or the last row: its cat is in the fourth row, column ${{C1.cats.4}}$.",
      "ru": "Область $\\mathrm{f}$ лежит в последней строке, значит, кот последней строки там, а у области $\\mathrm{e}$ кот в пятой строке. Тогда области $\\mathrm{d}$ нельзя ни пятую, ни последнюю строку: её кот в четвёртой строке, в столбце ${{C1.cats.4}}$."
     }
    },
    {
     "text": {
      "en": "Region $\\mathrm{b}$ has lost its column ${{C1.cats.4}}$ and the fourth and fifth rows; of the two cells left, the lower one touches the cat of $\\mathrm{d}$, so $\\mathrm{b}$ takes the second row, column ${{C1.cats.2}}$. Region $\\mathrm{c}$ then takes the third row, column ${{C1.cats.3}}$.",
      "ru": "Область $\\mathrm{b}$ потеряла столбец ${{C1.cats.4}}$ и четвёртую и пятую строки; из двух оставшихся клеток нижняя касается кота из $\\mathrm{d}$, поэтому $\\mathrm{b}$ берёт вторую строку, столбец ${{C1.cats.2}}$. Тогда область $\\mathrm{c}$ берёт третью строку, столбец ${{C1.cats.3}}$."
     }
    },
    {
     "text": {
      "en": "Three columns remain for the first, fifth and last rows. The cell of the first row next to the cat of $\\mathrm{b}$ is out, and one of the two remaining choices makes the cats of the fifth and last rows touch. So the cats stand in columns ${{C1.cats}}$, row by row.",
      "ru": "Для первой, пятой и последней строк остаются три столбца. Клетка первой строки рядом с котом из $\\mathrm{b}$ отпадает, а один из двух оставшихся вариантов заставляет котов пятой и последней строк касаться. Значит, коты стоят в столбцах ${{C1.cats}}$, строка за строкой."
     }
    }
   ],
   "answerText": {
    "en": "Columns ${{C1.cats}}$ by rows: ${{C1.first}}$ in the first row, ${{C1.last}}$ in the last.",
    "ru": "Столбцы ${{C1.cats}}$ по строкам: ${{C1.first}}$ в первой строке, ${{C1.last}}$ в последней."
   },
   "review": {
    "en": "Unlike sudoku, every cell has one binary and the rows are of three kinds: equations for rows, columns and regions, and inequalities for the touching rule. The reasoning on the board is propagation again: a region inside one row fixes that row.",
    "ru": "В отличие от судоку, у каждой клетки одна двоичная переменная, а строки трёх видов: уравнения для строк, столбцов и областей и неравенства для правила касания. Рассуждение у доски — снова распространение: область внутри одной строки фиксирует эту строку."
   },
   "mistakes": [],
   "figure": {
    "src": "fig_c1",
    "alt": {
     "en": "The board of C1 coloured by regions with the six cats.",
     "ru": "Поле C1, раскрашенное по областям, с шестью котами."
    },
    "caption": {
     "en": "The board of C1 coloured by regions with the six cats.",
     "ru": "Поле C1, раскрашенное по областям, с шестью котами."
    }
   }
  },
  "C2": {
   "who": "students",
   "title": {
    "en": "Counting the cat model",
    "ru": "Считаем модель котов"
   },
   "statement": {
    "en": "Write the cat sudoku for an $n\\times n$ board with $n={{C2.params.n}}$ as an integer program: $x_{rc}\\in\\{0,1\\}$, one equation per row, per column and per region (there are $n$ regions), and the rule that cats do not touch. Equations already keep cats in different rows and columns, so only diagonal neighbours need inequalities. Give the number of variables, of equations, of pairwise inequalities $x_{rc}+x_{r'c'}\\le1$, and of the inequalities over $2\\times2$ squares that replace them.",
    "ru": "Запишите котосудоку для поля $n\\times n$ при $n={{C2.params.n}}$ как целочисленную задачу: $x_{rc}\\in\\{0,1\\}$, по уравнению на каждую строку, каждый столбец и каждую область (областей $n$) и правило, что коты не касаются. Уравнения уже разводят котов по разным строкам и столбцам, поэтому неравенства нужны только для соседей по диагонали. Укажите число переменных, уравнений, парных неравенств $x_{rc}+x_{r'c'}\\le1$ и неравенств по квадратам $2\\times2$, которые их заменяют."
   },
   "erratum": {
    "en": "Erratum: the board should be $n={{C2.err.n}}$.",
    "ru": "Опечатка: размер поля следует читать как $n={{C2.err.n}}$."
   },
   "answers": [
    {
     "id": "vars",
     "ref": "answers.C2.vars",
     "label": {
      "en": "Variables",
      "ru": "Переменных"
     }
    },
    {
     "id": "eq",
     "ref": "answers.C2.eq",
     "label": {
      "en": "Equations",
      "ru": "Уравнений"
     }
    },
    {
     "id": "pairs",
     "ref": "answers.C2.pairs",
     "label": {
      "en": "Pairwise inequalities",
      "ru": "Парных неравенств"
     }
    },
    {
     "id": "blocks",
     "ref": "answers.C2.blocks",
     "label": {
      "en": "Square inequalities",
      "ru": "Неравенств по квадратам"
     }
    }
   ]
  },
  "C3": {
   "who": "students",
   "title": {
    "en": "Cats without regions",
    "ru": "Коты без областей"
   },
   "statement": {
    "en": "Drop the regions. On an $n\\times n$ board with $n={{C3.params.n}}$, put one cat in every row and every column. How many placements are there, and how many of them keep every two cats apart, not touching even at a corner?",
    "ru": "Уберите области. На поле $n\\times n$ при $n={{C3.params.n}}$ посадите по коту в каждую строку и каждый столбец. Сколько всего таких расстановок и в скольких из них никакие два кота не касаются, даже углами?"
   },
   "erratum": {
    "en": "Erratum: the board should be $n={{C3.err.n}}$.",
    "ru": "Опечатка: размер поля следует читать как $n={{C3.err.n}}$."
   },
   "answers": [
    {
     "id": "perm",
     "ref": "answers.C3.perm",
     "label": {
      "en": "Placements",
      "ru": "Расстановок"
     }
    },
    {
     "id": "apart",
     "ref": "answers.C3.apart",
     "label": {
      "en": "Cats apart",
      "ru": "Коты не касаются"
     }
    }
   ]
  }
 }
}/*JSON-END*/);
