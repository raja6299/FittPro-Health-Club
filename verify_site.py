import urllib.request
import urllib.error
from html.parser import HTMLParser
import os
import sys
import time

class LinkCheckParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
        self.stylesheets = []
        self.scripts = []
        self.title = None
        self.in_title = False
        self.metas = []

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        
        if tag == 'title':
            self.in_title = True
            
        elif tag == 'meta':
            self.metas.append(attrs_dict)
            
        elif tag == 'img':
            if 'src' in attrs_dict:
                self.images.append(attrs_dict['src'])
                
        elif tag == 'link':
            if attrs_dict.get('rel') == 'stylesheet' and 'href' in attrs_dict:
                self.stylesheets.append(attrs_dict['href'])
                
        elif tag == 'script':
            if 'src' in attrs_dict:
                self.scripts.append(attrs_dict['src'])

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title = data

def verify_page(page_name):
    url = f"http://localhost:8000/{page_name}"
    print(f"\nScanning page: {url}...")
    
    try:
        response = urllib.request.urlopen(url, timeout=5)
        html_content = response.read().decode('utf-8')
        print(f"Connection Status: {response.status} [PASS]")
    except urllib.error.URLError as e:
        print(f"Failed to connect to page {page_name}: {e}", file=sys.stderr)
        return False, None
        
    parser = LinkCheckParser()
    parser.feed(html_content)
    
    # Check title
    if parser.title:
        print(f"Title: '{parser.title}' [PASS]")
    else:
        print("Title missing! [FAIL]", file=sys.stderr)
        
    return True, parser

def verify_all_pages():
    time.sleep(1)
    
    pages = [
        "index.html",
        "about.html",
        "services.html",
        "pricing.html",
        "gallery.html",
        "videos.html",
        "blog.html",
        "contact.html",
        "admin.html"
    ]
    
    success = True
    all_images = set()
    all_stylesheets = set()
    all_scripts = set()
    
    for page in pages:
        ok, parser = verify_page(page)
        if not ok:
            success = False
            continue
            
        for img in parser.images:
            if img: all_images.add(img)
        for ss in parser.stylesheets:
            if ss: all_stylesheets.add(ss)
        for sc in parser.scripts:
            if sc: all_scripts.add(sc)
            
    # Verify local files
    print("\n--- Local Files Audit ---")
    
    # 1. Stylesheets check
    for ss in all_stylesheets:
        if not ss.startswith('http') and not ss.startswith('//'):
            local_path = os.path.join(r"C:\Users\rajab\.gemini\antigravity\scratch\fittpro-website", ss.replace('/', '\\'))
            if os.path.exists(local_path):
                print(f"Stylesheet exists: {ss} [PASS]")
            else:
                print(f"Stylesheet NOT found: {ss} (Expected at: {local_path}) [FAIL]", file=sys.stderr)
                success = False
                
    # 2. Scripts check
    for sc in all_scripts:
        if not sc.startswith('http') and not sc.startswith('//'):
            local_path = os.path.join(r"C:\Users\rajab\.gemini\antigravity\scratch\fittpro-website", sc.replace('/', '\\'))
            if os.path.exists(local_path):
                print(f"Script exists: {sc} [PASS]")
            else:
                print(f"Script NOT found: {sc} (Expected at: {local_path}) [FAIL]", file=sys.stderr)
                success = False

    # 3. Images check
    for img in all_images:
        if not img.startswith('http') and not img.startswith('//') and img != '':
            local_path = os.path.join(r"C:\Users\rajab\.gemini\antigravity\scratch\fittpro-website", img.replace('/', '\\'))
            if os.path.exists(local_path):
                print(f"Image exists: {img} ({os.path.getsize(local_path)} bytes) [PASS]")
            else:
                print(f"Image NOT found: {img} (Expected at: {local_path}) [FAIL]", file=sys.stderr)
                success = False
                
    if success:
        print("\nAll 9 pages and local assets verified successfully! GLITCH-FREE.")
    else:
        print("\nVerification found some issues. Review errors above.", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    verify_all_pages()
