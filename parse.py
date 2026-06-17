import urllib.request
from bs4 import BeautifulSoup
import re

url = 'https://reado-wbs.framer.website/blog/simple-strategies-to-improve-your-daily-focus'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req).read()
soup = BeautifulSoup(html, 'html.parser')

print('--- STRUCTURE ---')
def print_structure(element, depth=0):
    if depth > 5: return
    if element.name in ['div', 'main', 'article', 'section', 'header', 'aside']:
        classes = element.get('class', [])
        style = element.get('style', '')
        print('  ' * depth + f'<{element.name} class=\"{classes}\" style=\"{style[:50]}\">')
        for child in element.children:
            if child.name:
                print_structure(child, depth + 1)

main = soup.find('main') or soup.find('body')
if main:
    print_structure(main)
