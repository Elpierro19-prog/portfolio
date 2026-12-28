import turtle as t
import random as r

# les variables globals
segments = []
head = None
apple = None
pen = None
game_is_on = False
speed = 0.1
score = 0

# les fonctions de direction
def go_up():
    if head is not None and head.direction != "down":
        head.direction = "up"

def go_down():
    if head is not None and head.direction != "up":
        head.direction = "down"

def go_left():
    if head is not None and head.direction != "right":
        head.direction = "left"

def go_right():
    if head is not None and head.direction != "left":
        head.direction = "right"

# fonction de déplacement
def move():
    x = head.xcor()
    y = head.ycor()
    if head.direction == "up":
        head.sety(y + 20)
    elif head.direction == "down":
        head.sety(y - 20)
    elif head.direction == "left":
        head.setx(x - 20)
    elif head.direction == "right":
        head.setx(x + 20)

# fonction recommencer le jeu
def reset_game():
    global segments, head, apple, pen, game_is_on

    game_is_on = False
    for segment in segments:
        segment.hideturtle()
    segments.clear()

    head = None
    if apple is not None:
        apple.hideturtle()
    if pen is not None:
        pen.clear()

    show_menu()

def game_over():
    global game_is_on
    game_is_on = False
    pen.goto(0, 0)
    pen.write(
        "GAME OVER\nRestart",
        align="center",
        font=("Arial", 24, "bold")
    )
    screen.onclick(lambda x,y: reset_game())
    screen.update()

def game_loop():
    global score

    if not game_is_on:
        return

    # déplacement du corps, de la queue vers la tête
    for i in range(len(segments) - 1, 0, -1):
        segments[i].goto(segments[i - 1].position())
    move()

    # pomme mangée
    if head.distance(apple) < 20:
        apple.goto(r.randrange(-280, 281, 20), r.randrange(-280, 281, 20))

        new_segment = t.Turtle()
        new_segment.shape("square")
        new_segment.color("green")
        new_segment.penup()
        new_segment.goto(segments[-1].position())
        segments.append(new_segment)

        score += 1
        pen.clear()
        pen.write(f"SCORE : {score}", align="center", font=("Arial", 20, "normal"))

    # collisions avec les murs ou le corps
    if abs(head.xcor()) > 290 or abs(head.ycor()) > 290:
        game_over()
        return
    if any(head.distance(segment) < 10 for segment in segments[1:]):
        game_over()
        return

    screen.update()
    screen.ontimer(game_loop, int(speed * 1000))

# jeu principal 
def start_game(selected_speed):
    global game_is_on, head, apple, pen, segments, speed, score

    speed = selected_speed
    game_is_on = True

    screen.clear()
    screen.bgcolor("Black")
    screen.tracer(0)

    # score
    pen = t.Turtle()
    pen.hideturtle()
    pen.penup()
    pen.color("white")
    pen.goto(0, 260)

    # serpent
    segments = []
    positions = []

    for i in range(4):
        positions.append((-20*i, 0))

    for position in positions:
        segment = t.Turtle()
        segment.shape("square")
        segment.color("green")
        segment.penup()
        segment.goto(position)
        segments.append(segment)

    head = segments[0]
    head.direction = "stop"

    # pomme
    apple = t.Turtle()
    apple.shape("circle")
    apple.color("red")
    apple.penup()
    # position aléatoire de la pomme
    apple.goto(r.randint(-280, 280), r.randint(-280, 280))

    # clavier
    screen.listen()
    screen.onkey(go_up, "Up")
    screen.onkey(go_down, "Down")
    screen.onkey(go_left, "Left")
    screen.onkey(go_right, "Right")

    score = 0
    pen.write(
        f"SCORE : {score}",
        align="center",
        font=("Arial", 20, "normal")
    )

    game_loop()

# MENU
def show_menu():
    screen.clear()
    screen.bgcolor("black")

    title = t.Turtle()
    title.hideturtle()
    title.color("white")
    title.penup()
    title.goto(0, 150)
    title.write(
        "SNAKE GAME", align="center", font=("Arial", 30, "bold")
    )

    # les boutons
    def easy(x, y):
        start_game(0.15)

    def normal(x, y):
        start_game(0.10)
    
    def hard(x, y):
        start_game(0.05)

    # easy
    e = t.Turtle()
    e.shape("square")
    e.color("green")
    e.penup()
    e.goto(-100, 50)
    e.shapesize(2, 5)
    e.onclick(easy)

    e1 = t.Turtle()
    e1.shape("square")
    e1.color("white")
    e1.penup()
    e1.goto(-100, 40)
    e1.write("FACILE", align="center", font=("Arial", 12, "bold"))

     # normal
    c = t.Turtle()
    c.shape("square")
    c.color("orange")
    c.penup()
    c.goto(0, 50)
    c.shapesize(2, 5)
    c.onclick(normal)

    c1 = t.Turtle()
    c1.shape("square")
    c1.color("orange")
    c1.penup()
    c1.goto(0, 40)
    c1.write("NORMAL", align="center", font=("Arial", 12, "bold"))

     # hard
    d = t.Turtle()
    d.shape("square")
    d.color("red")
    d.penup()
    d.goto(100, 50)
    d.shapesize(2, 5)
    d.onclick(hard)

    d1 = t.Turtle()
    d1.shape("square")
    d1.color("red")
    d1.penup()
    d1.goto(100, 40)
    d1.write("DIFFICILE", align="center", font=("Arial", 12, "bold"))

    screen.update()

# screen 
screen = t.Screen()
screen.setup(600, 600)
screen.title("Snake Game PRO")
screen.tracer(0)

show_menu()
screen.mainloop()
