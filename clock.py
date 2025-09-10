import tkinter as tk
import time

CELL_WIDTH = 4
CELL_HEIGHT_1 = 12
CELL_HEIGHT_0 = 6
PADDING = 2
LINE_WIDTH = 2
DOT_RADIUS = LINE_WIDTH // 2

def get_binary_time():
    now = time.localtime()
    hours = now.tm_hour       # 0..23
    minutes = now.tm_min      # 0..59
    return hours, minutes

def to_binary_str(num, bits=None):
    s = bin(num)[2:]
    if bits:
        return s.zfill(bits)
    return s

def draw_bit(canvas, x, bit):
    y_bottom = CELL_HEIGHT_1
    if bit == '1':
        y_top = y_bottom - CELL_HEIGHT_1
    else:
        y_top = y_bottom - CELL_HEIGHT_0
    canvas.create_line(x, y_top, x, y_bottom, width=LINE_WIDTH, fill="black")

def update_clock():
    canvas.delete("all")
    hours, minutes = get_binary_time()

    hours_str = to_binary_str(hours, 5)    # 5 бит для часов (0-23)
    minutes_str = to_binary_str(minutes, 6) # 6 бит для минут (0-59)

    x = PADDING
    for bit in hours_str:
        draw_bit(canvas, x, bit)
        x += CELL_WIDTH

    x += CELL_WIDTH

    for bit in minutes_str:
        draw_bit(canvas, x, bit)
        x += CELL_WIDTH

    root.after(1000, update_clock)

def start_move(event):
    root._drag_start_x = event.x_root
    root._drag_start_y = event.y_root
    root._win_x = root.winfo_x()
    root._win_y = root.winfo_y()

def on_motion(event):
    dx = event.x_root - root._drag_start_x
    dy = event.y_root - root._drag_start_y
    root.geometry(f"+{root._win_x + dx}+{root._win_y + dy}")

root = tk.Tk()
root.overrideredirect(True)
root.attributes("-topmost", True)
root.config(bg="white")

def keep_on_top(event=None):
    root.lift()
    root.attributes("-topmost", True)

root.bind("<FocusOut>", keep_on_top)

canvas = tk.Canvas(root, height=CELL_HEIGHT_1, bg="white", highlightthickness=0)
canvas.pack(padx=PADDING, pady=PADDING)

total_width = PADDING + (5 + 1 + 6) * CELL_WIDTH + PADDING
canvas.config(width=total_width)

canvas.bind("<ButtonPress-1>", start_move)
canvas.bind("<B1-Motion>", on_motion)

update_clock()
root.resizable(False, False)
root.mainloop()
