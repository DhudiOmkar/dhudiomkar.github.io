from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
image = Image.new("RGB", (W, H), "#07110e")
draw = ImageDraw.Draw(image)
for x in range(0, W, 48): draw.line((x, 0, x, H), fill="#0c241c", width=1)
for y in range(0, H, 48): draw.line((0, y, W, y), fill="#0c241c", width=1)
for radius, colour in ((420, "#0a241b"), (330, "#0d3527"), (235, "#12523b")):
    draw.ellipse((1080-radius, 120-radius, 1080+radius, 120+radius), fill=colour)

serif = r"C:\Windows\Fonts\georgia.ttf"
sans = r"C:\Windows\Fonts\arial.ttf"
bold = r"C:\Windows\Fonts\arialbd.ttf"
draw.rounded_rectangle((86, 72, 214, 202), radius=20, outline="#f5f0e5", width=9)
draw.rounded_rectangle((124, 104, 181, 170), radius=10, fill="#54e4a6")
draw.ellipse((184, 72, 210, 98), fill="#f5ad30")
draw.text((86, 264), "DATA SCIENCE · MARKETING ANALYTICS", font=ImageFont.truetype(bold, 25), fill="#54e4a6")
draw.text((80, 326), "Dhudi Omkar", font=ImageFont.truetype(serif, 91), fill="#f5f0e5")
draw.text((86, 456), "Evidence for better marketing decisions.", font=ImageFont.truetype(sans, 37), fill="#d3d8d3")
draw.line((86, 540, 516, 540), fill="#54e4a6", width=7)
draw.ellipse((528, 533, 542, 547), fill="#f5ad30")
image.save("social-card.png", optimize=True)
